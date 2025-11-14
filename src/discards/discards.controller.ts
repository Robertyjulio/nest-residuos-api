import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { DiscardsService } from './discards.service';
import { CreateDiscardDto } from './dto/create-discard.dto';

@Controller('descartes')
export class DiscardsController {
  constructor(private service: DiscardsService) {}

  @Post()
  create(@Body() dto: CreateDiscardDto) {
    return this.service.create(dto);
  }

  @Get()
  find(@Query() query: any) {
    return this.service.findAll(query);
  }
}
