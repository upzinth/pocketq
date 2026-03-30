---
description: Queue Management Skill - Core หลักสุด สร้าง จัดลำดับ เรียกคิว จัด Priority คำนวณเวลารอ
---

# 🎫 Queue Management Skill (Core)

สกิลหลักสำหรับจัดการคิวพื้นฐานทั้งหมด ทุกการดำเนินการเกี่ยวกับคิวต้องผ่านสกิลนี้ก่อน

## 1. สร้างคิวใหม่ (Create Queue)

เมื่อลูกค้าต้องการเข้าคิว:

```typescript
// ตัวอย่างการสร้างคิว
const queue = await createQueue({
  customerName: 'คุณสมชาย',
  phoneNumber: '0812345678',
  serviceType: 'ตรวจทั่วไป', // ประเภทบริการ
  priority: 'normal', // normal | vip | urgent
  notes: 'ต้องการตรวจเรื่องแพ้อากาศ',
});

// ผลลัพธ์
{
  ticketNumber: 'A015',    // หมายเลขบัตรคิว
  queuePosition: 5,        // ลำดับคิวปัจจุบัน
  estimatedWaitTime: 15,   // นาที (คำนวณจากข้อมูลจริง)
  createdAt: '2024-01-15T09:30:00Z'
}
```

**เหตุผลทางเทคนิค**: การสร้างคิวแยกเป็นระบบ Ticket Number ช่วยให้ลูกค้ารู้ตัวตนในระบบ ไม่ต้องยืนรอเป็นฝูงชน ลดความวุ่นวายหน้าเคาน์เตอร์

## 2. จัดลำดับคิวอัตโนมัติ (Queue Ordering)

ระบบจัดลำดับตาม:
- **Priority**: VIP > Urgent > Normal
- **เวลาที่มาถึง**: FIFO (First In First Out) ภายในแต่ละระดับ Priority
- **ประเภทบริการ**: จับคู่กับเคาน์เตอร์ที่รองรับ

```typescript
// ลำดับการเรียกคิว
const nextQueue = await getNextQueue({
  counterId: 'counter-01',
  supportedServices: ['ตรวจทั่วไป', 'จ่ายยา'],
});

// ลำดับที่ถูกต้อง:
// 1. VIP ที่รอนานที่สุด (มาก่อน)
// 2. Urgent ที่รอนานที่สุด
// 3. Normal ที่รอนานที่สุด
```

**เหตุผลทางเทคนิค**: Priority Queue ช่วยให้เคสฉุกเฉินได้รับการดูแลทันท่วงที แต่ยังรักษาความยุติธรรมด้วย FIFO ภายในระดับเดียวกัน ป้องกันการ starvation (ลูกค้าปกติรอนานเกินไป)

## 3. เรียกคิวถัดไปอัตโนมัติ (Auto Calling)

```typescript
// เรียกคิวอัตโนมัติ
const calledQueue = await callNextQueue({
  counterId: 'counter-01',
  staffId: 'staff-001',
  autoMode: true, // ระบบเลือกคิวให้อัตโนมัติ
});

// ผลลัพธ์
{
  ticketNumber: 'A015',
  customerName: 'คุณสมชาย',
  serviceType: 'ตรวจทั่วไป',
  counterName: 'เคาน์เตอร์ 1',
  calledAt: '2024-01-15T09:45:00Z',
  announcement: 'เชิญหมายเลข A015 ที่เคาน์เตอร์ 1'
}
```

**เหตุผลทางเทคนิค**: Auto-calling ลดความผิดพลาดจากมนุษย์ เรียกตามลำดับที่ถูกต้องทุกครั้ง ทำให้บริการเท่าเทียมกัน

## 4. จัดระดับ Priority (Priority Management)

```typescript
// ประเภท Priority
const priorities = {
  vip: {
    label: 'VIP',
    weight: 3,        // น้ำหนักสูงสุด
    maxWaitTime: 5,  // นาที (แจ้งเตือนหากรอเกิน)
  },
  urgent: {
    label: 'เร่งด่วน',
    weight: 2,
    maxWaitTime: 10,
  },
  normal: {
    label: 'ทั่วไป',
    weight: 1,
    maxWaitTime: 30,
  },
};

// ยกระดับ Priority เมื่อจำเป็น
await upgradePriority({
  ticketNumber: 'A015',
  newPriority: 'urgent',
  reason: 'ลูกค้ารู้สึกไม่สบายมาก',
  upgradedBy: 'staff-001',
});
```

**เหตุผลทางเทคนิค**: ระบบ Priority ยืดหยุ่น สามารถปรับได้ตามสถานการณ์จริง เช่น ลูกค้าปกติที่เริ่มมีอาการฉุกเฉิน สามารถยกระดับได้ทันที

## 5. คำนวณเวลารอโดยประมาณ (ETA Calculation)

```typescript
// สูตรคำนวณเวลารอ
function calculateETA(queuePosition: number, serviceType: string): number {
  // ดึงข้อมูลสถิติ
  const avgServiceTime = getAverageServiceTime(serviceType); // เช่น 8 นาที
  const activeCounters = getActiveCountersForService(serviceType); // เช่น 2 เคาน์เตอร์
  const currentQueue = getCurrentQueueForService(serviceType); // คิวที่รออยู่

  // สูตร: (จำนวนคิว / จำนวนเคาน์เตอร์) × เวลาเฉลี่ยต่อเคส
  const eta = Math.ceil((queuePosition / activeCounters) * avgServiceTime);

  // Buffer 10% สำหรับความไม่แน่นอน
  return Math.ceil(eta * 1.1);
}

// ผลลัพธ์ที่แสดงให้ลูกค้า
{
  estimatedMinutes: 15,
  estimatedTime: '09:45', // เวลาที่คาดว่าจะถึงคิว
  confidence: 'high', // high | medium | low (จากจำนวนข้อมูล)
}
```

**เหตุผลทางเทคนิค**: การคำนวณเวลารอจากข้อมูลจริง (Historical Data) ทำให้ประมาณการแม่นยำขึ้น ความมั่นใจ (Confidence) ช่วยให้ลูกค้ารู้ว่าตัวเลขนี้น่าเชื่อถือแค่ไหน

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้านคิว ให้ตอบในรูปแบบนี้:

> "ตอนนี้มีคิว **ตรวจทั่วไป** รออยู่ **8 คน** ใช้เวลารอประมาณ **12 นาที** หากคุณเข้าคิวตอนนี้ จะได้รับบัตรคิวหมายเลข **A023** และน่าจะถึงคิวเวลา **10:15 น.**"
>
> "ระบบแนะนำให้คุณเลือก **Priority Normal** เพราะเป็นการตรวจทั่วไป หากมีอาการฉุกเฉิน สามารถแจ้งพนักงานเพื่อยกระดับเป็น Urgent ได้ทันที"
