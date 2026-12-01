import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { dashboardPathForRole } from "@/lib/dashboard-path"

/**
 * For guest-only pages (login, register): a visitor who already has a session
 * is sent to their own dashboard instead of seeing the form again.
 */
export async function redirectIfSignedIn(): Promise<void> {
  const session = await auth()
  if (session?.user) redirect(dashboardPathForRole(session.user.role))
}
