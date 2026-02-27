import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType จะดึงกฎทั้งหมดจาก CreateProductDto (ชื่อ, ราคา, สต็อก)
// มาใช้ แต่จะเปลี่ยนให้ทุกฟิลด์เป็น "Optional" (ไม่ต้องส่งมาครบทุกฟิลด์ก็ได้)
export class UpdateProductDto extends PartialType(CreateProductDto) {}