import { redirectIfSignedIn } from "@/lib/redirect-if-signed-in"

export default async function GuestOnlyLayout({ children }: { children: React.ReactNode }) {
  await redirectIfSignedIn()
  return <>{children}</>
}
