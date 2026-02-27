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
   * 🛒 1. ฟังก์ชันสร้างคำสั่งซื้อและตัดสต็อก
   */
  async create(orderData: any) {
    // 1. ค้นหาข้อมูลสินค้าจากฐานข้อมูลด้วย ID
    const product = await this.productModel.findById(orderData.productId);

    // 2. ตรวจสอบว่ามีสินค้านี้จริงไหม
    if (!product) {
      throw new BadRequestException('ไม่พบสินค้าชิ้นนี้ในระบบ');
    }

    // 3. ตรวจสอบสต็อก
    if (product.stock <= 0) {
      throw new BadRequestException('สินค้าหมดสต็อกแล้ว');
    }

    // 4. ✨ ขั้นตอนการตัดสต็อก
    product.stock -= 1;
    await product.save();

    // 5. บันทึกข้อมูลการสั่งซื้อลงในคอลเลกชัน Order
    const newOrder = new this.orderModel({
      ...orderData,
      productName: product.name, // ดึงชื่อจาก DB มาบันทึกกันการแก้ไขภายหลัง
    });

    return newOrder.save();
  }

  /**
   * 📋 2. ฟังก์ชันดึงรายการสั่งซื้อทั้งหมด (สำหรับ Admin)
   */
  async findAll() {
    // ดึงข้อมูลทั้งหมด และดึงอีเมลจาก User มาโชว์คู่กัน
    return this.orderModel.find().populate('userId', 'email').exec();
  }

  /**
   * 🗑️ 3. ฟังก์ชันลบรายการสั่งซื้อ (Admin จัดการรายการ)
   * 💡 อธิบายอาจารย์: ฟังก์ชันนี้ใช้สำหรับให้ Admin ลบ Order ที่ผิดพลาด
   * โดยใช้รหัส ID ที่ส่งมาจากหน้าบ้านในการอ้างอิงข้อมูลที่จะลบ
   */
  async remove(id: string) {
    return this.orderModel.findByIdAndDelete(id).exec();
  }
}