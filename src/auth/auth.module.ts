import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller'; // นำเข้าพนักงานรับเรื่อง (Controller)
import { UsersModule } from '../users/users.module'; // นำเข้าโมดูลผู้ใช้เพื่อเข้าถึงฐานข้อมูล
import { JwtModule } from '@nestjs/jwt'; // นำเข้าระบบสร้าง Token
import { PassportModule } from '@nestjs/passport'; // นำเข้าระบบจัดการความปลอดภัยมาตรฐาน
import { JwtStrategy } from './jwt.strategy'; // นำเข้ากลยุทธ์การตรวจสอบ Token

@Module({
  imports: [
    UsersModule, // ยอมให้ AuthModule เข้าถึงข้อมูลใน Users ได้
    PassportModule, // เปิดใช้งาน Passport เพื่อรองรับการทำ Guards
    JwtModule.register({
      secret: 'SECRET_KEY', // รหัสลับสำหรับเข้ารหัส Token (ในงานจริงควรเก็บใน .env)
      signOptions: { expiresIn: '1d' }, // กำหนดให้ Token มีอายุใช้งาน 1 วัน
    }),
  ],
  // providers: รายชื่อไฟล์ Service หรือ Logic ที่ต้องการให้ Module นี้ใช้งานได้
  providers: [AuthService, JwtStrategy],
  
  // controllers: รายชื่อไฟล์ที่ทำหน้าที่รับ Request (URL) ของโมดูลนี้
  controllers: [AuthController], 
})
export class AuthModule {}