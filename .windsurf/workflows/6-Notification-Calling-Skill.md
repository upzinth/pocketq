---
description: Notification & Calling Skill - แจ้งเตือนผ่าน LINE / SMS / App เรียกคิวแบบ smart แจ้งล่วงหน้าก่อนถึงคิว
---

# 🔔 Notification & Calling Skill

สกิลสำหรับแจ้งเตือนลูกค้าและเรียกคิวผ่านหลายช่องทาง

## 1. แจ้งเตือนผ่าน LINE / SMS / App (Multi-Channel Notifications)

```typescript
// ส่งการแจ้งเตือนหลายช่องทาง
const notification = await sendNotification({
  ticketNumber: 'A015',
  customerPhone: '0812345678',
  channels: ['line', 'sms', 'app'], // ส่งทุกช่องทางที่ลูกค้าลงทะเบียน
  event: 'queue-called', // ประเภทเหตุการณ์
  data: {
    counter: 'C1',
    counterName: 'เคาน์เตอร์ 1',
    estimatedTime: '2 นาที',
  },
});

// ตัวอย่างข้อความ LINE
{
  channel: 'line',
  message: {
    type: 'flex',
    altText: 'เชิญหมายเลข A015 ที่เคาน์เตอร์ 1',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: 'ถึงคิวคุณแล้ว!', weight: 'bold', color: '#1DB446' },
          { type: 'text', text: 'หมายเลข: A015', size: 'xl', weight: 'bold' },
          { type: 'text', text: 'เคาน์เตอร์: 1 (ชั้น 1)' },
          { type: 'text', text: 'กรุณามาภายใน 2 นาที', color: '#888888' },
        ],
      },
    },
  },
}

// ตัวอย่าง SMS
{
  channel: 'sms',
  message: '[PocketQ] เชิญ A015 ที่เคาน์เตอร์ 1 ภายใน 2 นาที หากพลาดคิวกด: https://pq.re/q/A015',
}
```

**เหตุผลทางเทคนิค**: Multi-channel notifications เพิ่มโอกาสที่ลูกค้าจะเห็นการแจ้งเตือน ไม่พลาดคิวเพราะแอปปิดอยู่ LINE มีอัตราการเปิดสูงกว่า SMS ส่วน SMS ใช้ได้ทุกโทรศัพท์

## 2. เรียกคิวแบบ Smart (Smart Calling)

```typescript
// เรียกคิวอัจฉริยะ
const smartCall = await smartCallQueue({
  ticketNumber: 'A015',
  strategy: 'progressive', // progressive | immediate | scheduled
});

// Progressive Calling (แจ้งล่วงหน้า)
{
  stages: [
    {
      stage: 'pre-call',
      trigger: '3-customers-ahead', // อีก 3 คนถึงคิว
      action: 'send-notification',
      message: 'อีกประมาณ 10 นาทีถึงคิวคุณ (A015) กรุณาเตรียมตัว',
    },
    {
      stage: 'ready-call',
      trigger: '1-customer-ahead',
      action: 'send-notification',
      message: 'อีก 1 คิวถึงคุณแล้ว กรุณามาที่เคาน์เตอร์ 1',
    },
    {
      stage: 'now-call',
      trigger: 'current',
      action: 'call-display-audio',
      display: 'A015 → เคาน์เตอร์ 1',
      audio: 'เชิญหมายเลข A015 ที่เคาน์เตอร์ 1',
      notifications: ['line', 'sms', 'app'],
    },
    {
      stage: 'missed-call',
      trigger: '2-minutes-no-show',
      action: 'requeue',
      newPosition: 'next-3', // ย้ายไปอีก 3 คิว
      notification: 'คิว A015 ถูกเลื่อนไปอีก 3 คิว เนื่องจากไม่มา',
    },
  ],
}
```

**เหตุผลทางเทคนิค**: Progressive calling แจ้งล่วงหน้าเป็นระยะ ไม่ใช่เรียกทีเดียวตอนถึงคิว ลดปัญหาลูกค้าไม่อยู่ พลาดคิว หรือวิ่งมาไม่ทัน

## 3. แจ้งล่วงหน้าก่อนถึงคิว (Pre-Queue Alerts)

