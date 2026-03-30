---
description: Custom Business Logic Skill - ปรับ logic ตาม industry เช่น ร้านอาหาร queue + โต๊ะ โรงพยาบาล multi-step workflow
---

# 🧩 Custom Business Logic Skill

สกิลสำหรับปรับแต่ง Logic ตามประเภทธุรกิจที่หลากหลาย

## 1. Logic สำหรับร้านอาหาร (Restaurant Logic)

```typescript
// โครงสร้าง Queue ร้านอาหาร
const restaurantLogic = {
  // จองโต๊ะควบคู่กับคิว
  queueWithTable: {
    // ขั้นตอน 1: รอคิว
    waitlist: {
      type: 'virtual-queue',
      estimatedTime: 15,
      canWaitElsewhere: true, // ลูกค้าไปเที่ยวมาได้
    },
    // ขั้นตอน 2: โต๊ะว่าง
    tableReady: {
      notification: 'โต๊ะของคุณพร้อมแล้ว กรุณามาภายใน 5 นาที',
      gracePeriod: 5, // ให้เวลา 5 นาทีมาก่อนยกให้คนถัดไป
    },
    // ขั้นตอน 3: นั่งโต๊ะ
    seating: {
      tableAssignment: 'auto', // auto | manual
      tableTypes: ['2-seat', '4-seat', '6-seat', 'private-room'],
      matchPartySize: true, // จับคู่ขนาดกลุ่มกับโต๊ะ
    },
  },

  // จัดการโต๊ะ
  tableManagement: {
    tables: [
      { id: 'T01', seats: 2, status: 'occupied', estimatedFree: '12:30' },
      { id: 'T02', seats: 4, status: 'available' },
      { id: 'T03', seats: 6, status: 'cleaning', estimatedReady: '12:15' },
    ],
    turnoverRate: 45, // นาทีต่อโต๊ก (เฉลี่ย)
  },

  // รอบอาหาร (Multiple seatings)
  seatings: {
    lunch: { start: '11:00', end: '14:00', slots: ['11:00', '12:00', '13:00'] },
    dinner: { start: '17:00', end: '22:00', slots: ['17:00', '18:00', '19:00', '20:00'] },
    // ลูกค้าจองรอบได้
  },
};

// ตัวอย่างการทำงาน
const restaurantFlow = await createRestaurantQueue({
  customerName: 'คุณสมชาย',
  partySize: 4,
  preferredTime: '12:00',
  canWait: true,
});

{
  queueNumber: 'R015',
  partySize: 4,
  estimatedWait: 20,
  tableAssigned: 'T05 (4 seats)',
  status: 'waiting-for-table',
  canWaitElsewhere: true,
  notification: 'จะแจ้งเตือนเมื่อโต๊ะพร้อม คุณไปเดินเล่นได้',
}
```

**เหตุผลทางเทคนิค**: Restaurant Logic ผสมระหว่าง Queue + Table Management ลูกค้าไม่ต้องยืนรอหน้าร้าน ไปเที่ยวมาได้ ระบบแจ้งเมื่อโต๊ะพร้อม ประสบการณ์ดีกว่ารอเป็นฝูงชนหน้าร้าน

## 2. Logic สำหรับโรงพยาบาล (Hospital Logic)

