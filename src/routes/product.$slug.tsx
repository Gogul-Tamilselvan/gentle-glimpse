import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/storefront";
import { products } from "@/lib/store-data";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => { const product = products.find((item) => item.slug === params.slug); const title = product ? `${product.name} — Vastraa` : "Product — Vastraa"; const description = product ? `Shop the ${product.name}, thoughtfully made in India.` : "Shop contemporary Indian clothing at Vastraa."; return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }; },
  component: ProductRoute,
});

function ProductRoute() { const { slug } = Route.useParams(); return <ProductPage slug={slug} />; }