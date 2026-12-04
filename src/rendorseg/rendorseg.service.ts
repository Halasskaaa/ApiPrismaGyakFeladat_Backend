import { Injectable } from '@nestjs/common';
import { CreateRendorsegDto } from './dto/create-rendorseg.dto.js';
import { UpdateRendorsegDto } from './dto/update-rendorseg.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RendorsegService {
  constructor(private readonly db: PrismaService) {}
  create(createRendorsegDto: CreateRendorsegDto) {
    return this.db.rendorseg.create({ data: createRendorsegDto });
  }

  findAll() {
    return this.db.rendorseg.findMany();
  }

  findOne(id: number) {
    return this.db.rendorseg.findUnique({ where: { id } });
  }

  update(id: number, updateRendorsegDto: UpdateRendorsegDto) {
    return this.db.rendorseg.update({ where: { id }, data: updateRendorsegDto });
  }

  remove(id: number) {
    return this.db.rendorseg.delete({ where: { id } });
  }
}
