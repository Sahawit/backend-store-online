import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schema/order.schema';
import { Product } from '../products/schema/products.schema';

@Injectable()
export class OrdersService {
  constructor(
    // 🗄️ ฉีด Model ของ Order เข้ามาเพื่อใช้บันทึกข้อมูลการสั่งซื้อ
    @InjectModel(Order.name) private orderModel: Model<Order>,
    // 📦 ฉีด Model ของ Product เข้ามาเพื่อใช้ตรวจสอบและตัดสต็อกสินค้า
    @InjectModel(Product.name) private productModel: Model<Product>, 
  ) {}

  /**
   * 🛒 ฟังก์ชันสร้างคำสั่งซื้อและตัดสต็อก
   */
  async create(orderData: any) {
    // 1. ค้นหาข้อมูลสินค้าจากฐานข้อมูลด้วย ID ที่ส่งมาจากหน้าบ้าน
    const product = await this.productModel.findById(orderData.productId);

    // 2. ตรวจสอบว่ามีสินค้านี้จริงไหม
    if (!product) {
      throw new BadRequestException('ไม่พบสินค้าชิ้นนี้ในระบบ');
    }

    // 3. ตรวจสอบสต็อก: ถ้าสินค้าเหลือ 0 หรือน้อยกว่า 0 ให้ยกเลิกการสั่งซื้อทันที
    if (product.stock <= 0) {
      throw new BadRequestException('สินค้าหมดสต็อกแล้ว');
    }

    // 4. ✨ ขั้นตอนการตัดสต็อก: ลดจำนวนสินค้าลง 1 ชิ้น (หรือตามจำนวนที่สั่ง)
    product.stock -= 1; 
    // บันทึกจำนวนสต็อกใหม่ที่ลดลงแล้วกลับลงไปใน MongoDB
    await product.save();

    // 5. บันทึกข้อมูลการสั่งซื้อลงในคอลเลกชัน Order
    const newOrder = new this.orderModel({
      ...orderData,
      productName: product.name // ดึงชื่อสินค้าจากฐานข้อมูลมาบันทึกไว้ (เผื่ออนาคตชื่อสินค้าหลักถูกแก้)
    });
    
    return newOrder.save();
  }

  /**
   * 📋 ฟังก์ชันดึงรายการสั่งซื้อทั้งหมด
   */
  async findAll() {
    // .populate('userId', 'email'): เป็นการดึงข้อมูลอีเมลจาก Collection User 
    // มาแสดงแทนที่จะเห็นแค่รหัส ID ยาวๆ ช่วยให้ Admin ดูรู้ง่ายขึ้นว่าใครเป็นคนซื้อ
    return this.orderModel.find().populate('userId', 'email').exec();
  }
}