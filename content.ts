import { getRouteApi } from "@tanstack/react-router";
import type { SiteContent } from "@/lib/content.functions";

const rootApi = getRouteApi("__root__");

/** CMS-backed site content, loaded once in the root route. */
export function useSiteContent(): SiteContent {
  return rootApi.useLoaderData() as SiteContent;
}
