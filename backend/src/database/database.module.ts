import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmModuleOptions } from '../config/typeorm.config';

@Module({
  imports: [TypeOrmModule.forRoot(typeOrmModuleOptions)],
})
export class DatabaseModule {}
