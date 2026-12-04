import { Module } from '@nestjs/common';
import { RendorsegService } from './rendorseg.service.js';
import { RendorsegController } from './rendorseg.controller.js';

@Module({
  controllers: [RendorsegController],
  providers: [RendorsegService],
})
export class RendorsegModule {}
