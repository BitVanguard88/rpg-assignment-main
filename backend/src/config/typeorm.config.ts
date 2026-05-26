import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Post } from '../posts/post.entity';
import { User } from '../users/user.entity';

export const typeOrmModuleOptions: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: 'data.sqlite',
  entities: [User, Post],
  synchronize: true,
};
