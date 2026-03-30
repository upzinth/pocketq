---
description: Ticket & Customer Interaction Skill - แนะนำประเภทบริการ auto-select queue type รองรับ multi-language
---

# 🧾 Ticket & Customer Interaction Skill

สกิลสำหรับโต้ตอบกับลูกค้า แนะนำบริการ และช่วยเลือกคิวที่เหมาะสม

## 1. แนะนำประเภทบริการ (Service Recommendation)

```typescript
// วิเคราะห์ความต้องการและแนะนำบริการ
const recommendation = await recommendService({
  customerInput: 'อยากตรวจสุขภาพ แต่ไม่รู้ว่าตรวจอะไรดี',
  language: 'th',
});

{
  recommendedServices: [
    {
      name: 'ตรวจสุขภาพทั่วไป',
      description: 'เหมาะสำหรับคนที่ไม่มีอาการเฉพาะ ตรวจครอบจักรวาล',
      estimatedTime: 30,
      price: '500 บาท',
      whyRecommended: 'ตรงกับความต้องการ "ตรวจสุขภาพ" ที่สุด',
    },
    {
      name: 'ตรวจเลือด',
      description: 'เช็คค่าเลือดครบ 15 รายการ',
      estimatedTime: 20,
      price: '300 บาท',
      whyRecommended: 'หากต้องการข้อมูลละเอียดเรื่องสุขภาพ',
    },
  ],
  questions: [
    'คุณมีอาการไม่สบายตัวอยู่ไหม? (เช่น ปวดหัว, คลื่นไส้)',
    'หรือต้องการตรวจเช็คปกติเฉยๆ?',
  ],
  nextAction: 'รอลูกค้าตอบคำถามเพิ่ม แล้วแนะนำบริการที่แม่นยำขึ้น',
}
```

**เหตุผลทางเทคนิค**: Service Recommendation ใช้ Natural Language Processing เข้าใจความต้องการที่ไม่ชัดเจน เช่น "ตรวจสุขภาพ" อาจหมายถึงหลายอย่าง ระบบถามคำถามต่อเพื่อแนะนำให้ตรง

## 2. Auto-Select Queue Type (อัจฉริยะเลือกคิวให้)

```typescript
// ลูกค้าพิมพ์/พูด → AI เลือกคิวให้เลย
const autoSelect = await autoSelectQueue({
  customerInput: 'ฉันปวดหัวมาก คลื่นไส้ อยากเจอหมอ',
  language: 'th',
});

{
  understanding: {
    symptoms: ['headache', 'nausea'],
    severity: 'medium', // วิเคราะห์ว่าอาการปานกลาง
    urgency: 'should-see-doctor-soon',
  },
  selectedQueue: {
    serviceType: 'ตรวจทั่วไป',
    priority: 'normal', // ไม่ใช่ฉุกเฉิน แต่ควรเห็นหมอเร็ว
    counter: 'C-General',
    estimatedWait: 12,
    ticketNumber: 'G042',
  },
  explanation: 'จากอาการปวดหัว + คลื่นไส้ ระบบแนะนำให้พบแพทย์ทั่วไป ไม่ใช่ฉุกเฉินแต่ควรรีบตรวจ',
  suggestions: [
    'หากอาการแย่ลง (เช่น อาเจียนรุนแรง) แจ้งพนักงานเพื่อยกระดับเป็น Urgent',
    'ขณะรอ ควรนั่งพักที่ห้องรอ ไม่ควรเดินไปไหนมาก',
  ],
}
```

**เหตุผลทางเทคนิค**: Auto-select ใช้ Intent Classification จัดประเภทอาการ/ความต้องการอัตโนมัติ ลูกค้าไม่ต้องงงกับเมนูหลายตัวเลือก พูดธรรมชาติแล้ว AI จัดการให้

## 3. รองรับ Multi-Language (หลายภาษา)

```typescript
// รองรับ 2 ภาษา (ขยายได้มากกว่านี้)
const languages = {
  th: {
    greeting: 'สวัสดีค่ะ/ครับ ยินดีต้อนรับสู่ PocketQ',
    askService: 'คุณต้องการใช้บริการอะไรคะ?',
    ticketCreated: 'บัตรคิวของคุณคือ {ticketNumber} รอประมาณ {waitTime} นาที',
    directions: 'กรุณารอที่ {location}',
  },
  en: {
    greeting: 'Hello! Welcome to PocketQ',
    askService: 'What service do you need?',
    ticketCreated: 'Your ticket number is {ticketNumber}. Estimated wait: {waitTime} minutes',
    directions: 'Please wait at {location}',
  },
};

// ตรวจจับภาษาอัตโนมัติ
const detectLanguage = await detectLanguage('I want to see a doctor'); // 'en'
const detectLanguage2 = await detectLanguage('อยากพบแพทย์ค่ะ'); // 'th'

// ตอบกลับตามภาษาที่ลูกค้าใช้
const response = await respondInLanguage({
  message: 'ticketCreated',
  ticketNumber: 'A015',
  waitTime: 12,
  language: 'en',
});
// "Your ticket number is A015. Estimated wait: 12 minutes"
```

