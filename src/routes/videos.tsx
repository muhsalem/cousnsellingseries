import { createFileRoute, redirect } from "@tanstack/react-router";

// The video centre is now part of the learning platform page; keep the published link working.
export const Route = createFileRoute("/videos")({
  beforeLoad: () => {
    throw redirect({ to: "/academy", hash: "videos", statusCode: 301 });
  },
});
