import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { BookmarkModule } from './bookmark/bookmark.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [UserModule, BookmarkModule, ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:".env",
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return { uri: configService.get("URI") };
      },
    }),
    AuthModule,
    JwtModule.registerAsync({
      inject:[ConfigService],
      useFactory:(ConfigService:ConfigService)=>{
        return{
          secret:ConfigService.get("SECRT"),
          signOptions:{expiresIn:"1d"},
          global:true
        }
      }
    })
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