**เหตุผลทางเทคนิค**: Multi-language support รองรับลูกค้าต่างชาติหรือคนไทยที่สะดวกใช้ภาษาอังกฤษ ตรวจจับภาษาอัตโนมัติ ไม่ต้องให้ลูกค้าเลือกเอง

## 4. แชทบอทสนทนา (Conversational Interface)

```typescript
// โต้ตอบแบบสนทนาธรรมชาติ
const chat = await chatWithCustomer({
  sessionId: 'chat-001',
  message: 'มีคนเยอะไหมตอนนี้',
  history: [],
});

{
  reply: 'ตอนนี้มีคิวรออยู่ประมาณ 8 คน ใช้เวลารอเฉลี่ย 12 นาทีค่ะ ถือว่าไม่เยอะมาก',
  suggestedActions: [
    { label: 'ขอเข้าคิว', action: 'createQueue' },
    { label: 'ดูเวลาอื่น', action: 'showOtherTimes' },
    { label: 'สอบถามบริการ', action: 'askService' },
  ],
}

// ตัวอย่างบทสนทนาต่อเนื่อง
const chat2 = await chatWithCustomer({
  sessionId: 'chat-001',
  message: 'แล้วถ้าฉันมาบ่าย 3 โมงล่ะ',
  history: [
    { role: 'user', message: 'มีคนเยอะไหมตอนนี้' },
    { role: 'assistant', message: 'ตอนนี้มีคิวรอ...' },
  ],
});

{
  reply: 'ช่วง 15:00-16:00 โดยปกติคนจะน้อยกว่าตอนนี้ประมาณ 50% รอแค่ 5-8 นาทีค่ะ แนะนำให้มาช่วงบ่ายถ้าสะดวก',
  data: {
    currentWait: 12,
    predictedWaitAt15: 6,
    trend: 'better',
  },
}
```

**เหตุผลทางเทคนิค**: Conversational Interface ใช้ Context Memory จำบทสนทนาก่อนหน้า ทำให้สนทนาเป็นธรรมชาติ ไม่ต้องเริ่มใหม่ทุกครั้ง

## 5. คู่มือการใช้งานแบบ Interactive

```typescript
// สอนใช้งานระบบ
const guide = await provideInteractiveGuide({
  topic: 'how-to-queue',
  step: 1,
  language: 'th',
});

{
  title: 'วิธีขอคิว',
  steps: [
    { step: 1, text: 'บอก AI ว่าต้องการอะไร (เช่น "อยากตรวจสุขภาพ")', image: '/guide/step1.png' },
    { step: 2, text: 'AI จะถามคำถามเพิ่มเติมเพื่อแนะนำบริการที่เหมาะสม', image: '/guide/step2.png' },
    { step: 3, text: 'ยืนยันการเข้าคิว รับบัตรคิวและเวลารอ', image: '/guide/step3.png' },
  ],
  currentStep: 1,
  nextAction: 'กด "ถัดไป" เพื่อดูขั้นตอนต่อไป',
}
```

## 6. การตอบสนองที่แนะนำ

เมื่อผู้ใช้ขอให้ช่วยด้านลูกค้า:

> "จากที่คุณบอกว่า **'ปวดหัวมาก คลื่นไส้'** ระบบวิเคราะห์ว่าอาการอยู่ในระดับ **ปานกลาง** และแนะนำให้เข้าคิว **ตรวจทั่วไป** โดยอัตโนมัติ"
>
> "**บัตรคิวของคุณ**: **G042** รอประมาณ **12 นาที** กรุณารอที่ **ห้องรอคิวทั่วไป ชั้น 2**"
>
> "**คำแนะนำเพิ่มเติม**: 
> - หากอาการแย่ลง (เช่น อาเจียนรุนแรง) แจ้งพนักงานเพื่อยกระดับเป็น Urgent ได้ทันที
> - ขณะรอ ควรนั่งพัก ไม่ควรเดินมาก"
>
> "ต้องการให้แจ้งเตือนผ่าน **LINE** เมื่อใกล้ถึงคิวไหมคะ?"
