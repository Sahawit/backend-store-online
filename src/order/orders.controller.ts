import { 
  Controller, 
  Post, 
  Get, 
  Delete, 
  Param, 
  Body, 
  UseGuards, 
  Request, 
  ForbiddenException 
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto'; 

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // 🛒 1. API สำหรับการสั่งซื้อสินค้า (User & Admin)
  @UseGuards(JwtAuthGuard)
  @Post()
  async createOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create({
      ...createOrderDto,
      userId: req.user.userId,
    });
  }

  // 📋 2. API สำหรับดูรายการสั่งซื้อทั้งหมด (Admin ดูเพื่อจัดการ)
  @Get()
  async getAll() {
    return this.ordersService.findAll();
  }

  // 🗑️ 3. API สำหรับลบรายการสั่งซื้อ (จัดการ Order)
  @UseGuards(JwtAuthGuard) // ต้อง Login ก่อน
  @Delete(':id') // รับ ID ของ Order ผ่าน URL เช่น /orders/65f123...
  async removeOrder(@Request() req, @Param('id') id: string) {
    /**
     * 💡 อธิบายอาจารย์:
     * ระบบจะตรวจสอบ Role จาก Token ก่อน
     * ถ้าไม่ใช่ 'admin' จะไม่ยอมให้ลบข้อมูล (Return 403 Forbidden)
     * เพื่อความปลอดภัยของข้อมูลในระบบ
     */
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถลบรายการได้');
    }

    // เรียก Service เพื่อไปลบข้อมูลใน MongoDB
    return this.ordersService.remove(id);
  }
}