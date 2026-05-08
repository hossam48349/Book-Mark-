import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class SignUp{
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsString()
  @IsEmail()
  email: string;
  @IsString()
  password: string;
  @IsString()
  @IsOptional()
  role: string;
}