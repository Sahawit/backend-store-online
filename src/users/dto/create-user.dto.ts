import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  // 📧 ตรวจสอบอีเมล
  @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' }) // เช็ค format email
  @IsNotEmpty({ message: 'กรุณากรอกอีเมล' })       // ห้ามปล่อยว่าง
  email: string;

  // 🔑 ตรวจสอบรหัสผ่าน
  @IsNotEmpty({ message: 'กรุณากรอกรหัสผ่าน' })
  @MinLength(6, { message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' }) // กฎความปลอดภัยขั้นต่ำ
  password: string;

  // 🛡️ ตรวจสอบสิทธิ์การใช้งาน
  @IsString()
  role: string; // เช่น 'admin' หรือ 'user'
}