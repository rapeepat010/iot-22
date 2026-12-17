# Smart Farm Control System (Blynk IoT Dashboard)

ระบบเว็บแดชบอร์ดสำหรับตรวจสอบสภาพแวดล้อมและสถานะอุปกรณ์ของ **Smart Farm** โดยเชื่อมต่อข้อมูลแบบเรียลไทม์ผ่าน **Blynk Cloud External API**

## โครงสร้างไฟล์ (Project Structure)

```text
smart-farm/
├── config.js       # ไฟล์ตั้งค่า Blynk API Token, Virtual Pins และ Session Timeout
├── index.html      # หน้าเข้าสู่ระบบ (Login) พร้อมตรวจสอบสิทธิ์ผ่าน V7 / V9
├── dashboard.html  # หน้าแดชบอร์ดแสดงผลอุณหภูมิ ความชื้น และสถานะอุปกรณ์
└── README.md       # คู่มือการติดตั้งและใช้งาน
```

## การตั้งค่า API และ Virtual Pins

แก้ไขการตั้งค่าทั้งหมดได้ที่ไฟล์ `config.js`:

| ค่าที่ตั้ง | Virtual Pin | รายละเอียด |
| :--- | :--- | :--- |
| `USER` | `V7` | ชื่อผู้ใช้งานสำหรับเข้าสู่ระบบ |
| `PASS` | `V9` | รหัสผ่านสำหรับเข้าสู่ระบบ |
| `LED1` | `V3` | สถานะเปิด-ปิดไฟส่องสว่าง (`1` = เปิด, `0` = ปิด) |
| `LED2` | `V0` | สถานะเปิด-ปิดปั๊มน้ำ (`1` = เปิดทำงาน, `0` = ปิด) |
| `TEMP` | `V1` | ค่าอุณหภูมิ (°C) |
| `HUMIDITY` | `V2` | ค่าความชื้น (%) |

* **Session Timeout:** ค่าเริ่มต้นตั้งไว้ที่ `30 * 60 * 1000` (30 นาที) เมื่อหมดอายุจะดีดกลับไปหน้า `index.html` อัตโนมัติ

## วิธีติดตั้งและใช้งาน

1. **แตกไฟล์ ZIP** ออกมาไว้ในโฟลเดอร์ที่ต้องการ
2. **เปิดด้วย Local Server** (แนะนำให้ใช้ เพื่อให้เบราว์เซอร์ทำงานร่วมกับ Cookie และ `localStorage` ได้สมบูรณ์)
   * **วิธีที่ 1 (VS Code - แนะนำ):** ติดตั้ง Extension **Live Server** -> เปิดโฟลเดอร์ `smart-farm` -> คลิกขวาที่ `index.html` -> เลือก **Open with Live Server**
   * **วิธีที่ 2 (Python):** เปิด Terminal ในโฟลเดอร์ `smart-farm` แล้วรัน:
     ```bash
     python -m http.server 8000
     ```
     จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8000`
3. **เข้าสู่ระบบ:** กรอก Username และ Password ให้ตรงกับค่าที่ตั้งไว้ใน `V7` และ `V9` บน Blynk Cloud

## ฟีเจอร์หลัก
* **Security & Session:** ตรวจสอบ Cookie และ `localStorage` ทุกครั้งที่โหลดหน้า `dashboard.html` และระหว่างดึงข้อมูล หากยังไม่ล็อกอินหรือเซสชันหมดอายุจะย้อนกลับหน้าแรกทันที
* **Real-time Monitoring:** ดึงข้อมูลจาก Blynk Cloud อัตโนมัติทุกๆ 3 วินาที
* **Responsive & Animation:** รองรับการใช้งานบนมือถือและคอมพิวเตอร์ ใช้ฟอนต์ Sarabun (TH Sarabun) พร้อมแอนิเมชันแสดงสถานะอุปกรณ์
"#smart-farm1" 
