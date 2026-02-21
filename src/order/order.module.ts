import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { Order, OrderSchema } from './schema/order.schema';
// 🔗 นำเข้า ProductSchema เพื่อให้ระบบ Order สามารถเข้าไปแก้ไขจำนวนสินค้าได้
import { Product, ProductSchema } from '../products/schema/products.schema'; 

@Module({
  imports: [
    // 🗄️ ลงทะเบียน Collection ที่จะใช้งานใน Module นี้
    MongooseModule.forFeature([
      // 1. ลงทะเบียนโมเดล Order สำหรับบันทึกการสั่งซื้อ
      { name: Order.name, schema: OrderSchema },
      
      // 2. ลงทะเบียนโมเดล Product เพื่อให้ OrdersService 
      // สามารถใช้คำสั่งค้นหาและตัดสต็อกสินค้าได้ (ข้าม Module)
      { name: Product.name, schema: ProductSchema } 
    ])
  ],
  // 🕹️ กำหนดตัวรับ Request (HTTP Methods ต่างๆ)
  controllers: [OrdersController],
  
  // 🧠 กำหนดตัวประมวลผล Logic (การคำนวณและจัดการฐานข้อมูล)
  providers: [OrdersService],
})
export class OrderModule {}