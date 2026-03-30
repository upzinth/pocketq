---
description: Workflow Routing Skill - ส่งคิวไป step ถัดไปอัตโนมัติ รู้ว่าเคสไปช่องไหนต่อ ปรับ flow ตามประเภทบริการ
---

# 🔄 Workflow Routing Skill

สกิลสำหรับจัดการลำดับขั้นตอนการทำงานแบบหลายขั้นตอน (Multi-step Workflow) เช่น โรงพยาบาล ร้านอาหาร หรือธุรกิจที่มีกระบวนการซับซ้อน

## 1. โครงสร้าง Workflow

กำหนด Flow การทำงานเป็น Steps:

```typescript
// ตัวอย่าง Workflow โรงพยาบาล
const hospitalWorkflow = {
  id: 'hospital-general',
  name: 'ลงทะเบียนผู้ป่วยนอก',
  steps: [
    { id: 'register', name: 'ลงทะเบียน', counters: ['A1', 'A2'], estimatedTime: 3 },
    { id: 'vitals', name: 'วัดสัญญาณชีพ', counters: ['B1', 'B2'], estimatedTime: 5 },
    { id: 'doctor', name: 'พบแพทย์', counters: ['C1-C10'], estimatedTime: 15 },
    { id: 'pharmacy', name: 'รับยา', counters: ['D1', 'D2'], estimatedTime: 8, optional: true },
    { id: 'payment', name: 'จ่ายเงิน', counters: ['E1-E3'], estimatedTime: 5 },
  ],
};

// ตัวอย่าง Workflow ร้านอาหาร
const restaurantWorkflow = {
  id: 'restaurant-dine-in',
  name: 'นั่งทานที่ร้าน',
  steps: [
    { id: 'queue', name: 'รอโต๊ะ', estimatedTime: 10 },
    { id: 'seat', name: 'จัดโต๊ะ', counters: ['Host'], estimatedTime: 2 },
    { id: 'order', name: 'สั่งอาหาร', counters: ['Waiter'], estimatedTime: 5 },
    { id: 'kitchen', name: 'ทำอาหาร', counters: ['Kitchen'], estimatedTime: 20 },
    { id: 'serve', name: 'เสิร์ฟ', counters: ['Waiter'], estimatedTime: 3 },
    { id: 'payment', name: 'ชำระเงิน', counters: ['Cashier'], estimatedTime: 3 },
  ],
};
```

**เหตุผลทางเทคนิค**: การแยก Workflow เป็น Steps ชัดเจน ช่วยให้ระบบรู้ว่าลูกค้าอยู่ขั้นตอนไหน ต้องไปไหนต่อ และคำนวณเวลารอรวมทั้งหมดได้

## 2. ส่งคิวไป Step ถัดไปอัตโนมัติ (Auto Routing)

```typescript
// เมื่อเสร็จขั้นตอนปัจจุบัน
await completeStep({
  ticketNumber: 'A015',
  currentStep: 'vitals',
  completedBy: 'staff-nurse-001',
  notes: 'ความดันปกติ, ไข้ 37.5°C',
});

// ระบบจะสร้างคิวใหม่ให้ Step ถัดไปอัตโนมัติ
{
  previousTicket: 'A015',
  nextStep: 'doctor',
  newTicketNumber: 'C042', // คิวฝั่งหมอ
  counterAssigned: 'C05',   // หมอห้อง 5
  estimatedTime: 15,
  notificationSent: true,   // แจ้งลูกค้าแล้ว
}
```

**เหตุผลทางเทคนิค**: Auto-routing ลดการสูญเสียลูกค้าระหว่างขั้นตอน (Drop-off) ลูกค้าไม่ต้องไปต่อคิวใหม่เอง ระบบจัดการให้ทั้งหมด ทำให้ประสบการณ์ลื่นไหล

## 3. รู้ว่าเคสนี้ต้องไปช่องไหนต่อ (Smart Routing)

