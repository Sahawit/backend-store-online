import { Injectable, NotFoundException } from '@nestjs/common'; 
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema/products.schema';

@Injectable()
export class ProductsService {
  // 🗄️ เชื่อมต่อกับ Model สินค้าใน MongoDB
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

  // ➕ ฟังก์ชันสร้างสินค้าใหม่
  async create(dto: any) { 
    // รับข้อมูลจาก DTO แล้วทำการบันทึกลงฐานข้อมูล
    return new this.productModel(dto).save(); 
  }

  // 🔎 ฟังก์ชันดึงรายการสินค้าทั้งหมด
  async findAll() { 
    // หาข้อมูลทั้งหมดที่มีในคอลเลกชัน products
    return this.productModel.find().exec(); 
  }

  // 🗑️ ฟังก์ชันลบสินค้า
  async remove(id: string) {
    // ใช้คำสั่งหาตาม ID และลบทิ้งทันที
    const result = await this.productModel.findByIdAndDelete(id).exec();
    
    // ⚠️ ตรวจสอบ: ถ้าค่า result เป็น null แปลว่า ID ที่ส่งมาไม่มีในฐานข้อมูล
    if (!result) {
      // แจ้ง Error 404 กลับไป เพื่อให้ผู้ใช้งานทราบ
      throw new NotFoundException(`ไม่พบสินค้าไอดี ${id} ที่ต้องการลบ`);
    }
    
    // ถ้าลบสำเร็จ ให้ส่งข้อความยืนยันกลับไป
    return { message: 'ลบสินค้าสำเร็จ', deletedId: id };
  }
}