import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CollectionPage } from "@/components/storefront";

export const Route = createFileRoute("/collections")({
  validateSearch: z.object({ q: z.string().catch("").default("") }),
  head: () => ({ meta: [{ title: "Shop Indian Clothing — Vastraa" }, { name: "description", content: "Explore colourful sarees, co-ords and ready-to-wear Indian clothing." }, { property: "og:title", content: "Shop Indian Clothing — Vastraa" }, { property: "og:description", content: "Explore colourful sarees, co-ords and ready-to-wear Indian clothing." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Collections,
});

function Collections() { const { q } = Route.useSearch(); return <CollectionPage query={q} />; }