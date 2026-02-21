import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  // 🗄️ เชื่อมต่อกับ Model User เพื่อจัดการฐานข้อมูลสมาชิก
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  /**
   * 📝 ฟังก์ชันสร้างผู้ใช้ใหม่ (สมัครสมาชิก)
   * @param userData ข้อมูลผู้ใช้ (email, password, role)
   */
  async create(userData: any) {
    const newUser = new this.userModel(userData);
    return newUser.save(); // บันทึกลง MongoDB
  }

  /**
   * 🔍 ฟังก์ชันหาผู้ใช้จากอีเมล
   * @param email อีเมลที่ต้องการค้นหา
   * @returns ข้อมูลผู้ใช้ทั้งหมด (รวมถึง password ที่ hash แล้ว)
   */
  async findByEmail(email: string) {
    // .exec() ช่วยให้คำสั่งคืนค่าเป็น Promise ที่สมบูรณ์ตามมาตรฐาน NestJS
    return this.userModel.findOne({ email }).exec();
  }
}