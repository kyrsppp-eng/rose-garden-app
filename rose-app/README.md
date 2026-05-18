# 🌹 สวนกุหลาบของฉัน — Rose Garden Journal

แอปตารางบำรุงกุหลาบรายวัน สำหรับกุหลาบในกระถาง

## วิธี Deploy ไปยัง Vercel (ฟรี!)

### ขั้นที่ 1: สมัคร GitHub
1. ไปที่ https://github.com/signup
2. สมัครด้วยอีเมล (ฟรี)
3. ยืนยันอีเมล

### ขั้นที่ 2: สร้าง Repository ใหม่
1. กดปุ่ม **+** มุมขวาบน → **New repository**
2. ตั้งชื่อ: `rose-garden-app`
3. เลือก **Public**
4. กด **Create repository**

### ขั้นที่ 3: Upload โค้ดทั้งหมด
1. ใน repo ใหม่ที่สร้าง — กด **"uploading an existing file"**
2. ลาก folder `rose-app` ทั้งหมดเข้าไป (หรือเลือกไฟล์ทั้งหมด)
3. กด **Commit changes**

### ขั้นที่ 4: Deploy บน Vercel
1. ไปที่ https://vercel.com/signup
2. เลือก **Continue with GitHub**
3. หลังเข้าระบบ — กด **Add New → Project**
4. เลือก repo `rose-garden-app` → กด **Import**
5. ไม่ต้องเปลี่ยนค่าอะไร → กด **Deploy**
6. รอประมาณ 1-2 นาที จะได้ลิงก์ เช่น `rose-garden-app-xxx.vercel.app` 🎉

### ขั้นที่ 5: บันทึก Home Screen บน iPhone
1. เปิด **Safari** บนมือถือ
2. เข้าลิงก์ที่ได้จาก Vercel
3. กดปุ่ม **Share** (รูปกล่องลูกศรขึ้น)
4. เลือก **Add to Home Screen**
5. ตั้งชื่อ "สวนกุหลาบ" → กด **Add**
6. ได้ไอคอนบนหน้าจอ — กดเปิดเหมือนแอปจริง! 🌹

## การแก้ไขในอนาคต
- แก้ไขไฟล์ใน GitHub → Vercel จะ auto-deploy ใหม่ภายในนาที
- ทุก commit จะอัปเดต URL เดิม

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Lucide Icons
- LocalStorage (เก็บข้อมูลในเครื่อง)
