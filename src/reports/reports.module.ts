import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { DiscardsModule } from '../discards/discards.module';
import { DiscardPointsModule } from '../discard-points/discard-points.module';

@Module({
  imports: [DiscardsModule, DiscardPointsModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
