import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { BookmarkModule } from '../bookmark/bookmark.module';
import { User, UserSchema } from './schema/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [BookmarkModule,MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
],
  controllers: [UserController],
  providers: [UserService,JwtService],
})
export class UserModule {}