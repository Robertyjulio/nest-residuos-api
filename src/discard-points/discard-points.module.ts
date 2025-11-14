import { Module } from '@nestjs/common';
import { DiscardPointsService } from './discard-points.service';
import { DiscardPointsController } from './discard-points.controller';

@Module({
  controllers: [DiscardPointsController],
  providers: [DiscardPointsService],
  exports: [DiscardPointsService],
})
export class DiscardPointsModule {}
