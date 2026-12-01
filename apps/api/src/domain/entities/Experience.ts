/**
 * Experience — one employer on the resume timeline.
 * `highlights` holds one line per project worked on there.
 */
export interface Experience {
  id: string;
  company: string;
  role: string;
  employment: string;
  location: string;
  period: string;
  highlights: string[];
  order: number;
}
