import { PartialType } from '@nestjs/mapped-types';
import { CreateRendorsegDto } from './create-rendorseg.dto.js';

export class UpdateRendorsegDto extends PartialType(CreateRendorsegDto) {}
