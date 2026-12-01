import type { Education } from '../entities/Education';

export interface IEducationRepository {
  /** Returns all education entries ordered by display order. */
  findAll(): Promise<Education[]>;
}
