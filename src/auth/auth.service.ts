import { HttpException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { User } from 'src/user/schema/user.schema';
import { SignUp } from './dto/signip.user';
import bcrypt from 'node_modules/bcryptjs';
import { LoginUser } from './dto/login.user.dto';
import { log } from 'console';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtServie: JwtService,
    private configService: ConfigService,
  ) {}
  async signup(signup: SignUp) {
    const exist = await this.userModel.findOne({ email: signup.email });
    if (exist)
      throw new HttpException('User with this email already exist', 400);
    signup.password = await bcrypt.hash(signup.password, 10);
    const user = await this.userModel.create(signup);
    return { message: 'Registered Successfully', user };
  }

  async login(loginuser: LoginUser) {
    const user = await this.userModel.findOne({ email: loginuser.email });
    if (!user) throw new HttpException('Wrong email or password', 400);
    const valid = await bcrypt.compare(loginuser.password, user.password);
    if (!valid) throw new HttpException('Wrong email or password', 400);
    const acc_token = this.jwtServie.sign(
      {
        email: user.email,
        role: user.role,
      },
      { secret: this.configService.get('SECRT') },
    );
    return { acc_token };
  }
}
