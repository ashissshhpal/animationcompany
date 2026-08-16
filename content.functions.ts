import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type CmsProject = {
  id: string;
  slug: string;
  title: string;
  year: string;
  blurb: string;
  image_url: string | null;
  sort_order: number;
  published: boolean;
};

export type CmsService = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image_url: string | null;
  sort_order: number;
  published: boolean;
};

export type SiteContent = {
  projects: CmsProject[];
  services: CmsService[];
};

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const url = process.env["SUPABASE_URL"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContent> => {
  const supabase = publicClient();

  const [projects, services] = await Promise.all([
    supabase
      .from("projects")
      .select("id, slug, title, year, blurb, image_url, sort_order, published")
      .eq("published", true)
      .order("sort_order"),
    supabase
      .from("services")
      .select("id, slug, title, tagline, description, deliverables, image_url, sort_order, published")
      .eq("published", true)
      .order("sort_order"),
  ]);

  // Client-side overrides for the 9 portfolio projects to match local images/videos and requested titles/descriptions/order.
  const PROJECT_OVERRIDES: Record<string, { title: string; blurb: string; sort_order: number; year?: string }> = {
    orbital: { title: "Perfume", blurb: "Beautiful perfume renders for e-commerce listing and social media launch.", sort_order: 1, year: "2026" },
    "paper-city": { title: "Webcam", blurb: "A photorealistic webcam render.", sort_order: 2, year: "2026" },
    signal: { title: "Coffee Machine", blurb: "A 3D model of a coffee machine.", sort_order: 3, year: "2026" },
    "how-it-works": { title: "Food Tech", blurb: "A food tech machine render for brochure and catalogue.", sort_order: 4, year: "2026" },
    monsoon: { title: "Farm House", blurb: "A Farm House Visualization and Walk through video.", sort_order: 5, year: "2026" },
    "kinetic-atlas": { title: "Game Asset", blurb: "A Minecraft 3D Asset.", sort_order: 6, year: "2026" },
    "the-quiet-hour": { title: "Elevator", blurb: "A premium Elevator Design.", sort_order: 7, year: "2026" },
    lumen: { title: "Machine", blurb: "A Technical Machine Render.", sort_order: 8, year: "2026" },
    "first-mile": { title: "Tower Fan", blurb: "A Detailed Tower Fan Render for E-Commerce.", sort_order: 9, year: "2026" },
  };

  const mappedProjects = (projects.data ?? []) as CmsProject[];

  // Apply overrides where present, preserve other fields from Supabase.
  const projectsWithOverrides = mappedProjects.map((p) => {
    const o = PROJECT_OVERRIDES[p.slug];
    if (!o) return p;
    return {
      ...p,
      title: o.title,
      blurb: o.blurb,
      sort_order: o.sort_order,
      year: o.year ?? p.year,
    } as CmsProject;
  });

  // Ensure projects are returned ordered by sort_order according to overrides
  projectsWithOverrides.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  return {
    projects: projectsWithOverrides,
    services: (services.data ?? []) as CmsService[],
  };
});
