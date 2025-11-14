import { Injectable } from '@nestjs/common';
import { DiscardPoint } from './discard-point.entity';
import { CreateDiscardPointDto } from './dto/create-discard-point.dto';

@Injectable()
export class DiscardPointsService {
  private discardPoints: DiscardPoint[] = [];
  private id = 1;

  create(dto: CreateDiscardPointDto) {
    const point: DiscardPoint = { id: this.id++, ...dto };
    this.discardPoints.push(point);
    return point;
  }

  findAll() {
    return this.discardPoints;
  }

  findById(id: number) {
    return this.discardPoints.find((p) => p.id === id);
  }
}
