import { ProfileForm } from "@/components/portal/profile-form";
import { requireUser } from "@/lib/supabase/guards";

export default async function PortalProfilePage() {
  const { profile } = await requireUser();
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          MY PROFILE
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Account &amp; academic details</h1>
      </div>
      <ProfileForm profile={profile} />
    </div>
  );
}
