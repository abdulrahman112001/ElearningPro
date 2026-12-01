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

/**
 * "بيوفرلك كام؟" comparison. Editable constants: only the accountant salary is a
 * number (the owner's figure); the other rows are described, never priced.
 */
export const COMPARISON = {
  accountantMonthlyEgp: 3000,
} as const

/** Monthly saving shown in the comparison: the accountant salary minus the subscription. */
export const MONTHLY_SAVING_EGP = COMPARISON.accountantMonthlyEgp - TEACHER_PLAN.priceEgp
