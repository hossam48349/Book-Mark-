import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUp } from './dto/signip.user';
import { LoginUser } from './dto/login.user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("signup")
  async signup(@Body() signup:SignUp){
    return await this.authService.signup(signup)
  }
  @Post("login")
  async login(@Body() login:LoginUser){
    return await this.authService.login(login)
  }
}
