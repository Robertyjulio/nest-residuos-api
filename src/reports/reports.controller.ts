import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('relatorio')
export class ReportsController {
  constructor(private service: ReportsService) {}

  @Get()
  get() {
    return this.service.generateReport();
  }
}
