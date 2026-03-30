---
description: Admin Assistant Skill - สรุป daily report อัตโนมัติ แจ้งเตือนระบบผิดปกติ ตั้งค่า system ผ่าน chat ได้
---

# 🧑‍💼 Admin Assistant Skill

สกิลสำหรับช่วยผู้ดูแลระบบ (Admin) จัดการและตรวจสอบระบบ

## 1. สรุป Daily Report อัตโนมัติ (Automated Daily Reports)

```typescript
// สร้างรายงานประจำวัน
const dailyReport = await generateDailyReport({
  date: '2024-01-15',
  format: 'summary', // summary | detailed | executive
});

{
  date: '2024-01-15',
  overview: {
    totalCustomers: 156,
    totalServed: 148,
    noShows: 8, // ไม่มาตามคิว
    avgWaitTime: 12.5,
    avgServiceTime: 8.2,
    peakHour: '10:00-11:00',
    satisfaction: 4.3, // คะแนน 1-5
  },
  breakdown: {
    byService: {
      'ตรวจทั่วไป': { count: 80, avgWait: 15 },
      'ตรวจเลือด': { count: 30, avgWait: 8 },
      'ฉีดวัคซีน': { count: 20, avgWait: 5 },
    },
    byCounter: {
      'C1': { served: 35, avgServiceTime: 7.5, staff: 'พนักงาน A' },
      'C2': { served: 32, avgServiceTime: 8.2, staff: 'พนักงาน B' },
    },
  },
  issues: [
    { time: '10:15', issue: 'เคาน์เตอร์ E2 คิวสะสม', severity: 'medium', resolved: true },
    { time: '14:30', issue: 'Printer หมดกระดาษ', severity: 'low', resolved: true },
  ],
  highlights: [
    'พนักงาน A ทำลายสถิติรับลูกค้ามากที่สุด (35 คน)',
    'ช่วงบ่ายคิวลดลง 40% หลังเพิ่มเคาน์เตอร์',
    'ไม่มีลูกค้าร้องเรียนเรื่องรอนาน',
  ],
  recommendations: [
    'พรุ่งนี้วันเสาร์ คาดว่าคนเยอะ ควรเปิดเคาน์เตอร์สำรอง',
    'Printer เคาน์เตอร์ 3 กระดาษเหลือ 20% ควรเติมพรุ่งนี้เช้า',
  ],
}

// ส่งรายงานทาง LINE/Email
await sendReport({
  to: 'manager@company.com',
  format: 'pdf',
  schedule: 'daily-20:00', // ส่งทุกวัน 2 ทุ่ม
});
```

**เหตุผลทางเทคนิค**: Daily Report อัตโนมัติ ช่วย Admin ไม่ต้องมานั่งสรุปเอง ได้ข้อมูลครบทั้งสถิติ ปัญหา และคำแนะนำ ประหยัดเวลา Admin 30-60 นาทีต่อวัน

## 2. แจ้งเตือนระบบผิดปกติ (System Health Alerts)

```typescript
// ตรวจสอบและแจ้งเตือนปัญหา
const healthAlerts = await monitorSystemHealth({
  checkInterval: '5-minutes',
  alertChannels: ['line', 'email', 'dashboard'],
});

{
  alerts: [
    {
      level: 'critical',
      time: '10:15',
      component: 'Database',
      issue: 'Connection timeout',
      impact: 'ระบบอาจล่ม',
      autoAction: 'Switched to backup DB',
      notified: ['admin', 'tech-lead'],
    },
    {
      level: 'warning',
      time: '11:30',
      component: 'Ticket Printer C1',
      issue: 'Paper low (15%)',
      impact: 'อาจหมดกระดาษ',
      suggestedAction: 'เติมกระดาษภายใน 30 นาที',
      notified: ['staff-on-duty'],
    },
    {
      level: 'info',
      time: '09:00',
      component: 'LINE API',
      issue: 'Rate limit at 80%',
      impact: 'อาจส่งข้อความไม่ได้',
      suggestedAction: 'ตรวจสอบการใช้งาน',
      notified: ['admin'],
    },
  ],
  systemStatus: 'healthy', // healthy | warning | critical
  lastIncident: '2 hours ago',
}
```

**เหตุผลทางเทคนิค**: Proactive monitoring ตรวจจับปัญหาก่อนจะลุกลาม เช่น เตือนกระดาษใกล้หมดก่อนหมดจริง หรือเตือน Database ช้าก่อนล่ม แก้ไขทันเวลา

## 3. ตั้งค่าระบบผ่าน Chat (Chat-Based Configuration)

