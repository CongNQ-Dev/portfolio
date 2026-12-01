import type { Experience } from '../entities/Experience';

export interface IExperienceRepository {
  /** Returns all experience entries ordered by display order (newest first). */
  findAll(): Promise<Experience[]>;
}
