// นำเข้า SetMetadata เพื่อใช้สำหรับฝังข้อมูลไว้กับฟังก์ชัน
import { SetMetadata } from '@nestjs/common';

/**
 * 🏷️ สร้างตัว Decorator ที่ชื่อว่า 'Roles'
 * @param roles รายชื่อสิทธิ์ที่อนุญาตให้เข้าถึง (ส่งไปได้หลายชื่อ เช่น 'admin', 'editor')
 * * หน้าที่: เมื่อเราเขียน @Roles('admin') ระบบจะเก็บค่า 'admin' ไว้ในกุญแจที่ชื่อว่า 'roles'
 * เพื่อให้ตัว RolesGuard สามารถดึงข้อมูลนี้ไปเช็คกับ Role ของผู้ใช้ที่อยู่ใน Token ได้
 */
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);