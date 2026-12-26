import { base, pages } from "../data";
export default function sitemap() {
  return ["", ...pages].map((p) => ({ url: base + "/" + p }));
}
