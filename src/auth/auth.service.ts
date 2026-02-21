import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt'; // ระบบสร้าง Token
import { UsersService } from '../users/users.service'; // ดึงข้อมูลจากฐานข้อมูลผู้ใช้
import * as bcrypt from 'bcrypt'; // ตัวเข้ารหัสความปลอดภัย
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService, // ฉีด UsersService เพื่อเรียกใช้ฐานข้อมูล
    private jwtService: JwtService,     // ฉีด JwtService เพื่อใช้สร้าง Token
  ) {}

  // 📝 ฟังก์ชันสมัครสมาชิก
  async register(loginDto: LoginDto) {
    // เข้ารหัสผ่านก่อนเก็บลงฐานข้อมูล (Salting 10 rounds) เพื่อความปลอดภัย
    const hashedPassword = await bcrypt.hash(loginDto.password, 10);
    
    // ส่งข้อมูลไปบันทึกที่ UsersService โดยใช้รหัสผ่านที่เข้ารหัสแล้ว
    return this.usersService.create({
      ...loginDto,
      password: hashedPassword,
    });
  }

  // 🔑 ฟังก์ชันล็อกอิน
  async login(loginDto: LoginDto) {
    // 1. ค้นหาผู้ใช้จากอีเมลผ่าน UsersService
    const user = await this.usersService.findByEmail(loginDto.email);
    
    // 2. ตรวจสอบ: ถ้าไม่พบผู้ใช้ หรือ รหัสผ่านที่พิมพ์มาไม่ตรงกับที่เข้ารหัสไว้ใน DB
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      // แจ้ง Error "ไม่มีสิทธิ์เข้าถึง" ทันที (นี่คือการทำ Error Handling)
      throw new UnauthorizedException('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    }
    
    // 3. เตรียมข้อมูลที่จะใส่ไว้ใน Token (Payload)
    // sub คือ standard field ย่อมาจาก Subject (มักใช้เก็บ ID)
    const payload = { email: user.email, sub: user._id, role: user.role };
    
    // 4. ส่ง Token และ Role กลับไปให้หน้าบ้าน (Frontend) เก็บไว้ใน LocalStorage
    return {
      access_token: this.jwtService.sign(payload),
      role: user.role, // ส่ง Role กลับไปด้วยเพื่อให้หน้าบ้านตัดสินใจว่าจะโชว์ปุ่ม Admin ไหม
    };
  }
}