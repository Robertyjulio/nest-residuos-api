import { Module } from '@nestjs/common';
import { DiscardsService } from './discards.service';
import { DiscardsController } from './discards.controller';

@Module({
  providers: [DiscardsService],
  controllers: [DiscardsController],
  exports: [DiscardsService],
})
export class DiscardsModule {}
