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
  async findOne(@Param('id') id: string) {
    try {
      return this.rendorsegService.findOne(+id);
    } catch {
      throw new NotFoundException('Nincs ilyen autó a rendszerben.');
    }
    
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
  async remove(@Param('id') id: string) {
    try {
      return await this.rendorsegService.remove(+id);
    } catch {
      throw new NotFoundException('Nincs ilyen autó a rendszerben.');
    }
  }

  @Get('active')
  async findActive() {
    try {
      return await this.rendorsegService.findActive();
    } catch {
      throw new NotFoundException('Nincs aktív autó a rendszerben.');
    }
  }
}