```typescript
// ตั้งค่าการแจ้งเตือนล่วงหน้า
const preAlert = await setupPreQueueAlerts({
  ticketNumber: 'A015',
  alerts: [
    { trigger: 'queue-position-5', message: 'อีก 5 คิวถึงคุณแล้ว' },
    { trigger: 'queue-position-3', message: 'อีก 3 คิว กรุณาเตรียมตัว' },
    { trigger: 'queue-position-1', message: 'อีก 1 คิว กรุณามาที่เคาน์เตอร์' },
    { trigger: 'time-5min', message: 'อีก 5 นาทีถึงคิวคุณ' },
  ],
});

// หรือให้ลูกค้ากำหนดเอง
const customAlert = await setupCustomAlert({
  ticketNumber: 'A015',
  condition: 'when-5-minutes-left',
  action: 'send-line-notification',
  customMessage: 'ใกล้ถึงคิวแล้ว อย่าลืมมานะ!',
});
```

**เหตุผลทางเทคนิค**: Pre-queue alerts ให้ลูกค้าวางแผนเวลาได้ ไม่ต้องยืนรอตึกตึก เช่น ได้แจ้งว่าอีก 15 นาที ลูกค้าอาจไปซื้อกาแฟ หรือทำธุระสั้นๆ ได้

## 4. จอแสดงผลและเสียงเรียก (Display & Audio Integration)

```typescript
// ควบคุมจอแสดงผล
const display = await updateDisplay({
  screenId: 'main-hall-01',
  layout: 'split', // split | full | ticker
  content: {
    nowServing: [
      { ticket: 'A015', counter: 'C1', status: 'calling' },
      { ticket: 'A014', counter: 'C2', status: 'serving' },
    ],
    waiting: ['A016', 'A017', 'A018', 'A019', 'A020'],
    upcoming: ['VIP001', 'VIP002'], // แสดง VIP แยกสี
  },
});

// ควบคุมเสียงเรียก
const audio = await playAudio({
  type: 'call-ticket',
  ticketNumber: 'A015',
  counter: 'C1',
  voice: 'th-female', // th-female | th-male | en-female
  volume: 80,
  repeat: 2, // พูด 2 ครั้ง
  priority: 'high', // ข้ามคิวเสียงอื่น
});

// ข้อความที่อ่าน: "เชิญหมายเลข A015 ที่เคาน์เตอร์ 1 ค่ะ"
```

**เหตุผลทางเทคนิค**: จอแสดงผล + เสียงเรียก ทำงานคู่กัน จอเห็นภาพรวม เสียงเรียกเฉพาะคนที่ถึงคิว ลูกค้าไม่ต้องจ้องจอตลอดเวลา

## 5. การจัดการคิวที่พลาด (Missed Queue Handling)

```typescript
// เมื่อลูกค้าไม่มาตามคิว
const missed = await handleMissedQueue({
  ticketNumber: 'A015',
  noShowDuration: 3, // นาที (รอ 3 นาที)
  policy: 'requeue', // requeue | cancel | extend
});

{
  detected: {
    at: '10:18',
    ticket: 'A015',
    calledAt: '10:15',
    noShowDuration: 3,
  },
  action: {
    type: 'requeue',
    newTicket: 'A015-R',
    newPosition: 3, // ย้ายไปอีก 3 คิว
    reason: 'ลูกค้าไม่มา',
  },
  notifications: [
    { channel: 'line', status: 'sent', message: 'คิว A015 ถูกเลื่อนไปอีก 3 คิว กรุณามาก่อนเวลา' },
  ],
  nextCall: '10:35', // คาดการณ์ว่าจะเรียกอีกทีตอนไหน
}
```

**เหตุผลทางเทคนิค**: Missed queue policy ที่ยืดหยุ่น ไม่ยกเลิกทันที ให้โอกาสลูกค้ากลับมา แต่ไม่ให้กระทบคนอื่นมาก (ย้ายไป 3 คิว)

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้านการแจ้งเตือน:

> "ระบบตั้งค่าการแจ้งเตือน **A015** แบบ **Progressive** แล้ว:
> - **อีก 3 คิว**: แจ้ง LINE ว่า 'ใกล้ถึงคิวแล้ว'
> - **อีก 1 คิว**: แจ้งให้มาที่เคาน์เตอร์
> - **ถึงคิว**: เรียกผ่านจอ + เสียง + แจ้งทุกช่องทาง"
>
> "**หากลูกค้าไม่มาใน 3 นาที**: คิวจะถูกเลื่อนไปอีก 3 คิวโดยอัตโนมัติ และแจ้ง LINE ให้ทราบ"
>
> "**การตั้งค่าจอแสดงผล**: แบ่งเป็น 3 ส่วน - กำลังเรียก (สีเขียว) | กำลังรอ (สีขาว) | VIP (สีทอง)"
