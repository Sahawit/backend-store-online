import { Controller, Get, Post, Body, UseGuards, Delete, Param, Patch } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  // 🛍️ ดูสินค้าทั้งหมด
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // ➕ เพิ่มสินค้าใหม่ (Admin Only)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
 create(@Body() createProductDto: CreateProductDto) { 
  return this.productsService.create(createProductDto);
}

  // ✏️ แก้ไขข้อมูลสินค้า (Admin Only)
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) { // ✨ เปลี่ยน body: any เป็นตัวนี้
    return this.productsService.update(id, updateProductDto);
  }
  // 🗑️ ลบสินค้า (Admin Only)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}