import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun, Moon, Droplets, Sparkles, Bug, Leaf, Flower2,
  Calendar, BookOpen, Check, ChevronRight, ChevronDown,
  RotateCcw, AlertCircle, Info, X, Beaker, FlaskConical,
  Sprout, Shield, Settings as SettingsIcon
} from 'lucide-react';

/* ============================================================
   ROSE CARE JOURNAL
   ตารางบำรุงกุหลาบรายวัน — สำหรับกุหลาบในกระถาง
   ============================================================ */

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');

* { -webkit-tap-highlight-color: transparent; }
body, html { font-family: 'Kanit', sans-serif; font-weight: 300; }
.font-display { font-family: 'Kanit', sans-serif; font-weight: 600; letter-spacing: -0.01em; }
.font-body { font-family: 'Kanit', sans-serif; font-weight: 300; }
.font-accent { font-family: 'Kanit', sans-serif; font-weight: 300; letter-spacing: 0.18em; text-transform: uppercase; }
.font-num { font-family: 'Kanit', sans-serif; font-weight: 400; font-variant-numeric: tabular-nums; }

.paper-bg {
  background-color: #FBFAF6;
  background-image:
    radial-gradient(at 15% 12%, rgba(201, 161, 74, 0.06) 0px, transparent 50%),
    radial-gradient(at 85% 88%, rgba(26, 40, 71, 0.04) 0px, transparent 50%),
    radial-gradient(at 50% 50%, rgba(212, 175, 55, 0.02) 0px, transparent 60%);
}

