import { Injectable } from '@nestjs/common';
import { DiscardsService } from '../discards/discards.service';
import { DiscardPointsService } from '../discard-points/discard-points.service';

@Injectable()
export class ReportsService {
  constructor(
    private discards: DiscardsService,
    private points: DiscardPointsService,
  ) {}

  generateReport() {
    const allDiscards = this.discards.allRaw();
    const allPoints = this.points.findAll();

    const byPoint: Record<number, number> = {};
    const byResiduo: Record<string, number> = {};
    const users: Record<string, boolean> = {};

    for (const d of allDiscards) {
      byPoint[d.pointId] = (byPoint[d.pointId] || 0) + 1;
      byResiduo[d.tipoResiduo] = (byResiduo[d.tipoResiduo] || 0) + 1;
      users[d.userName] = true;
    }

    const sortedPoints = Object.entries(byPoint).sort((a, b) => b[1] - a[1]);
    const sortedResiduo = Object.entries(byResiduo).sort(
      (a, b) => b[1] - a[1],
    );

    const pontoMaisMovimento = sortedPoints[0]?.[0]
      ? Number(sortedPoints[0][0])
      : null;
    const residuoMaisDescartado = sortedResiduo[0]?.[0] || null;

    const now = new Date();
    const millis30 = 30 * 24 * 60 * 60 * 1000;
    const cutoff = now.getTime() - millis30;

    const descLast30 = allDiscards.filter(
      (d) => d.data.getTime() >= cutoff,
    ).length;
    const mediaUltimos30Dias = descLast30 / 30;

    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalMesAtual = 0;
    let totalMesAnterior = 0;

    for (const d of allDiscards) {
      const m = d.data.getMonth();
      const y = d.data.getFullYear();

      if (y === currentYear && m === currentMonth) {
        totalMesAtual++;
      }

      if (y === currentYear && m === currentMonth - 1) {
        totalMesAnterior++;
      }
    }

    let variacaoPercentual = 0;
    if (totalMesAnterior === 0 && totalMesAtual > 0) {
      variacaoPercentual = 100;
    } else if (totalMesAnterior > 0) {
      variacaoPercentual =
        ((totalMesAtual - totalMesAnterior) / totalMesAnterior) * 100;
    }

    return {
      pontoMaisMovimento,
      residuoMaisDescartado,
      mediaUltimos30Dias,
      totalUsuarios: Object.keys(users).length,
      totalPontos: allPoints.length,
      variacaoPercentual,
    };
  }
}
