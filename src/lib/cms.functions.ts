import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { CmsProject, CmsService } from "./content.functions";

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Forbidden — admin access required.");
}

export const getAdminStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    return { isAdmin: Boolean(data) };
  });

/** One-time bootstrap: the first signed-in user becomes the admin. */
export const claimAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error: countError } = await supabaseAdmin
      .from("user_roles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin");
    if (countError) throw new Error(countError.message);
    if ((count ?? 0) > 0) throw new Error("An admin already exists for this site.");

    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: context.userId, role: "admin" });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const getAdminContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
      const [projects, services] = await Promise.all([
      context.supabase.from("projects").select("*").order("sort_order"),
      context.supabase.from("services").select("*").order("sort_order"),
    ]);
    return {
      projects: (projects.data ?? []) as CmsProject[],
      services: (services.data ?? []) as CmsService[],
    };
  });

const projectSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(160),
  year: z.string().trim().max(20).default(""),
  blurb: z.string().trim().max(600).default(""),
  image_url: z.string().trim().max(600).nullable().optional(),
  sort_order: z.number().int().default(0),
  published: z.boolean().default(true),
});

const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(160),
  tagline: z.string().trim().max(240).default(""),
  description: z.string().trim().max(2000).default(""),
  deliverables: z.array(z.string().trim().max(160)).max(12).default([]),
  image_url: z.string().trim().max(600).nullable().optional(),
  sort_order: z.number().int().default(0),
  published: z.boolean().default(true),
});

const deleteSchema = z.object({
  table: z.enum(["projects", "services"]),
  id: z.string().uuid(),
});

export const saveProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => projectSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { id, ...rest } = data;
    const payload = { ...rest, image_url: data.image_url || null };
    const { error } = id
      ? await context.supabase.from("projects").update(payload).eq("id", id)
      : await context.supabase.from("projects").insert(payload);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const saveService = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => serviceSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { id, ...rest } = data;
    const payload = { ...rest, image_url: data.image_url || null };
    const { error } = id
      ? await context.supabase.from("services").update(payload).eq("id", id)
      : await context.supabase.from("services").insert(payload);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });


export const deleteRecord = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => deleteSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from(data.table).delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
