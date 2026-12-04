import { Injectable } from '@nestjs/common';
import { CreateRendorsegDto } from './dto/create-rendorseg.dto.js';
import { UpdateRendorsegDto } from './dto/update-rendorseg.dto.js';

@Injectable()
export class RendorsegService {
  create(createRendorsegDto: CreateRendorsegDto) {
    return 'This action adds a new rendorseg';
  }

  findAll() {
    return `This action returns all rendorseg`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rendorseg`;
  }

  update(id: number, updateRendorsegDto: UpdateRendorsegDto) {
    return `This action updates a #${id} rendorseg`;
  }

  remove(id: number) {
    return `This action removes a #${id} rendorseg`;
  }
}