```typescript
// โครงสร้าง Workflow โรงพยาบาลแบบซับซ้อน
const hospitalLogic = {
  // ประเภทผู้ป่วย
  patientTypes: {
    opd: { // ผู้ป่วยนอก
      flow: ['register', 'vitals', 'doctor', 'pharmacy', 'payment'],
      estimatedTotalTime: 60,
    },
    ipd: { // ผู้ป่วยใน (Admit)
      flow: ['emergency', 'admission', 'room', 'treatment'],
      estimatedTotalTime: 180,
    },
    emergency: { // ห้องฉุกเฉิน
      flow: ['triage', 'emergency-doctor', 'treatment', 'discharge-or-admit'],
      priority: 'absolute', // สูงสุดเสมอ
      estimatedTotalTime: 30,
    },
    followUp: { // นัดติดตามอาการ
      flow: ['register', 'doctor', 'payment'],
      estimatedTotalTime: 30,
    },
  },

  // ระบบ Triage (จัดระดับความเร่งด่วน)
  triage: {
    levels: {
      resuscitation: { color: 'red', waitTime: 0, description: 'หยุดหายใจ/หัวใจหยุด' },
      emergency: { color: 'orange', waitTime: 10, description: 'อาการโคม่า' },
      urgent: { color: 'yellow', waitTime: 30, description: 'เจ็บป่วดมาก' },
      lessUrgent: { color: 'green', waitTime: 60, description: 'เจ็บแต่ไม่รุนแรง' },
      nonUrgent: { color: 'blue', waitTime: 120, description: 'ตรวจทั่วไป' },
    },
    assessment: {
      symptoms: ['chest-pain', 'breathing', 'consciousness', 'bleeding'],
      vitals: ['bp', 'pulse', 'temp', 'oxygen'],
    },
  },

  // การส่งต่อระหว่างแผนก (Referral)
  referral: {
    // หมอทั่วไปส่งต่อหมอเฉพาะทาง
    internal: {
      from: 'general-medicine',
      to: 'cardiology',
      reason: 'ผล ECG ผิดปกติ',
      priority: 'urgent',
      autoQueue: true, // สร้างคิวให้อัตโนมัติ
    },
    // ส่งต่อโรงพยาบาลอื่น
    external: {
      to: 'hospital-b',
      reason: 'ต้องการ CT-Scan ที่ไม่มีในเครื่อง',
      document: 'auto-generate',
    },
  },

  // นัดหมายล่วงหน้า (Appointment)
  appointment: {
    book: { doctor: 'Dr.Smith', date: '2024-01-25', time: '10:00' },
    checkIn: { arriveEarly: 15 }, // มาก่อน 15 นาที
    fastTrack: true, // คิวนัดได้สิทธิ์ก่อนคิว Walk-in
  },
};

// ตัวอย่างการทำงาน
const hospitalFlow = await createHospitalQueue({
  patientName: 'คุณสมชาย',
  symptoms: ['chest-pain', 'shortness-of-breath'],
  isEmergency: false,
  hasAppointment: false,
});

{
  patientId: 'P20240115-015',
  triageLevel: 'urgent', // ระดับเหลือง
  workflow: ['register', 'vitals', 'doctor', 'pharmacy', 'payment'],
  currentStep: 'register',
  estimatedTotalTime: 45,
  alerts: ['อาการเจ็บหน้าอก ให้ Priority สูงกว่าปกติ'],
}
```

**เหตุผลทางเทคนิค**: Hospital Logic รองรับความซับซ้อนของการรักษา พิว Triage แยกฉุกเฉินกับทั่วไป, Multi-step Workflow, Referral ระหว่างแผนก และนัดหมาย ทำให้ผู้ป่วยได้รับการดูแลตามความเร่งด่วนที่ถูกต้อง

## 3. Logic สำหรับธนาคาร (Banking Logic)

```typescript
// โครงสร้าง Queue ธนาคาร
const bankingLogic = {
  // ประเภทบริการ
  services: {
    deposit: { counters: ['T01-T03'], avgTime: 5, maxAmount: 1000000 },
    withdraw: { counters: ['T01-T03'], avgTime: 5, maxAmount: 200000 },
    newAccount: { counters: ['N01-N02'], avgTime: 20, requiresId: true },
    loan: { counters: ['L01'], avgTime: 45, requiresAppointment: true },
    forex: { counters: ['F01'], avgTime: 10, requiresPassport: true },
    priority: { counters: ['P01'], customers: ['vip', 'elderly', 'disabled'] },
  },

  // นัดหมาย (Appointment)
  appointment: {
    services: ['loan', 'mortgage', 'investment'],
    slots: '30-minutes',
    reminder: '24-hours-before',
    checkIn: { gracePeriod: 10 }, // ให้สายได้ 10 นาที
  },

  // เอกสารที่ต้องเตรียม
  documentCheck: {
    newAccount: ['id-card', 'house-registration', 'initial-deposit'],
    loan: ['id-card', 'salary-slip', 'bank-statement'],
    // แจ้งลูกค้าก่อนมา
  },

  // ระบบ Priority
  priorityCustomers: {
    vip: { criteria: 'balance > 1M', queue: 'front' },
    elderly: { criteria: 'age > 60', queue: 'front' },
    disabled: { criteria: 'disability-card', queue: 'front' },
    pregnant: { criteria: 'visual-indicator', queue: 'front' },
  },
};
```

