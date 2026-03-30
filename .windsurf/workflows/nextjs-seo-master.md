---
description: Next.js SEO Master Skill - สร้างเว็บไซต์ที่ SEO-Friendly ด้วย Next.js
---

# Next.js SEO Master Skill

เมื่อสร้างหน้าเว็บหรือคอมโพเนนต์ใด ๆ ใน Next.js ให้ปฏิบัติตามมาตรฐาน SEO ต่อไปนี้เสมอ

## 1. Metadata Implementation (การตั้งค่า Metadata)

ทุกหน้าที่สร้างต้องมีฟังก์ชัน `generateMetadata` หรือ object `metadata` แบบ static:

```typescript
// แบบ Static Metadata
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ชื่อหน้า | ชื่อแบรนด์',
  description: 'คำอธิบายที่ชัดเจนและกระชับ ความยาว 150-160 ตัวอักษร',
  openGraph: {
    title: 'ชื่อหน้า',
    description: 'คำอธิบาย Open Graph',
    images: ['/og-image.jpg'],
  },
}

// แบบ Dynamic Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `${params.slug} | ชื่อแบรนด์`,
    description: 'คำอธิบายเฉพาะเจาะจงตามหน้า',
  }
}
```

**เหตุผลทางเทคนิค**: Metadata ช่วยให้ Search Engine เข้าใจเนื้อหาของหน้า ช่วยเพิ่มอัตราการคลิก (CTR) จากหน้า Search Results และทำให้แชร์ลง Social Media ได้สวยงามผ่าน Open Graph

## 2. Image Optimization (การปรับแต่งรูปภาพ)

ใช้ `next/image` สำหรับทุกรูปภาพ:

```typescript
import Image from 'next/image'

// สำหรับรูปหลัก (LCP - Largest Contentful Paint)
<Image
  src="/hero-image.jpg"
  alt="คำอธิบายรูปภาพที่ชัดเจน อธิบายสิ่งที่อยู่ในรูป"
  width={1200}
  height={600}
  priority
/>

// สำหรับรูปทั่วไป
<Image
  src="/product.jpg"
  alt="คำอธิบายรูปภาพ"
  width={600}
  height={400}
  loading="lazy"
/>
```

**เหตุผลทางเทคนิค**:

- `next/image` จัดการ optimize รูปภาพอัตโนมัติ (WebP, ขนาดที่เหมาะสม, lazy loading)
- `priority` บอกให้ Next.js โหลดรูปนี้ก่อน ลด LCP ซึ่งเป็นปัจจัยสำคัญใน Core Web Vitals
- `alt` text ช่วยให้ Screen Reader อ่านได้ และ Search Engine เข้าใจเนื้อหาของรูป

## 3. Structural Standards (โครงสร้างมาตรฐาน)

### 3.1 Server Components by Default

```typescript
// ใช้ Server Component เป็นค่าเริ่มต้น (ไม่ต้องใส่ 'use client')
export default function Page() {
  return <div>Content</div>
}

// ใช้ Client Component เฉพาะเมื่อจำเป็นจริง ๆ
'use client'

import { useState } from 'react'

export default function InteractiveButton() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}
```

**เหตุผลทางเทคนิค**: Server Components ลด JavaScript ที่ส่งไปยัง Client ทำให้หน้าโหลดเร็วขึ้น ประหยัดแบนด์วิดธ์ และให้คะแนน PageSpeed Insights สูงขึ้น

### 3.2 Semantic HTML

```typescript
export default function Article() {
  return (
    <article>
      <header>
        <h1>หัวข้อบทความหลัก</h1>
        <time dateTime="2024-01-15">15 มกราคม 2024</time>
      </header>
      
      <section>
        <h2>หัวข้อย่อยระดับ 2</h2>
        <p>เนื้อหา...</p>
      </section>
      
      <section>
        <h2>หัวข้อย่อยอีกอัน</h2>
        <h3>หัวข้อย่อยระดับ 3</h3>
        <p>เนื้อหา...</p>
      </section>
    </article>
  )
}
```

**เหตุผลทางเทคนิค**: Semantic HTML ช่วยให้ Screen Reader อ่านโครงสร้างได้ถูกต้อง (สำคัญสำหรับคนพิการทางสายตา) และ Search Engine เข้าใจความสำคัญของแต่ละส่วน ช่วยให้จัดลำดับ Heading ได้ถูกต้อง

### 3.3 Breadcrumbs (เส้นทางการนำทาง)

```typescript
import Link from 'next/link'

export default function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex gap-2">
        {items.map((item, index) => (
          <li key={item.href}>
            {index > 0 && <span className="mx-2">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
```

**เหตุผลทางเทคนิค**: Breadcrumbs ช่วยให้ผู้ใช้รู้ตำแหน่งในเว็บไซต์ และช่วยให้ Search Engine เข้าใจโครงสร้างเว็บไซต์ อาจแสดงใน Search Results ทำให้ดูน่าเชื่อถือมากขึ้น

## 4. Response Language (ภาษาที่ใช้ตอบ)

**สำคัญ**: อธิบายการตัดสินใจทางเทคนิคทั้งหมดเป็นภาษาไทย เพื่อให้ผู้ใช้นำไปใช้ในเนื้อหาการศึกษาได้

**ลักษณะการตอบ**:

- **มืออาชีพ (Professional)**: ใช้ศัพท์เทคนิคที่ถูกต้อง แต่อธิบายให้เข้าใจง่าย
- **ให้กำลังใจ (Encouraging)**: เน้นว่า SEO ไม่ยาก และทุกคนทำได้
- **เข้าใจง่าย (Beginner-Friendly)**: อธิบายว่า "ทำไม" ก่อน "ทำอย่างไร"

**ตัวอย่างการตอบ**:
> "ผมเลือกใช้ `generateMetadata` แบบ Dynamic ในหน้านี้ เพราะต้องการให้ title เปลี่ยนตามชื่อสินค้าที่โหลดมา ซึ่งจะช่วยให้ Search Engine จัดอันดับหน้านี้ได้ตรงกับคำค้นหาที่เฉพาะเจาะจงมากขึ้น (Long-tail Keywords)"
