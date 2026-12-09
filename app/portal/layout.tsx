import { PortalShell } from "@/components/portal/portal-shell";
import { requireUser } from "@/lib/supabase/guards";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireUser();
  return <PortalShell profile={profile}>{children}</PortalShell>;
}
