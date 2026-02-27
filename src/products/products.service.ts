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
    return new this.productModel(dto).save(); 
  }

  // 🔎 ฟังก์ชันดึงรายการสินค้าทั้งหมด
  async findAll() { 
    return this.productModel.find().exec(); 
  }

  // ✨ ฟังก์ชันแก้ไขสินค้า (เพิ่มส่วนนี้เข้าไป)
  async update(id: string, updateData: any) {
    const updatedProduct = await this.productModel
      .findByIdAndUpdate(
        id, 
        updateData, 
        { returnDocument: 'after' } // ✅ เปลี่ยนจาก { new: true } เป็นตัวนี้
      )
      .exec();

    if (!updatedProduct) {
      throw new NotFoundException(`ไม่พบสินค้าไอดี ${id} ที่ต้องการแก้ไข`);
    }
    return updatedProduct;
  }

  // 🗑️ ฟังก์ชันลบสินค้า
  async remove(id: string) {
    const result = await this.productModel.findByIdAndDelete(id).exec();
    
    if (!result) {
      throw new NotFoundException(`ไม่พบสินค้าไอดี ${id} ที่ต้องการลบ`);
    }
    
    return { message: 'ลบสินค้าสำเร็จ', deletedId: id };
  }
}