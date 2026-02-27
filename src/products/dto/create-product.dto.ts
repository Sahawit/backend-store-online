// นำเข้าตัวตรวจสอบข้อมูล (Decorators) จาก library class-validator
import { IsString, IsNumber, IsNotEmpty, Min, Max, MaxLength } from 'class-validator';

export class CreateProductDto {
  // 🏷️ ชื่อสินค้า
  @IsString()
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' }) // ห้ามปล่อยว่าง และส่งข้อความเตือนถ้าว่าง
  name: string;

  // 💰 ราคาสินค้า
  @IsNumber()
  @Min(0, { message: 'ราคาต้องไม่ต่ำกว่า 0' }) // ต้องเป็นตัวเลขและห้ามติดลบ
  @Max(1000000, { message: 'ราคาต้องไม่เกิน 1,000,000' }) // กำหนดราคาสูงสุด (ตัวอย่าง)
  price: number;

  // 📝 รายละเอียดสินค้า
  @IsString()
  @MaxLength(500, { message: 'รายละเอียดสินค้าต้องไม่เกิน 500 ตัวอักษร' }) // จำกัดความยาวของรายละเอียด
  description: string;

  // 📦 จำนวนสินค้าในคลัง (สต็อก)
  @IsNumber()
  @Min(0, { message: 'จำนวนสต็อกต้องไม่ต่ำกว่า 0' }) // ต้องเป็นตัวเลขและห้ามติดลบ
  @Max(10000, { message: 'จำนวนสต็อกต้องไม่เกิน 10,000' }) // กำหนดจำนวนสต็อกสูงสุด (ตัวอย่าง)
  stock: number;
}