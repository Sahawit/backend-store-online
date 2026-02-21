import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product, ProductSchema } from './schema/products.schema';

@Module({
  imports: [
    // 🗄️ การลงทะเบียนโมเดล Product เพื่อให้สามารถใช้ @InjectModel ใน Service ได้
    MongooseModule.forFeature([{ 
      name: Product.name, // ชื่อโมเดล (คือ 'Product')
      schema: ProductSchema // โครงสร้างที่ออกแบบไว้ในไฟล์ schema
    }])
  ],
  
  // 🕹️ ประกาศตัวควบคุมเส้นทาง (API Routes) ของโมดูลนี้
  controllers: [ProductsController],
  
  // 🧠 ประกาศตัวจัดการ Logic และฐานข้อมูลของโมดูลนี้
  providers: [ProductsService],
})
export class ProductsModule {}