import { IsNumber, IsString } from 'class-validator';

export class CreateBookmarkDto {
  
  @IsString()
  title!: string;
  @IsString()
  url!: string;
  @IsString()
  userId!:string;
}
