import { Controller, Get, Post, Body, UseGuards, Delete, Param } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('products') // 🌏 เข้าถึงผ่าน http://localhost:3000/products
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // 🛍️ ดูสินค้าทั้งหมด: ใครก็ดูได้ (ไม่ต้องใช้ Guard)
  @Get()
  findAll() { 
    return this.productsService.findAll(); 
  }

  // ➕ เพิ่มสินค้าใหม่
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard) // ต้อง Login และผ่านการตรวจสิทธิ์
  @Roles('admin') // 🛡️ ตรวจป้าย: อนุญาตเฉพาะ Role 'admin' เท่านั้น
  create(@Body() body: any) {
    return this.productsService.create(body);
  }

  // 🗑️ ลบสินค้า
  @Delete(':id') // รับ Param ชื่อ id เช่น /products/123
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin') // 🛡️ ล็อคไว้ให้เฉพาะ Admin ลบได้เท่านั้น เพื่อป้องกันความปลอดภัย
  remove(@Param('id') id: string) {
    // ส่ง id ที่รับมาจาก URL ไปให้ Service ทำการลบใน DB
    return this.productsService.remove(id);
  }
}