## 4. Logic สำหรับร้านค้าปลีก (Retail Logic)

```typescript
// โครงสร้าง Queue ร้านค้า
const retailLogic = {
  // บริการหลากหลาย
  services: {
    checkout: { counters: ['C01-C05'], avgTime: 3 },
    return: { counters: ['R01'], avgTime: 10, requiresReceipt: true },
    exchange: { counters: ['R01'], avgTime: 8 },
    fittingRoom: { rooms: 8, maxItems: 6, timeLimit: 15 },
    customerService: { counters: ['CS01'], avgTime: 15 },
    giftWrap: { counters: ['GW01'], avgTime: 5 },
  },

  // โปรโมชั่นช่วงเวลา
  flashSale: {
    trigger: 'queue > 20',
    action: 'open-temp-counters',
    duration: '1-hour',
  },

  // สถานะสินค้า
  inventoryCheck: {
    available: 'แจ้งเคาน์เตอร์ไหนมีสินค้านี้',
    unavailable: 'แนะนำสินค้าทดแทน',
  },
};
```

## 5. ระบบ Config แบบ Dynamic

```typescript
// ปรับ Logic ตามธุรกิจโดยไม่ต้องแก้โค้ด
const businessConfig = {
  businessType: 'restaurant', // restaurant | hospital | bank | retail | custom

  // โหลด Config ตามประเภท
  loadConfig: async (type) => {
    const configs = {
      restaurant: restaurantLogic,
      hospital: hospitalLogic,
      bank: bankingLogic,
      retail: retailLogic,
    };
    return configs[type] || customLogic;
  },

  // ปรับ Custom Fields
  customFields: [
    { name: 'partySize', type: 'number', for: 'restaurant' },
    { name: 'symptoms', type: 'text', for: 'hospital' },
    { name: 'accountType', type: 'select', for: 'bank' },
  ],

  // ปรับ Workflow Steps
  customWorkflow: [
    { step: 1, name: 'Check-in', action: 'create-ticket' },
    { step: 2, name: 'Waiting', action: 'wait-notification' },
    { step: 3, name: 'Service', action: 'call-to-counter' },
    { step: 4, name: 'Complete', action: 'mark-done' },
  ],
};

// ตัวอย่าง: สลับธุรกิจ
await switchBusinessType('hospital');
// ระบบจะโหลด Hospital Logic ทั้งหมด ปรับ UI, Workflow, Fields ให้อัตโนมัติ
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้าน Custom Business Logic:

> "ระบบ PocketQ รองรับ **หลายประเภทธุรกิจ** โดยสลับ Logic ได้ตามต้องการ:
>
> **ร้านอาหาร**: ผสม Queue + Table Management ลูกค้ารอคิวเสร็จ ระบบจัดโต๊ะให้ ไปเดินเล่นรอได้
>
> **โรงพยาบาล**: รองรับ Triage (แยกฉุกเฉิน), Multi-step Workflow (หลายแผนก), Referral (ส่งต่อ), นัดหมาย
>
> **ธนาคาร**: Priority สำหรับ VIP/ผู้สูงอายุ/คนพิการ, แยกเคาน์เตอร์ตามบริการ, นัดหมายสำหรับธุรกิจซับซ้อน
>
> **การตั้งค่า**: สามารถสลับธุรกิจได้ผ่านคำสั่ง เช่น **'เปลี่ยนเป็นโหมดร้านอาหาร'** หรือปรับ Custom Fields, Workflow Steps ได้ตามต้องการ"
