/**
 * Teacher subscription shown on the public pricing page.
 * Presentation only: nothing here charges anyone (billing is not wired yet).
 * Owner decision pending: 249-299 EGP; change priceEgp here and it updates everywhere.
 */
export const TEACHER_PLAN = {
  priceEgp: 249,
  maxStudents: 100,
  trialDays: 14,
} as const
