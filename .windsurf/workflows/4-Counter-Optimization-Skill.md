---
description: Counter Optimization Skill - จัดพนักงานให้เหมาะกับ workload balance คิวแต่ละช่อง auto-switch เคาน์เตอร์
---

# 👥 Counter Optimization Skill

สกิลสำหรับจัดการเคาน์เตอร์และพนักงานให้ทำงานอย่างมีประสิทธิภาพสูงสุด

## 1. จัดพนักงานให้เหมาะกับ Workload (Smart Staffing)

```typescript
// จัดสรรพนักงานตามความสามารถและโหลดงาน
const staffing = await optimizeStaffing({
  date: '2024-01-15',
  predictedCustomers: 150, // คาดการณ์จากสถิติ
});

{
  schedule: {
    morning: { // 08:00-12:00
      register: ['พนักงาน A', 'พนักงาน B'],
      doctor: ['หมอ 1', 'หมอ 2', 'หมอ 3'],
      payment: ['พนักงาน C'], // บ่ายค่อยเพิ่ม
    },
    afternoon: { // 13:00-17:00
      register: ['พนักงาน A'],
      doctor: ['หมอ 1', 'หมอ 2', 'หมอ 3', 'หมอ 4'], // เพิ่มช่วงบ่าย
      payment: ['พนักงาน C', 'พนักงาน D'], // เพิ่มช่วงบ่าย (คนจบจากหมอเยอะ)
    },
  },
  reasoning: [
    'เช้ามีคนตรวจทั่วไปเยอะ ต้องหมอ 3 คน',
    'บ่ายคนจ่ายเงินเยอะ (จบจากหมอ) ต้องเพิ่มเคาน์เตอร์จ่ายเงิน',
    'พนักงาน B มีประสบการณ์ลงทะเบียน ให้ทำช่วงเช้าที่คนเยอะ',
  ],
}
```

**เหตุผลทางเทคนิค**: Smart Staffing จัดพนักงานตามทักษะและช่วงเวลาที่ต้องการ ไม่ใช่แบ่งเท่ากันทุกช่วง ทำให้คนเก่งอยู่ตอนที่ต้องการมากที่สุด

## 2. Balance คิวระหว่างเคาน์เตอร์ (Load Balancing)

```typescript
// กระจายคิวให้เท่ากัน
const balance = await balanceQueues({
  serviceType: 'doctor',
  counters: ['C1', 'C2', 'C3', 'C4', 'C5'],
});

// สถานะปัจจุบัน (ไม่สมดุล)
{
  before: {
    C1: { queue: 2, estimatedWait: 6 },
    C2: { queue: 8, estimatedWait: 24 }, // โหลดเยอะ
    C3: { queue: 3, estimatedWait: 9 },
    C4: { queue: 4, estimatedWait: 12 },
    C5: { queue: 1, estimatedWait: 3 },
  },
  // ระบบแนะนำให้ย้ายคิว
  action: {
    type: 'redistribute',
    moves: [
      { from: 'C2', to: 'C5', count: 3, ticketNumbers: ['C042', 'C043', 'C044'] },
      { from: 'C2', to: 'C1', count: 2, ticketNumbers: ['C045', 'C046'] },
    ],
  },
  after: {
    C1: { queue: 4, estimatedWait: 12 },
    C2: { queue: 3, estimatedWait: 9 }, // ลดโหลด
    C3: { queue: 3, estimatedWait: 9 },
    C4: { queue: 4, estimatedWait: 12 },
    C5: { queue: 4, estimatedWait: 12 },
  },
  improvement: 'maxWaitTime ลดจาก 24 เหลือ 12 นาที (50%)',
}
```

**เหตุผลทางเทคนิค**: Load Balancing กระจายคิวให้เท่ากัน ป้องกันกรณีที่เคาน์เตอร์หนึ่งรอนานมาก อีกเคาน์เตอร์ว่าง ใช้ทรัพยากรได้เต็มประสิทธิภาพ

## 3. Auto-Switch เคาน์เตอร์เมื่อคนล้น (Auto Switching)

