import { Body, Controller, Get, Post } from '@nestjs/common';
import { DiscardPointsService } from './discard-points.service';
import { CreateDiscardPointDto } from './dto/create-discard-point.dto';

@Controller('pontos')
export class DiscardPointsController {
  constructor(private service: DiscardPointsService) {}

  @Post()
  create(@Body() dto: CreateDiscardPointDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