```typescript
// กฎการจัดสรรตามเงื่อนไข
const routingRules = {
  // กรณีลูกค้า VIP ไปหมอเฉพาะทางทันที
  vipCustomer: {
    condition: (ticket) => ticket.priority === 'vip',
    routeTo: 'doctor-specialist',
    skipSteps: ['vitals'], // ข้ามวัดสัญญาณชีพ
  },

  // กรณีไม่มีอาการ ไม่ต้องรับยา
  noMedication: {
    condition: (ticket) => ticket.diagnosis?.needsMedication === false,
    routeTo: 'payment',
    skipSteps: ['pharmacy'], // ข้ามรับยา
  },

  // กรณีฉุกเฉิน ไปห้องฉุกเฉินทันที
  emergency: {
    condition: (ticket) => ticket.symptoms?.includes('chest_pain'),
    routeTo: 'emergency-room',
    alert: 'EMERGENCY',
  },
};

// ตัวอย่างการ Routing
const route = await determineRoute({
  ticketNumber: 'A015',
  currentData: {
    priority: 'normal',
    symptoms: ['headache', 'fever'],
    vitals: { bp: '120/80', temp: 38.2 },
  },
});

// ผลลัพธ์: ไป vitals → doctor → pharmacy → payment
```

**เหตุผลทางเทคนิค**: Smart Routing ใช้เงื่อนไข (Condition-based) แทน Flow ตายตัว ทำให้ลูกค้าไม่ต้องผ่านขั้นตอนที่ไม่จำเป็น เช่น ลูกค้าไม่มีอาการรุนแรงก็ไม่ต้องไปห้องฉุกเฉิน ประหยัดเวลาทั้งลูกค้าและระบบ

## 4. ปรับ Flow ตามประเภทบริการ (Dynamic Workflow)

```typescript
// Workflow ที่ปรับตามบริการ
const serviceWorkflows = {
  'ตรวจทั่วไป': ['register', 'vitals', 'doctor', 'pharmacy', 'payment'],
  'ตรวจเลือด': ['register', 'lab', 'doctor', 'payment'],
  'ฉีดวัคซีน': ['register', 'vitals', 'vaccine', 'observation', 'payment'],
  'ทำฟัน': ['register', 'dentist', 'payment'],
  'คลอด': ['register', 'emergency', 'delivery-room', 'post-natal'],
};

// เมื่อลูกค้าเลือกบริการ
await createWorkflowQueue({
  customerName: 'คุณสมชาย',
  serviceType: 'ตรวจเลือด',
  workflow: serviceWorkflows['ตรวจเลือด'],
});

// ระบบสร้างคิวทุก Step ให้อัตโนมัติ
{
  masterTicket: 'MASTER-001',
  steps: [
    { step: 'register', ticket: 'A001', status: 'current' },
    { step: 'lab', ticket: 'LAB-015', status: 'pending' },
    { step: 'doctor', ticket: 'C-042', status: 'pending' },
    { step: 'payment', ticket: 'P-089', status: 'pending' },
  ],
  totalEstimatedTime: 35,
}
```

**เหตุผลทางเทคนิค**: Dynamic Workflow รองรับธุรกิจที่มีบริการหลากหลาย แต่ละบริการมีขั้นตอนต่างกัน ไม่ต้องสร้างระบบแยก ใช้โครงสร้างเดียวปรับตามประเภทได้

## 5. ติดตามสถานะทั้ง Workflow (Tracking)

```typescript
// ดูสถานะลูกค้าทั้งหมด
const progress = await getWorkflowProgress('MASTER-001');

{
  customer: 'คุณสมชาย',
  currentStep: 'lab',
  completedSteps: ['register'],
  pendingSteps: ['doctor', 'payment'],
  timeSpent: 8, // นาที
  estimatedRemaining: 27, // นาที
  nextLocation: 'ห้อง Lab ชั้น 2',
  isOnTrack: true, // ตามเวลาที่ประมาณไว้
}
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้าน Workflow:

> "คุณสมชายกำลังอยู่ที่ขั้นตอน **วัดสัญญาณชีพ** (Step 2 จาก 5) ใช้เวลาไปแล้ว **8 นาที** คงเหลืออีกประมาณ **27 นาที** จะเสร็จสิ้นกระบวนการทั้งหมด"
>
> "**ขั้นตอนถัดไป**: หลังวัดสัญญาณชีพเสร็จ คุณจะได้รับบัตรคิว **C-042** สำหรับพบแพทย์ห้อง **C05** โดยอัตโนมัติ ไม่ต้องไปต่อคิวใหม่"
>
> "**คำแนะนำ**: ขณะรอ คุณสามารถไปรอที่ **ห้องรอคิวแพทย์ ชั้น 3** มีจอแสดงคิวและจะมีการแจ้งเตือนเมื่อใกล้ถึงคิว"
