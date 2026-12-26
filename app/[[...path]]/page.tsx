import { pages, services, cats, route, actions, base } from "../../data";
import { notFound } from "next/navigation";
import Directory from "../../components/Directory";
export function generateStaticParams() {
  return [[], ...pages.map((p) => p.split("/"))].map((path) => ({ path }));
}
type Params = { params: Promise<{ path?: string[] }> };
async function get({ params }: Params) {
  const path = (await params).path?.join("/") || "";
  if (path && !pages.includes(path)) notFound();
  const s = services.find((x) => route(x) === "/" + path),
    c = cats.find(
      (x) => path === "services/" + x.slug || s?.category === x.slug,
    );
  const title = s
    ? s.title + " • " + s.titleHindi
    : c
      ? c.en + " Services"
      : path.startsWith("action/")
        ? actions[path.split("/")[1]][0]
        : path === "all"
          ? "All Services"
          : path
            ? path.charAt(0).toUpperCase() + path.slice(1)
            : "Indian Online Services Directory";
  return { path, title, s, c };
}
export async function generateMetadata(p: Params) {
  const { path, title, s } = await get(p);
  return {
    title,
    alternates: { canonical: "/" + path },
    description: s
      ? s.description + " | " + s.titleHindi
      : "Explore " +
        title +
        " in Hindi and English. Browse Central and Uttar Pradesh service portals, applications, status and downloads.",
    openGraph: {
      title,
      url: "/" + path,
      type: "website",
      siteName: "SevaSetu",
    },
  };
}
export default async function Page(p: Params) {
  const { path, title, c, s } = await get(p);
  const crumbs = [
    ["Home", ""],
    ...(c && s ? [[c.en, "services/" + c.slug]] : []),
    ...(path ? [[title, path]] : []),
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map(([name, u], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: base + "/" + u,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Directory key={path} path={path} />
    </>
  );
}
