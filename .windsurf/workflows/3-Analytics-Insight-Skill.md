---
description: Analytics & Insight Skill - วิเคราะห์เวลารอเฉลี่ย หา bottleneck แนะนำเพิ่ม/ลดเคาน์เตอร์
---

# 📊 Analytics & Insight Skill

สกิลสำหรับวิเคราะห์ข้อมูลคิวและให้คำแนะนำเชิงลึกเพื่อปรับปรุงประสิทธิภาพ

## 1. วิเคราะห์เวลารอเฉลี่ย (Wait Time Analysis)

```typescript
// รายงานเวลารอ
const waitTimeReport = await analyzeWaitTime({
  period: 'today', // today | week | month
  groupBy: 'hour', // hour | service | counter
});

{
  summary: {
    averageWaitTime: 12.5, // นาที
    medianWaitTime: 10,    // นาที (ค่ากลาง)
    maxWaitTime: 45,       // นาที (เคสแย่ที่สุด)
    minWaitTime: 2,        // นาที (เคสเร็วที่สุด)
    totalCustomers: 156,
  },
  byHour: [
    { hour: '08:00', avgWait: 5, customers: 12 },
    { hour: '09:00', avgWait: 8, customers: 28 },
    { hour: '10:00', avgWait: 15, customers: 35 }, // Peak!
    { hour: '11:00', avgWait: 18, customers: 42 }, // Peak!
    { hour: '12:00', avgWait: 12, customers: 25 },
  ],
  byService: {
    'ตรวจทั่วไป': { avgWait: 15, count: 80 },
    'ตรวจเลือด': { avgWait: 8, count: 30 },
    'ฉีดวัคซีน': { avgWait: 5, count: 20 },
  },
}
```

**เหตุผลทางเทคนิค**: การวิเคราะห์เวลารอแบบละเอียด (รายชั่วโมง/บริการ) ช่วยเห็น Pattern ที่ชัดเจน เช่น 10-11 โมงคนจะเยอะเสมอ ทำให้วางแผนเพิ่มพนักงานได้ตรงจุด

## 2. หาจุดคอขวด (Bottleneck Detection)

```typescript
// ตรวจหาจุดติดขัด
const bottlenecks = await detectBottlenecks({
  threshold: 20, // นาที (ถ้ารอเกินนี้ = ปัญหา)
  timeRange: 'last-7-days',
});

{
  detected: [
    {
      location: 'เคาน์เตอร์จ่ายเงิน (E1-E3)',
      issue: 'จำนวนคิวสะสม',
      severity: 'high',
      avgWaitTime: 28,
      maxQueueLength: 15,
      frequency: 'daily', // เกิดทุกวัน
      peakHours: ['10:00', '11:00', '16:00'],
      rootCause: '2 เคาน์เตอร์ ไม่พอรองรับคนที่จบจากหมอ',
    },
    {
      location: 'ห้อง Lab',
      issue: 'เวลาทำงานนาน',
      severity: 'medium',
      avgServiceTime: 25, // ควรใช้ 15 นาที
      recommendedImprovement: 'เพิ่มเครื่องตรวจ หรือ แยกงาน urgent/Normal',
    },
  ],
  recommendations: [
    'เพิ่มเคาน์เตอร์จ่ายเงินเป็น 4 เคาน์เตอร์ ช่วง 10:00-12:00',
    'เปิด Lab เร็วขึ้น 30 นาที (07:30 แทน 08:00)',
  ],
}
```

**เหตุผลทางเทคนิค**: Bottleneck Detection ใช้สถิติหาจุดอ่อนของระบบ ไม่ใช่ดาวน์เอาะ แต่ใช้ข้อมูลจริง เช่น ถ้าจุดจ่ายเงินรอนานทุกวัน แสดงว่าเป็นปัญหาโครงสร้าง ไม่ใช่เหตุการณ์ชั่วคราว

## 3. แนะนำการเพิ่ม/ลดเคาน์เตอร์ (Counter Recommendation)

