import { Injectable } from '@nestjs/common';
// นำเข้า AuthGuard จาก Passport เพื่อใช้เป็นฐานในการสร้างระบบป้องกัน
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * คลาสนี้สืบทอดความสามารถ (Inherit) มาจาก AuthGuard 
   * โดยระบุชื่อกลยุทธ์ว่า 'jwt'
   * * เมื่อเรานำ @UseGuards(JwtAuthGuard) ไปแปะไว้หน้า API เส้นไหน
   * NestJS จะทำการตรวจสอบ Token ให้เราโดยอัตโนมัติก่อนเริ่มทำงาน
   */
}