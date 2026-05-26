import { UseGuards } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthResponse } from './auth-response.model';
import { GqlAuthGuard } from './gql-auth.guard';
import { GqlContext } from './gql-context';
import { LoginInput } from './login.input';
import { RegisterInput } from './register.input';
import { UserModel } from '../users/user.model';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthResponse)
  register(@Args('input') input: RegisterInput): Promise<AuthResponse> {
    return this.authService.register(input.email, input.password);
  }

  @Mutation(() => AuthResponse)
  login(@Args('input') input: LoginInput): Promise<AuthResponse> {
    return this.authService.login(input.email, input.password);
  }

  @Query(() => UserModel)
  @UseGuards(GqlAuthGuard)
  me(@Context() context: GqlContext): Promise<UserModel> {
    return this.authService.getProfile(context.req.user!.userId);
  }
}