```typescript
// คำนวณจำนวนเคาน์เตอร์ที่เหมาะสม
const recommendation = await recommendCounterAllocation({
  targetWaitTime: 10, // เป้าหมาย: รอไม่เกิน 10 นาที
  period: 'next-week', // คาดการณ์สัปดาห์หน้า
});

{
  current: {
    register: 2,
    vitals: 2,
    doctor: 5,
    pharmacy: 2,
    payment: 2,
  },
  recommended: {
    register: 2,      // พอดี
    vitals: 3,        // +1 (ช่วงเช้าคิวต่อคิว)
    doctor: 5,        // พอดี
    pharmacy: 2,      // พอดี
    payment: 3,       // +1 (บ่ายคนจากหมอมาจ่ายเงินเยอะ)
  },
  schedule: [
    // แนะนำตามช่วงเวลา
    { time: '08:00-10:00', change: 'เพิ่ม vitals เป็น 3', reason: 'คนตรวจเช้าเยอะ' },
    { time: '10:00-12:00', change: 'เพิ่ม payment เป็น 3', reason: 'คนจบจากหมอมาจ่ายเงิน' },
    { time: '12:00-13:00', change: 'ลดทุกเคาน์เตอร์เหลือ 50%', reason: 'พักเที่ยง' },
    { time: '16:00-18:00', change: 'เพิ่ม doctor เป็น 6', reason: 'เลิกงานคนมาตรวจเยอะ' },
  ],
  expectedImprovement: {
    avgWaitTime: { from: 15, to: 8 }, // ลดจาก 15 เหลือ 8 นาที
    customerSatisfaction: { from: 3.8, to: 4.5 }, // คาดการณ์
  },
}
```

**เหตุผลทางเทคนิค**: การแนะนำจำนวนเคาน์เตอร์แบบ Dynamic ตามช่วงเวลา ช่วยให้ธุรกิจไม่ต้องจ้างพนักงานเยอะตลอดเวลา แต่จัดกำลังให้ตรงกับความต้องการจริง ประหยัดต้นทุนแรงงาน

## 4. วิเคราะห์ประสิทธิภาพพนักงาน (Staff Performance)

```typescript
// รายงานพนักงานแต่ละคน
const staffReport = await analyzeStaffPerformance({
  period: 'month',
  counterId: 'all',
});

{
  topPerformers: [
    { name: 'พยาบาลสมหญิง', avgServiceTime: 6, customers: 180, rating: 4.9 },
    { name: 'เภสัชกรสมชาย', avgServiceTime: 7, customers: 150, rating: 4.8 },
  ],
  needImprovement: [
    { name: 'เจ้าหน้าที่สมศรี', avgServiceTime: 18, customers: 60, rating: 3.5, issue: 'ช้ากว่าเฉลี่ย 2 เท่า' },
  ],
  insights: [
    'พยาบาลสมหญิงทำงานเร็วและลูกค้าพอใจ ควรให้เป็นตัวอย่าง/อบรมคนอื่น',
    'เจ้าหน้าที่สมศรีอาจต้องการการสนับสนุน หรือย้ายไปทำงานที่เหมาะกว่า',
  ],
}
```

## 5. รายงานแบบ Real-time Dashboard

```typescript
// ข้อมูลสำหรับแสดงบนหน้าจอภาพรวม
const dashboard = await getRealtimeAnalytics();

{
  currentStatus: {
    activeCustomers: 42,    // คนที่กำลังรอ/กำลังรับบริการ
    completedToday: 128,    // เสร็จแล้ววันนี้
    avgWaitNow: 11,         // เวลารอปัจจุบัน
    queueHealth: 'good',    // good | warning | critical
  },
  alerts: [
    { type: 'warning', message: 'เคาน์เตอร์จ่ายเงิน E2 คิวสะสม 12 คน', time: '10:15' },
    { type: 'info', message: 'ช่วงพีค 10:00-11:00 เริ่มแล้ว', time: '10:00' },
  ],
  predictions: {
    nextHourCustomers: 35,    // คาดการณ์คนจะมาอีก
    recommendedAction: 'เตรียมเปิดเคาน์เตอร์สำรอง',
  },
}
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยวิเคราะห์:

> "จากข้อมูล **7 วันที่ผ่านมา** พบว่าจุดคอขวดอยู่ที่ **เคาน์เตอร์จ่ายเงิน** โดยเฉพาะช่วง **10:00-11:00 น.** ที่ลูกค้ารอเฉลี่ย **28 นาที** ซึ่งเกินเป้าหมายที่ตั้งไว้ (10 นาที)"
>
> "**คำแนะนำ**: ควรเพิ่มเคาน์เตอร์จ่ายเงินเป็น **3 เคาน์เตอร์** ในช่วงเวลาดังกล่าว ซึ่งจะช่วยลดเวลารอเหลือ **8-10 นาที** และเพิ่มความพึงพอใจของลูกค้าจาก **3.8 เป็น 4.5 คะแนน**"
>
> "**ข้อมูลเชิงลึก**: สังเกตว่าปัญหานี้เกิด **ทุกวัน** ไม่ใช่เหตุการณ์ชั่วคราว แสดงว่าเป็นเรื่องโครงสร้างที่ต้องแก้ไข ไม่ใช่เรื่องพนักงานทำงานช้า"
