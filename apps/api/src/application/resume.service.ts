/**
 * ResumeService — application use cases: experience timeline and education.
 *
 * APPLICATION LAYER RULE: imports only from domain and NestJS decorators.
 */
import { Injectable, Inject } from '@nestjs/common';
import { EXPERIENCE_REPOSITORY, EDUCATION_REPOSITORY } from '../infrastructure/tokens';
import type { IExperienceRepository } from '../domain/repositories/IExperienceRepository';
import type { IEducationRepository } from '../domain/repositories/IEducationRepository';
import type { Experience } from '../domain/entities/Experience';
import type { Education } from '../domain/entities/Education';

@Injectable()
export class ResumeService {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY) private readonly experienceRepo: IExperienceRepository,
    @Inject(EDUCATION_REPOSITORY) private readonly educationRepo: IEducationRepository,
  ) {}

  async getExperience(): Promise<Experience[]> {
    return this.experienceRepo.findAll();
  }

  async getEducation(): Promise<Education[]> {
    return this.educationRepo.findAll();
  }
}
