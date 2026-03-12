import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import cors from '@fastify/cors';

import { AppModule } from './app.module.js';
import { env } from './config/env.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: true }),
  );

  await app.register(cors, {
    origin: env.CORS_ORIGINS,
    credentials: true,
  });

  app.setGlobalPrefix('api');

  await app.listen({ host: env.HOST, port: env.PORT });
  Logger.log(`Attend backend listening on ${env.HOST}:${env.PORT}`, 'Bootstrap');
}

void bootstrap();
