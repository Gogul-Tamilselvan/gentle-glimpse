import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/storefront";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Vastraa — Contemporary Indian Clothing" }, { name: "description", content: "Joyful sarees, co-ords and handcrafted Indian clothing made for real life." }, { property: "og:title", content: "Vastraa — Contemporary Indian Clothing" }, { property: "og:description", content: "Joyful sarees, co-ords and handcrafted Indian clothing made for real life." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: HomePage,
});
