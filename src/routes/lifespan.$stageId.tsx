import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lifespan/$stageId")({
  beforeLoad: () => {
    throw redirect({ to: "/library", hash: "book-lifespan", statusCode: 301 });
  },
});
