import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // 🏗️ สร้าง Instance ของแอปพลิเคชันโดยใช้ AppModule เป็นโครงสร้างหลัก
  const app = await NestFactory.create(AppModule);
  
  // 🔓 1. เปิด CORS (Cross-Origin Resource Sharing)
  // สำคัญมาก: ถ้าไม่เปิดบรรทัดนี้ Frontend (เช่น React/Vue) จะดึงข้อมูลจาก API ไม่ได้
  // เพราะ Browser จะบล็อกเนื่องจากอยู่คนละ Port กัน
  app.enableCors(); 

  // 🛡️ 2. ติดตั้งเครื่องมือตรวจสอบข้อมูลส่วนกลาง
  // ทำให้ @IsString(), @IsEmail() ใน DTO ที่เราเขียนไว้เริ่มทำงานจริง
  // ถ้าข้อมูลที่ส่งมาไม่ตรงตามกฎ ระบบจะตีกลับ (400 Bad Request) ทันที
  app.useGlobalPipes(new ValidationPipe());
  
  // 🚀 สั่งให้เซิร์ฟเวอร์เริ่มทำงานที่ Port 3000
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}

// เรียกใช้ฟังก์ชันเพื่อเริ่มการทำงานทั้งหมด
bootstrap();