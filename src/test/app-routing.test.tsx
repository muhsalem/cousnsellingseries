import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { accreditations, nav, pillars } from "@/data/site";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("removes the standalone lifespan section from navigation and section cards", () => {
    expect(nav.map((item) => item.to)).not.toContain("/lifespan");
    expect(pillars.map((item) => item.to)).not.toContain("/lifespan");
  });
  it("does not list IACS, which accredits campus counselling centres only, and claims no granted accreditation", () => {
    expect(nav.map((item) => item.to)).toContain("/partners");
    expect(accreditations.find((a) => a.id === "iacs")).toBeUndefined();
    expect(accreditations.filter((a) => a.status === "granted")).toEqual([]);
  });
  it("lists IAC as a membership the centre has not completed, never as an accreditation", () => {
    const iac = accreditations.find((a) => a.id === "iac");
    expect(iac?.kind).toBe("membership");
    expect(iac?.status).toBe("target");
  });
  it("presents the academy as the learning platform and folds the video centre into it", () => {
    expect(nav.find((item) => item.to === "/academy")?.label).toBe("المنصة التعليمية");
    expect(nav.map((item) => item.to as string)).not.toContain("/videos");
    expect(pillars.map((item) => item.to as string)).not.toContain("/videos");
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("contact page", () => {
  it("is linked from the navigation", () => {
    expect(nav.some((n) => n.to === "/contact")).toBe(true);
  });
});

describe("privacy policy", () => {
  it("has a route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(Object.keys(router.routesByPath)).toContain("/privacy");
  });
});

describe("terms of use", () => {
  it("has a route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(Object.keys(router.routesByPath)).toContain("/terms");
  });
});
