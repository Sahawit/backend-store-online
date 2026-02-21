import { Controller, Post, Get, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto'; 

@Controller('orders') // กำหนด URL หลักเป็น http://localhost:3000/orders
export class OrdersController {
  // ฉีด OrdersService เข้ามาใช้งาน
  constructor(private readonly ordersService: OrdersService) {}

  // 🛒 API สำหรับการสั่งซื้อสินค้า
  @UseGuards(JwtAuthGuard) // ต้อง Login ก่อนถึงจะใช้ API เส้นนี้ได้
  @Post()
  async createOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    /**
     * 💡 อธิบายอาจารย์:
     * เราดึง userId ออกมาจาก req.user (ซึ่งได้มาจาก JwtStrategy)
     * วิธีนี้ปลอดภัยกว่าการให้หน้าบ้านส่ง ID มาเอง เพราะป้องกันการแอบอ้าง ID ผู้อื่นได้
     */
    
    // เรียกฟังก์ชัน create ใน OrdersService เพื่อบันทึกข้อมูลและตัดสต็อก
    return this.ordersService.create({
      ...createOrderDto, // กระจายค่าชื่อสินค้าและจำนวนจาก DTO
      userId: req.user.userId, // ยัด userId ที่ได้จาก Token ลงไปด้วย
    });
  }

  // 📋 API สำหรับดูรายการสั่งซื้อทั้งหมด
  @Get()
  async getAll() {
    // เรียกใช้ฟังก์ชัน findAll ใน OrdersService
    return this.ordersService.findAll();
  }
}