```typescript
// สลับเคาน์เตอร์อัตโนมัติ
const autoSwitch = await enableAutoSwitch({
  trigger: {
    condition: 'queue-length > 10',
    duration: '5-minutes', // ต้องสะสมเกิน 5 นาที ไม่ใช่วูบเดียว
  },
  action: {
    type: 'open-backup-counter',
    counterId: 'C6', // เคาน์เตอร์สำรอง
    sourceCounter: 'C2', // ย้ายคิวจาก C2 มา C6
  },
});

// เมื่อระบบทำงาน
{
  triggered: {
    at: '10:15',
    reason: 'C2 มีคิวสะสม 12 คน เกิน 5 นาที',
    queueLength: 12,
  },
  action: {
    opened: 'C6',
    moved: 6, // ย้าย 6 คนไป C6
    newDistribution: { C2: 6, C6: 6 },
  },
  staff: {
    assigned: 'พนักงาน E (ว่าง)',
    notificationSent: true,
  },
  customerNotification: 'คิว C042-C047 เปลี่ยนไปเคาน์เตอร์ 6 (ติดกับเดิม)',
}
```

**เหตุผลทางเทคนิค**: Auto-switching ทำงานแบบ Proactive ไม่ต้องรอให้ลูกค้าบ่น ระบบจับสัญญาณความผิดปกติและแก้ไขเอง ใช้เคาน์เตอร์สำรองอย่างมีประสิทธิภาพ

## 4. กำหนดสิทธิ์เคาน์เตอร์ (Counter Permissions)

```typescript
// กำหนดว่าเคาน์เตอร์ไหนทำอะไรได้
const permissions = {
  C1: {
    name: 'เคาน์เตอร์ 1 - ลงทะเบียน',
    services: ['register', 'information'],
    staffRequired: 'receptionist',
    maxQueue: 15,
    priority: 'normal',
  },
  C2: {
    name: 'เคาน์เตอร์ 2 - VIP',
    services: ['register', 'payment', 'vip'],
    staffRequired: 'senior-staff',
    maxQueue: 5, // VIP ต้องรอน้อย
    priority: 'high',
  },
  C3: {
    name: 'เคาน์เตอร์ 3 - จ่ายเงิน',
    services: ['payment', 'refund'],
    staffRequired: 'cashier',
    maxQueue: 20,
    priority: 'normal',
  },
};

// ตรวจสอบว่าเคาน์เตอร์รองรับบริการนี้ไหม
const canServe = await checkCounterCapability({
  counterId: 'C2',
  serviceType: 'vip',
}); // true

const canServe2 = await checkCounterCapability({
  counterId: 'C1',
  serviceType: 'vip',
}); // false (C1 ไม่รองรับ VIP)
```

**เหตุผลทางเทคนิค**: Counter Permissions กำหนดขอบเขตชัดเจน ป้องกันกรณีลูกค้า VIP ไปต่อคิวผิดที่ หรือพนักงานที่ไม่มีสิทธิ์ทำงานที่ไม่ถนัด

## 5. จัดการพนักงานหลายทักษะ (Multi-skilled Staff)

```typescript
// พนักงานที่ทำได้หลายอย่าง
const staffSkills = {
  'พนักงาน A': ['register', 'payment', 'information'],
  'พนักงาน B': ['register', 'vitals'],
  'พนักงาน C': ['payment', 'cashier'],
  'หมอ 1': ['doctor-general'],
  'หมอ 2': ['doctor-general', 'doctor-specialist'],
};

// สลับงานตามความต้องการ
const flexAssignment = await flexStaff({
  staffId: 'พนักงาน A',
  primary: 'register',
  switchTo: 'payment', // ไปช่วยช่วงบ่าย
  time: '13:00-17:00',
  reason: 'ช่วงบ่ายคนจ่ายเงินเยอะ',
});
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยจัดการเคาน์เตอร์:

> "ขณะนี้ **เคาน์เตอร์ C2** มีคิวสะสม **12 คน** (เกินกำหนด 10 คน) ส่วน **C5** มีแค่ **1 คน** ระบบแนะนำให้ **ย้าย 3 คิว** จาก C2 ไป C5 ทันที"
>
> "**ผลลัพธ์**: เวลารอสูงสุดจะลดจาก **24 นาที** เหลือ **12 นาที** (ประหยัดเวลา 50%) และลูกค้าทุกคนได้รับบริการเร็วขึ้น"
>
> "**การจัดพนักงานวันนี้**: ช่วง **10:00-12:00** ควรมีพนักงาน **3 คน** ที่เคาน์เตอร์จ่ายเงิน เพราะคนจบจากหมอจะมาจ่ายเงินเยอะ ส่วนช่วง **13:00-17:00** ลดเหลือ **2 คน** พอ"
