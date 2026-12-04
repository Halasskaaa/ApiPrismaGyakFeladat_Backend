import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { RendorsegService } from './rendorseg.service.js';
import { CreateRendorsegDto } from './dto/create-rendorseg.dto.js';
import { UpdateRendorsegDto } from './dto/update-rendorseg.dto.js';

@Controller('rendorseg')
export class RendorsegController {
  constructor(private readonly rendorsegService: RendorsegService) {}

  @Post()
  create(@Body() createRendorsegDto: CreateRendorsegDto) {
    return this.rendorsegService.create(createRendorsegDto);
  }

  @Get()
  findAll() {
    return this.rendorsegService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rendorsegService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateRendorsegDto: UpdateRendorsegDto) {
    try {
      return await this.rendorsegService.update(+id, updateRendorsegDto);
    } catch {
      throw new NotFoundException('Nincs ilyen autó a rendszerben.');
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rendorsegService.remove(+id);
  }

  @Get('active')
  findActive() {
    return this.rendorsegService.findActive();
  }
}
