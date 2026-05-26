import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import type { Request } from 'express';
import type {
  JwtFromRequestFunction,
  StrategyOptionsWithoutRequest,
} from 'passport-jwt';
import { Strategy } from 'passport-jwt';
import { JwtUser } from './gql-context';

const jwtFromRequest: JwtFromRequestFunction<Request> = (
  req: Request,
): string | null => {
  const authHeader = req.headers.authorization;
  if (typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.slice(7);
};

const jwtStrategyOptions: StrategyOptionsWithoutRequest = {
  jwtFromRequest,
  secretOrKey: process.env.JWT_SECRET ?? 'dev-secret-change-me',
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super(jwtStrategyOptions);
  }

  validate(payload: { sub: string; email: string }): JwtUser {
    return { userId: payload.sub, email: payload.email };
  }
}
