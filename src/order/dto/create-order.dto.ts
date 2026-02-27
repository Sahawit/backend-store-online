import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateOrderDto {
  // ✨ เพิ่มส่วนนี้: รับ ID สินค้าเพื่อเอาไปใช้ค้นหาในฐานข้อมูลและตัดสต็อก
  @IsString({ message: 'รหัสสินค้าต้องเป็นข้อความ' })
  @IsNotEmpty({ message: 'กรุณาระบุรหัสสินค้า (productId)' })
  productId: string;

  @IsString({ message: 'ชื่อสินค้าต้องเป็นข้อความ' })
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' })
  productName: string;

  @IsNumber({}, { message: 'จำนวนต้องเป็นตัวเลขเท่านั้น' })
  @Min(1, { message: 'ต้องสั่งซื้ออย่างน้อย 1 ชิ้น' })
  quantity: number;
}