"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal` },
        });
        if (error) throw error;
        setMagicSent(true);
        toast.success("Magic sign-in link sent! Check your inbox.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Signed in");
        router.push("/portal");
        router.refresh();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback?next=/portal` },
      });
      if (error) throw error;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Google sign-in unavailable.");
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

        <h1 className="font-display mt-6 text-3xl font-bold text-[#17202A]">Sign in</h1>
        <p className="mt-1.5 text-sm text-[#5B6670]">
          Access your RCIL portal, sessions, and Companion AI workspace.
        </p>

        <div className="mt-5 flex gap-2 rounded-full border border-[#E4E2DB] bg-[#F6F6F6] p-1">
          <button
            type="button"
            onClick={() => setMode("password")}
            className={`flex-1 rounded-full py-1.5 text-xs font-medium cursor-pointer ${
              mode === "password" ? "bg-white text-[#17202A] shadow-xs" : "text-[#5B6670]"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => setMode("magic")}
            className={`flex-1 rounded-full py-1.5 text-xs font-medium cursor-pointer ${
              mode === "magic" ? "bg-white text-[#17202A] shadow-xs" : "text-[#5B6670]"
            }`}
          >
            Magic link
          </button>
        </div>

        {magicSent ? (
          <div className="mt-6 rounded-[14px] border border-[#A8D5D1] bg-[#E3F1F0] p-5 text-sm text-[#0E655F]">
            <Mail className="mb-2 h-5 w-5" />
            Check <strong>{email}</strong> for your sign-in link.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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

            {mode === "password" && (
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#17202A]">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === "magic" ? "Send magic link" : "Sign in"}
            </Button>
          </form>
        )}

        <div className="mt-4">
          <Button type="button" variant="ghost" className="w-full" onClick={handleGoogle}>
            Continue with Google
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-[#5B6670]">
          New to RCIL?{" "}
          <Link href="/sign-up" className="font-medium text-[#117A73] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
