import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// @Schema: บอก NestJS ว่าคลาสนี้คือโครงสร้างของ MongoDB Collection
@Schema()
export class Product extends Document {
  
  // 🏷️ ชื่อสินค้า: กำหนดว่าต้องมีเสมอ (required: true)
  @Prop({ required: true }) 
  name: string;

  // 💰 ราคาสินค้า: กำหนดว่าต้องมีเสมอ
  @Prop({ required: true }) 
  price: number;

  // 📦 จำนวนสินค้าในสต็อก: ถ้าไม่ระบุตอนเพิ่ม ให้มีค่าเริ่มต้นเป็น 0
  @Prop({ default: 0 }) 
  stock: number;

  // 📝 รายละเอียดสินค้า: ไม่ได้ใส่ required แปลว่าเป็นค่าว่างได้
  @Prop() 
  description: string;
}

// สร้าง ProductSchema จากคลาส Product เพื่อนำไปลงทะเบียนใน ProductsModule
export const ProductSchema = SchemaFactory.createForClass(Product);