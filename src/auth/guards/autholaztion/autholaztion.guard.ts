import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class AutholaztionGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req=context.switchToHttp().getRequest()
    const role=req.user.role
    const roles:string[]=this.reflector.get("roles",context.getHandler())
    if(!roles.includes(role)) throw new UnauthorizedException("You can't access this")
    return true;
  }
}
