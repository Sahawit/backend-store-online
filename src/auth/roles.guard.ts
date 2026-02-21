import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  // ใช้ Reflector เพื่อไปดึงข้อมูล (Metadata) ที่เราแปะไว้ใน Decorator
  constructor(private reflector: Reflector) {}

  // ฟังก์ชันหลักที่ NestJS จะเรียกใช้เพื่อตัดสินว่า "ให้เข้าได้หรือไม่"
  canActivate(context: ExecutionContext): boolean {
    // 1. ดึงรายการ Roles ที่เรากำหนดไว้ใน @Roles('...') ออกมา
    // 'roles' คือ key เดียวกับที่เราตั้งไว้ใน roles.decorator.ts
    const roles = this.reflector.get<string[]>('roles', context.getHandler());

    // 2. ถ้า API เส้นนี้ไม่ได้แปะป้าย @Roles ไว้ (คือใครเข้าก็ได้ที่ Login แล้ว) ให้ผ่านได้เลย
    if (!roles) return true;

    // 3. ดึงข้อมูล user ออกจาก Request (ซึ่งข้อมูลนี้ถูกยัดเข้ามาโดย JwtStrategy)
    const { user } = context.switchToHttp().getRequest();

    // 4. ตรวจสอบว่า Role ของ user คนนี้ (เช่น 'user') 
    // มีอยู่ในรายการ roles ที่อนุญาต (เช่น ['admin']) หรือไม่
    // ผลลัพธ์จะเป็น true (ให้เข้า) หรือ false (ส่ง Error 403 Forbidden กลับไป)
    return roles.includes(user?.role);
  }
}