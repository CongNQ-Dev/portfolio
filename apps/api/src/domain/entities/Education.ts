/**
 * Education — a school / degree entry.
 */
export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string | null;
  order: number;
}
