import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthenticationGuard implements CanActivate {
    constructor(
    private jwtserivce: JwtService,
    private configService: ConfigService,
  ) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization;
    if (!token) throw new ForbiddenException("must login");
    try {
      const secret = this.configService.get<string>('JWT_SECRET');
      const payload = this.jwtserivce.verify(token, { secret:this.configService.get("SECRT") });
      req.user = payload;
    } catch (error) {
      throw new ForbiddenException("Invalid token");
    }
    return true;
  }
}
