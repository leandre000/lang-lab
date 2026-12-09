import {
  RcilLanding,
  type CohortMemberPublic,
  type PostPublic,
} from "@/components/sections/rcil-landing";
import { createServerSupabase } from "@/lib/supabase/server";

const FALLBACK_COHORT: CohortMemberPublic[] = [
  {
    id: "demo-1",
    display_name: "Aline Uwase",
    faculty: "Economics",
    university: "University of Rwanda",
    quote: "Studying how smallholder irrigation cooperatives hold together across dry seasons.",
  },
  {
    id: "demo-2",
    display_name: "Eric Habimana",
    faculty: "Civil Engineering",
    university: "University of Rwanda",
    quote: "Testing rural road drainage durability using district maintenance records.",
  },
  {
    id: "demo-3",
    display_name: "Claudine Mukamana",
    faculty: "Public Health",
    university: "University of Rwanda",
    quote: "Comparing community health worker reporting workflows across three districts.",
  },
  {
    id: "demo-4",
    display_name: "Patrick Niyonzima",
    faculty: "Education",
    university: "University of Rwanda",
    quote: "Examining how structured peer reading groups shape secondary school writing.",
  },
];

const FALLBACK_POSTS: PostPublic[] = [
  {
    id: "post-1",
    title: "Welcoming our first cohort of university companions in Kigali",
    slug: "welcoming-first-cohort-companions-kigali",
    summary:
      "Trained fellows begin twice-weekly research companionship sessions alongside final-year students.",
    published_at: "2026-11-20T09:00:00Z",
  },
  {
    id: "post-2",
    title: "Launching the Companion AI second-reader workspace",
    slug: "launching-companion-ai-second-reader",
    summary:
      "Students can now upload a draft section to receive structured argument flags and counter-questions.",
    published_at: "2026-11-25T09:00:00Z",
  },
  {
    id: "post-3",
    title: "Preparing Travel to Transform fieldwork protocols",
    slug: "preparing-travel-to-transform-fieldwork",
    summary:
      "Field verification standards ensure every dataset collected by students can be trusted by decision makers.",
    published_at: "2026-11-28T09:00:00Z",
  },
];

export default async function HomePage() {
  let cohortMembers: CohortMemberPublic[] = FALLBACK_COHORT;
  let posts: PostPublic[] = FALLBACK_POSTS;
  let announcement: string | null = null;

  const supabase = await createServerSupabase();
  if (supabase) {
    try {
      const [{ data: membersData }, { data: postsData }, { data: bannerData }] =
        await Promise.all([
          supabase
            .from("cohort_members")
            .select("id, display_name, faculty, university, quote")
            .eq("published", true)
            .limit(4),
          supabase
            .from("posts")
            .select("id, title, slug, summary, published_at")
            .eq("published", true)
            .order("published_at", { ascending: false })
            .limit(3),
          supabase
            .from("site_settings")
            .select("value")
            .eq("key", "announcement")
            .maybeSingle(),
        ]);

      if (membersData && membersData.length > 0) {
        cohortMembers = membersData as CohortMemberPublic[];
      }
      if (postsData && postsData.length > 0) {
        posts = postsData as PostPublic[];
      }
      if (bannerData?.value?.active && bannerData.value.text) {
        announcement = String(bannerData.value.text);
      }
    } catch {
      // Fallback gracefully when migrations have not been run yet
    }
  }

  return (
    <RcilLanding
      cohortMembers={cohortMembers}
      posts={posts}
      announcement={announcement}
    />
  );
}
