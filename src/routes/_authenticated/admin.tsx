import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  claimAdmin,
  deleteRecord,
  getAdminContent,
  saveProject,
  saveService,
} from "@/lib/cms.functions";
import type { CmsProject, CmsService } from "@/lib/content.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Content Manager — Animation Company" },
      { name: "description", content: "Manage projects and service copy." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Content Manager — Animation Company" },
      { property: "og:description", content: "Private content management." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

const field =
  "w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-2.5 text-sm outline-none transition focus:border-primary";
const label = "mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground";
const btn = "rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60";
const btnGhost = "rounded-full border border-glass-border px-5 py-2.5 text-sm font-medium transition hover:border-primary hover:text-primary";

type Tab = "projects" | "services";

const emptyProject: CmsProject = {
  id: "", slug: "", title: "", year: "", blurb: "",
  image_url: null, sort_order: 0, published: true,
};
const emptyService: CmsService = {
  id: "", slug: "", title: "", tagline: "", description: "", deliverables: [],
  image_url: null, sort_order: 0, published: true,
};

function Admin() {
  const router = useRouter();
  const load = useServerFn(getAdminContent);
  const claim = useServerFn(claimAdmin);
  const remove = useServerFn(deleteRecord);
  const putProject = useServerFn(saveProject);
  const putService = useServerFn(saveService);

  const [tab, setTab] = useState<Tab>("projects");
  const [content, setContent] = useState<{ projects: CmsProject[]; services: CmsService[] } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<CmsProject | CmsService | null>(null);

  const refresh = useCallback(async () => {
    setError("");
    try {
      setContent(await load({}));
    } catch (err) {
      setContent(null);
      setError(err instanceof Error ? err.message : "Could not load content.");
    }
  }, [load]);

  useEffect(() => { void refresh(); }, [refresh]);

  async function run(fn: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await fn();
      await refresh();
      await router.invalidate();
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    await router.navigate({ to: "/auth", replace: true });
  }

  const forbidden = error.toLowerCase().includes("forbidden");

  return (
    <section className="mx-auto max-w-6xl px-6 pt-36 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="accent-caps text-xs text-primary">Content manager</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em]">Edit the site</h1>
        </div>
        <button type="button" onClick={signOut} className={btnGhost}>Sign out</button>
      </div>

      {error && (
        <div className="glass mt-8 rounded-3xl p-6">
          <p className="text-sm text-destructive">{error}</p>
          {forbidden && (
            <button type="button" disabled={busy} className={`${btn} mt-4`} onClick={() => void run(() => claim({}))}>
              Make this account the admin
            </button>
          )}
        </div>
      )}

      {content && (
        <>
          <div className="mt-10 flex flex-wrap gap-2">
            {(["projects", "services"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setTab(t); setEditing(null); }}
                className={`rounded-full px-5 py-2.5 text-sm font-medium capitalize transition ${
                  tab === t ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
            <button
              type="button"
              className={`${btnGhost} ml-auto`}
              onClick={() => setEditing(tab === "projects" ? { ...emptyProject } : { ...emptyService })}
            >
              + New {tab.slice(0, -1)}
            </button>
          </div>

          <div className="mt-8 grid gap-3">
            {tab === "projects" &&
              content.projects.map((p) => (
                <Row
                  key={p.id}
                  title={p.title}
                  meta={`${p.year || "—"}${p.published ? "" : " · draft"}`}
                  onEdit={() => setEditing({ ...p })}
                  onDelete={() => void run(() => remove({ data: { table: "projects", id: p.id } }))}
                  busy={busy}
                />
              ))}
            {tab === "services" &&
              content.services.map((s) => (
                <Row
                  key={s.id}
                  title={s.title}
                  meta={`${s.tagline || "—"}${s.published ? "" : " · draft"}`}
                  onEdit={() => setEditing({ ...s })}
                  onDelete={() => void run(() => remove({ data: { table: "services", id: s.id } }))}
                  busy={busy}
                />
              ))}
      
          </div>
        </>
      )}

      {editing && "blurb" in editing && (
        <ProjectForm
          value={editing}
          busy={busy}
          onCancel={() => setEditing(null)}
          onSave={(v) => void run(() => putProject({ data: { ...v, ...(v.id ? { id: v.id } : {}) } }))}
        />
      )}
      {editing && "deliverables" in editing && (
        <ServiceForm
          value={editing}
          busy={busy}
          onCancel={() => setEditing(null)}
          onSave={(v) => void run(() => putService({ data: { ...v, ...(v.id ? { id: v.id } : {}) } }))}
        />
      )}
    </section>
  );
}

function Row({ title, meta, onEdit, onDelete, busy }: { title: string; meta: string; onEdit: () => void; onDelete: () => void; busy: boolean }) {
  return (
    <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4">
      <div>
        <p className="font-display font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{meta}</p>
      </div>
      <div className="flex gap-2">
        <button type="button" className={btnGhost} onClick={onEdit}>Edit</button>
        <button
          type="button"
          disabled={busy}
          className="rounded-full border border-destructive/40 px-5 py-2.5 text-sm font-medium text-destructive transition hover:bg-destructive/10"
          onClick={() => { if (confirm(`Delete "${title}"?`)) onDelete(); }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function Modal({ children, onCancel }: { children: React.ReactNode; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-[95] grid place-items-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-xl" onClick={onCancel}>
      <div className="glass w-full max-w-2xl rounded-3xl p-8" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function ProjectForm({ value, busy, onSave, onCancel }: {
  value: CmsProject; busy: boolean;
  onSave: (v: CmsProject) => void; onCancel: () => void;
}) {
  const [v, setV] = useState(value);
  return (
    <Modal onCancel={onCancel}>
      <h2 className="font-display text-2xl font-bold">{v.id ? "Edit project" : "New project"}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div><label className={label}>Title</label><input className={field} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} /></div>
        <div><label className={label}>Slug</label><input className={field} value={v.slug} onChange={(e) => setV({ ...v, slug: e.target.value })} /></div>
        <div><label className={label}>Year</label><input className={field} value={v.year} onChange={(e) => setV({ ...v, year: e.target.value })} /></div>
        <div><label className={label}>Sort order</label><input type="number" className={field} value={v.sort_order} onChange={(e) => setV({ ...v, sort_order: Number(e.target.value) })} /></div>
        <div className="sm:col-span-2"><label className={label}>Blurb</label><textarea rows={3} className={field} value={v.blurb} onChange={(e) => setV({ ...v, blurb: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={label}>Image URL (optional)</label><input className={field} value={v.image_url ?? ""} onChange={(e) => setV({ ...v, image_url: e.target.value })} /></div>
      </div>
      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={v.published} onChange={(e) => setV({ ...v, published: e.target.checked })} /> Published
      </label>
      <div className="mt-8 flex gap-3">
        <button type="button" disabled={busy} className={btn} onClick={() => onSave(v)}>Save</button>
        <button type="button" className={btnGhost} onClick={onCancel}>Cancel</button>
      </div>
    </Modal>
  );
}

function ServiceForm({ value, busy, onSave, onCancel }: {
  value: CmsService; busy: boolean; onSave: (v: CmsService) => void; onCancel: () => void;
}) {
  const [v, setV] = useState(value);
  return (
    <Modal onCancel={onCancel}>
      <h2 className="font-display text-2xl font-bold">{v.id ? "Edit service" : "New service"}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div><label className={label}>Title</label><input className={field} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} /></div>
        <div><label className={label}>Slug</label><input className={field} value={v.slug} onChange={(e) => setV({ ...v, slug: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={label}>Tagline</label><input className={field} value={v.tagline} onChange={(e) => setV({ ...v, tagline: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={label}>Description</label><textarea rows={4} className={field} value={v.description} onChange={(e) => setV({ ...v, description: e.target.value })} /></div>
        <div className="sm:col-span-2">
          <label className={label}>Deliverables (one per line)</label>
          <textarea rows={4} className={field} value={v.deliverables.join("\n")} onChange={(e) => setV({ ...v, deliverables: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })} />
        </div>
        <div><label className={label}>Sort order</label><input type="number" className={field} value={v.sort_order} onChange={(e) => setV({ ...v, sort_order: Number(e.target.value) })} /></div>
        <div><label className={label}>Image URL (optional)</label><input className={field} value={v.image_url ?? ""} onChange={(e) => setV({ ...v, image_url: e.target.value })} /></div>
      </div>
      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={v.published} onChange={(e) => setV({ ...v, published: e.target.checked })} /> Published
      </label>
      <div className="mt-8 flex gap-3">
        <button type="button" disabled={busy} className={btn} onClick={() => onSave(v)}>Save</button>
        <button type="button" className={btnGhost} onClick={onCancel}>Cancel</button>
      </div>
    </Modal>
  );
}

