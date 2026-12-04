import { Test, TestingModule } from '@nestjs/testing';
import { RendorsegService } from './rendorseg.service.js';

describe('RendorsegService', () => {
  let service: RendorsegService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RendorsegService],
    }).compile();

    service = module.get<RendorsegService>(RendorsegService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
