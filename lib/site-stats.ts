/**
 * Real numbers for the strip under the hero.
 *
 * TODO(owner): replace `null` with the real figure. Never estimate or round up:
 * a number left as `null` is simply not shown, so the strip stays honest.
 */
export const SITE_STATS: {
  /** Tutoring centers / teachers using the platform */
  centers: number | null
  /** Students registered */
  students: number | null
  /** Exams graded automatically */
  examsGraded: number | null
} = {
  centers: null, // TODO(owner): real number of centers
  students: null, // TODO(owner): real number of students
  examsGraded: null, // TODO(owner): real number of exams graded
}
