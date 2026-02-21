import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    /**
     * 🔌 การเชื่อมต่อฐานข้อมูล MongoDB
     * forRoot: เป็นการตั้งค่าการเชื่อมต่อหลัก
     * - mongodb://admin:password@localhost:27017 : ที่อยู่ของฐานข้อมูล
     * - /online-store : ชื่อฐานข้อมูลที่เราใช้เก็บข้อมูลทั้งหมด
     * - ?authSource=admin : บอกว่าให้ไปตรวจสอบสิทธิ์ความเป็น Admin ที่ตู้เก็บชื่อ admin
     */
    MongooseModule.forRoot('mongodb://admin:0979790064@localhost:27017/online-store?authSource=admin'),

    // 📦 นำเข้าโมดูลฟีเจอร์ต่างๆ ที่เราเขียนแยกไว้มาประกอบร่างกัน
    AuthModule,     // ระบบยืนยันตัวตนและ Token
    UsersModule,    // ระบบจัดการสมาชิก
    ProductsModule, // ระบบจัดการสินค้า
    OrderModule,    // ระบบสั่งซื้อและตัดสต็อก
  ],
})
export class AppModule {}