.paper-texture {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.16 0 0 0 0 0.12 0 0 0 0 0.10 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.card-shadow {
  box-shadow:
    0 1px 2px rgba(26, 40, 71, 0.04),
    0 8px 20px -8px rgba(26, 40, 71, 0.12);
}

.deep-shadow {
  box-shadow:
    0 1px 2px rgba(26, 40, 71, 0.06),
    0 20px 44px -16px rgba(26, 40, 71, 0.25);
}

.scrollbar-none::-webkit-scrollbar { display: none; }
.scrollbar-none { scrollbar-width: none; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
.fade-up { animation: fadeUp 0.5s ease-out both; }

@keyframes bloom { 0% { transform: scale(0.8); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
.bloom { animation: bloom 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both; }

.checkbox-rose {
  background-image: radial-gradient(circle at 30% 30%, #E8D9A8 0%, #C9A14A 50%, #8A6B2E 100%);
  box-shadow: 0 2px 8px rgba(201, 161, 74, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}


/* Custom color utilities */
.b-navy-8 { background-color: rgba(26,40,71,0.08); }
.b-ng-10 { background-color: rgba(92,107,138,0.1); }
.b-ng-15 { background-color: rgba(92,107,138,0.15); }
.b-ng-8 { background-color: rgba(92,107,138,0.08); }
.b-gd-10 { background-color: rgba(184,146,61,0.1); }
.b-gd-15 { background-color: rgba(184,146,61,0.15); }
.b-gold-10 { background-color: rgba(201,161,74,0.1); }
.b-gold-15 { background-color: rgba(201,161,74,0.15); }
.b-gold-20 { background-color: rgba(201,161,74,0.2); }
.b-cr2 { background-color: #F8F2E4; }
.b-cr2-60 { background-color: rgba(248,242,228,0.6); }
.bd-navy-10 { border-color: rgba(26,40,71,0.1); }
.bd-navy-5 { border-color: rgba(26,40,71,0.05); }
.bd-navy-8 { border-color: rgba(26,40,71,0.08); }
.bd-ng { border-color: #5C6B8A; }
.bd-ng-25 { border-color: rgba(92,107,138,0.25); }
.bd-ng-30 { border-color: rgba(92,107,138,0.3); }
.bd-ng-40 { border-color: rgba(92,107,138,0.4); }
.bd-gd { border-color: #B8923D; }
.bd-gd-20 { border-color: rgba(184,146,61,0.2); }
.bd-gd-25 { border-color: rgba(184,146,61,0.25); }
.bd-gd-30 { border-color: rgba(184,146,61,0.3); }
.bd-gold-30 { border-color: rgba(201,161,74,0.3); }
.t-navy { color: #1A2847; }
.t-navy-40 { color: rgba(26,40,71,0.4); }
.t-navy-50 { color: rgba(26,40,71,0.5); }
.t-navy-60 { color: rgba(26,40,71,0.6); }
.t-navy-70 { color: rgba(26,40,71,0.7); }
.t-navy-75 { color: rgba(26,40,71,0.75); }
.t-navy-85 { color: rgba(26,40,71,0.85); }
.t-navy-90 { color: rgba(26,40,71,0.9); }
.t-ns { color: #2D3D5F; }
.t-ng { color: #5C6B8A; }
.t-gdr { color: #8A6B2E; }
.t-gdr-80 { color: rgba(138,107,46,0.8); }
.t-gd { color: #B8923D; }
.t-gold { color: #C9A14A; }
.t-gp { color: #E8D9A8; }
.t-gp-80 { color: rgba(232,217,168,0.8); }

.grad-navy { background-image: linear-gradient(135deg, #1A2847 0%, #0A1428 100%); }
.grad-navy-h { background-image: linear-gradient(to right, #1A2847, #0A1428); }
.grad-progress { background-image: linear-gradient(to right, #E0C786, #C9A14A); }
.grad-cream { background-image: linear-gradient(135deg, #F8F2E4 0%, #FBFAF6 100%); }
.grad-alert { background-image: linear-gradient(135deg, #FFF6E0 0%, #FFFAEC 100%); }
.grad-gold { background-image: linear-gradient(to right, #B8923D, #D4AF37); }
.divide-rule > * + * { border-top: 1px solid rgba(26, 40, 71, 0.08); }
.b-navy-grey-8 { background-color: rgba(92, 107, 138, 0.08); }
.bd-gold { border-color: #C9A14A; }

/* divider ornament */
.ornament-line {
  background-image: linear-gradient(90deg, transparent, rgba(201, 161, 74, 0.5) 50%, transparent);
}
`;

/* ============================================================
   PRODUCT LIBRARY
   ============================================================ */

const PRODUCTS = {
  'leaf-forever': {
    name: 'LEAF FOREVER',
    brand: 'grubby',
    thaiName: 'วิตามินบำรุงใบ',
    category: 'foliar',
    form: 'ผง',
    size: '250 g',
    dose: '0.5 g ต่อน้ำ 1 ลิตร',
    why: 'NPK + Cytokinin กระตุ้นคลอโรฟิลด์ ใบเขียวใหญ่หนา แตกยอดใน 14 วัน',
    mix: 'ผสมรวมในถังเดียวกับ TIPOPEST, MITEMEE, WOTWORM, GRIPPY ได้',
    spray: 'ทางใบ • เช้า/เย็น',
  },
  'tipopest': {
    name: 'TIPOPEST',
    brand: 'grubby',
    thaiName: 'ป้องกันเพลี้ย/มด/แมลงหวี่ขาว',
    category: 'pest',
    form: 'น้ำ',
    size: '500 ml',
    dose: '1 cc ต่อน้ำ 1 ลิตร (ไม้ดอก)',
    why: 'สารสกัดธรรมชาติ กำจัดเพลี้ยอ่อน เพลี้ยแป้ง เพลี้ยไฟ มดดำ มดแดง แมลงหวี่ขาว เห็นผลใน 24 ชม.',
    mix: 'ผสมรวมกับ Grubby ตัวอื่น + LEAF FOREVER ได้',
    spray: 'ทางใบ • เย็น',
  },
  'mitemee': {
    name: 'MITEMEE',
    brand: 'grubby',
    thaiName: 'ป้องกันไรศัตรูพืช',
    category: 'pest',
    form: 'น้ำ',
    size: '500 ml',
    dose: '1 cc ต่อน้ำ 1 ลิตร (ไม้ดอก)',
    why: 'กำจัดไรแดง ไรขาว ไรสนิม ไรสี่ขา — ตัวที่ทำให้ใบกุหลาบหงิกงอ',
    mix: 'ผสมรวมกับ Grubby ตัวอื่นได้',
    spray: 'ทางใบ • เย็น',
  },
  'wotworm': {
    name: 'WOTWORM',
    brand: 'grubby',
    thaiName: 'ป้องกันหนอนกินใบ',
    category: 'pest',
    form: 'น้ำ',
    size: '500 ml',
    dose: '3 cc ต่อน้ำ 1 ลิตร (ไม้ดอก)',
    why: 'กำจัดหนอนคืบ หนอนใย หนอนม้วนใบ หนอนแก้ว — เห็นผลใน 24 ชม.',
    mix: 'ผสมรวมกับ Grubby ตัวอื่นได้',
    spray: 'ทางใบ • เย็น',
  },
  'grippy': {
    name: 'GRiPPY',
    brand: 'grubby',
    thaiName: 'สารจับใบ (Surfactant)',
    category: 'helper',
    form: 'น้ำ',
    size: '100 ml',
    dose: '0.5 cc ต่อน้ำ 1 ลิตร (ไม้ดอก)',
    why: 'ช่วยให้น้ำยาเกาะใบกุหลาบดีขึ้น (ใบกุหลาบมีไขเคลือบ น้ำเปล่าๆ ไหลทิ้ง) เพิ่มประสิทธิภาพทุกสเปรย์',
    mix: 'ใส่ทุกครั้งที่ฉีดพ่นทางใบ — รวมกับทุกตัวได้',
    spray: 'ตัวช่วย • ใส่ในถังก่อนปิดฝา',
  },
  'sassy-soil': {
    name: 'SASSY SOIL',
    brand: 'grubby',
    thaiName: 'วิตามินบำรุงดิน',
    category: 'soil',
    form: 'ผง',
    size: '250 g',
    dose: '0.5 g ต่อน้ำ 1 ลิตร',
    why: 'Humic-Fulvic + จุลินทรีย์ดี ฟื้นโครงสร้างดิน รากเดินดี ปรับ pH ลดโรคทางดิน',
    mix: 'ใช้ราดลงดิน — ห้ามผสมกับสเปรย์ทางใบ',
    spray: 'ลงดิน/กระถาง',
  },
  'rootitude': {
    name: 'ROOTiTUDE',
    brand: 'grubby',
    thaiName: 'วิตามินบำรุงราก B-Complex',
    category: 'root',
    form: 'น้ำ',
    size: '100 ml',
    dose: '1 cc ต่อน้ำ 1 ลิตร',
    why: 'กระตุ้นรากแตกใหม่ เพิ่มรากฝอย ช่วยให้กุหลาบฟื้นตัวเร็ว ทนเครียด',
    mix: 'ใช้ราดโคนต้น — ห้ามผสมกับสเปรย์ทางใบ',
    spray: 'ลงดิน/กระถาง',
  },
  'candy-rose': {
    name: 'Candy Rose',
    brand: 'candy-rose',
    thaiName: 'ปุ๋ยกุหลาบสูตรบำรุงครบส่วน',
    category: 'granular',
    form: 'เม็ด',
    size: '~1 kg',
    dose: '1 ช้อนชา ต่อกระถาง',
    why: 'ปุ๋ยเม็ดบำรุงครบ 4 ส่วน — ราก, ลำต้น, ใบ, ดอก ใช้ทุกสัปดาห์เพื่อสะสมธาตุอาหารต่อเนื่อง',
    mix: 'โรยรอบโคนต้น แล้วรดน้ำตามทันที — ห้ามใส่ใกล้โคนเกินไป',
    spray: 'ลงดิน • เช้า แล้วรดน้ำ',
  },
  'rosy-tablet': {
    name: 'Rosy ยาเม็ดฝังดิน',
    brand: 'rosy',
    thaiName: 'ป้องกันแมลง+เชื้อรา ฝังดิน',
    category: 'tablet',
    form: 'เม็ดฝัง',
    size: '-',
    dose: '3 เม็ด ต่อกระถาง',
    why: 'ฝังรอบๆ โคนต้น ปลดปล่อยสารป้องกันแมลงและเชื้อราในระบบรากต่อเนื่อง 1 เดือน — เกราะป้องกันชั้นใน',
    mix: 'ฝังดินอย่างเดียว — ไม่ละลายน้ำ',
    spray: 'ฝังดินรอบโคน เดือนละครั้ง',
  },
  'rosy-x10': {
    name: 'Rosy เพลี้ยไฟดื้อยา X10',
    brand: 'rosy',
    thaiName: 'สเปรย์กำจัดเพลี้ยไฟสูตรเข้มข้น',
    category: 'pest-emergency',
    form: 'น้ำพร้อมใช้',
    size: '500/1000 ml',
    dose: 'พร้อมใช้ — ไม่ต้องผสมน้ำ',
    why: 'สูตรเข้มข้น 10 เท่า สำหรับเพลี้ยไฟที่ดื้อยาแล้ว ใช้เมื่อระบาดหนัก (ดอกบิด ใบหงิกไหม้ ยอดบอด)',
    mix: 'ไม่ผสมกับ Grubby ในวันเดียวกัน — แรงเกินไป รอ 2-3 วันก่อนกลับมาฉีดบำรุง',
    spray: 'ทางใบ • เย็น',
  },
  'rose-super-speed': {
    name: 'Rose Super Speed x5',
    brand: 'rosy',
    thaiName: 'สเปรย์บำรุงกุหลาบ เร่งโต 5 เท่า',
    category: 'foliar-boost',
    form: 'น้ำพร้อมใช้',
    size: '450/1000 ml',
    dose: 'พร้อมใช้ — เขย่าก่อนฉีด',
    why: 'สเปรย์บำรุงกุหลาบโดยเฉพาะ ดอกใหญ่สีสด ใบเขียวแข็งแรง — สูตร Organic',
    mix: 'ใช้เดี่ยว — ไม่ต้องผสมอะไรเพิ่ม',
    spray: 'ทางใบ • เย็น',
  },
  'sugar-go': {
    name: 'ชูการ์โก (Sugar Go)',
    brand: 'go-kaset',
    thaiName: 'น้ำตาลทางด่วน Sorbitol 60%',
    category: 'foliar-boost',
    form: 'น้ำ',
    size: '500 ml',
    dose: 'สูตรบำรุง 20 cc ต่อน้ำ 20 ลิตร (1 cc/ลิตร)',
    why: 'น้ำตาลโมเลกุลเดี่ยว ดูดซึมทันที — ฟื้นต้นเร็วช่วงเครียด (ฝนตก ฟ้าปิด อากาศไม่เป็นใจ) ไม่เป็นอาหารเชื้อรา',
    mix: 'ผสมกับ Amino Go หรือสารบำรุงอื่นได้ — ฉีดทางใบ',
    spray: 'ทางใบ • เช้า/เย็น',
  },
  'amino-go': {
    name: 'อะมิโนโก (Amino Go)',
    brand: 'go-kaset',
    thaiName: 'กรดอะมิโน 19 ชนิด โปรตีน 45%',
    category: 'foliar-boost',
    form: 'น้ำ',
    size: '500 ml',
    dose: '1-2 cc ต่อน้ำ 1 ลิตร',
    why: 'กรดอะมิโน 19 ชนิด ช่วยพืชดูดธาตุเร็ว ลดเครียด หลังย้ายปลูก/อากาศแปรปรวน — สร้างฮอร์โมนพืช',
    mix: 'ผสมกับ Sugar Go หรือปุ๋ยทางใบได้ — เช็ค pH ถ้าใช้กับยาฆ่าแมลง',
    spray: 'ทางใบ • เช้า/เย็น',
  },
  'greenleaf-boost': {
    name: 'GreenLeaf Boost',
    brand: 'candy-rose',
    thaiName: 'น้ำยาบำรุงใบ — เปลี่ยนใบเป็นใบเขียวสด',
    category: 'foliar-boost',
    form: 'น้ำ',
    size: '1000 ml',
    dose: '50 ml ต่อน้ำ 20 ลิตร (2.5 cc/ลิตร)',
    why: 'ฟื้นใบซีดจากขาดธาตุ เพิ่มคลอโรฟิลด์ ลดอาการเหลืองใบร่วง — ใช้แก้ใบเหลืองโดยตรง',
    mix: 'ฉีดทางใบ ทุก 3-5 วันถ้าใบเหลืองเยอะ',
    spray: 'ทางใบ • เช้า/เย็น',
  },
  'humic': {
    name: 'HUMIC Bio Stimulant',
    brand: 'sv-biotech',
    thaiName: 'ฮิวมิคปรับโครงสร้างดิน',
    category: 'soil',
    form: 'ผง',
    size: '100 g',
    dose: '1 g ต่อน้ำ 2 ลิตร (1 ซองผสมน้ำได้ 200 ลิตร)',
    why: 'ปรับโครงสร้างดิน เพิ่มอินทรียวัตถุ กระตุ้นรากใหม่ — เป็นทางเลือกแทน Sassy Soil',
    mix: 'ราดดิน — ใช้สลับเดือนกับ Sassy Soil',
    spray: 'ลงดิน',
  },
  'organic-f4': {
    name: 'อินทรีย์ F.4',
    brand: 'organic',
    thaiName: 'ผสมใส่กุหลาบ ช่วยกระตุ้นราก',
    category: 'soil',
    form: 'ผง/เม็ด',
    size: '1 kg',
    dose: '3 ช้อนโต๊ะ ต่อน้ำ 5 ลิตร',
    why: 'อินทรีย์ช่วยกระตุ้นรากให้แข็งแรง — ใช้ราดดินเสริมเดือนละครั้ง',
    mix: 'ผสมน้ำให้ละลาย แล้วราดโคนต้น',
    spray: 'ลงดิน',
  },
  'little-forest': {
    name: 'Little Forest 20-15-13',
    brand: 'little-forest',
    thaiName: 'ปุ๋ยเม็ดบำรุงกุหลาบ',
    category: 'granular',
    form: 'เม็ด',
    size: '1 kg',
    dose: '1 ช้อนชา ต่อกระถาง',
    why: 'NPK 20-15-13 — N สูงสำหรับช่วงเร่งใบ/ยอด ใช้สลับกับ Candy Rose ในระยะนี้ พอเข้าระยะออกดอกค่อยลด N เพิ่ม P-K',
    mix: 'โรยรอบโคนแล้วรดน้ำตาม',
    spray: 'ลงดิน',
  },
  'pichoderma': {
    name: 'พีโคเดอร์ม่า ตราฟ้าแจ่ม',
    brand: 'fa-jaem',
    thaiName: 'ไตรโคเดอร์มาอัดเม็ด — ป้องกันโรคทางดิน',
    category: 'soil-bio',
    form: 'เม็ด',
    size: '5 kg',
    dose: '1 ช้อนโต๊ะ ต่อกระถาง (โรยรอบโคน) หรือ 1-2 ช้อนโต๊ะ ต่อน้ำ 20 ลิตร (ราดดิน)',
    why: 'เชื้อราไตรโคเดอร์มาเข้มข้น + อาหารเลี้ยงเชื้อ + ธาตุอาหารรอง + ฮิวมิค+กรดอะมิโน — ป้องกันโรครากเน่า โคนเน่า เชื้อราทางดิน แก้ใบเหลือง ฟื้นต้นโทรม สูตรอินทรีย์ 100%',
    mix: 'ใช้ราดดินอย่างเดียว — ห้ามผสมกับสารเคมีฆ่าเชื้อ (จะฆ่าไตรโคเดอร์มาด้วย)',
    spray: 'ลงดิน/กระถาง',
  },
};

/* ============================================================
   WEEKLY SCHEDULE (Mon-Sun)
   ============================================================ */

const WEEKLY_TASKS = {
  // Monday - All-in-one spray (foliar nutrient + pest prevention)
  1: {
    title: 'ฉีดพ่นรวม: บำรุงใบ + ป้องกันแมลง',
    time: 'เย็น (หลัง 5 โมง)',
    icon: 'spray-combo',
    tagline: 'สเปรย์ใหญ่ประจำสัปดาห์ — ผสมในถังเดียว',
    products: ['leaf-forever', 'tipopest', 'mitemee', 'wotworm', 'grippy'],
    recipe: [
      { product: 'leaf-forever', amount: 0.5, unit: 'g' },
      { product: 'tipopest', amount: 1, unit: 'cc' },
      { product: 'mitemee', amount: 1, unit: 'cc' },
      { product: 'wotworm', amount: 3, unit: 'cc' },
      { product: 'grippy', amount: 0.5, unit: 'cc' },
    ],
    why: 'รวมการบำรุงใบ + ป้องกันเพลี้ย/ไร/หนอนไว้ในสเปรย์เดียว ลดงาน ลดเครียดต้น — ทุกตัวเข้ากันได้ปลอดภัย เพราะเป็นสารชีวภาพยี่ห้อเดียวกัน',
    tips: [
      'ผสมในถังพ่นตามลำดับ: น้ำเปล่า → LEAF FOREVER (คนให้ละลาย) → TIPOPEST → MITEMEE → WOTWORM → GRIPPY ปิดท้าย',
      'ใช้ให้หมดภายในวันที่ผสม — เก็บไว้ฤทธิ์ลด',
      'ฉีดทั้งหน้าใบและหลังใบ ให้เปียกทั่ว',
      'ห้ามฉีดตอนแดดจัดหรือใบเหี่ยว',
    ],
  },
  // Tuesday - rest
  2: { title: null },
  // Wednesday - granular fertilizer
  3: {
    title: 'ใส่ปุ๋ยเม็ดบำรุง',
    time: 'เช้า (ก่อนรดน้ำเช้า)',
    icon: 'granular',
    tagline: 'ปุ๋ยเม็ดสะสมธาตุอาหารต่อเนื่อง',
    products: ['candy-rose'],
    altProducts: ['little-forest'],
    recipe: [
      { product: 'candy-rose', amount: 1, unit: 'ช้อนชา/กระถาง', perPot: true },
    ],
    why: 'กุหลาบในกระถางธาตุอาหารหมดเร็ว ต้องเติมต่อเนื่อง — ปุ๋ยเม็ดละลายช้า ค่อยๆ ปล่อยอาหารตลอดสัปดาห์',
    tips: [
      'โรยห่างจากโคน 5-10 ซม. รอบๆ กระถาง อย่าใส่ติดโคน',
      'รดน้ำเช้าตามทันที เพื่อให้ปุ๋ยเริ่มละลาย',
      'สลับสัปดาห์: สัปดาห์คี่ใช้ Candy Rose, สัปดาห์คู่ใช้ Little Forest 20-15-13 (N สูง เหมาะระยะเร่งใบ)',
      'ปิดปากถุงปุ๋ยให้สนิทหลังใช้',
    ],
  },
  // Thursday - rest
  4: { title: null },
  // Friday - booster spray (rotates by week of month)
  5: {
    title: 'ฉีดพ่นเสริม (หมุนเวียน 4 สัปดาห์)',
    time: 'เย็น',
    icon: 'booster',
    tagline: 'เสริมจุดที่ต้องการ — เปลี่ยนตัวทุกสัปดาห์',
    rotation: true,
    why: 'การหมุนเวียนตัวบำรุงต่างชนิดในแต่ละสัปดาห์ ทำให้กุหลาบได้สารอาหารหลากหลายและไม่ดื้อ',
  },
  // Saturday - rest
  6: { title: null },
  // Sunday - rest
  0: { title: null },
};

const FRIDAY_BOOSTERS = [
  {
    week: 1,
    product: 'rose-super-speed',
    title: 'Rose Super Speed x5',
    recipe: [{ product: 'rose-super-speed', amount: 0, unit: 'พร้อมใช้' }],
    why: 'สเปรย์เฉพาะกุหลาบ บำรุงครบ — ใช้สัปดาห์แรกของเดือน',
    tips: ['เขย่าขวดให้ดี', 'ฉีดให้ทั่วต้น/ใบ', 'ไม่ต้องผสมอะไรเพิ่ม'],
  },
  {
    week: 2,
    product: 'sugar-go',
    title: 'Sugar Go — น้ำตาลทางด่วน',
    recipe: [
      { product: 'sugar-go', amount: 1, unit: 'cc' },
      { product: 'grippy', amount: 0.5, unit: 'cc' },
    ],
    why: 'เติมพลังงานด่วน Sorbitol — ดีโดยเฉพาะสัปดาห์ที่ฝนตก/ฟ้าปิด พืชสังเคราะห์แสงไม่พอ',
    tips: ['ผสมน้ำ 1 ลิตร', 'ฉีดเย็น', 'ไม่เป็นอาหารเชื้อราเหมือนน้ำตาลทั่วไป'],
  },
  {
    week: 3,
    product: 'amino-go',
    title: 'Amino Go — กรดอะมิโน',
    recipe: [
      { product: 'amino-go', amount: 2, unit: 'cc' },
      { product: 'grippy', amount: 0.5, unit: 'cc' },
    ],
    why: 'กรดอะมิโน 19 ชนิด ลดเครียด เร่งดูดธาตุ — ดีหลังอากาศแปรปรวนหรือใส่ปุ๋ยแรง',
    tips: ['ผสมน้ำ 1 ลิตร', 'ฉีดเช้าหรือเย็น', 'ห้ามผสมกับยาฆ่าแมลงเคมีในวันเดียว'],
  },
  {
    week: 4,
    product: 'greenleaf-boost',
    title: 'GreenLeaf Boost — แก้ใบเหลือง',
    recipe: [
      { product: 'greenleaf-boost', amount: 2.5, unit: 'cc' },
      { product: 'grippy', amount: 0.5, unit: 'cc' },
    ],
    why: 'แก้ใบซีด/เหลือง เร่งคลอโรฟิลด์ — ตัวนี้ตรงประเด็นที่สุดกับปัญหาที่คุณเจอ',
    tips: ['ผสมน้ำ 1 ลิตร', 'ฉีดเช้าหรือเย็น', 'ถ้าใบยังเหลืองมาก ฉีดสัปดาห์ละ 1-2 ครั้งได้'],
    issueRecommended: 'yellow-leaves',
  },
];

/* ============================================================
   MONTHLY SCHEDULE
   ============================================================ */

const MONTHLY_TASKS = [
  {
    id: 'm-day-1',
    day: 1,
    title: 'ฝัง Rosy ยาเม็ดฝังดิน',
    time: 'ช่วงเช้า',
    icon: 'tablet',
    tagline: 'เกราะป้องกันแมลง+เชื้อรา 1 เดือน',
    products: ['rosy-tablet'],
    recipe: [{ product: 'rosy-tablet', amount: 3, unit: 'เม็ด/กระถาง', perPot: true }],
    why: 'ฝังเม็ดยารอบโคนต้น ปล่อยสารป้องกันต่อเนื่องผ่านระบบราก — เกราะป้องกันชั้นในที่ทำงานทุกวัน',
    tips: ['ฝังลึก 2-3 ซม. รอบๆ กระถาง', 'รดน้ำตามปกติ', 'เดือนละครั้งพอ'],
  },
  {
    id: 'm-day-8',
    day: 8,
    title: 'ราดดิน บำรุงโครงสร้างดิน',
    time: 'เย็น',
    icon: 'soil',
    tagline: 'ฟื้นโครงสร้างดิน เพิ่มจุลินทรีย์',
    products: ['sassy-soil'],
    altProducts: ['humic'],
    recipe: [{ product: 'sassy-soil', amount: 0.5, unit: 'g' }],
    why: 'ดินในกระถางเสื่อมเร็ว Humic-Fulvic + จุลินทรีย์ดี ช่วยฟื้นให้รากเดินใหม่ ดินร่วนซุย ไม่อัดแน่น',
    tips: [
      'ผสม 0.5 g ต่อน้ำ 1 ลิตร — ใช้ทั้งครึ่งช้อนชา/น้ำ 1 ลิตร',
      'ราดลงกระถาง รอบๆ ต้น',
      'ใช้สลับเดือนกับ HUMIC Bio Stimulant ก็ได้',
    ],
  },
  {
    id: 'm-day-15',
    day: 15,
    title: 'ราดบำรุงราก',
    time: 'เย็น',
    icon: 'root',
    tagline: 'B-Complex กระตุ้นรากใหม่',
    products: ['rootitude'],
    recipe: [{ product: 'rootitude', amount: 1, unit: 'cc' }],
    why: 'ราดให้รากแตกใหม่เพิ่ม รากฝอยเยอะขึ้น ดูดน้ำดูดอาหารดีขึ้น — รากดีจุดเริ่มของทุกอย่าง',
    tips: [
      'เขย่าขวดก่อนใช้',
      'ผสม 1 cc ต่อน้ำ 1 ลิตร',
      'ราดโคนต้น ใช้ให้หมดภายในวันที่ผสม',
      '1 ขวด (100 ml) ผสมได้ 100 ลิตร — กระถางละครึ่งลิตรพอ',
    ],
  },
  {
    id: 'm-day-22',
    day: 22,
    title: 'ราดอินทรีย์เสริม',
    time: 'เย็น',
    icon: 'organic',
    tagline: 'อาหารอินทรีย์ทางราก',
    products: ['organic-f4'],
    recipe: [{ product: 'organic-f4', amount: 3, unit: 'ช้อนโต๊ะ/5 ลิตร' }],
    why: 'อินทรีย์ F.4 เสริมจุลินทรีย์และอาหารแบบช้าๆ ผ่านราก — ปิดรอบเดือนก่อนเริ่มรอบใหม่',
    tips: [
      'ผสม 3 ช้อนโต๊ะ ในน้ำ 5 ลิตร คนให้ละลาย',
      'ตักแบ่งราดโคนต้น',
      'ทำเดือนละครั้ง',
    ],
  },
  {
    id: 'm-day-29',
    day: 29,
    title: 'ราดไตรโคเดอร์มา ป้องกันโรคทางดิน',
    time: 'เย็น',
    icon: 'bio',
    tagline: 'เกราะป้องกันรากเน่า โคนเน่า เชื้อรา',
    products: ['pichoderma'],
    recipe: [{ product: 'pichoderma', amount: 1, unit: 'ช้อนโต๊ะ/กระถาง', perPot: true }],
    why: 'พีโคเดอร์ม่าฟ้าแจ่มเป็นไตรโคเดอร์มาอัดเม็ด — เชื้อราดีที่แย่งที่อยู่กับเชื้อราโรค กันรากเน่า/โคนเน่า + มีฮิวมิค กรดอะมิโน ธาตุรอง ปิดรอบเดือนด้วยจุลินทรีย์ดี',
    tips: [
      'โรย 1 ช้อนโต๊ะ รอบโคน (ห่างโคน 5 ซม.) แล้วรดน้ำเบาๆ ตาม',
      'หรือผสมน้ำ 1-2 ช้อนโต๊ะ ต่อน้ำ 20 ลิตร แล้วราดดิน',
      'เลือกวันที่ดินชื้น (ดินแห้ง = เชื้อตาย)',
      'งดสารเคมีฆ่าเชื้อ 7 วันก่อน-หลัง (จะฆ่าไตรโคเดอร์มาด้วย)',
    ],
  },
];

/* ============================================================
   DAILY BASE (ทุกวัน)
   ============================================================ */

const DAILY_BASE = [
  { id: 'water-am', title: 'รดน้ำเช้า', icon: 'sun', time: 'ช่วงเช้า', note: 'รดให้ดินชื้นทั่ว ไม่แฉะ' },
  { id: 'water-pm', title: 'รดน้ำเย็น', icon: 'moon', time: 'ช่วงเย็น (หลัง 5 โมง)', note: 'รดเบาๆ ตรวจดูใบ/ดอกพร้อมกัน' },
];

/* ============================================================
   TREATMENT MODE (เมื่อระบาด)
   ============================================================ */

const TREATMENT_TASK = {
  title: 'โหมดระบาด: ฉีดพ่น Rosy X10',
  time: 'เย็น',
  icon: 'emergency',
  tagline: 'สเปรย์เข้มข้น 10 เท่า — กำจัดเพลี้ยไฟดื้อยา',
  products: ['rosy-x10'],
  recipe: [{ product: 'rosy-x10', amount: 0, unit: 'พร้อมใช้' }],
  why: 'ใช้แทนสเปรย์ Grubby เมื่อพบการระบาดหนัก (ดอกบิด ใบหงิกไหม้ ยอดบอด) สูตรแรงกว่า แต่ใช้ระยะสั้น',
  tips: [
    'ฉีดทุก 2-4 วัน เป็นเวลา 1-2 สัปดาห์',
    'ห้ามผสมกับ Grubby ในวันเดียวกัน',
    'หลังหายระบาดแล้ว กลับมาใช้สูตรปกติ',
  ],
};

/* ============================================================
   YEAR ROADMAP (12 เดือน)
   ============================================================ */

const YEAR_ROADMAP = [
  {
    month: 1,
    title: 'ตั้งตัว · เร่งราก',
    tagline: 'รากคือจุดเริ่มของทุกอย่าง',
    summary: 'เดือนแรกสำคัญที่สุด — ราก/ใบยังบอบบาง เร่งรากให้แข็งแรงก่อน ห้ามเร่งดอก',
    keyProducts: ['rootitude', 'leaf-forever', 'amino-go'],
    weeklyAdjust: 'เพิ่ม ROOTITUDE ราดทุกอังคาร (1 cc/L) ตลอดเดือน',
    granular: 'Candy Rose ครึ่งช้อนชา/กระถาง',
    fridayBooster: 'GreenLeaf Boost ทุกศุกร์ (แก้ใบเหลือง) + Amino Go ที่สัปดาห์ 3',
    avoid: 'Rose Super Speed, Little Forest 20-15-13',
    tips: ['ใส่ปุ๋ยน้อยกว่าปกติ ระวังเผาราก', 'ตรวจดูใบใหม่ทุกวัน', 'ถ้าใบเหลืองมาก ใช้ Amino Go สัปดาห์ละ 2 ครั้ง'],
  },
  {
    month: 2,
    title: 'เร่งใบ · แตกยอด',
    tagline: 'ทรงพุ่มเริ่มสร้าง',
    summary: 'ระบบรากเริ่มเดิน ใบใหม่งอก — เร่งใบ/ยอดให้แตกเยอะ',
    keyProducts: ['leaf-forever', 'candy-rose', 'little-forest'],
    weeklyAdjust: 'กลับสู่ตารางปกติ',
    granular: 'สลับสัปดาห์: คี่ Candy Rose, คู่ Little Forest 20-15-13 (N สูงช่วยใบ)',
    fridayBooster: 'หมุนเวียนปกติ (Super Speed → Sugar Go → Amino Go → GreenLeaf)',
    avoid: 'ปุ๋ยเร่งดอก, P สูง',
    tips: ['ตัดยอดเสีย/แก้ตัวเล็กออก', 'เริ่มสังเกตทรงต้น'],
  },
  {
    month: 3,
    title: 'สร้างทรงพุ่ม',
    tagline: 'ทรงแข็งแรง เริ่มสะสมอาหาร',
    summary: 'ใบครบ ลำต้นแข็ง — เตรียมสะสมอาหารเข้าสู่ระยะออกดอก',
    keyProducts: ['leaf-forever', 'candy-rose', 'sassy-soil'],
    weeklyAdjust: 'ตรวจดูเพลี้ย/ไรอย่างใกล้ชิด — ระยะนี้แมลงเริ่มมา',
    granular: 'Little Forest 20-15-13 หลัก สลับ Candy Rose',
    fridayBooster: 'หมุนเวียนปกติ',
    avoid: '-',
    tips: ['พรวนดินเบาๆ รอบโคนต้น', 'ตัดกิ่งซ้อนทรงต้นออก'],
  },
  {
    month: 4,
    title: 'เตรียมตาดอก',
    tagline: 'ลดอาหารใบ เพิ่มอาหารดอก',
    summary: 'ทรงพุ่มสมบูรณ์ — ลด N เพิ่ม P-K เตรียมตาดอก',
    keyProducts: ['candy-rose', 'amino-go', 'rose-super-speed'],
    weeklyAdjust: 'หยุดสลับ Little Forest — ใช้ Candy Rose อย่างเดียว',
    granular: 'Candy Rose 1 ช้อนชา/กระถาง',
    fridayBooster: 'Amino Go ทุกศุกร์ สลับ Rose Super Speed',
    avoid: 'Little Forest 20-15-13 (N สูงเกินไป)',
    tips: ['มองหาตาดอกที่ปลายกิ่ง', 'พ่น Amino Go 5-7 วันก่อนคาดว่าตาจะเปิด'],
  },
  {
    month: 5,
    title: 'ติดดอก · สะสมอาหาร',
    tagline: 'ตาดอกเริ่มก่อตัว',
    summary: 'ตาดอกชัด — สะสมอาหารให้ดอกใหญ่สีสวย',
    keyProducts: ['rose-super-speed', 'amino-go', 'candy-rose'],
    weeklyAdjust: 'พ่น Rose Super Speed + Amino Go สลับสัปดาห์',
    granular: 'Candy Rose',
    fridayBooster: 'Rose Super Speed หลัก',
    avoid: 'GreenLeaf Boost (เน้นใบ ไม่ใช่ดอก)',
    tips: ['ระวังเพลี้ยไฟ! ระยะนี้ชอบดอก', 'ถ้าพบดอกบิด → เปิดโหมดระบาด ใช้ Rosy X10'],
  },
  {
    month: 6,
    title: 'ออกดอกชุดแรก',
    tagline: 'ดอกแรกของรอบ — สวยที่สุด!',
    summary: 'ดอกบาน — บำรุงให้สวย+ยืนนาน',
    keyProducts: ['rose-super-speed', 'sugar-go', 'rosy-x10'],
    weeklyAdjust: 'พ่น Rose Super Speed ทุกสัปดาห์ + Sugar Go ช่วงร้อน',
    granular: 'Candy Rose',
    fridayBooster: 'Rose Super Speed หรือ Sugar Go',
    avoid: 'หยุด LEAF FOREVER ชั่วคราว (เน้นดอก)',
    tips: ['ตัดดอกที่บานเต็มออก → เร่งดอกใหม่', 'ระวังเพลี้ยไฟดื้อยา → Rosy X10', 'รดน้ำสม่ำเสมอ ดินอย่าแห้ง'],
  },
  {
    month: 7,
    title: 'บำรุงดอกต่อเนื่อง',
    tagline: 'รอบสองของดอก',
    summary: 'ดอกทยอยออกต่อเนื่อง — บำรุงต่อ',
    keyProducts: ['rose-super-speed', 'amino-go', 'rootitude'],
    weeklyAdjust: 'ROOTITUDE drench สัปดาห์ละครั้ง (ฟื้นต้น)',
    granular: 'Candy Rose',
    fridayBooster: 'หมุนเวียน Rose Super Speed + Sugar Go',
    avoid: '-',
    tips: ['เริ่มเห็นต้นเหนื่อย → เพิ่ม Amino Go', 'ตรวจหาเพลี้ยทุกครั้งที่รดน้ำ'],
  },
  {
    month: 8,
    title: 'พักหลังดอก',
    tagline: 'ฟื้นต้นจากการออกดอกหนัก',
    summary: 'หลังออกดอกชุดใหญ่ ต้นเหนื่อย — พักให้ฟื้น',
    keyProducts: ['amino-go', 'leaf-forever', 'humic', 'pichoderma'],
    weeklyAdjust: 'กลับมาใช้ LEAF FOREVER ลด Rose Super Speed',
    granular: 'F.4 อินทรีย์ + Candy Rose สลับกัน',
    fridayBooster: 'Amino Go + GreenLeaf Boost',
    avoid: 'Rose Super Speed (พักดอก)',
    tips: ['ตัดแต่งกิ่งเล็กๆ น้อยๆ', 'เพิ่ม HUMIC drench', 'อย่าเร่งให้ออกดอกอีก'],
  },
  {
    month: 9,
    title: 'เร่งดอกชุดสอง',
    tagline: 'เริ่มสะสมอาหารรอบใหม่',
    summary: 'ฟื้นแล้ว — เริ่มเร่งดอกชุดที่ 2',
    keyProducts: ['amino-go', 'rose-super-speed', 'candy-rose'],
    weeklyAdjust: 'เหมือนเดือน 5',
    granular: 'Candy Rose',
    fridayBooster: 'Amino Go → Rose Super Speed สลับสัปดาห์',
    avoid: '-',
    tips: ['มองหาตาดอกใหม่', 'เริ่มพ่น Amino Go ก่อนตาเปิด'],
  },
  {
    month: 10,
    title: 'ออกดอกชุดสอง',
    tagline: 'รอบที่ 2 ของปี',
    summary: 'ดอกชุดสองบาน — บำรุงเหมือนเดือน 6',
    keyProducts: ['rose-super-speed', 'sugar-go', 'rosy-x10'],
    weeklyAdjust: 'เหมือนเดือน 6',
    granular: 'Candy Rose',
    fridayBooster: 'Rose Super Speed หลัก',
    avoid: '-',
    tips: ['เก็บข้อมูลเปรียบเทียบกับชุดแรก', 'ดอกชุดสองมักดีกว่าชุดแรก'],
  },
  {
    month: 11,
    title: 'เตรียมตัดแต่ง',
    tagline: 'พักก่อนตัดแต่งใหญ่',
    summary: 'เริ่มลดน้ำ ลดปุ๋ย เตรียมตัดแต่งกิ่งครั้งใหญ่',
    keyProducts: ['amino-go', 'sassy-soil', 'humic', 'pichoderma'],
    weeklyAdjust: 'ลดสเปรย์ทางใบ เน้นบำรุงดิน',
    granular: 'F.4 อินทรีย์อย่างเดียว',
    fridayBooster: 'หยุด หรือ Amino Go เบาๆ',
    avoid: 'Rose Super Speed, ปุ๋ยเร่งดอกทั้งหมด',
    tips: ['รดน้ำน้อยลง', 'ปล่อยให้ต้นพักตัว', 'เตรียมกรรไกรตัดแต่ง'],
  },
  {
    month: 12,
    title: 'ตัดแต่งใหญ่ · ฟื้นฟูดิน',
    tagline: 'รีเซ็ตต้น เพื่อรอบใหม่',
    summary: 'ตัดแต่งกิ่งครั้งใหญ่ + ฟื้นดินใหม่ — เตรียมเริ่มรอบใหม่',
    keyProducts: ['rootitude', 'sassy-soil', 'humic', 'organic-f4', 'pichoderma'],
    weeklyAdjust: 'หลังตัดแต่ง → ราด ROOTITUDE ทันที, รอใบใหม่',
    granular: 'งดปุ๋ยเม็ดจนใบใหม่งอก',
    fridayBooster: 'งด',
    avoid: 'สเปรย์ทุกชนิด (จนใบใหม่งอก)',
    tips: ['ตัดกิ่งแก่/กิ่งซ้อน 50%', 'เปลี่ยนหน้าดินใหม่', 'ใส่ HUMIC + SASSY SOIL หนัก', 'รอใบใหม่ ~2 สัปดาห์ → กลับ Phase 1'],
  },
];

/* ============================================================
   MIXING GROUPS — คู่มือผสมปุ๋ย
   ============================================================ */

const MIXING_GROUPS = [
  {
    id: 'A',
    name: 'กลุ่ม A · สเปรย์รวมประจำสัปดาห์',
    products: ['leaf-forever', 'tipopest', 'mitemee', 'wotworm', 'grippy'],
    rule: 'ผสมรวมในถังเดียวได้ทั้งหมด',
    note: 'เป็นชุด Grubby ออกแบบให้เข้ากัน — สเปรย์หลักวันจันทร์',
    order: 'น้ำเปล่า → LEAF FOREVER (คนละลาย) → TIPOPEST → MITEMEE → WOTWORM → GRIPPY ปิดท้าย',
    canMix: true,
  },
  {
    id: 'B',
    name: 'กลุ่ม B · สเปรย์เสริมทางใบ',
    products: ['rose-super-speed', 'sugar-go', 'amino-go', 'greenleaf-boost'],
    rule: 'ใช้เดี่ยวๆ — ผสม GRIPPY ได้ ห้ามผสมข้ามกลุ่ม',
    note: 'แต่ละตัวออกแบบเดี่ยว ผสมกันแล้วฤทธิ์อาจรบกวนกัน',
    order: '1 ตัว + GRIPPY 0.5 cc/L — ฉีดในวันที่กำหนด',
    canMix: false,
  },
  {
    id: 'C',
    name: 'กลุ่ม C · ฉุกเฉิน เพลี้ยไฟดื้อยา',
    products: ['rosy-x10'],
    rule: 'ใช้เดี่ยว ห้ามผสมกับ Grubby ในวันเดียวกัน',
    note: 'แรงกว่ามาก ใช้คนละวันกับสเปรย์ปกติ หลังใช้รอ 2-3 วัน',
    order: 'พร้อมใช้ ไม่ต้องผสมน้ำ',
    canMix: false,
  },
  {
    id: 'D',
    name: 'กลุ่ม D · ทางดิน (ราดน้ำ)',
    products: ['rootitude', 'sassy-soil', 'humic', 'organic-f4'],
    rule: 'ราดดินทีละตัว — ห่างกัน 3-7 วัน',
    note: 'ห้ามผสมเข้าถังพ่นทางใบ — เป็นอาหารทางราก',
    order: 'ผสมน้ำตามอัตรา → ราดโคน → ใช้ให้หมดในวันนั้น',
    canMix: false,
  },
  {
    id: 'E',
    name: 'กลุ่ม E · ปุ๋ยเม็ด (โรย)',
    products: ['candy-rose', 'little-forest'],
    rule: 'โรยรอบโคน — ใช้ทีละตัว สลับสัปดาห์',
    note: 'อย่าใช้พร้อมกันในสัปดาห์เดียว — จะได้ N เกิน',
    order: 'โรยห่างโคน 5-10 ซม. → รดน้ำตามทันที',
    canMix: false,
  },
  {
    id: 'F',
    name: 'กลุ่ม F · ยาฝังดิน',
    products: ['rosy-tablet'],
    rule: 'ฝังเดี่ยว เดือนละครั้ง',
    note: 'ค่อยๆ ปล่อยสารผ่านระบบราก',
    order: 'ฝังลึก 2-3 ซม. รอบโคน 3 เม็ด',
    canMix: false,
  },
  {
    id: 'G',
    name: 'กลุ่ม G · จุลินทรีย์/ชีวภัณฑ์ทางดิน',
    products: ['pichoderma'],
    rule: 'ราดดินอย่างเดียว — ห้ามผสมกับสารเคมีฆ่าเชื้อ',
    note: 'พีโคเดอร์ม่า = เชื้อราไตรโคเดอร์มาที่ยังมีชีวิต ถ้าผสมยาฆ่าเชื้อรา/ยาฆ่าแมลงเคมีแรงๆ จะตาย กลายเป็นปุ๋ยธรรมดา',
    order: 'โรย 1 ชต./กระถาง รอบโคน → รดน้ำตาม (ดินต้องชื้น)',
    canMix: false,
  },
];

const PICHODERMA_WARNINGS = {
  conflicts: ['rosy-x10'],
  spacing: 'เว้น 7 วันก่อน-หลังใช้สารเคมีฆ่าเชื้อ',
};

const BRAND_LIST = [
  { id: 'grubby', name: 'grubby', tagline: 'by SV Biotech — สูตรชีวภาพครบวงจร', products: ['leaf-forever', 'tipopest', 'mitemee', 'wotworm', 'grippy', 'sassy-soil', 'rootitude'] },
  { id: 'rosy', name: 'Rosy', tagline: 'ผลิตภัณฑ์เฉพาะกุหลาบ', products: ['rosy-tablet', 'rosy-x10', 'rose-super-speed'] },
  { id: 'go-kaset', name: 'Go Kaset', tagline: 'สารอาหารด่วน บำรุงทางใบ', products: ['sugar-go', 'amino-go'] },
  { id: 'candy-rose', name: 'Candy Rose', tagline: 'ปุ๋ยกุหลาบสูตรครบส่วน', products: ['candy-rose', 'greenleaf-boost'] },
  { id: 'sv-biotech', name: 'SV Biotech', tagline: 'ฮิวมิคปรับโครงสร้างดิน', products: ['humic'] },
  { id: 'little-forest', name: 'Little Forest', tagline: 'ปุ๋ยเม็ดบำรุงกุหลาบ', products: ['little-forest'] },
  { id: 'organic', name: 'อินทรีย์ F.4', tagline: 'อาหารอินทรีย์ทางราก', products: ['organic-f4'] },
  { id: 'fa-jaem', name: 'ตราฟ้าแจ่ม', tagline: 'พีโคเดอร์ม่า ไตรโคเดอร์มาอัดเม็ด ป้องกันโรคทางดิน', products: ['pichoderma'] },
];

/* ============================================================
   UTILITIES
   ============================================================ */

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const THAI_DAYS_SHORT = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const THAI_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                     'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];

const formatThaiDate = (date) => {
  const day = date.getDate();
  const month = THAI_MONTHS[date.getMonth()];
  const year = date.getFullYear() + 543;
  return `${day} ${month} ${year}`;
};

const dateKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const weekOfMonth = (date) => {
  const day = date.getDate();
  return Math.min(4, Math.ceil(day / 7));
};

const getProgramMonth = (startDate, today) => {
  const start = new Date(startDate);
  const diff = today.getTime() - start.getTime();
  const days = Math.floor(diff / (24 * 60 * 60 * 1000));
  const months = Math.floor(days / 30.44);
  // cycle every 12 months
  return ((months % 12) + 12) % 12; // 0-11 index
};

const getDaysSinceStart = (startDate, today) => {
  const start = new Date(startDate);
  const diff = today.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / (24 * 60 * 60 * 1000)));
};

/* ============================================================
   ICONS
   ============================================================ */

const TaskIcon = ({ type, className = 'w-5 h-5' }) => {
  const iconMap = {
    'spray-combo': <Sparkles className={className} />,
    'granular': <Sprout className={className} />,
    'booster': <Flower2 className={className} />,
    'tablet': <Shield className={className} />,
    'soil': <Beaker className={className} />,
    'root': <FlaskConical className={className} />,
    'organic': <Leaf className={className} />,
    'sun': <Sun className={className} />,
    'moon': <Moon className={className} />,
    'emergency': <Bug className={className} />,
    'bio': <Sprout className={className} />,
  };
  return iconMap[type] || <Leaf className={className} />;
};

/* ============================================================
   COMPONENTS
   ============================================================ */

const RoseOrnament = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="50" cy="50" r="8" />
    <path d="M50 42 C 45 38, 42 42, 45 47 M50 42 C 55 38, 58 42, 55 47" />
    <path d="M42 50 C 38 45, 42 42, 47 45 M58 50 C 62 45, 58 42, 53 45" />
    <path d="M42 50 C 38 55, 42 58, 47 55 M58 50 C 62 55, 58 58, 53 55" />
    <path d="M50 58 C 45 62, 42 58, 45 53 M50 58 C 55 62, 58 58, 55 53" />
  </svg>
);

const OrnamentDivider = () => (
  <div className="flex items-center gap-3 my-4">
    <div className="flex-1 h-px ornament-line" />
    <RoseOrnament className="w-4 h-4 t-ng opacity-60" />
    <div className="flex-1 h-px ornament-line" />
  </div>
);

/* ============================================================
   PRODUCT ILLUSTRATIONS — SVG bottles & packets
   ============================================================ */

const PRODUCT_VISUALS = {
  // Grubby spray bottles (white, green cap)
  'leaf-forever':   { type: 'jar',    bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#1E5E3A', labelText: 'LEAF', labelTextColor: '#D4DA1F', accent: '🌿' },
  'sassy-soil':     { type: 'jar',    bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#5C3A1E', labelText: 'SASSY', labelTextColor: '#E85A2C', accent: '🌱' },
  'tipopest':       { type: 'bottle', bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#FFF8E8', labelText: 'TiPO', labelTextColor: '#1E5E3A', accent: '🐜' },
  'mitemee':        { type: 'bottle', bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#FFF8E8', labelText: 'MITE', labelTextColor: '#C8262C', accent: '🕷️' },
  'wotworm':        { type: 'bottle', bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#FFF8E8', labelText: 'WOT', labelTextColor: '#7BA82D', accent: '🐛' },
  'grippy':         { type: 'small',  bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#E8F5F0', labelText: 'GRiP', labelTextColor: '#1E5E3A', accent: '💧' },
  'rootitude':      { type: 'small',  bodyColor: '#FFFFFF', capColor: '#1E5E3A', labelColor: '#3DA3D0', labelText: 'ROOT', labelTextColor: '#FFF8E8', accent: '🌱' },
  // Candy Rose
  'candy-rose':     { type: 'pouch',  bodyColor: '#FFFFFF', capColor: '#E89BB0', labelColor: '#FCE5EC', labelText: 'Candy', labelTextColor: '#C8527A', accent: '🌹' },
  'greenleaf-boost':{ type: 'bottle', bodyColor: '#FFFFFF', capColor: '#5C7A2E', labelColor: '#D9E89B', labelText: 'Green', labelTextColor: '#3D5A1A', accent: '🍃' },
  // Rosy
  'rosy-tablet':    { type: 'jar',    bodyColor: '#FFFFFF', capColor: '#FFFFFF', labelColor: '#FFFFFF', labelText: 'ROSE', labelTextColor: '#C8262C', accent: '💊', isWhite: true },
  'rosy-x10':       { type: 'spray',  bodyColor: '#FFFFFF', capColor: '#FFFFFF', labelColor: '#C8262C', labelText: 'X10', labelTextColor: '#FFF8E8', accent: '⚠️' },
  'rose-super-speed':{ type: 'spray', bodyColor: '#FFFFFF', capColor: '#FFFFFF', labelColor: '#FAEBEC', labelText: 'Rose', labelTextColor: '#C8527A', accent: '🌹' },
  // Go Kaset
  'sugar-go':       { type: 'bottle', bodyColor: '#FFFFFF', capColor: '#FFFFFF', labelColor: '#2A4A5C', labelText: 'Sugar', labelTextColor: '#E8DCAC', accent: '🍯' },
  'amino-go':       { type: 'bottle', bodyColor: '#FFFFFF', capColor: '#FFFFFF', labelColor: '#2D4F2D', labelText: 'Amino', labelTextColor: '#E89B2C', accent: '⚡' },
  // SV Biotech
  'humic':          { type: 'sachet', bodyColor: '#FFFFFF', capColor: '#E89B5A', labelColor: '#F5C896', labelText: 'HUMIC', labelTextColor: '#5C3A1E', accent: '🧪' },
  // Little Forest
  'little-forest':  { type: 'pouch',  bodyColor: '#E8F0F5', capColor: '#5C7A8A', labelColor: '#A8C8D5', labelText: 'Little', labelTextColor: '#2A4A5C', accent: '🔵' },
  // Organic
  'organic-f4':     { type: 'sachet', bodyColor: '#1A1A1A', capColor: '#1A1A1A', labelColor: '#1A1A1A', labelText: 'F.4', labelTextColor: '#E0C786', accent: '🌾', isDark: true },
  // Fa Jaem
  'pichoderma':     { type: 'sachet', bodyColor: '#FFFFFF', capColor: '#2D7A3D', labelColor: '#D9E89B', labelText: 'พีโค', labelTextColor: '#2D7A3D', accent: '🍃' },
};

function ProductBottle({ productId, size = 'md', className = '' }) {
  const v = PRODUCT_VISUALS[productId];
  if (!v) return null;

  const dims = {
    sm: { w: 40, h: 56 },
    md: { w: 56, h: 78 },
    lg: { w: 80, h: 110 },
  }[size];

  // Shared shadow filter
  const shadow = (
    <defs>
      <filter id={`shadow-${productId}-${size}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#1A2847" floodOpacity="0.18" />
      </filter>
      <linearGradient id={`shine-${productId}-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="white" stopOpacity="0" />
        <stop offset="30%" stopColor="white" stopOpacity="0.4" />
        <stop offset="50%" stopColor="white" stopOpacity="0.1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
  );

  const renderShape = () => {
    switch (v.type) {
      case 'bottle': // Tall narrow bottle (TIPOPEST style)
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            {/* Cap */}
            <rect x="22" y="4" width="16" height="10" rx="1.5" fill={v.capColor} />
            <rect x="22" y="12" width="16" height="2" fill={v.capColor} opacity="0.6" />
            {/* Neck */}
            <rect x="25" y="14" width="10" height="4" fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            {/* Body */}
            <path d="M 18 18 Q 18 16 20 16 L 40 16 Q 42 16 42 18 L 42 74 Q 42 76 40 76 L 20 76 Q 18 76 18 74 Z"
                  fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            {/* Label */}
            <rect x="20" y="32" width="20" height="32" fill={v.labelColor} rx="1" />
            <text x="30" y="44" textAnchor="middle" fontSize="6.5" fontWeight="700"
                  fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
            <rect x="22" y="48" width="16" height="1" fill={v.labelTextColor} opacity="0.5" />
            <text x="30" y="55" textAnchor="middle" fontSize="3.5" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">grubby</text>
            {/* Shine */}
            <rect x="20" y="16" width="22" height="60" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      case 'small': // Small bottle (GRIPPY, ROOTITUDE)
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            <rect x="24" y="10" width="12" height="8" rx="1" fill={v.capColor} />
            <rect x="26" y="18" width="8" height="3" fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            <path d="M 20 22 Q 20 20 22 20 L 38 20 Q 40 20 40 22 L 40 70 Q 40 74 36 74 L 24 74 Q 20 74 20 70 Z"
                  fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            <rect x="22" y="34" width="16" height="28" fill={v.labelColor} rx="1" />
            <text x="30" y="46" textAnchor="middle" fontSize="6" fontWeight="700"
                  fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
            <rect x="24" y="50" width="12" height="0.8" fill={v.labelTextColor} opacity="0.5" />
            <text x="30" y="56" textAnchor="middle" fontSize="3" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">grubby</text>
            <rect x="22" y="20" width="18" height="54" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      case 'jar': // Wide jar (LEAF FOREVER, SASSY SOIL, Rosy tablet)
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            <rect x="16" y="6" width="28" height="12" rx="2" fill={v.capColor} />
            <rect x="16" y="16" width="28" height="3" fill={v.capColor} opacity="0.5" />
            <path d="M 14 20 L 46 20 L 46 74 Q 46 76 44 76 L 16 76 Q 14 76 14 74 Z"
                  fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            <rect x="16" y="28" width="28" height="36" fill={v.labelColor} rx="1" />
            <text x="30" y="42" textAnchor="middle" fontSize="7" fontWeight="700"
                  fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
            <rect x="20" y="46" width="20" height="1" fill={v.labelTextColor} opacity="0.5" />
            <text x="30" y="54" textAnchor="middle" fontSize="3.5" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">grubby</text>
            <text x="30" y="61" textAnchor="middle" fontSize="2.5" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.5">FOR PLANT</text>
            <rect x="14" y="20" width="32" height="56" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      case 'spray': // Spray bottle with trigger (Rosy)
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            {/* Spray head */}
            <path d="M 22 4 L 38 4 L 40 10 L 38 14 L 22 14 L 20 10 Z" fill={v.capColor} stroke="#D8D2C0" strokeWidth="0.5" />
            <rect x="38" y="8" width="6" height="3" fill={v.capColor} />
            {/* Neck */}
            <rect x="26" y="14" width="8" height="3" fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            {/* Body */}
            <path d="M 18 18 L 42 18 L 42 74 Q 42 76 40 76 L 20 76 Q 18 76 18 74 Z"
                  fill={v.bodyColor} stroke="#D8D2C0" strokeWidth="0.5" />
            {/* Label */}
            <rect x="20" y="28" width="20" height="38" fill={v.labelColor} rx="1" />
            <text x="30" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700"
                  fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
            <rect x="22" y="46" width="16" height="0.8" fill={v.labelTextColor} opacity="0.4" />
            <text x="30" y="53" textAnchor="middle" fontSize="3" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">Rosy</text>
            <rect x="20" y="18" width="22" height="58" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      case 'pouch': // Stand-up pouch (Candy Rose, Little Forest)
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            {/* Top seal */}
            <path d="M 12 6 L 48 6 L 46 10 L 14 10 Z" fill={v.capColor} opacity="0.7" />
            <line x1="14" y1="6" x2="14" y2="10" stroke={v.capColor} strokeWidth="0.3" strokeDasharray="0.5 0.5" />
            {/* Body — stand-up shape */}
            <path d="M 14 10 L 46 10 L 44 74 Q 44 76 42 76 L 18 76 Q 16 76 16 74 Z"
                  fill={v.bodyColor} stroke={v.capColor} strokeWidth="0.5" opacity="0.95" />
            {/* Label area */}
            <rect x="16" y="22" width="28" height="42" fill={v.labelColor} rx="1.5" />
            <text x="30" y="36" textAnchor="middle" fontSize="6" fontWeight="700"
                  fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
            <rect x="20" y="40" width="20" height="0.8" fill={v.labelTextColor} opacity="0.4" />
            <text x="30" y="48" textAnchor="middle" fontSize="3" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">rose</text>
            <text x="30" y="56" textAnchor="middle" fontSize="2.5" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.5">ปุ๋ยกุหลาบ</text>
            <rect x="14" y="10" width="32" height="66" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      case 'sachet': // Flat sachet (Humic, F.4, Pichoderma)
        const isDark = v.isDark;
        return (
          <g filter={`url(#shadow-${productId}-${size})`}>
            {/* Top zip */}
            <rect x="10" y="6" width="40" height="4" fill={v.capColor} opacity={isDark ? 1 : 0.8} />
            <line x1="10" y1="8" x2="50" y2="8" stroke={isDark ? '#444' : '#999'} strokeWidth="0.3" strokeDasharray="0.8 0.4" />
            {/* Body */}
            <rect x="12" y="10" width="36" height="66" fill={v.bodyColor} stroke={v.capColor} strokeWidth="0.5" rx="1" />
            {/* Top accent stripe */}
            {!isDark && <rect x="12" y="10" width="36" height="14" fill={v.capColor} opacity="0.85" />}
            {/* Label */}
            {isDark ? (
              <>
                <rect x="14" y="26" width="32" height="46" fill="#0A0A0A" rx="1" />
                <text x="30" y="42" textAnchor="middle" fontSize="9" fontWeight="700"
                      fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
                <text x="30" y="52" textAnchor="middle" fontSize="3" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">อินทรีย์</text>
                <text x="30" y="60" textAnchor="middle" fontSize="2.5" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.5">organic</text>
              </>
            ) : (
              <>
                <rect x="14" y="28" width="32" height="44" fill={v.labelColor} rx="1" />
                <text x="30" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700"
                      fill={v.labelTextColor} fontFamily="Kanit, sans-serif">{v.labelText}</text>
                <rect x="18" y="46" width="24" height="0.6" fill={v.labelTextColor} opacity="0.4" />
                <text x="30" y="53" textAnchor="middle" fontSize="2.8" fill={v.labelTextColor} fontFamily="Kanit, sans-serif" opacity="0.7">ไตรโคเดอร์มา</text>
              </>
            )}
            <rect x="12" y="10" width="36" height="66" fill={`url(#shine-${productId}-${size})`} />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg viewBox="0 0 60 80" className={className} width={dims.w} height={dims.h} xmlns="http://www.w3.org/2000/svg">
      {shadow}
      {renderShape()}
    </svg>
  );
}

const Checkbox = ({ checked, onClick, size = 'md' }) => {
  const sz = size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';
  return (
    <button
      onClick={onClick}
      className={`${sz} rounded-full border-2 transition-all flex items-center justify-center shrink-0 ${
        checked
          ? 'bd-gd checkbox-rose scale-100'
          : 'bd-ng-40 bg-transparent hover:bd-ng'
      }`}
    >
      {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
    </button>
  );
};

/* ============================================================
   MAIN APP
   ============================================================ */

export default function App() {
  const [view, setView] = useState('today');
  const [completed, setCompleted] = useState({});
  const [treatmentMode, setTreatmentMode] = useState(false);
  const [waterVolume, setWaterVolume] = useState(5);
  const [potCount, setPotCount] = useState(40);
  const [yellowLeavesActive, setYellowLeavesActive] = useState(true);
  const [programStartDate, setProgramStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14); // default 2 weeks ago
    return d.toISOString().split('T')[0];
  });
  const [loaded, setLoaded] = useState(false);
  const [expandedProduct, setExpandedProduct] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState('foliar');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [taskDetail, setTaskDetail] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState(null);
  const [expandedMixGroup, setExpandedMixGroup] = useState(null);

  // Load state from localStorage
  useEffect(() => {
    try {
      const settings = localStorage.getItem('rose-journal-settings');
      if (settings) {
        const s = JSON.parse(settings);
        setTreatmentMode(s.treatmentMode || false);
        setWaterVolume(s.waterVolume || 5);
        setPotCount(s.potCount || 40);
        setYellowLeavesActive(s.yellowLeavesActive !== false);
        if (s.programStartDate) setProgramStartDate(s.programStartDate);
      }
    } catch (e) { console.error(e); }
    try {
      const c = localStorage.getItem('rose-journal-completed');
      if (c) setCompleted(JSON.parse(c));
    } catch (e) { console.error(e); }
    setLoaded(true);
  }, []);

  // Save settings
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem('rose-journal-settings', JSON.stringify({
        treatmentMode, waterVolume, potCount, yellowLeavesActive, programStartDate
      }));
    } catch (e) { console.error(e); }
  }, [treatmentMode, waterVolume, potCount, yellowLeavesActive, programStartDate, loaded]);

  // Save completed
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem('rose-journal-completed', JSON.stringify(completed));
    } catch (e) { console.error(e); }
  }, [completed, loaded]);

  const todayKey = dateKey(selectedDate);
  const todayCompleted = completed[todayKey] || [];

  const toggleTask = (taskId) => {
    setCompleted(prev => {
      const day = prev[todayKey] || [];
      const next = day.includes(taskId)
        ? day.filter(id => id !== taskId)
        : [...day, taskId];
      return { ...prev, [todayKey]: next };
    });
  };

  // Compute today's tasks
  const todayTasks = useMemo(() => {
    const dayOfWeek = selectedDate.getDay();
    const dayOfMonth = selectedDate.getDate();
    const tasks = [];

    // Morning water
    tasks.push({ id: 'water-am', ...DAILY_BASE[0], type: 'base' });

    // Weekly day-based task (morning ones first)
    const weeklyTask = WEEKLY_TASKS[dayOfWeek];
    if (weeklyTask && weeklyTask.title && weeklyTask.time?.includes('เช้า')) {
      tasks.push({
        id: `weekly-${dayOfWeek}`,
        type: 'weekly',
        ...weeklyTask,
      });
    }

    // Monthly tasks for today
    MONTHLY_TASKS.forEach(mt => {
      if (mt.day === dayOfMonth) {
        tasks.push({ ...mt, type: 'monthly' });
      }
    });

    // Weekly evening tasks
    if (weeklyTask && weeklyTask.title && !weeklyTask.time?.includes('เช้า')) {
      if (weeklyTask.rotation && dayOfWeek === 5) {
        // Friday booster rotation
        let boosterIdx = weekOfMonth(selectedDate) - 1;
        // If user has yellow leaves issue, prioritize GreenLeaf Boost
        if (yellowLeavesActive) {
          const greenLeafBooster = FRIDAY_BOOSTERS.find(b => b.issueRecommended === 'yellow-leaves');
          if (greenLeafBooster && weekOfMonth(selectedDate) !== 4) {
            // Show actual booster but with note
            const booster = FRIDAY_BOOSTERS[boosterIdx];
            tasks.push({
              id: `weekly-5-${boosterIdx}`,
              type: 'weekly',
              ...weeklyTask,
              ...booster,
              issueOverride: greenLeafBooster,
            });
          } else {
            const booster = FRIDAY_BOOSTERS[boosterIdx];
            tasks.push({
              id: `weekly-5-${boosterIdx}`,
              type: 'weekly',
              ...weeklyTask,
              ...booster,
            });
          }
        } else {
          const booster = FRIDAY_BOOSTERS[boosterIdx];
          tasks.push({
            id: `weekly-5-${boosterIdx}`,
            type: 'weekly',
            ...weeklyTask,
            ...booster,
          });
        }
      } else if (dayOfWeek === 1 && treatmentMode) {
        // Treatment mode replaces Monday
        tasks.push({ id: 'treatment', type: 'treatment', ...TREATMENT_TASK });
      } else {
        tasks.push({
          id: `weekly-${dayOfWeek}`,
          type: 'weekly',
          ...weeklyTask,
        });
      }
    }

    // Evening water
    tasks.push({ id: 'water-pm', ...DAILY_BASE[1], type: 'base' });

    return tasks;
  }, [selectedDate, treatmentMode, yellowLeavesActive]);

  const completedCount = todayTasks.filter(t => todayCompleted.includes(t.id)).length;
  const progressPct = todayTasks.length > 0 ? (completedCount / todayTasks.length) * 100 : 0;

  if (!loaded) {
    return (
      <div className="paper-bg min-h-screen flex items-center justify-center">
        <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
        <div className="font-display text-3xl t-navy">Rose Journal</div>
      </div>
    );
  }

  return (
    <div className="paper-bg min-h-screen pb-24 font-body t-navy">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />

      {/* Header */}
      <header className="px-5 pt-6 pb-3">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="font-accent text-sm t-ng tracking-widest uppercase">Rose · Garden · Journal</div>
            <h1 className="font-display text-3xl t-navy leading-tight mt-1">สวนกุหลาบของฉัน</h1>
          </div>
          <button
            onClick={() => setView('settings')}
            className="w-9 h-9 rounded-full bg-white/60 backdrop-blur flex items-center justify-center t-navy card-shadow"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
        {treatmentMode && (
          <div className="mt-3 b-gd-10 border bd-gd-30 rounded-2xl px-4 py-2.5 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 t-gd shrink-0" />
            <span className="text-sm t-gdr">โหมดระบาด — ใช้ Rosy X10 แทนสเปรย์ปกติ</span>
          </div>
        )}
      </header>

      {/* Views */}
      {view === 'today' && (
        <TodayView
          selectedDate={selectedDate}
          tasks={todayTasks}
          todayCompleted={todayCompleted}
          toggleTask={toggleTask}
          progressPct={progressPct}
          completedCount={completedCount}
          waterVolume={waterVolume}
          potCount={potCount}
          yellowLeavesActive={yellowLeavesActive}
          setTaskDetail={setTaskDetail}
          programStartDate={programStartDate}
          setView={setView}
        />
      )}

      {view === 'week' && (
        <WeekView
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          setView={setView}
          completed={completed}
          treatmentMode={treatmentMode}
          yellowLeavesActive={yellowLeavesActive}
          programStartDate={programStartDate}
          expandedPhase={expandedPhase}
          setExpandedPhase={setExpandedPhase}
        />
      )}

      {view === 'products' && (
        <ProductsView
          expandedProduct={expandedProduct}
          setExpandedProduct={setExpandedProduct}
          expandedCategory={expandedCategory}
          setExpandedCategory={setExpandedCategory}
          expandedMixGroup={expandedMixGroup}
          setExpandedMixGroup={setExpandedMixGroup}
        />
      )}

      {view === 'settings' && (
        <SettingsView
          treatmentMode={treatmentMode}
          setTreatmentMode={setTreatmentMode}
          waterVolume={waterVolume}
          setWaterVolume={setWaterVolume}
          potCount={potCount}
          setPotCount={setPotCount}
          yellowLeavesActive={yellowLeavesActive}
          setYellowLeavesActive={setYellowLeavesActive}
          completed={completed}
          setCompleted={setCompleted}
          programStartDate={programStartDate}
          setProgramStartDate={setProgramStartDate}
        />
      )}

      {/* Task detail modal */}
      {taskDetail && (
        <TaskDetailModal
          task={taskDetail}
          onClose={() => setTaskDetail(null)}
          waterVolume={waterVolume}
          potCount={potCount}
        />
      )}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 paper-bg border-t bd-navy-10 z-40">
        <div className="max-w-md mx-auto flex">
          {[
            { id: 'today', icon: Sun, label: 'วันนี้' },
            { id: 'week', icon: Calendar, label: 'ปฏิทิน' },
            { id: 'products', icon: BookOpen, label: 'ผลิตภัณฑ์' },
            { id: 'settings', icon: SettingsIcon, label: 'ตั้งค่า' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                view === tab.id ? 't-gd' : 't-navy-50'
              }`}
            >
              <tab.icon className="w-5 h-5" strokeWidth={view === tab.id ? 2.2 : 1.6} />
              <span className="text-[10px] font-medium tracking-wider">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

/* ============================================================
   TODAY VIEW
   ============================================================ */

function TodayView({ selectedDate, tasks, todayCompleted, toggleTask, progressPct, completedCount, waterVolume, potCount, yellowLeavesActive, setTaskDetail, programStartDate, setView }) {
  const dayName = THAI_DAYS[selectedDate.getDay()];
  const dateStr = formatThaiDate(selectedDate);
  const phaseIdx = getProgramMonth(programStartDate, selectedDate);
  const phase = YEAR_ROADMAP[phaseIdx];
  const daysSinceStart = getDaysSinceStart(programStartDate, selectedDate);
  const weekInPhase = Math.floor((daysSinceStart % 30.44) / 7) + 1;

  return (
    <div className="px-5 fade-up">
      {/* Date hero */}
      <div className="grad-navy text-white rounded-3xl px-6 py-5 deep-shadow relative overflow-hidden">
        <div className="absolute -right-8 -top-8 opacity-10">
          <RoseOrnament className="w-40 h-40 text-white" />
        </div>
        <div className="relative">
          <div className="font-accent text-sm tracking-widest t-gp opacity-80">วันนี้</div>
          <div className="font-display text-4xl mt-1 t-gp" style={{textShadow: '0 1px 12px rgba(201, 161, 74, 0.25)'}}>{dayName}</div>
          <div className="font-num text-sm t-gp opacity-90 mt-0.5">{dateStr}</div>

          {/* Progress */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full grad-progress transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-num text-sm t-gp">
              {completedCount}/{tasks.length}
            </span>
          </div>
        </div>
      </div>

      {/* Phase indicator */}
      <button
        onClick={() => setView('week')}
        className="w-full mt-3 grad-cream border bd-gold-30 rounded-2xl px-4 py-3 card-shadow text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full grad-gold flex items-center justify-center shrink-0">
            <span className="font-num text-white font-medium">{phase.month}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-accent text-[10px] uppercase tracking-widest t-gdr">เดือนที่ {phase.month} จาก 12 · สัปดาห์ที่ {weekInPhase}</div>
            <div className="font-display text-lg t-navy leading-tight truncate">{phase.title}</div>
            <div className="text-xs t-navy-70 mt-0.5 truncate">{phase.tagline}</div>
          </div>
          <ChevronRight className="w-4 h-4 t-gdr shrink-0" />
        </div>
      </button>

      {/* Tasks */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between mb-3 px-1">
          <h2 className="font-display text-2xl t-navy">วันนี้ต้องทำ</h2>
          <span className="font-accent text-xs t-ng tracking-wider">TODO</span>
        </div>

        <div className="space-y-3">
          {tasks.map((task, idx) => (
            <TaskCard
              key={task.id}
              task={task}
              completed={todayCompleted.includes(task.id)}
              onToggle={() => toggleTask(task.id)}
              onDetail={() => setTaskDetail({ ...task, waterVolume, potCount })}
              waterVolume={waterVolume}
              potCount={potCount}
              yellowLeavesActive={yellowLeavesActive}
              delay={idx * 60}
            />
          ))}
        </div>
      </div>

      {/* Tip of the day */}
      <div className="mt-8">
        <OrnamentDivider />
        <div className="b-cr2-60 border bd-gold-30 rounded-2xl px-5 py-4 mt-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full b-gold-20 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 t-gdr" />
            </div>
            <div>
              <div className="font-display text-lg t-navy leading-tight">เคล็ดลับวันนี้</div>
              <p className="text-sm t-ns mt-1 leading-relaxed">
                {getTipOfDay(selectedDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="font-accent text-sm t-ng italic">
          "Every rose has its season"
        </p>
      </div>
    </div>
  );
}

function getTipOfDay(date) {
  const tips = [
    'ฉีดพ่นทางใบควรทำตอนเย็นหลังแดดร่ม เพื่อให้ใบดูดซึมได้นาน ไม่ระเหยเร็ว',
    'เช็คใต้ใบทุกครั้งที่ฉีดพ่น — เพลี้ยและไรชอบซ่อนใต้ใบ ไม่ใช่บนใบ',
    'ดินกระถางควรชื้นแต่ไม่แฉะ ลองจิ้มนิ้วลง 2 ซม. — ถ้าแห้ง รดน้ำ',
    'ก่อนใส่ปุ๋ยเม็ด ควรพรวนหน้าดินเบาๆ เพื่อให้ปุ๋ยซึมลงดีขึ้น',
    'น้ำยาที่ผสมแล้วต้องใช้ให้หมดในวันนั้น — ฤทธิ์ลดลงเร็ว',
    'ใบเหลืองที่โคนต้นเป็นเรื่องปกติ (ใบแก่) — กังวลเฉพาะตอนใบใหม่/ใบบนเหลือง',
    'ตัดดอกที่บานเต็มที่ออก ช่วยกระตุ้นต้นแตกดอกใหม่',
  ];
  return tips[date.getDate() % tips.length];
}

/* ============================================================
   TASK CARD
   ============================================================ */

function TaskCard({ task, completed, onToggle, onDetail, waterVolume, potCount, yellowLeavesActive, delay }) {
  const isBase = task.type === 'base';
  const isMonthly = task.type === 'monthly';
  const isTreatment = task.type === 'treatment';

  if (isBase) {
    return (
      <div
        className="bg-white/50 rounded-2xl px-4 py-3 flex items-center gap-3 card-shadow fade-up"
        style={{ animationDelay: `${delay}ms` }}
      >
        <Checkbox checked={completed} onClick={onToggle} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <TaskIcon type={task.icon} className="w-4 h-4 t-ng" />
            <span className={`font-medium ${completed ? 'line-through t-navy-40' : 't-navy'}`}>
              {task.title}
            </span>
          </div>
          <div className="text-xs t-navy-60 mt-0.5">{task.time} · {task.note}</div>
        </div>
      </div>
    );
  }

  const bgClass = isMonthly
    ? 'grad-cream border bd-gold-30'
    : isTreatment
    ? 'grad-alert border bd-gd-30'
    : 'bg-white border bd-navy-8';

  return (
    <div
      className={`${bgClass} rounded-2xl card-shadow fade-up overflow-hidden`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="px-4 py-4">
        <div className="flex items-start gap-3">
          <Checkbox checked={completed} onClick={onToggle} size="lg" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <TaskIcon
                type={task.icon}
                className={`w-4 h-4 ${
                  isMonthly ? 't-gdr' : isTreatment ? 't-gd' : 't-navy'
                }`}
              />
              {isMonthly && (
                <span className="font-accent text-[10px] uppercase tracking-widest t-gdr b-gold-15 px-2 py-0.5 rounded-full">
                  รายเดือน
                </span>
              )}
              {isTreatment && (
                <span className="font-accent text-[10px] uppercase tracking-widest t-gd b-gd-15 px-2 py-0.5 rounded-full">
                  ระบาด
                </span>
              )}
              <span className="text-[10px] tracking-wider t-navy-50 uppercase">{task.time}</span>
            </div>
            <h3 className={`font-display text-xl mt-1 leading-tight ${completed ? 'line-through t-navy-40' : 't-navy'}`}>
              {task.title}
            </h3>
            {task.tagline && (
              <p className="text-sm t-navy-70 mt-1">{task.tagline}</p>
            )}

            {/* Recipe summary */}
            {task.recipe && task.recipe.length > 0 && task.recipe[0].amount !== 0 && (
              <div className="mt-3 bg-white/60 rounded-xl p-3 border bd-navy-10">
                <div className="text-[10px] tracking-widest uppercase t-ng font-accent">สูตร · Recipe</div>
                <div className="space-y-1.5 mt-1.5">
                  {task.recipe.map((r, i) => {
                    const product = PRODUCTS[r.product];
                    if (!product) return null;
                    const isFollow = r.perPot;
                    const totalAmount = isFollow ? r.amount * potCount : r.amount * waterVolume;
                    return (
                      <div key={i} className="flex items-baseline justify-between gap-2">
                        <span className="text-sm t-navy-90">{product.name}</span>
                        <div className="font-num text-sm t-navy tabular-nums">
                          {isFollow
                            ? `${r.amount} ${r.unit} × ${potCount} กระถาง`
                            : `${r.amount} ${r.unit}/L`}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {task.recipe.some(r => !r.perPot) && task.recipe[0].amount !== 0 && (
                  <div className="mt-2 pt-2 border-t bd-navy-10 flex items-baseline justify-between">
                    <span className="text-xs t-navy-60">รวมสำหรับน้ำ {waterVolume} ลิตร:</span>
                    <span className="font-num text-sm font-medium t-gd">
                      {task.recipe.filter(r => !r.perPot).map((r, i) => {
                        const product = PRODUCTS[r.product];
                        return `${product.name.split(' ')[0]} ${(r.amount * waterVolume).toFixed(1)} ${r.unit}`;
                      }).join(' + ')}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Ready to use indicator */}
            {task.recipe && task.recipe[0]?.amount === 0 && (
              <div className="mt-3 bg-white/60 rounded-xl p-3 border bd-navy-10 text-sm">
                <span className="font-medium t-navy">พร้อมใช้</span>
                <span className="t-navy-60"> — เขย่าขวดและฉีดได้เลย ไม่ต้องผสมน้ำ</span>
              </div>
            )}

            {/* Why */}
            {task.why && (
              <div className="mt-2.5 text-sm t-navy-75 leading-relaxed">
                <span className="font-accent italic t-ng">เพราะ — </span>
                {task.why}
              </div>
            )}

            {/* Yellow leaves note for Friday */}
            {yellowLeavesActive && task.issueOverride && (
              <div className="mt-3 b-gold-10 border bd-gold-30 rounded-xl px-3 py-2 flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 t-gdr shrink-0 mt-0.5" />
                <div className="text-xs t-gdr">
                  คุณมีปัญหาใบเหลือง — แนะนำใช้ <span className="font-medium">{task.issueOverride.title}</span> ทุกศุกร์จนใบกลับมาเขียว แล้วค่อยกลับมาหมุนเวียน
                </div>
              </div>
            )}

            <button
              onClick={onDetail}
              className="mt-3 text-xs t-gd flex items-center gap-1 font-medium hover:gap-2 transition-all"
            >
              ดูรายละเอียดเต็ม <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TASK DETAIL MODAL
   ============================================================ */

function TaskDetailModal({ task, onClose, waterVolume, potCount }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="paper-bg w-full sm:max-w-md sm:rounded-3xl rounded-t-3xl max-h-[90vh] overflow-y-auto deep-shadow bloom"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 paper-bg border-b bd-navy-10 px-5 py-3 flex items-center justify-between z-10">
          <div className="font-accent text-xs uppercase tracking-widest t-ng">รายละเอียดงาน</div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center gap-2 mb-2">
            <TaskIcon type={task.icon} className="w-5 h-5 t-gd" />
            <span className="text-xs tracking-wider t-navy-60 uppercase">{task.time}</span>
          </div>
          <h2 className="font-display text-3xl t-navy leading-tight">{task.title}</h2>
          {task.tagline && <p className="text-sm t-navy-70 mt-1">{task.tagline}</p>}

          <OrnamentDivider />

          {task.recipe && task.recipe[0]?.amount !== 0 && (
            <>
              <h3 className="font-display text-xl t-navy mb-2">วิธีผสม</h3>
              <div className="bg-white/70 rounded-2xl p-4 border bd-navy-10 space-y-2">
                {task.recipe.map((r, i) => {
                  const product = PRODUCTS[r.product];
                  if (!product) return null;
                  return (
                    <div key={i} className="flex items-baseline justify-between gap-2 py-1.5 border-b bd-navy-5 last:border-0">
                      <div>
                        <div className="text-sm font-medium t-navy">{product.name}</div>
                        <div className="text-xs t-navy-60">{product.thaiName}</div>
                      </div>
                      <div className="text-right font-num">
                        <div className="text-base font-medium t-gd">
                          {r.perPot
                            ? `${r.amount} ${r.unit}`
                            : `${(r.amount * waterVolume).toFixed(1)} ${r.unit}`}
                        </div>
                        {!r.perPot && (
                          <div className="text-[10px] t-navy-50">น้ำ {waterVolume} ลิตร</div>
                        )}
                        {r.perPot && (
                          <div className="text-[10px] t-navy-50">รวม {potCount} กระถาง</div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {task.recipe.some(r => !r.perPot) && (
                  <div className="text-xs t-navy-60 mt-2 pt-2 border-t bd-navy-10">
                    เติมน้ำเปล่าให้ครบ {waterVolume} ลิตร แล้วผสมตามลำดับ
                  </div>
                )}
              </div>
            </>
          )}

          {task.tips && task.tips.length > 0 && (
            <>
              <h3 className="font-display text-xl t-navy mt-5 mb-2">ข้อควรรู้</h3>
              <ul className="space-y-2">
                {task.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2.5 text-sm t-navy-85 leading-relaxed">
                    <span className="t-gold font-display text-lg leading-none mt-0.5">·</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {task.why && (
            <div className="mt-5 b-ng-8 border bd-ng-25 rounded-2xl p-4">
              <div className="font-accent text-xs uppercase tracking-widest t-ns mb-1">เหตุผล</div>
              <p className="text-sm t-navy-85 leading-relaxed">{task.why}</p>
            </div>
          )}

          {task.products && task.products.length > 0 && (
            <>
              <h3 className="font-display text-xl t-navy mt-5 mb-2">ผลิตภัณฑ์ที่ใช้</h3>
              <div className="space-y-2">
                {task.products.map(pid => {
                  const p = PRODUCTS[pid];
                  if (!p) return null;
                  return (
                    <div key={pid} className="bg-white/60 rounded-xl p-3 border bd-navy-10 flex items-start gap-3">
                      <ProductBottle productId={pid} size="md" className="shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-medium t-navy">{p.name}</span>
                          <span className="text-xs t-navy-50 shrink-0">{p.size}</span>
                        </div>
                        <div className="text-xs t-navy-60 mt-0.5">{p.thaiName}</div>
                        <div className="text-xs t-navy mt-1.5">{p.mix}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <div className="h-6" />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   WEEK VIEW
   ============================================================ */

function WeekView({ selectedDate, setSelectedDate, setView, completed, treatmentMode, yellowLeavesActive, programStartDate, expandedPhase, setExpandedPhase }) {
  const [calMode, setCalMode] = useState('month'); // 'week' | 'month' | 'year'
  const [viewMonth, setViewMonth] = useState(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), 1);
  });

  // Generate 14 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    days.push(d);
  }

  // Generate month grid
  const monthGrid = useMemo(() => {
    const y = viewMonth.getFullYear();
    const m = viewMonth.getMonth();
    const firstDay = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0);
    const startPad = firstDay.getDay(); // 0=Sunday
    const totalDays = lastDay.getDate();
    const cells = [];
    // padding before
    for (let i = 0; i < startPad; i++) cells.push(null);
    // days
    for (let d = 1; d <= totalDays; d++) cells.push(new Date(y, m, d));
    // padding after to fill weeks
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [viewMonth]);

  const currentPhaseIdx = getProgramMonth(programStartDate, today);

  const getDayTasks = (date) => {
    if (!date) return [];
    const dow = date.getDay();
    const dom = date.getDate();
    const tasks = [];

    const wt = WEEKLY_TASKS[dow];
    if (wt && wt.title) {
      if (wt.rotation && dow === 5) {
        const wom = weekOfMonth(date) - 1;
        const booster = FRIDAY_BOOSTERS[wom];
        tasks.push({ title: booster.title, icon: 'booster' });
      } else if (dow === 1 && treatmentMode) {
        tasks.push({ title: TREATMENT_TASK.title, icon: 'emergency' });
      } else {
        tasks.push({ title: wt.title, icon: wt.icon });
      }
    }

    MONTHLY_TASKS.forEach(mt => {
      if (mt.day === dom) tasks.push({ title: mt.title, icon: mt.icon });
    });

    return tasks;
  };

  const shiftMonth = (delta) => {
    const m = new Date(viewMonth);
    m.setMonth(m.getMonth() + delta);
    setViewMonth(m);
  };

  return (
    <div className="px-5 fade-up">
      <div className="grad-navy text-white rounded-3xl px-6 py-5 deep-shadow">
        <div className="font-accent text-sm tracking-widest t-gp opacity-80">ปฏิทิน</div>
        <h2 className="font-display text-3xl mt-1 t-gp">ปฏิทินการดูแล</h2>
        <p className="text-sm t-gp-80 mt-1">เดือน · สัปดาห์ · รายปี</p>
      </div>

      {/* Mode tabs */}
      <div className="mt-4 flex gap-1 b-cr2-60 rounded-full p-1">
        {[
          { id: 'month', label: 'เดือน' },
          { id: 'week', label: '14 วัน' },
          { id: 'year', label: 'รายปี' },
        ].map(m => (
          <button
            key={m.id}
            onClick={() => setCalMode(m.id)}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
              calMode === m.id ? 'grad-gold text-white' : 't-navy-60'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Month grid view */}
      {calMode === 'month' && (
        <div className="mt-5 bloom">
          <div className="flex items-center justify-between mb-3 px-1">
            <button onClick={() => shiftMonth(-1)} className="w-9 h-9 rounded-full b-navy-grey-8 t-navy flex items-center justify-center">
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <div className="text-center">
              <div className="font-display text-xl t-navy leading-tight">
                {THAI_MONTHS[viewMonth.getMonth()]}
              </div>
              <div className="font-num text-xs t-navy-50">{viewMonth.getFullYear() + 543}</div>
            </div>
            <button onClick={() => shiftMonth(1)} className="w-9 h-9 rounded-full b-navy-grey-8 t-navy flex items-center justify-center">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day-of-week header */}
          <div className="grid grid-cols-7 gap-1 mb-1.5">
            {THAI_DAYS_SHORT.map((d, i) => (
              <div key={i} className={`text-center font-accent text-[10px] uppercase tracking-wider py-1 ${
                i === 0 || i === 6 ? 't-gdr' : 't-ng'
              }`}>{d}</div>
            ))}
          </div>

          {/* Calendar cells */}
          <div className="grid grid-cols-7 gap-1">
            {monthGrid.map((d, i) => {
              if (!d) return <div key={i} className="aspect-square" />;
              const isToday = dateKey(d) === dateKey(today);
              const tasks = getDayTasks(d);
              const dayCompleted = completed[dateKey(d)] || [];
              const isWeekend = d.getDay() === 0 || d.getDay() === 6;
              const hasMajorTask = tasks.some(t => t.icon === 'spray-combo' || t.icon === 'tablet' || t.icon === 'bio' || t.icon === 'soil' || t.icon === 'root');
              const hasBooster = tasks.some(t => t.icon === 'booster' || t.icon === 'granular' || t.icon === 'emergency');

              return (
                <button
                  key={i}
                  onClick={() => { setSelectedDate(d); setView('today'); }}
                  className={`aspect-square rounded-xl p-1 flex flex-col items-center justify-center transition-all ${
                    isToday
                      ? 'grad-gold text-white card-shadow scale-105'
                      : 'bg-white/60 border bd-navy-8 hover:bd-gold'
                  }`}
                >
                  <span className={`font-num text-base leading-none ${
                    isToday ? 'text-white' : isWeekend ? 't-gdr' : 't-navy'
                  }`}>
                    {d.getDate()}
                  </span>
                  {/* Task dots */}
                  <div className="flex gap-0.5 mt-1 h-1.5">
                    {hasMajorTask && (
                      <div className={`w-1.5 h-1.5 rounded-full ${isToday ? 'bg-white' : 'b-gd'}`} />
                    )}
                    {hasBooster && (
                      <div className={`w-1.5 h-1.5 rounded-full ${isToday ? 'bg-white/70' : 'b-ng'}`} />
                    )}
                  </div>
                  {dayCompleted.length > 0 && !isToday && (
                    <div className="absolute mt-7 text-[8px] t-gd font-num">✓</div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 bg-white/60 rounded-xl border bd-navy-8 p-3">
            <div className="font-accent text-[10px] uppercase tracking-widest t-gdr mb-2">สัญลักษณ์</div>
            <div className="grid grid-cols-2 gap-2 text-xs t-navy-85">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full b-gd" />
                งานใหญ่ (สเปรย์/ราดดิน)
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full b-ng" />
                งานเสริม (ปุ๋ยเม็ด/บูสเตอร์)
              </div>
            </div>
            <div className="text-xs t-navy-60 mt-2">แตะวันใดก็ได้เพื่อดูรายละเอียดและเช็คงาน</div>
          </div>
        </div>
      )}

      {/* 14 days view (existing) */}
      {calMode === 'week' && (
        <div className="mt-5 bloom space-y-2">
          {days.map((d, i) => {
            const isToday = dateKey(d) === dateKey(today);
            const isSelected = dateKey(d) === dateKey(selectedDate);
            const tasks = getDayTasks(d);
            const dayCompleted = completed[dateKey(d)] || [];

            return (
              <button
                key={i}
                onClick={() => { setSelectedDate(d); setView('today'); }}
                className={`w-full text-left rounded-2xl p-4 transition-all card-shadow ${
                  isToday
                    ? 'grad-gold text-white'
                    : isSelected
                    ? 'b-ng-15 border bd-ng-30'
                    : 'bg-white/60 border bd-navy-8'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 text-center shrink-0 ${isToday ? 'text-white' : 't-navy'}`}>
                    <div className={`font-accent text-xs uppercase ${isToday ? 'text-white/80' : 't-ng'}`}>
                      {THAI_DAYS_SHORT[d.getDay()]}
                    </div>
                    <div className="font-num text-2xl leading-tight">{d.getDate()}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs ${isToday ? 'text-white/70' : 't-navy-50'}`}>
                      {THAI_MONTHS[d.getMonth()].slice(0, 3)}
                    </div>
                    {tasks.length === 0 ? (
                      <div className={`text-sm mt-0.5 ${isToday ? 'text-white/80' : 't-navy-60'}`}>
                        รดน้ำเช้า-เย็น
                      </div>
                    ) : (
                      <div className="space-y-0.5 mt-0.5">
                        {tasks.map((t, ti) => (
                          <div key={ti} className={`text-sm flex items-center gap-1.5 ${isToday ? 'text-white' : 't-navy-85'}`}>
                            <TaskIcon type={t.icon} className="w-3 h-3" />
                            <span className="truncate">{t.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {dayCompleted.length > 0 && (
                    <div className={`text-xs font-num ${isToday ? 'text-white/80' : 't-ng'}`}>
                      {dayCompleted.length}✓
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Year roadmap */}
      {calMode === 'year' && (
      <div className="mt-5 bloom">
        <div className="px-1 mb-3">
          <div className="font-accent text-xs uppercase tracking-widest t-gdr">แผนรายปี</div>
          <h3 className="font-display text-2xl t-navy">12 เดือน · 12 ระยะ</h3>
          <p className="text-xs t-navy-60 mt-1">วงจรการดูแลกุหลาบครบหนึ่งปี — แตะเพื่อดูรายละเอียดแต่ละระยะ</p>
        </div>
        <div className="space-y-2">
          {YEAR_ROADMAP.map((phase, i) => {
            const isCurrent = i === currentPhaseIdx;
            const isExpanded = expandedPhase === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border card-shadow overflow-hidden ${
                  isCurrent ? 'b-cr2 bd-gold' : 'bg-white/60 bd-navy-8'
                }`}
              >
                <button
                  onClick={() => setExpandedPhase(isExpanded ? null : i)}
                  className="w-full text-left px-4 py-3 flex items-center gap-3"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-num ${
                    isCurrent ? 'grad-gold text-white' : 'b-navy-grey-8 t-navy'
                  }`}>
                    {phase.month}
                  </div>
                  <div className="flex-1 min-w-0">
                    {isCurrent && (
                      <div className="font-accent text-[9px] uppercase tracking-widest t-gdr">ตอนนี้</div>
                    )}
                    <div className="font-display text-lg t-navy leading-tight">{phase.title}</div>
                    <div className="text-xs t-navy-60 truncate">{phase.tagline}</div>
                  </div>
                  <ChevronDown className={`w-4 h-4 t-navy-50 transition-transform shrink-0 ${isExpanded ? 'rotate-180' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 bloom">
                    <p className="text-sm t-navy-85 leading-relaxed mb-3">{phase.summary}</p>

                    <PhaseDetail label="ปรับสเปรย์รายสัปดาห์" value={phase.weeklyAdjust} />
                    <PhaseDetail label="ปุ๋ยเม็ด" value={phase.granular} />
                    <PhaseDetail label="สเปรย์เสริมวันศุกร์" value={phase.fridayBooster} />
                    {phase.avoid && phase.avoid !== '-' && (
                      <PhaseDetail label="หลีกเลี่ยง" value={phase.avoid} warn />
                    )}

                    {phase.keyProducts && phase.keyProducts.length > 0 && (
                      <div className="mt-3">
                        <div className="font-accent text-[10px] uppercase tracking-widest t-gdr mb-1.5">ผลิตภัณฑ์หลักของเดือนนี้</div>
                        <div className="flex flex-wrap gap-1.5">
                          {phase.keyProducts.map(pid => (
                            <span key={pid} className="text-xs px-2.5 py-1 rounded-full b-gold-15 t-gd font-medium">
                              {PRODUCTS[pid]?.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {phase.tips && phase.tips.length > 0 && (
                      <div className="mt-3">
                        <div className="font-accent text-[10px] uppercase tracking-widest t-gdr mb-1.5">เคล็ดลับ</div>
                        <ul className="space-y-1">
                          {phase.tips.map((tip, ti) => (
                            <li key={ti} className="flex gap-2 text-sm t-navy-85 leading-relaxed">
                              <span className="t-gold font-display text-lg leading-none mt-0.5">·</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
}

function PhaseDetail({ label, value, warn }) {
  return (
    <div className={`rounded-xl p-2.5 mb-2 ${warn ? 'b-gold-10 border bd-gold-30' : 'bg-white/60 border bd-navy-8'}`}>
      <div className={`font-accent text-[10px] uppercase tracking-widest ${warn ? 't-gdr' : 't-ng'}`}>{label}</div>
      <div className="text-sm t-navy-85 leading-snug mt-0.5">{value}</div>
    </div>
  );
}

/* ============================================================
   PRODUCTS VIEW
   ============================================================ */

const CATEGORIES = [
  { id: 'foliar', title: 'บำรุงใบ', en: 'Foliar Nutrition', icon: Leaf, color: '#2D3D5F' },
  { id: 'pest', title: 'ป้องกัน-กำจัดแมลง', en: 'Pest Control', icon: Bug, color: '#B8923D' },
  { id: 'pest-emergency', title: 'กำจัดแมลงสูตรเข้มข้น', en: 'Emergency', icon: AlertCircle, color: '#8A6B2E' },
  { id: 'foliar-boost', title: 'สเปรย์เสริม-บำรุงด่วน', en: 'Booster Sprays', icon: Sparkles, color: '#C9A14A' },
  { id: 'granular', title: 'ปุ๋ยเม็ด', en: 'Granular', icon: Sprout, color: '#8A6B2E' },
  { id: 'soil', title: 'บำรุงดิน', en: 'Soil', icon: Beaker, color: '#2D3D5F' },
  { id: 'soil-bio', title: 'จุลินทรีย์ทางดิน', en: 'Soil Biologicals', icon: Sprout, color: '#2D3D5F' },
  { id: 'root', title: 'บำรุงราก', en: 'Root', icon: FlaskConical, color: '#3D5F8A' },
  { id: 'tablet', title: 'ยาเม็ดฝังดิน', en: 'Tablets', icon: Shield, color: '#8A6B2E' },
  { id: 'helper', title: 'ตัวช่วยเสริม', en: 'Helpers', icon: Droplets, color: '#5C6B8A' },
];

function ProductsView({ expandedProduct, setExpandedProduct, expandedCategory, setExpandedCategory, expandedMixGroup, setExpandedMixGroup }) {
  return (
    <div className="px-5 fade-up">
      <div className="grad-navy text-white rounded-3xl px-6 py-5 deep-shadow">
        <div className="font-accent text-sm tracking-widest t-gp opacity-80">คลังผลิตภัณฑ์</div>
        <h2 className="font-display text-3xl mt-1 t-gp">ทุกตัวที่คุณมี</h2>
        <p className="text-sm t-gp-80 mt-1">18 ผลิตภัณฑ์ · 8 แบรนด์ · 7 กลุ่มผสม</p>
      </div>

      {/* Mixing Guide */}
      <div className="mt-5">
        <div className="px-1 mb-3">
          <div className="font-accent text-xs uppercase tracking-widest t-gdr">คู่มือผสม</div>
          <h3 className="font-display text-2xl t-navy">ผสมรวมกันได้ไหม?</h3>
          <p className="text-xs t-navy-60 mt-1">แบ่งเป็น 6 กลุ่ม — ในกลุ่มเดียวกันผสมได้ ข้ามกลุ่มห้ามผสม</p>
        </div>
        <div className="space-y-2">
          {MIXING_GROUPS.map((group, i) => {
            const isExpanded = expandedMixGroup === group.id;
            return (
              <div key={group.id} className={`rounded-2xl border card-shadow overflow-hidden ${
                group.canMix ? 'b-cr2 bd-gold' : 'bg-white/60 bd-navy-8'
              }`}>
                <button
                  onClick={() => setExpandedMixGroup(isExpanded ? null : group.id)}
                  className="w-full text-left px-4 py-3 flex items-center gap-3"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-display text-lg ${
                    group.canMix ? 'grad-gold text-white' : 'b-navy-grey-8 t-navy'
                  }`}>
                    {group.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-base t-navy leading-tight">{group.name}</div>
                    <div className="text-xs t-navy-60 mt-0.5 truncate">{group.rule}</div>
                  </div>
                  {group.canMix && (
                    <span className="font-accent text-[9px] uppercase tracking-widest t-gdr b-gold-15 px-2 py-0.5 rounded-full">ผสมได้</span>
                  )}
                  <ChevronDown className={`w-4 h-4 t-navy-50 transition-transform shrink-0 ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 bloom">
                    <div className="rounded-xl b-gold-10 border bd-gold-30 p-3 mb-3">
                      <div className="font-accent text-[10px] uppercase tracking-widest t-gdr">กฎ</div>
                      <div className="text-sm t-navy-85 mt-0.5">{group.rule}</div>
                    </div>
                    <div className="space-y-1 mb-3">
                      <div className="font-accent text-[10px] uppercase tracking-widest t-gdr">สมาชิกในกลุ่ม</div>
                      {group.products.map(pid => {
                        const p = PRODUCTS[pid];
                        if (!p) return null;
                        return (
                          <div key={pid} className="flex items-center gap-3 bg-white/60 rounded-lg px-3 py-2 border bd-navy-8">
                            <ProductBottle productId={pid} size="sm" className="shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium t-navy">{p.name}</div>
                              <div className="text-xs t-navy-60">{p.thaiName}</div>
                            </div>
                            <div className="text-[10px] font-num t-gd shrink-0 text-right">{p.dose}</div>
                          </div>
                        );
                      })}
                    </div>
                    <PhaseDetail label="ลำดับการผสม" value={group.order} />
                    {group.note && <PhaseDetail label="หมายเหตุ" value={group.note} />}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="mt-8">
        <OrnamentDivider />
        <div className="px-1 mb-3">
          <div className="font-accent text-xs uppercase tracking-widest t-gdr">แบรนด์</div>
          <h3 className="font-display text-2xl t-navy">7 ยี่ห้อที่ใช้</h3>
        </div>
        <div className="space-y-2">
          {BRAND_LIST.map(brand => (
            <div key={brand.id} className="bg-white/60 rounded-2xl border bd-navy-8 px-4 py-3 card-shadow">
              <div className="flex items-baseline justify-between">
                <div className="font-display text-lg t-navy">{brand.name}</div>
                <div className="font-num text-xs t-navy-50">{brand.products.length} ตัว</div>
              </div>
              <div className="text-xs t-navy-60 mt-0.5">{brand.tagline}</div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {brand.products.map(pid => (
                  <span key={pid} className="text-xs px-2 py-0.5 rounded-full b-navy-grey-8 t-navy-85">
                    {PRODUCTS[pid]?.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mt-8">
        <OrnamentDivider />
        <div className="px-1 mb-3">
          <div className="font-accent text-xs uppercase tracking-widest t-gdr">รายตัว</div>
          <h3 className="font-display text-2xl t-navy">ข้อมูลแต่ละผลิตภัณฑ์</h3>
        </div>
        <div className="space-y-2">
          {CATEGORIES.map(cat => {
          const products = Object.entries(PRODUCTS).filter(([_, p]) => p.category === cat.id);
          if (products.length === 0) return null;
          const isOpen = expandedCategory === cat.id;
          return (
            <div key={cat.id} className="bg-white/60 rounded-2xl border bd-navy-8 overflow-hidden card-shadow">
              <button
                onClick={() => setExpandedCategory(isOpen ? null : cat.id)}
                className="w-full px-4 py-3 flex items-center gap-3"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${cat.color}18` }}
                >
                  <cat.icon className="w-4 h-4" style={{ color: cat.color }} />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-display text-lg t-navy leading-tight">{cat.title}</div>
                  <div className="font-accent text-[10px] uppercase tracking-widest t-ng">{cat.en} · {products.length} รายการ</div>
                </div>
                <ChevronDown className={`w-4 h-4 t-navy-50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="border-t bd-navy-10 divide-rule">
                  {products.map(([id, p]) => (
                    <ProductRow key={id} id={id} product={p} expanded={expandedProduct === id} onToggle={() => setExpandedProduct(expandedProduct === id ? null : id)} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}

function ProductRow({ id, product, expanded, onToggle }) {
  return (
    <div>
      <button onClick={onToggle} className="w-full px-4 py-3 text-left flex items-center gap-3">
        <ProductBottle productId={id} size="sm" className="shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-medium t-navy">{product.name}</span>
            <span className="font-num text-xs t-navy-50 shrink-0">{product.size}</span>
          </div>
          <div className="text-xs t-navy-60 mt-0.5">{product.thaiName}</div>
        </div>
      </button>
      {expanded && (
        <div className="px-4 pb-4 space-y-2 bloom">
          <Row label="อัตราใช้" value={product.dose} />
          <Row label="วิธีใช้" value={product.spray} />
          <Row label="ทำไมใช้" value={product.why} />
          <Row label="ผสมรวม?" value={product.mix} highlight />
        </div>
      )}
    </div>
  );
}

function Row({ label, value, highlight }) {
  return (
    <div className={`rounded-xl p-3 ${highlight ? 'b-ng-10 border bd-ng-25' : 'bg-white/50'}`}>
      <div className="font-accent text-[10px] uppercase tracking-widest t-ng mb-0.5">{label}</div>
      <div className="text-sm t-navy-85 leading-relaxed">{value}</div>
    </div>
  );
}

/* ============================================================
   SETTINGS VIEW
   ============================================================ */

function SettingsView({ treatmentMode, setTreatmentMode, waterVolume, setWaterVolume, potCount, setPotCount, yellowLeavesActive, setYellowLeavesActive, completed, setCompleted, programStartDate, setProgramStartDate }) {
  return (
    <div className="px-5 fade-up">
      <div className="grad-navy text-white rounded-3xl px-6 py-5 deep-shadow">
        <div className="font-accent text-sm tracking-widest t-gp opacity-80">ตั้งค่า</div>
        <h2 className="font-display text-3xl mt-1 t-gp">ปรับให้พอดีคุณ</h2>
      </div>

      <div className="mt-5 space-y-3">
        {/* Program start date */}
        <div className="b-cr2 rounded-2xl border bd-gold p-4 card-shadow">
          <div className="font-display text-lg t-navy">วันที่เริ่มปลูก</div>
          <div className="text-xs t-navy-60 mb-3">ใช้คำนวณ "ตอนนี้อยู่เดือนที่เท่าไหร่" ของแผนรายปี</div>
          <input
            type="date"
            value={programStartDate}
            onChange={e => setProgramStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border bd-gold bg-white t-navy font-num text-base"
            style={{ fontFamily: 'Kanit, sans-serif' }}
          />
        </div>

        {/* Pot count */}
        <div className="bg-white/60 rounded-2xl border bd-navy-8 p-4 card-shadow">
          <div className="font-display text-lg t-navy">จำนวนกระถาง</div>
          <div className="text-xs t-navy-60 mb-3">ใช้คำนวณปริมาณปุ๋ยเม็ดและยาฝังดิน</div>
          <div className="flex items-center gap-3">
            <button onClick={() => setPotCount(Math.max(1, potCount - 5))} className="w-10 h-10 rounded-full b-navy-8 t-navy text-lg font-medium">−</button>
            <div className="flex-1 text-center font-num text-3xl t-gd">{potCount}</div>
            <button onClick={() => setPotCount(potCount + 5)} className="w-10 h-10 rounded-full b-navy-8 t-navy text-lg font-medium">+</button>
          </div>
        </div>

        {/* Water volume */}
        <div className="bg-white/60 rounded-2xl border bd-navy-8 p-4 card-shadow">
          <div className="font-display text-lg t-navy">ปริมาณน้ำต่อการพ่น 1 ครั้ง</div>
          <div className="text-xs t-navy-60 mb-3">ขนาดถังพ่นที่คุณใช้ — เพื่อคำนวณส่วนผสม</div>
          <div className="flex items-center gap-3">
            <button onClick={() => setWaterVolume(Math.max(1, waterVolume - 1))} className="w-10 h-10 rounded-full b-navy-8 t-navy text-lg font-medium">−</button>
            <div className="flex-1 text-center">
              <span className="font-num text-3xl t-gd">{waterVolume}</span>
              <span className="text-base t-navy-60 ml-1">ลิตร</span>
            </div>
            <button onClick={() => setWaterVolume(waterVolume + 1)} className="w-10 h-10 rounded-full b-navy-8 t-navy text-lg font-medium">+</button>
          </div>
        </div>

        {/* Yellow leaves issue */}
        <div className="bg-white/60 rounded-2xl border bd-navy-8 p-4 card-shadow">
          <div className="flex items-start gap-3">
            <Checkbox checked={yellowLeavesActive} onClick={() => setYellowLeavesActive(!yellowLeavesActive)} />
            <div className="flex-1">
              <div className="font-display text-lg t-navy leading-tight">มีปัญหาใบเหลือง/ใบซีด</div>
              <div className="text-xs t-navy-60 mt-1">เปิดอันนี้ไว้ ระบบจะแนะนำ GreenLeaf Boost ในวันศุกร์เป็นพิเศษ ปิดเมื่อใบกลับมาเขียวแล้ว</div>
            </div>
          </div>
        </div>

        {/* Treatment mode */}
        <div className="grad-alert rounded-2xl border bd-gd-25 p-4 card-shadow">
          <div className="flex items-start gap-3">
            <Checkbox checked={treatmentMode} onClick={() => setTreatmentMode(!treatmentMode)} />
            <div className="flex-1">
              <div className="font-display text-lg t-gdr leading-tight">โหมดระบาด</div>
              <div className="text-xs t-gdr-80 mt-1">
                เปิดเมื่อพบเพลี้ยไฟ/หนอนระบาดหนัก — ใช้ Rosy X10 แทนสเปรย์ Grubby ในวันจันทร์ ฉีดทุก 2-4 วัน หายดีแล้วปิดกลับ
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="b-cr2 rounded-2xl border bd-gold-30 p-4 card-shadow">
          <div className="font-display text-lg t-navy">สรุปการดูแล</div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div>
              <div className="font-accent text-[10px] uppercase tracking-widest t-gdr">วันที่ติดตาม</div>
              <div className="font-num text-2xl t-navy">{Object.keys(completed).length}</div>
            </div>
            <div>
              <div className="font-accent text-[10px] uppercase tracking-widest t-gdr">งานที่ทำสำเร็จ</div>
              <div className="font-num text-2xl t-navy">
                {Object.values(completed).reduce((sum, arr) => sum + arr.length, 0)}
              </div>
            </div>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={() => {
            if (confirm('ล้างประวัติการเช็คทั้งหมด? (การตั้งค่าจะคงอยู่)')) {
              setCompleted({});
            }
          }}
          className="w-full bg-white/40 rounded-2xl border bd-gd-20 p-4 t-gd flex items-center justify-center gap-2 text-sm font-medium"
        >
          <RotateCcw className="w-4 h-4" />
          ล้างประวัติการเช็ค
        </button>

        {/* Footer */}
        <div className="text-center mt-6">
          <RoseOrnament className="w-8 h-8 t-ng mx-auto opacity-50" />
          <p className="font-accent text-xs t-ng mt-2 tracking-wider">
            Made with care for your garden
          </p>
          <p className="text-[10px] t-navy-40 mt-1">
            ข้อมูลทั้งหมดบันทึกในเครื่องของคุณเอง
          </p>
        </div>
      </div>
    </div>
  );
}
