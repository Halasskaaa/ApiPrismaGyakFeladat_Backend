import { Test, TestingModule } from '@nestjs/testing';
import { RendorsegController } from './rendorseg.controller.js';
import { RendorsegService } from './rendorseg.service.js';

describe('RendorsegController', () => {
  let controller: RendorsegController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RendorsegController],
      providers: [RendorsegService],
    }).compile();

    controller = module.get<RendorsegController>(RendorsegController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
