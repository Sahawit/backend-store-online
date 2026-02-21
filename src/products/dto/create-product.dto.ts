// นำเข้าตัวตรวจสอบข้อมูล (Decorators) จาก library class-validator
import { IsString, IsNumber, IsNotEmpty, Min } from 'class-validator';

export class CreateProductDto {
  // 🏷️ ชื่อสินค้า
  @IsString()
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' }) // ห้ามปล่อยว่าง และส่งข้อความเตือนถ้าว่าง
  name: string;

  // 💰 ราคาสินค้า
  @IsNumber()
  @Min(0, { message: 'ราคาต้องไม่ต่ำกว่า 0' }) // ต้องเป็นตัวเลขและห้ามติดลบ
  price: number;

  // 📝 รายละเอียดสินค้า
  @IsString()
  description: string;

  // 📦 จำนวนสินค้าในคลัง (สต็อก)
  @IsNumber()
  @Min(0, { message: 'จำนวนสต็อกต้องไม่ต่ำกว่า 0' }) // ต้องเป็นตัวเลขและห้ามติดลบ
  stock: number;
}