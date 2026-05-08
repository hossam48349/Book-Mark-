import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginUser{
    @IsEmail()
    @IsNotEmpty()
    email:string
    @IsNotEmpty()
    @IsString()
    password:string
}