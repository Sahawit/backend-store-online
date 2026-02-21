import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// @Schema: บอกให้ NestJS รู้ว่านี่คือโครงสร้างตาราง (Collection) ใน MongoDB
@Schema()
export class User extends Document {
  
  // 📧 อีเมลผู้ใช้: 
  // required: true (ต้องกรอกเสมอ) 
  // unique: true (ห้ามซ้ำกับคนอื่นในฐานข้อมูล)
  @Prop({ required: true, unique: true }) 
  email: string;

  // 🔑 รหัสผ่าน: 
  // เก็บเป็น String (ซึ่งใน Service จะถูกเข้ารหัสด้วย bcrypt ก่อนมาถึงตรงนี้)
  @Prop({ required: true }) 
  password: string;

  // 🛡️ บทบาทผู้ใช้: 
  // กำหนดค่าเริ่มต้นเป็น 'user' เพื่อความปลอดภัย
  @Prop({ default: 'user' }) 
  role: string; // ค่าที่เป็นไปได้คือ 'admin' หรือ 'user'
}

// สร้าง UserSchema เพื่อนำไปลงทะเบียนใน UsersModule
export const UserSchema = SchemaFactory.createForClass(User);