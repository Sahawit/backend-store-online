import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

// @Schema: กำหนดว่าคลาสนี้คือโครงสร้างของ MongoDB Collection
// timestamps: true จะสร้างฟิลด์ createdAt และ updatedAt ให้โดยอัตโนมัติ
@Schema({ timestamps: true }) 
export class Order extends Document {

  // 👤 เชื่อมโยงไปยัง User ID
  // ref: 'User' คือการบอกว่า ID นี้เป็นของสมาชิกใน Collection User (การทำ Relation)
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId; 

  // 📦 ชื่อสินค้าที่สั่งซื้อ
  @Prop({ required: true })
  productName: string;

  // 🔢 จำนวนที่สั่งซื้อ
  @Prop({ required: true })
  quantity: number;

  // 🚥 สถานะของออเดอร์ (เช่น pending, completed, cancelled)
  // กำหนดค่าเริ่มต้นเป็น 'pending' (รอตรวจสอบ)
  @Prop({ default: 'pending' })
  status: string;
}

// สร้าง Schema จากคลาส Order เพื่อเอาไปลงทะเบียนใน Module
export const OrderSchema = SchemaFactory.createForClass(Order);