import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/samples")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
