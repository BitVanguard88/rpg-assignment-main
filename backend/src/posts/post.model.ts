import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../users/user.model';

@ObjectType()
export class PostModel {
  @Field(() => ID)
  id: string;

  @Field()
  content: string;

  @Field()
  createdAt: Date;

  @Field(() => UserModel)
  author: UserModel;
}
