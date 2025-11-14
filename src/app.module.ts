import { Module } from '@nestjs/common';
import { DiscardPointsModule } from './discard-points/discard-points.module';
import { DiscardsModule } from './discards/discards.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [DiscardPointsModule, DiscardsModule, ReportsModule],
})
export class AppModule {}
