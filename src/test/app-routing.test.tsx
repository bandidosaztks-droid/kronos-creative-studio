import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { sections } from "@/lib/kronos/sections";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("exposes exactly the ten requested public sections", () => {
    expect(sections.map(section => section.title)).toEqual([
      "Dashboard", "Image Studio", "Video Studio", "Music Studio", "Scene Generator",
      "AI Agents", "Model Manager", "My Library", "History", "Settings",
    ]);
    expect(routeTree.children).toHaveLength(10);
  });

  it.each(sections)("opens $title without an authenticated layout", ({ path }) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).toBe(path);
    expect(matches).toHaveLength(2);
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
