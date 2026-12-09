"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export interface AdminPostRow {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  published: boolean;
}

export function NewsEditor({ initialPosts }: { initialPosts: AdminPostRow[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [published, setPublished] = useState(true);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug: `${slug}-${Date.now()}`, summary, body, published }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.error ?? "Failed");
    setPosts((p) => [data.post, ...p]);
    setTitle("");
    setSummary("");
    setBody("");
    toast.success("Post saved.");
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((p) => p.filter((x) => x.id !== id));
      toast.success("Post deleted.");
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="card-surface p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold">Publish news story</h2>
        <Input placeholder="Headline" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <Input placeholder="Two-line summary" value={summary} onChange={(e) => setSummary(e.target.value)} required />
        <Textarea placeholder="Full story..." value={body} onChange={(e) => setBody(e.target.value)} required />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="h-4 w-4 accent-[#117A73]" />
          <span>Publish immediately to public News section</span>
        </label>
        <Button type="submit">Save story</Button>
      </form>

      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="card-surface flex items-center justify-between gap-4 p-5">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-semibold">{p.title}</h3>
                <Badge variant={p.published ? "teal" : "default"}>{p.published ? "Published" : "Draft"}</Badge>
              </div>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{p.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(p.id)}
              aria-label={`Delete ${p.title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[#FDF0F2] hover:text-[#9B1E35] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
