import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { IEducationRepository } from '../../domain/repositories/IEducationRepository';
import type { Education } from '../../domain/entities/Education';

@Injectable()
export class PrismaEducationRepository implements IEducationRepository {
  constructor(private readonly db: PrismaService) {}

  async findAll(): Promise<Education[]> {
    const rows = await this.db.education.findMany({ orderBy: { order: 'asc' } });
    return rows.map((r) => ({
      id: r.id,
      school: r.school,
      degree: r.degree,
      location: r.location,
      period: r.period,
      order: r.order,
    }));
  }
}
