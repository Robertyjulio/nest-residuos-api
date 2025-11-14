import { Injectable } from '@nestjs/common';
import { Discard } from './discard.entity';
import { CreateDiscardDto } from './dto/create-discard.dto';

@Injectable()
export class DiscardsService {
  private discards: Discard[] = [];
  private id = 1;

  create(dto: CreateDiscardDto) {
    const discard: Discard = {
      id: this.id++,
      ...dto,
      data: new Date(),
    };

    this.discards.push(discard);
    return discard;
  }

  findAll(filters?: any) {
    return this.discards.filter((d) => {
      return (
        (!filters?.pointId || d.pointId == filters.pointId) &&
        (!filters?.tipoResiduo || d.tipoResiduo == filters.tipoResiduo) &&
        (!filters?.userName || d.userName == filters.userName) &&
        (!filters?.dataMin ||
          new Date(d.data) >= new Date(filters.dataMin)) &&
        (!filters?.dataMax ||
          new Date(d.data) <= new Date(filters.dataMax))
      );
    });
  }

  allRaw() {
    return this.discards;
  }
}
