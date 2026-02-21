import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { User, UserSchema } from './schemas/user.schema';

@Module({
  imports: [
    // 🗄️ เชื่อมต่อ Collection "User" เข้ากับ Module นี้
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
  ],
  
  // 🧠 ระบุว่า UsersService เป็นผู้จัดการ Logic ภายในกลุ่มนี้
  providers: [UsersService],

  /**
   * 📤 ส่วนสำคัญที่สุด: exports
   * การใส่ UsersService ไว้ในนี้ เปรียบเสมือนการเปิดประตูให้ AuthModule 
   * เข้ามาเรียกใช้ฟังก์ชัน findByEmail() เพื่อตรวจสอบการ Login ได้
   */
  exports: [UsersService], 
})
export class UsersModule {}