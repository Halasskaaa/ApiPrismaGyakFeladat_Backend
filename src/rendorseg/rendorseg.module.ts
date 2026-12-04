import { Module } from '@nestjs/common';
import { RendorsegService } from './rendorseg.service.js';
import { RendorsegController } from './rendorseg.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [RendorsegController],
  providers: [RendorsegService],
})
export class RendorsegModule {}
