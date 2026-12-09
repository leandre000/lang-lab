"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role: "student" },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal`,
        },
      });
      if (error) throw error;
      toast.success("Account created! Check your email to confirm, or sign in.");
      router.push("/portal");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-5 py-12">
      <div className="w-full max-w-md rounded-[20px] border border-[#E4E2DB] bg-white p-8 shadow-[0_14px_40px_rgba(23,32,42,0.06)]">
        <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#17202A]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#117A73] text-xs text-white">
            R
          </span>
          <span>{siteConfig.orgShort}</span>
        </Link>

        <h1 className="font-display mt-6 text-3xl font-bold text-[#17202A]">Create account</h1>
        <p className="mt-1.5 text-sm text-[#5B6670]">
          Use the same email from your application to link it automatically.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-[#17202A]">
              Full name
            </label>
            <Input
              id="fullName"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Aline Uwase"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#17202A]">
              Email
            </label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.ac.rw"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#17202A]">
              Password
            </label>
            <Input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#5B6670]">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-medium text-[#117A73] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
