import { Injectable } from '@nestjs/common';
import { CreateRendorsegDto } from './dto/create-rendorseg.dto.js';
import { UpdateRendorsegDto } from './dto/update-rendorseg.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RendorsegService {
  constructor(private readonly db: PrismaService) {}
  create(createRendorsegDto: CreateRendorsegDto) {
    return this.db.speedingTicket.create({ data: createRendorsegDto });
  }

  findAll() {
    return this.db.speedingTicket.findMany();
  }

  findOne(id: number) {
    return this.db.speedingTicket.findUniqueOrThrow({ where: { id } });
  }

  update(id: number, updateRendorsegDto: UpdateRendorsegDto) {
    return this.db.speedingTicket.update({ where: { id }, data: updateRendorsegDto });
  }

  remove(id: number) {
    return this.db.speedingTicket.delete({ where: { id } });
  }

  findActive() {
    return this.db.speedingTicket.findMany({ where: { active: true } });
  }
}
