import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:5173', credentials: true });
  const port = process.env.PORT ?? 3200;
  await app.listen(port);
  console.log(`Graphql Endpoint: http://localhost:${port}/graphql`);
}

void bootstrap();
