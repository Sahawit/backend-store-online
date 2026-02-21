// นำเข้า Decorators จาก NestJS เพื่อกำหนดหน้าที่ให้คลาสนี้เป็น Controller
import { Controller, Post, Body } from '@nestjs/common';
// นำเข้า AuthService เพื่อใช้เรียกฟังก์ชันการทำงานด้าน Logic
import { AuthService } from './auth.service';
// นำเข้า LoginDto เพื่อใช้ตรวจสอบความถูกต้องของข้อมูลที่รับเข้ามา
import { LoginDto } from './dto/login.dto'; 

@Controller('auth') // กำหนดให้เข้าถึง API ชุดนี้ผ่านทาง http://localhost:3000/auth
export class AuthController {
  
  // ฉีด (Inject) AuthService เข้ามาใน Constructor เพื่อให้เรียกใช้งานฟังก์ชันในไฟล์นั้นได้
  constructor(private authService: AuthService) {}

  // 📝 API สำหรับสมัครสมาชิก (POST http://localhost:3000/auth/register)
  @Post('register')
  async register(@Body() loginDto: LoginDto) { 
    // รับข้อมูลจาก Body และส่งต่อไปยังฟังก์ชัน register ในไฟล์ auth.service.ts
    return this.authService.register(loginDto);
  }

  // 🔑 API สำหรับเข้าสู่ระบบ (POST http://localhost:3000/auth/login)
  @Post('login')
  async login(@Body() loginDto: LoginDto) { 
    // รับข้อมูลจาก Body และส่งต่อไปยังฟังก์ชัน login ในไฟล์ auth.service.ts
    return this.authService.login(loginDto);
  }
}