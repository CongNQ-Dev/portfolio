import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { IExperienceRepository } from '../../domain/repositories/IExperienceRepository';
import type { Experience } from '../../domain/entities/Experience';

@Injectable()
export class PrismaExperienceRepository implements IExperienceRepository {
  constructor(private readonly db: PrismaService) {}

  async findAll(): Promise<Experience[]> {
    const rows = await this.db.experience.findMany({ orderBy: { order: 'asc' } });
    return rows.map((r) => ({
      id: r.id,
      company: r.company,
      role: r.role,
      employment: r.employment,
      location: r.location,
      period: r.period,
      highlights: r.highlights,
      order: r.order,
    }));
  }
}
