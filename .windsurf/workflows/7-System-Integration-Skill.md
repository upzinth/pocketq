---
description: System Integration Skill - เชื่อม API ทุกส่วน sync ข้อมูล real-time ทำงานกับ hardware + software
---

# ⚙️ System Integration Skill

สกิลสำหรับเชื่อมต่อระบบต่างๆ ให้ทำงานร่วมกันอย่างลื่นไหล

## 1. เชื่อม API ทุกส่วน (API Integration)

```typescript
// โครงสร้างการเชื่อมต่อ API
const integrations = {
  // Ticket Kiosk API
  ticketAPI: {
    endpoint: 'https://api.pocketq.io/v1/tickets',
    methods: ['create', 'get', 'update', 'delete'],
    auth: 'Bearer Token',
    webhooks: ['onCreated', 'onCalled', 'onCompleted'],
  },

  // Display API
  displayAPI: {
    endpoint: 'wss://display.pocketq.io/ws',
    type: 'websocket',
    events: ['queueUpdate', 'callTicket', 'showMessage'],
  },

  // LINE Notify API
  lineAPI: {
    endpoint: 'https://api.line.me/v2/bot/message/push',
    auth: 'Channel Access Token',
    features: ['push', 'flex-message', 'rich-menu'],
  },

  // SMS Gateway
  smsAPI: {
    provider: 'twilio', // หรือ provider อื่น
    endpoint: 'https://api.twilio.com/2010-04-01/Accounts/{sid}/Messages.json',
  },

  // ระบบภายในองค์กร (เช่น HIS โรงพยาบาล)
  hisAPI: {
    endpoint: 'https://his.hospital.go.th/api/v1',
    auth: 'API Key',
    sync: ['patients', 'appointments', 'doctors'],
  },
};

// ตัวอย่างการเรียก API
const ticket = await apiCall({
  service: 'ticketAPI',
  method: 'POST',
  endpoint: '/tickets',
  data: {
    customerName: 'คุณสมชาย',
    serviceType: 'ตรวจทั่วไป',
    priority: 'normal',
  },
});
```

**เหตุผลทางเทคนิค**: API Integration ทำให้ระบบย่อยต่างๆ (Kiosk, Display, LINE) ทำงานร่วมกันได้ ไม่ใช่ Silo แยกกัน ข้อมูลไหลเวียนอัตโนมัติ

## 2. Sync ข้อมูล Real-Time (Real-Time Synchronization)

```typescript
// WebSocket สำหรับข้อมูล Real-time
const realtimeSync = {
  // Server ส่งข้อมูลไปยังทุก Client
  broadcast: (event, data) => {
    websocketServer.clients.forEach((client) => {
      client.send(JSON.stringify({ event, data, timestamp: Date.now() }));
    });
  },

  // Events ที่ต้อง sync ทันที
  events: {
    'ticket:created': { priority: 'high', persist: true },
    'ticket:called': { priority: 'high', persist: true },
    'ticket:completed': { priority: 'medium', persist: true },
    'counter:opened': { priority: 'medium', persist: false },
    'counter:closed': { priority: 'medium', persist: false },
    'staff:login': { priority: 'low', persist: false },
  },
};

// ตัวอย่างการ Sync
await realtimeSync.broadcast('ticket:called', {
  ticketNumber: 'A015',
  counter: 'C1',
  counterName: 'เคาน์เตอร์ 1',
  calledAt: '2024-01-15T10:15:00Z',
});

// Client ทุกอันจะได้รับข้อมูลทันที:
// - จอแสดงผล อัพเดตหมายเลข
// - แอปลูกค้า แจ้งเตือน
// - Dashboard แอดมิน อัพเดตสถิติ
```

**เหตุผลทางเทคนิค**: Real-time sync ผ่าน WebSocket ทำให้ทุกอุปกรณ์เห็นข้อมูลเดียวกันเสมอ ไม่มีคิวซ้ำ ไม่มีคิวหาย ลูกค้าได้รับแจ้งเตือนทันทีที่ถึงคิว

## 3. ทำงานกับ Hardware (Hardware Integration)

