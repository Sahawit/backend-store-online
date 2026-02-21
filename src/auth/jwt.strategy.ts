import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    // ⚙️ ตั้งค่าการตรวจสอบ Token
    super({
      // 1. บอกระบบว่าให้หา Token จาก Header ที่ชื่อว่า 'Authorization' และขึ้นต้นด้วย 'Bearer'
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // 2. ห้ามใช้ Token ที่หมดอายุแล้ว (ถ้าหมดอายุจะเด้ง Error ทันที)
      ignoreExpiration: false,
      
      // 3. กุญแจไขรหัส (ต้องตรงกับใน AuthModule) เพื่อเช็คว่าเป็น Token ของจริงจากระบบเรา
      secretOrKey: 'SECRET_KEY', 
    });
  }

  /**
   * 🔍 ฟังก์ชัน validate: จะทำงานหลังจาก Token ถูกตรวจสอบเบื้องต้นผ่านแล้ว
   * @param payload ข้อมูลที่ถูกแกะออกมาจาก Token
   * @returns ข้อมูลที่จะไปอยู่ในตัวแปร req.user ของทุกๆ Request
   */
  async validate(payload: any) {
    // ข้อมูลนี้จะถูกส่งต่อไปยัง Controller ทำให้เราเรียกใช้ req.user.role ได้เลย
    return { 
      userId: payload.sub, 
      email: payload.email, 
      role: payload.role 
    };
  }
}