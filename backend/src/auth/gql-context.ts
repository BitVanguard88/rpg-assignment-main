import { Request } from 'express';

export interface JwtUser {
  userId: string;
  email: string;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtUser;
}

export interface GqlContext {
  req: AuthenticatedRequest;
}

export interface GqlContextParams {
  req: AuthenticatedRequest;
}

export const createGqlContext = ({ req }: GqlContextParams): GqlContext => ({
  req,
});