```typescript
// เชื่อมต่ออุปกรณ์ Hardware
const hardware = {
  // เครื่องกดบัตรคิว (Kiosk)
  ticketPrinter: {
    type: 'thermal-printer',
    connection: 'usb',
    driver: 'escpos',
    template: {
      header: 'PocketQ Ticket',
      ticketNumber: '{number}',
      qrCode: '{qr}',
      footer: 'ขอบคุณที่ใช้บริการ',
    },
  },

  // จอแสดงผล (Digital Signage)
  displayScreen: {
    type: 'android-tv',
    connection: 'wifi',
    protocol: 'websocket',
    resolution: '1920x1080',
    orientation: 'landscape',
  },

  // ลำโพงเรียกคิว
  audioSystem: {
    type: 'pa-system',
    connection: 'audio-jack',
    ttsEngine: 'google-cloud-tts',
    volume: { min: 20, max: 100, current: 70 },
  },

  // Scanner อ่านบัตรคิว
  qrScanner: {
    type: 'usb-scanner',
    mode: 'keyboard-emulation',
    trigger: 'auto',
  },
};

// ตัวอย่างการสั่งพิมพ์บัตร
await printTicket({
  printer: 'ticketPrinter-01',
  data: {
    ticketNumber: 'A015',
    serviceType: 'ตรวจทั่วไป',
    queuePosition: 5,
    estimatedWait: 12,
    qrCode: 'https://pq.re/q/A015',
  },
});
```

**เหตุผลทางเทคนิค**: Hardware integration ช่วยให้ระบบ Queue ไม่ใช่แค่ Software แต่เป็นระบบครบวงจร ลูกค้าได้บัตรจริง มีจอดู มีเสียงเรียก

## 4. การ Backup และ Failover (System Resilience)

```typescript
// ระบบสำรองเมื่อมีปัญหา
const failover = {
  // หากเซิร์ฟเวอร์หลักล่ม
  primaryDown: async () => {
    // 1. สลับไปเซิร์ฟเวอร์สำรอง
    await switchToBackupServer();

    // 2. โหลดข้อมูลล่าสุดจาก Database
    await syncFromDatabase();

    // 3. แจ้ง Admin
    await notifyAdmin('Server switched to backup');

    // 4. ทำงานแบบ Offline Mode (ถ้าจำเป็น)
    await enableOfflineMode();
  },

  // Offline Mode - ทำงานได้แม้ไม่มีเน็ต
  offlineMode: {
    features: ['createTicket', 'callTicket', 'basicDisplay'],
    sync: 'when-back-online', // sync ข้อมูลเมื่อกลับมาออนไลน์
  },

  // Data Redundancy
  backup: {
    interval: '5-minutes',
    storage: ['local', 'cloud-s3', 'cloud-gcs'],
    retention: '30-days',
  },
};
```

**เหตุผลทางเทคนิค**: Failover system สำคัญมากสำหรับธุรกิจที่ต้องทำงานต่อเนื่อง (เช่น โรงพยาบาล) หากเน็ตล่มหรือเซิร์ฟเวอร์มีปัญหา ระบบยังทำงานได้ ไม่สร้างความวุ่นวาย

## 5. การ Monitor ระบบ (System Monitoring)

```typescript
// ตรวจสอบสถานะระบบ
const healthCheck = await checkSystemHealth();

{
  status: 'healthy', // healthy | warning | critical
  components: {
    database: { status: 'up', latency: '12ms' },
    api: { status: 'up', responseTime: '45ms' },
    websocket: { status: 'up', connections: 42 },
    ticketPrinter: { status: 'up', paperLevel: '85%' },
    displayScreen: { status: 'up', lastPing: '2s ago' },
    lineAPI: { status: 'up', rateLimit: 'ok' },
  },
  issues: [],
  lastCheck: '2024-01-15T10:15:00Z',
}

// หากพบปัญหา
const alert = await sendSystemAlert({
  level: 'warning',
  component: 'ticketPrinter',
  issue: 'paper-low',
  message: 'เครื่องพิมพ์บัตรเคาน์เตอร์ 1 กระดาษเหลือน้อย (15%)',
  suggestedAction: 'เติมกระดาษภายใน 30 นาที',
});
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้าน System Integration:

> "ระบบ PocketQ ใช้ **WebSocket** สำหรับส่งข้อมูล Real-time ทำให้ทุกอุปกรณ์เห็นข้อมูลตรงกัน ไม่มีดีเลย์"
>
> "**การเชื่อมต่อ**: 
> - **Kiosk**: USB Thermal Printer พิมพ์บัตรทันที
> - **Display**: Android TV ผ่าน WiFi + WebSocket
> - **LINE**: REST API แจ้งเตือนลูกค้า
> - **HIS โรงพยาบาล**: REST API ดึงข้อมูลคนไข้"
>
> "**ระบบ Failover**: หากเซิร์ฟเวอร์หลักมีปัญหา จะสลับไปเซิร์ฟเวอร์สำรองอัตโนมัติภายใน 10 วินาที และยังมี **Offline Mode** ทำงานได้แม้ไม่มีเน็ต"
