import { Module } from '@nestjs/common';
import { EXPERIENCE_REPOSITORY, EDUCATION_REPOSITORY } from '../tokens';
import { PrismaExperienceRepository } from '../repositories/prisma-experience.repository';
import { PrismaEducationRepository } from '../repositories/prisma-education.repository';
import { ResumeService } from '../../application/resume.service';
import { ExperienceController } from '../../presentation/controllers/experience.controller';
import { EducationController } from '../../presentation/controllers/education.controller';

@Module({
  providers: [
    { provide: EXPERIENCE_REPOSITORY, useClass: PrismaExperienceRepository },
    { provide: EDUCATION_REPOSITORY, useClass: PrismaEducationRepository },
    ResumeService,
  ],
  controllers: [ExperienceController, EducationController],
})
export class ResumeModule {}
