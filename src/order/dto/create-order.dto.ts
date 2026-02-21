// นำเข้าตัวตรวจสอบข้อมูลจาก library class-validator
import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateOrderDto {
  
  // 📦 ชื่อสินค้าที่ต้องการสั่งซื้อ
  @IsString({ message: 'ชื่อสินค้าต้องเป็นข้อความ' }) // ต้องเป็นตัวอักษรเท่านั้น
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' })      // ห้ามว่าง
  productName: string;

  // 🔢 จำนวนที่สั่งซื้อ
  @IsNumber({}, { message: 'จำนวนต้องเป็นตัวเลขเท่านั้น' }) // ต้องเป็นตัวเลข
  @Min(1, { message: 'ต้องสั่งซื้ออย่างน้อย 1 ชิ้น' })      // ห้ามสั่ง 0 หรือติดลบ (สำคัญมากสำหรับระบบสต็อก)
  quantity: number;
}