```typescript
// Admin สั่งงานผ่านแชทแทนการเข้าไปตั้งค่าเอง
const chatCommands = {
  // คำสั่ง: เปิด/ปิดเคาน์เตอร์
  'เปิดเคาน์เตอร์ 3': async () => {
    await openCounter('C3');
    return 'เปิดเคาน์เตอร์ 3 แล้ว พนักงานที่จะให้ทำ?';
  },

  // คำสั่ง: ยกระดับ Priority
  'ยกระดับ A015 เป็น VIP': async () => {
    await upgradePriority('A015', 'vip');
    return 'ยกระดับ A015 เป็น VIP แล้ว จะได้รับบริการก่อน';
  },

  // คำสั่ง: ดูสถานะ
  'สถานะระบบตอนนี้': async () => {
    const status = await getSystemStatus();
    return `ลูกค้ารอ: ${status.waiting} คน | เคาน์เตอร์เปิด: ${status.openCounters}/5 | สุขภาพระบบ: ${status.health}`;
  },

  // คำสั่ง: ปรับการตั้งค่า
  'ตั้งค่า เวลารอสูงสุด 20 นาที': async () => {
    await updateSettings('maxWaitTime', 20);
    return 'ตั้งค่าเวลารอสูงสุดเป็น 20 นาทีแล้ว จะแจ้งเตือนหากลูกค้ารอเกิน';
  },

  // คำสั่ง: ดูรายงานด่วน
  'รายงานวันนี้': async () => {
    const report = await getTodaySummary();
    return `วันนี้: ${report.customers} คน | รอเฉลี่ย: ${report.avgWait} นาที | พอใจ: ${report.satisfaction}/5`;
  },
};

// ตัวอย่างการใช้
await processChatCommand('admin-001', 'เปิดเคาน์เตอร์ 3');
// "เปิดเคาน์เตอร์ 3 แล้ว พนักงานที่จะให้ทำ?"

await processChatCommand('admin-001', 'พนักงาน C ทำ');
// "มอบหมายพนักงาน C ให้เคาน์เตอร์ 3 แล้ว"
```

**เหตุผลทางเทคนิค**: Chat-based configuration ให้ Admin ควบคุมระบบผ่านแชทธรรมดา ไม่ต้องเข้า Dashboard หรือแก้โค้ด สะดวก เร็ว และใช้ได้ทุกที่

## 4. จัดการ Staff และ Schedule

```typescript
// จัดการตารางพนักงาน
const staffManagement = {
  // ดูตารางวันนี้
  viewSchedule: async (date) => {
    return await getSchedule(date);
  },

  // สลับกะ
  swapShift: async (staff1, staff2, date) => {
    await swapStaffShift(staff1, staff2, date);
    return `สลับกะ ${staff1} กับ ${staff2} วันที่ ${date} แล้ว`;
  },

  // ลาฉุกเฉิน
  emergencyLeave: async (staffId, date) => {
    await markAbsent(staffId, date);
    // หาคนมาแทนอัตโนมัติ
    const replacement = await findReplacement(staffId, date);
    await assignReplacement(replacement, date);
    return `${staffId} ลาแล้ว มอบหมาย ${replacement} มาแทน`;
  },

  // ดูประสิทธิภาพพนักงาน
  viewPerformance: async (staffId, period) => {
    return await getStaffPerformance(staffId, period);
  },
};

// ตัวอย่างการใช้
await processChatCommand('admin-001', 'พนักงาน A ลาฉุกเฉินวันนี้');
// "พนักงาน A ลาแล้ว มอบหมายพนักงาน D (ว่าง) มาแทน"
```

## 5. สรุปรายงานระดับ Executive (Executive Summary)

```typescript
// รายงานสำหรับผู้บริหาร
const executiveReport = await generateExecutiveReport({
  period: 'monthly', // daily | weekly | monthly | quarterly
  focus: 'kpi', // เน้นตัวชี้วัดหลัก
});

{
  period: 'January 2024',
  kpis: {
    customerVolume: { value: 4500, change: '+12%', target: 4000, status: 'exceeded' },
    avgWaitTime: { value: 11, change: '-18%', target: 15, status: 'exceeded' },
    satisfaction: { value: 4.5, change: '+0.3', target: 4.0, status: 'exceeded' },
    staffEfficiency: { value: 92, change: '+5%', target: 85, status: 'exceeded' },
  },
  summary: 'เดือนนี้ดีกว่าเป้าหมายทุกตัวชี้วัด โดยเฉพาะเวลารอที่ลดลง 18%',
  topIssues: [
    'Printer ขัดข้อง 3 ครั้ง (ต้องหาเครื่องใหม่)',
    'ช่วงสุดสัปดาห์ยังรอนานกว่าเป้า',
  ],
  recommendations: [
    'ลงทุน Printer ใหม่ 2 เครื่อง',
    'เพิ่มพนักงานเสาร์-อาทิตย์ 1 คน',
    'ขยายพื้นที่รอคิว',
  ],
  financial: {
    revenue: '฿450,000',
    operationalCost: '฿120,000',
    net: '฿330,000',
  },
}
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้าน Admin:

> "**รายงานประจำวันที่ 15 มกราคม**:
> - ลูกค้าทั้งหมด: **156 คน** (เสร็จ 148, ไม่มา 8)
> - เวลารอเฉลี่ย: **12.5 นาที** (ดีกว่าเป้า 15 นาที)
> - คะแนนความพอใจ: **4.3/5**
> - ช่วง Peak: 10:00-11:00 น."
>
> "**ปัญหาวันนี้**: 
> - เคาน์เตอร์ E2 คิวสะสมตอน 10:15 (แก้ไขแล้วโดยย้ายคิวไป E3)
> - Printer หมดกระดาษตอน 14:30 (เติมแล้ว)"
>
> "**คำแนะนำสำหรับพรุ่งนี้**:
> - วันเสาร์คาดว่าคนเยอะ (180 คน) ควรเปิดเคาน์เตอร์สำรอง C6-C8
> - Printer เคาน์เตอร์ 3 กระดาษเหลือ 20% เติมเช้าวันพรุ่งนี้"
>
> "คุณสามารถสั่งงานผมผ่านแชทได้ เช่น **'เปิดเคาน์เตอร์ 3'** หรือ **'ยกระดับ A015 เป็น VIP'**"
