/** Home dashboard for each role. Single source for navbar and post-login redirects. */
export function dashboardPathForRole(role: string | null | undefined): string {
  switch (role) {
    case "ADMIN":
      return "/admin"
    case "INSTRUCTOR":
      return "/instructor"
    case "PARENT":
      return "/parent"
    default:
      return "/student"
  }
}
