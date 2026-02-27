// นำเข้าตัวตรวจสอบจาก class-validator เพื่อใช้กำหนดกฎให้กับแต่ละฟิลด์
import { IsEmail, IsNotEmpty, MinLength, IsString, IsOptional } from 'class-validator';

export class LoginDto {
  
  // 📧 ตรวจสอบอีเมล
  @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' }) // ต้องเป็นรูปแบบ email (มี @)
  @IsNotEmpty({ message: 'กรุณากรอกอีเมล' })       // ห้ามปล่อยว่าง
  email: string;

  // 🔑 ตรวจสอบรหัสผ่าน
  @IsNotEmpty({ message: 'กรุณากรอกรหัสผ่าน' })    // ห้ามปล่อยว่าง
  @MinLength(6, { message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' }) // ต้องมี 6 ตัวขึ้นไปเพื่อความปลอดภัย
  password: string;

  @IsOptional() // หรือ @IsString()
  role?: string; // เพิ่มบรรทัดนี้เพื่อให้ Backend รับค่า 'user' ได้

}