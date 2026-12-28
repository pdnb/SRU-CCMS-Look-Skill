# SRU-CCMS look

Skill ของ Claude Code สำหรับปรับหน้าตาระบบของศูนย์คอมพิวเตอร์ มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
ให้เหมือน SRU-CCMS: แถบหัวสีน้ำเงิน เมนูริบบอน หน้าเข้าสู่ระบบแบบสองฝั่ง และฟอนต์ Anuphan

## ติดตั้ง

```bash
git clone https://github.com/pdnb/SRU-CCMS-Look-Skill.git ~/.claude/skills/sru-ccms-look
```

แล้วเปิด Claude Code ใหม่

## ใช้งาน

พิมพ์ `/sru-ccms-look` หรือสั่งว่า “ปรับ layout และสีตาม SRU-CCMS”

## ไฟล์

- `SKILL.md`: ค่าสี กติกา layout ขั้นตอน และปัญหาที่พบบ่อย
- `templates/`: ไฟล์ต้นแบบจาก SRU-ITIM สำหรับ Next.js App Router, Ant Design 6 และ Tailwind 4
  ระบบที่ใช้เทคโนโลยีอื่นให้นำค่าและพฤติกรรมไปเขียนใหม่
