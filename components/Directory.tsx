"use client";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import Fuse from "fuse.js";
import {
  Search,
  Bookmark,
  Moon,
  Sun,
  Menu,
  X,
  Home,
  LayoutGrid,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Fingerprint,
  Vote,
  IdCard,
  HandCoins,
  Files,
  Wheat,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  Landmark,
  TrainFront,
  FileBadge,
  Car,
  BookOpen,
  Scale,
  MapPinned,
  Plug,
  Building2,
  FilePenLine,
  Download,
  MapPin,
  Clock3,
  Layers,
  Globe,
  CalendarDays,
  ChevronRight,
  Flame,
  Languages,
  Copy,
  Share2,
  Filter,
  ShieldAlert,
  History,
  Plus,
  ChevronDown,
  Trash2,
  FileCheck2,
  ShoppingBasket,
  Accessibility,
  Map,
  Star,
} from "lucide-react";
import {
  base,
  cats,
  services,
  route,
  actions,
  modes,
  users,
  popular,
  type Service,
} from "../data";
import { Button } from "./ui/button";
const icons = [
  Fingerprint,
  Vote,
  IdCard,
  HandCoins,
  FileBadge,
  ShoppingBasket,
  Map,
  Car,
  BookOpen,
  Wheat,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  Accessibility,
  Plug,
  Landmark,
  Building2,
  Scale,
  Files,
  TrainFront,
];
const quick = [FilePenLine, Clock3, Download, FileCheck2, Landmark, MapPin];
const nav = [
  ["", "Home", "होम"],
  ["all", "All Services", "सभी सेवाएं"],
  ["action/g", "Government Schemes", "सरकारी योजनाएं"],
  ["action/s", "Check Status", "स्थिति देखें"],
  ["action/d", "Downloads", "डाउनलोड"],
  ["important", "Important Links", "जरूरी लिंक"],
];
const info = [
  ["about", "About Us", "हमारे बारे में"],
  ["contact", "Contact Us", "संपर्क"],
  ["privacy", "Privacy Policy", "गोपनीयता नीति"],
  ["terms", "Terms & Conditions", "नियम व शर्तें"],
  ["disclaimer", "Disclaimer", "अस्वीकरण"],
  ["sitemap", "Sitemap", "साइटमैप"],
];
const external = { target: "_blank", rel: "noopener noreferrer" };
const host = (u: string) => new URL(u).hostname;
const pick = (ids: number[]) =>
  ids.map((i) => services.find((s) => s.id === i)!).filter(Boolean);
const portals = Array.from(
  new globalThis.Map(services.map((s) => [s.officialUrl, s])).values(),
);
let index: Fuse<Service> | undefined;
function search(q: string) {
  const term = q
    .trim()
    .toLowerCase()
    .replace(/\b(aadhar|adhar)\b/g, "aadhaar")
    .replace(/\bvotar\b/g, "voter")
    .replace(/\bpensan\b/g, "pension")
    .replace(/\bkhatoni\b/g, "khatauni");
  if (!term) return services;
  const exact = services.filter((s) =>
    term
      .split(/\s+/)
      .every((k) =>
        [
          s.title.toLowerCase(),
          s.titleHindi,
          ...s.keywords.map((x) => x.toLowerCase()),
        ]
          .join(" ")
          .includes(k),
      ),
  );
  return exact.length
    ? exact
    : (index ??= new Fuse(services, {
        keys: ["title", "titleHindi", "keywords"],
        threshold: 0.34,
        ignoreLocation: true,
      }))
        .search(term)
        .map((r) => r.item);
}
function write(k: string, v: unknown) {
  try {
    localStorage.setItem("setu-" + k, JSON.stringify(v));
  } catch {}
}
function read(k: string, d: any) {
  try {
    return JSON.parse(localStorage.getItem("setu-" + k) || "null") ?? d;
  } catch {
    return d;
  }
}
function Logo() {
  return (
    <Link prefetch={false} href="/" className="logo">
      <img src="/logo.svg" width="38" height="38" alt="" />
      <span>
        Seva<b>Setu</b>
      </span>
    </Link>
  );
}
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export default function Directory({ path }: { path: string }) {
  const [hi, H] = useState(false),
    [dark, D] = useState(false),
    [saved, S] = useState<number[]>([]),
    [recent, R] = useState<number[]>([]),
    [searched, Q] = useState<number[]>([]),
    [menu, M] = useState(false),
    [overlay, O] = useState(false),
    [open, F] = useState(false),
    [q, T] = useState(""),
    [cursor, C] = useState(-1),
    [filters, B] = useState(["", "", "", ""]),
    [note, N] = useState(""),
    [reportId, I] = useState(1);
  const input = useRef<HTMLInputElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const home = !path,
    detail = services.find((x) => route(x) === "/" + path),
    cat = cats.find(
      (c) => path === "services/" + c.slug || detail?.category === c.slug,
    ),
    action = path.split("/")[0] === "action" ? path.split("/")[1] : "";
  useEffect(() => {
    H(read("hi", false));
    D(read("dark", false));
    S(read("saved", []));
    Q(read("search", []));
    let r = read("recent", []) as number[];
    if (detail) {
      r = [detail.id, ...r.filter((i) => i !== detail.id)].slice(0, 12);
      write("recent", r);
    }
    R(r);
    const url = new URL(location.href);
    if (url.searchParams.get("state") === "up")
      B(["Uttar Pradesh", "", "", ""]);
    if (path === "all") T(url.searchParams.get("q") || "");
    I(pick([Number(url.searchParams.get("id"))])[0]?.id || 1);
  }, [path, detail]);
  useEffect(() => {
    document.documentElement.lang = hi ? "hi" : "en";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [hi, dark]);
  useEffect(() => {
    if (overlay) {
      dialog.current?.showModal();
      input.current?.focus();
    } else dialog.current?.close();
  }, [overlay]);
  const t = (a: string, b: string) => (hi ? b : a),
    l = (a: string[]) => a[hi ? 1 : 0],
    title = (s: Service) => t(s.title, s.titleHindi);
  const warning = t(
    "Never share your OTP, password or banking information with anyone. Complete applications only on official websites.",
    "अपना ओटीपी, पासवर्ड या बैंक जानकारी किसी से साझा न करें। आवेदन केवल आधिकारिक वेबसाइट पर करें।",
  );
  const disclaimer = t(
    "SevaSetu is an independent information and link directory. It is not affiliated with any government department. All applications, payments and official services are handled by their respective authorities.",
    "सेवासेतु स्वतंत्र सूचना और लिंक निर्देशिका है। इसका किसी सरकारी विभाग से संबंध नहीं है। आवेदन, भुगतान और सेवाएं संबंधित अधिकारी संभालते हैं।",
  );
  const results = useMemo(() => search(q), [q]);
  const suggestions = (
    q ? results : pick(searched.length ? searched : popular)
  ).slice(0, 6);
  function save(s: Service) {
    const a = saved.includes(s.id)
      ? saved.filter((i) => i !== s.id)
      : [s.id, ...saved];
    S(a);
    write("saved", a);
  }
  function remember(s: Service) {
    const a = [s.id, ...searched.filter((i) => i !== s.id)].slice(0, 6);
    Q(a);
    write("search", a);
  }
  function mark(str: string) {
    const k = str.toLowerCase().indexOf(q.trim().toLowerCase());
    return k < 0 || !q.trim() ? (
      str
    ) : (
      <>
        {str.slice(0, k)}
        <mark>{str.slice(k, k + q.trim().length)}</mark>
        {str.slice(k + q.trim().length)}
      </>
    );
  }
  const bookmark = (s: Service) => (
    <button
      className="icon save"
      aria-label={t("Save ", "सहेजें ") + title(s)}
      aria-pressed={saved.includes(s.id)}
      onClick={() => save(s)}
    >
      <Bookmark
        size={18}
        fill={saved.includes(s.id) ? "currentColor" : "none"}
      />
    </button>
  );
  function box() {
    return (
      <form
        className="box"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) F(false);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          const s = suggestions[cursor];
          if (s) {
            remember(s);
            location.assign(route(s));
          } else {
            if (results[0] && q) remember(results[0]);
            if (path === "all") {
              O(false);
              F(false);
              B(["", "", "", ""]);
            } else
              location.assign(
                "/all?q=" + encodeURIComponent(q.replace(/\d{5,}/g, "")),
              );
          }
        }}
      >
        <div className="search">
          <Search size={23} />
          <input
            ref={input}
            value={q}
            role="combobox"
            aria-expanded={open}
            aria-controls="suggest"
            aria-activedescendant={cursor >= 0 ? "opt" + cursor : undefined}
            aria-label={t("Search services", "सेवा खोजें")}
            placeholder={t(
              "Search Aadhaar, Voter ID, Pension, PAN Card...",
              "आधार कार्ड, वोटर आईडी, पेंशन या कोई सेवा खोजें...",
            )}
            onFocus={() => F(true)}
            onChange={(e) => {
              T(e.target.value.replace(/\d{5,}/g, ""));
              F(true);
              C(-1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                F(false);
                C(-1);
              }
              if (
                ["ArrowDown", "ArrowUp"].includes(e.key) &&
                suggestions.length
              ) {
                e.preventDefault();
                F(true);
                C(
                  (cursor +
                    (e.key === "ArrowDown" ? 1 : -1) +
                    suggestions.length) %
                    suggestions.length,
                );
              }
            }}
          />
          {q && (
            <button
              type="button"
              className="icon"
              aria-label="Clear search"
              onClick={() => {
                T("");
                C(-1);
                input.current?.focus();
              }}
            >
              <X />
            </button>
          )}
          <Button aria-label="Search">
            <span>{t("Search", "खोजें")}</span>
            <ArrowRight size={19} />
          </Button>
        </div>
        {open && (
          <div className="suggest" id="suggest" role="listbox">
            {!q && (
              <small>
                {searched.length
                  ? t("Recently searched", "पिछली खोज")
                  : t("Popular services", "लोकप्रिय सेवाएं")}
              </small>
            )}
            {!suggestions.length && (
              <p>
                {t(
                  "No matches. Try a category name.",
                  "कोई परिणाम नहीं। श्रेणी खोजें।",
                )}
              </p>
            )}
            {suggestions.map((s, i) => (
              <Link
                prefetch={false}
                key={s.id}
                role="option"
                aria-selected={i === cursor}
                id={"opt" + i}
                href={route(s)}
                onClick={() => remember(s)}
              >
                <Search size={16} />
                {mark(title(s))}
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
        )}
      </form>
    );
  }
  function glyph(s: Service) {
    const i = cats.findIndex((c) => c.slug === s.category),
      Icon = icons[i];
    return (
      <span className={"tile tone" + (i % 6)}>
        <Icon />
      </span>
    );
  }
  function cards(
    list: Service[],
    empty = t("No services found", "कोई सेवा नहीं मिली"),
  ) {
    return list.length ? (
      <div className="cards">
        {list.map((s) => (
          <article key={s.id}>
            <Link prefetch={false} href={route(s)}>
              {glyph(s)}
              <span>
                <strong>{mark(title(s))}</strong>
                <small>{hi ? s.title : s.titleHindi}</small>
              </span>
            </Link>
            {bookmark(s)}
          </article>
        ))}
      </div>
    ) : (
      <p className="empty">{empty}</p>
    );
  }
  function section(
    en: string,
    h: string,
    list: Service[],
    link: string,
    Icon = Layers,
    empty?: string,
  ) {
    return (
      <section>
        <div className="head">
          <h2>
            <Icon />
            {t(en, h)}
          </h2>
          {link && (
            <Link prefetch={false} href={link}>
              {t("View all", "सभी देखें")} <ArrowRight size={16} />
            </Link>
          )}
        </div>
        {cards(list, empty)}
      </section>
    );
  }
  function row(s: Service) {
    return (
      <div className="row" key={s.id}>
        <a href={route(s)}>{title(s)}</a>
        <a
          className="icon"
          title={host(s.officialUrl)}
          aria-label={title(s) + " • " + host(s.officialUrl)}
          href={s.officialUrl}
          {...external}
          onClick={(e) => {
            if (
              !confirm(
                t("Open official portal? ", "आधिकारिक पोर्टल खोलें? ") +
                  host(s.officialUrl),
              )
            )
              e.preventDefault();
            else {
              const next = [s.id, ...recent.filter((i) => i !== s.id)].slice(
                0,
                12,
              );
              write("recent", next);
              R(next);
            }
          }}
        >
          <ExternalLink size={16} />
        </a>
        {bookmark(s)}
      </div>
    );
  }
  const [nearCategories, setNearCategories] = useState(!home);
  useEffect(() => {
    const target = document.getElementById("categories");
    if (!target || !("IntersectionObserver" in window)) {
      setNearCategories(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearCategories(true);
          observer.disconnect();
        }
      },
      { rootMargin: "380px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [home]);
  const categoryGrid = (
    <div className="groups">
      {cats.map((c, i) => {
        const list = services.filter((s) => s.category === c.slug),
          url = "/services/" + c.slug;
        return (
          <details key={c.slug} open className="panel">
            <summary>
              {glyph(list[0])}
              <span>
                <strong>{hi ? c.hi : c.en}</strong>
                <small>{hi ? c.en : c.hi}</small>
              </span>
              <b>{list.length}</b>
              <ChevronDown size={16} />
            </summary>
            {nearCategories &&
              [...list]
                .sort((a, b) => Number(b.isPopular) - Number(a.isPopular))
                .slice(0, 6)
                .map(row)}
            <Link prefetch={false} className="view" href={url}>
              {t("View all " + c.en + " services", c.hi + " की सभी सेवाएं")}{" "}
              <ArrowRight size={16} />
            </Link>
          </details>
        );
      })}
    </div>
  );
  const faq = (s?: Service) => (
    <section>
      <h2>{t("Frequently asked questions", "अक्सर पूछे जाने वाले सवाल")}</h2>
      {[
        [
          t("Where do I complete this service?", "सेवा कहां पूरी होगी?"),
          s ? s.department + " · " + host(s.officialUrl) : disclaimer,
        ],
        [
          t("Does SevaSetu charge a fee?", "क्या सेवासेतु कोई शुल्क लेता है?"),
          t(
            "Browsing is free. Check applicable fees on the official portal before payment.",
            "यह निर्देशिका निःशुल्क है। भुगतान से पहले पोर्टल पर शुल्क देखें।",
          ),
        ],
        [
          t("What if a portal does not open?", "पोर्टल न खुले तो क्या करें?"),
          t(
            "Try again later or use Report Broken Link. Never send identity documents with a report.",
            "बाद में प्रयास करें या खराब लिंक की सूचना दें। कोई पहचान दस्तावेज़ न भेजें।",
          ),
        ],
      ].map(([a, b]) => (
        <details className="panel faq" key={a}>
          <summary>
            {a}
            <Plus />
          </summary>
          <p>{b}</p>
        </details>
      ))}
    </section>
  );
  const labels = [
    t("Location", "क्षेत्र"),
    t("Action", "कार्य"),
    t("User type", "उपयोगकर्ता"),
    t("Service mode", "सेवा प्रकार"),
  ];
  const options = [
    [
      ["All India", "पूरा भारत"],
      ["Uttar Pradesh", "उत्तर प्रदेश"],
    ],
    Object.values(actions),
    users,
    modes,
  ];
  const filtered = (path === "saved" ? pick(saved) : results).filter(
    (s) =>
      (!cat || s.category === cat.slug) &&
      (!action || s.actionType.includes(action)) &&
      (!filters[0] || filters[0] === s.state) &&
      (!filters[1] || s.actionType.some((a) => actions[a][0] === filters[1])) &&
      (!filters[2] || s.audience.includes(filters[2])) &&
      (!filters[3] || s.serviceMode === filters[3]),
  );
  const heading = detail
    ? title(detail)
    : cat
      ? t(cat.en, cat.hi)
      : action
        ? l(actions[action])
        : [
            ...info,
            ...nav,
            ["saved", "Saved Services", "सहेजी सेवाएं"],
            ["report", "Report Broken Link", "खराब लिंक की सूचना"],
          ].find((x) => x[0] === path)?.[hi ? 2 : 1];
  const report = pick([reportId])[0],
    msg =
      "SevaSetu • " +
      report.title +
      " (#" +
      report.id +
      ") — Please review " +
      report.officialUrl;
  async function copy(v: string) {
    try {
      await navigator.clipboard.writeText(v);
      N(t("Copied", "कॉपी किया"));
    } catch {
      prompt(t("Copy this text", "कॉपी करें"), v);
    }
  }
  const contact = email ? (
    <a href={"mailto:" + email}>{email}</a>
  ) : (
    t("No public contact address has been configured.", "संपर्क ईमेल उपलब्ध नहीं है।")
  );
  function details(s: Service) {
    const fallback = t("Check official portal", "आधिकारिक पोर्टल देखें"),
      related = services.filter(
        (x) => x.category === s.category && s.id !== x.id,
      );
    const pair: Record<number, number[]> = {
      2: [3, 1],
      5: [6],
      16: [24, 23],
      17: [24],
      18: [24],
      19: [24, 23],
      20: [24, 23],
      21: [24, 23],
      22: [24, 23],
      31: [35, 34],
      32: [35, 34],
      43: [47],
      44: [47],
      45: [47],
      52: [53],
      55: [64, 65],
      56: [64, 65],
      57: [64, 65],
      86: [91],
      87: [91],
      88: [91],
      98: [101],
      99: [101],
      105: [109, 106],
      118: [119],
      123: [125],
      148: [149],
      152: [153],
      158: [160],
    };
    return (
      <>
        <div className="detail">
          <div className="panel pad">
            <div className="flex gap-4 items-center">
              {glyph(s)}
              <div>
                <h1>{title(s)}</h1>
                <p>{hi ? s.title : s.titleHindi}</p>
              </div>
            </div>
            <p>
              {s.department} · {s.state}
            </p>
            <p>
              {t(
                "Use the official service for " + s.title + ". Start with ",
                s.titleHindi + " के लिए आधिकारिक वेबसाइट पर यह विकल्प देखें — ",
              )}
              <b>{s.guide}</b>.
            </p>
            <h2>{t("How to proceed", "प्रक्रिया")}</h2>
            <ol>
              <li>
                {t("Open", "खोलें")} <b>{host(s.officialUrl)}</b>.
              </li>
              <li>
                {s.guide}
                {s.guide !== s.title ? " → " + title(s) : ""}
              </li>
              <li>
                {t(
                  "Follow the portal instructions. Sign in there if required and keep any acknowledgement for your records.",
                  "पोर्टल के निर्देशों का पालन करें। ज़रूरत पर वहीं लॉगिन करें और रसीद सुरक्षित रखें।",
                )}
              </li>
            </ol>
            <div className="tools">
              <button onClick={() => save(s)}>
                <Bookmark />
                {saved.includes(s.id) ? t("Saved", "सहेजा") : t("Save", "सहेजें")}
              </button>
              <button onClick={() => copy(location.href)}>
                <Copy />
                {t("Copy link", "लिंक कॉपी")}
              </button>
              <a
                href={
                  "https://wa.me/?text=" +
                  encodeURIComponent(s.title + " " + base + route(s))
                }
                onClick={(e) => {
                  e.currentTarget.href =
                    "https://wa.me/?text=" +
                    encodeURIComponent(s.title + " " + location.href);
                }}
                suppressHydrationWarning
                {...external}
              >
                <Share2 />
                WhatsApp
              </a>
            </div>
            <span role="status">{note}</span>
          </div>
          <aside className="panel pad">
            <strong>{t("Official destination", "आधिकारिक वेबसाइट")}</strong>
            <p>{host(s.officialUrl)}</p>
            <Button className="w-full" asChild>
              <a href={s.officialUrl} {...external}>
                {s.direct
                  ? t("Open official page", "आधिकारिक पेज खोलें")
                  : t("Open Official Portal", "आधिकारिक पोर्टल खोलें")}
                <ExternalLink size={17} />
              </a>
            </Button>
            {s.resources.map(([en, h, url]) => (
              <a key={url} className="view" href={url} {...external}>
                {t(en, h)} · {host(url)} ↗
              </a>
            ))}
            {pick(pair[s.id] || []).map((x) => (
              <a className="view" key={x.id} href={x.officialUrl} {...external}>
                {title(x)} · {host(x.officialUrl)} <ExternalLink size={16} />
              </a>
            ))}
            <p>
              {s.lastVerified
                ? t("Destination checked ", "लिंक जांच ") + s.lastVerified
                : t(
                    "Manual review pending. Confirm availability with the authority.",
                    "जांच लंबित है। विभाग से उपलब्धता की पुष्टि करें।",
                  )}
            </p>
            <a href={s.sourceUrl} {...external}>
              {t("Official source", "आधिकारिक स्रोत")} · {host(s.sourceUrl)} ↗
            </a>
            <Link prefetch={false} className="view" href={"/report?id=" + s.id}>
              {t("Report broken link", "खराब लिंक की सूचना")}
            </Link>
          </aside>
        </div>
        <div className="panel pad mt-5 facts">
          {[
            [
              t("Mode", "प्रकार"),
              l(modes.find((m) => m[0] === s.serviceMode)!) +
                (s.isVerified && s.direct
                  ? ""
                  : t(" • Confirm availability", " • उपलब्धता जांचें")),
            ],
            [t("Who can apply", "कौन आवेदन कर सकता है"), fallback],
            [t("Eligibility", "पात्रता"), s.eligibility.join(", ")],
            [
              t("Required documents", "दस्तावेज़"),
              s.requiredDocuments
                .map((d) => d.split("|")[hi ? 1 : 0])
                .join(", "),
            ],
            [t("Fees", "शुल्क"), s.fee],
            [t("Processing time", "समय"), s.processingTime],
          ].map(([a, b]) => (
            <div key={a}>
              <strong>{a}</strong>
              <small>{b || fallback}</small>
            </div>
          ))}
        </div>
        {faq(s)}
        {section(
          "Related services",
          "संबंधित सेवाएं",
          related.slice(0, 4),
          "/services/" + s.category,
        )}
      </>
    );
  }
  const searchButton = (
    <button
      className="icon"
      aria-label="Search"
      onClick={() => {
        M(false);
        O(true);
      }}
    >
      <Search />
    </button>
  );
  const links = nav.map(([p, en, h]) => (
    <Link
      prefetch={false}
      key={p}
      href={"/" + p}
      aria-current={p === path ? "page" : undefined}
    >
      {t(en, h)}
    </Link>
  ));
  return (
    <>
      <div className="notice">
        <ShieldCheck size={16} />
        {t(
          "Independent service directory • Applications are completed on the respective official websites.",
          "स्वतंत्र सेवा निर्देशिका • आवेदन संबंधित आधिकारिक वेबसाइट पर पूरे होते हैं।",
        )}
      </div>
      <header>
        <div className="wrap bar">
          <Logo />
          <nav>{links}</nav>
          <div className="buttons">
            {searchButton}
            <Link
              prefetch={false}
              className="icon desktop"
              href="/saved"
              aria-label="Saved"
            >
              <Bookmark />
              {saved.length > 0 && <sup>{saved.length}</sup>}
            </Link>
            <button
              className="lang"
              onClick={() => {
                write("hi", !hi);
                H(!hi);
              }}
            >
              <Languages />
              {t("हिन्दी", "EN")}
            </button>
            <button
              className="icon"
              aria-label="Dark mode"
              aria-pressed={dark}
              onClick={() => {
                write("dark", !dark);
                D(!dark);
              }}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="icon mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="menu" onClick={() => M(false)}>
            {links}
            <Link prefetch={false} href="/report">
              {t("Report broken link", "खराब लिंक की सूचना")}
            </Link>
          </div>
        )}
      </header>
      <dialog ref={dialog} onClose={() => O(false)}>
        <div className="head">
          <h2>{t("Search services", "सेवा खोजें")}</h2>
          <button className="icon" onClick={() => O(false)}>
            <X />
          </button>
        </div>
        {overlay && box()}
      </dialog>
      <main>
        {home ? (
          <>
            <div className="hero">
              <div className="wrap intro">
                <img src="/city.svg" className="city" alt="" />
                <div className="copy">
                  <div className="eyebrow">
                    <span />{" "}
                    {t(
                      "Central & Uttar Pradesh Services",
                      "केंद्र और उत्तर प्रदेश की सेवाएं",
                    )}
                  </div>
                  <h1>
                    {t("All Your Essential Online", "सभी जरूरी ऑनलाइन सेवाएं,")}
                    <br />
                    {t("Services in ", "")}
                    <em>{t("One Place", "एक ही जगह।")}</em>
                  </h1>
                  <p>
                    {t(
                      "Apply for government services, track applications, download documents and access official portals instantly.",
                      "सरकारी सेवाओं के लिए आवेदन करें, स्थिति देखें, दस्तावेज़ डाउनलोड करें और आधिकारिक पोर्टल खोलें।",
                    )}
                  </p>
                  {!overlay && box()}
                  <div className="chips">
                    {[
                      "Download Aadhaar",
                      "Voter ID",
                      "PAN Card",
                      "Pension Status",
                      "Ration Card",
                      "Income Certificate",
                      "PM Kisan",
                      "Scholarship",
                    ].map((v, i) => (
                      <Link
                        prefetch={false}
                        href={
                          [
                            "/services/aadhaar/" + services[0].slug,
                            "/services/voter-id",
                            "/services/pan",
                            route(services[46]),
                            "/services/ration",
                            route(services[54]),
                            "/all?q=PM+Kisan",
                            "/all?q=Scholarship",
                          ][i]
                        }
                        key={v}
                      >
                        {t(
                          v,
                          [
                            "आधार डाउनलोड",
                            "वोटर आईडी",
                            "पैन कार्ड",
                            "पेंशन स्थिति",
                            "राशन कार्ड",
                            "आय प्रमाण पत्र",
                            "पीएम किसान",
                            "छात्रवृत्ति",
                          ][i],
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="wrap stats">
                {[Layers, LayoutGrid, Globe, CalendarDays].map((Icon, i) => (
                  <div key={i}>
                    <Icon />
                    <div>
                      <b>
                        {
                          [
                            services.length,
                            cats.length,
                            new Set(portals.map((p) => host(p.officialUrl)))
                              .size,
                            new Date(
                              Math.max(
                                ...services.map((x) =>
                                  Date.parse(x.lastVerified || "1970-01-01"),
                                ),
                              ),
                            ).toLocaleDateString(hi ? "hi-IN" : "en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              timeZone: "UTC",
                            }),
                          ][i]
                        }
                      </b>
                      <small>
                        {t(
                          [
                            "Available Services",
                            "Categories",
                            "Portal Domains",
                            "Last Link Review",
                          ][i],
                          ["सेवाएं", "श्रेणियां", "पोर्टल डोमेन", "अंतिम लिंक जांच"][i],
                        )}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wrap content">
              <section className="quick">
                <h2>{t("Quick Actions", "त्वरित सेवाएं")}</h2>
                <div>
                  {quick.map((Icon, i) => (
                    <motion.div key={i} whileHover={{ y: -3 }}>
                      <Link
                        prefetch={false}
                        className="panel"
                        href={"/action/" + "asdvgf"[i]}
                      >
                        <span className={"tile tone" + i}>
                          <Icon />
                        </span>
                        {t(
                          [
                            "Apply Online",
                            "Check Status",
                            "Download Documents",
                            "Verify Documents",
                            "Government Schemes",
                            "Find Service Centre",
                          ][i],
                          [
                            "आवेदन करें",
                            "स्थिति देखें",
                            "डाउनलोड",
                            "सत्यापन",
                            "सरकारी योजनाएं",
                            "केंद्र खोजें",
                          ][i],
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </section>
              {section(
                "Most Popular Services",
                "लोकप्रिय सेवाएं",
                pick(popular),
                "/all",
                Flame,
              )}
              <section id="categories">
                <h2>
                  <LayoutGrid />
                  {t("Browse All Categories", "सभी श्रेणियां")}
                </h2>
                {categoryGrid}
              </section>
              {section(
                "Check Application Status",
                "आवेदन की स्थिति",
                pick([3, 24, 35, 47, 64, 91, 101, 149]),
                "/action/s",
                Clock3,
              )}
              {section(
                "Uttar Pradesh Special Services",
                "उत्तर प्रदेश विशेष सेवाएं",
                pick([76, 79, 62, 156, 136, 128, 174, 154]),
                "/all?state=up",
                MapPin,
              )}
              {section(
                "Government Schemes",
                "सरकारी योजनाएं",
                pick([43, 44, 105, 111, 114, 126, 166, 178]),
                "/action/g",
                Landmark,
              )}
              {section(
                "Recently Visited Services",
                "हाल ही में देखी सेवाएं",
                pick(recent),
                "",
                History,
                t("Open a service to see it here.", "देखी गई सेवाएं यहां दिखेंगी।"),
              )}
              {section(
                "Saved Services",
                "सहेजी सेवाएं",
                pick(saved),
                "/saved",
                Bookmark,
                t(
                  "Use the bookmark icon to save a service on this device.",
                  "इस डिवाइस पर सेवा सहेजने के लिए बुकमार्क दबाएं।",
                ),
              )}
              {faq()}
            </div>
          </>
        ) : (
          <div className="wrap content inner">
            <div className="crumb">
              <Link prefetch={false} href="/">
                {t("Home", "होम")}
              </Link>{" "}
              /{" "}
              {detail && cat && (
                <>
                  <Link prefetch={false} href={"/services/" + cat.slug}>
                    {t(cat.en, cat.hi)}
                  </Link>{" "}
                  /{" "}
                </>
              )}
              {heading}
            </div>
            {detail ? (
              details(detail)
            ) : (
              <>
                <h1>{heading}</h1>
                {path === "all" || cat || action || path === "saved" ? (
                  <>
                    {path === "all" && !overlay && box()}
                    <div className="filters">
                      {options.map((a, i) => (
                        <select
                          key={i}
                          aria-label={labels[i]}
                          value={filters[i]}
                          onChange={(e) =>
                            B(
                              filters.map((v, j) =>
                                j === i ? e.target.value : v,
                              ),
                            )
                          }
                        >
                          <option value="">{labels[i]}</option>
                          {a.map((x) => (
                            <option key={x[0]} value={x[0]}>
                              {l(x)}
                            </option>
                          ))}
                        </select>
                      ))}
                      <Button
                        variant="outline"
                        onClick={() => {
                          T("");
                          B(["", "", "", ""]);
                          if (action || cat) location.assign("/all");
                          else history.replaceState({}, "", location.pathname);
                        }}
                      >
                        {t("Reset filters", "फ़िल्टर हटाएं")}
                      </Button>
                    </div>
                    <h2 aria-live="polite">
                      {filtered.length} {t("services", "सेवाएं")}
                    </h2>
                    {cards(filtered)}
                    {path === "saved" && (
                      <Button
                        variant="outline"
                        className="mt-6"
                        onClick={() => {
                          for (const k of ["recent", "search"]) write(k, []);
                          R([]);
                          Q([]);
                          N(t("History cleared", "इतिहास हटाया"));
                        }}
                      >
                        <Trash2 size={16} />
                        {t("Clear browsing history", "इतिहास हटाएं")}
                      </Button>
                    )}
                    {note}
                  </>
                ) : path === "important" ? (
                  <div className="groups">
                    {portals.map((x) => (
                      <a
                        className="panel pad"
                        key={x.id}
                        href={x.officialUrl}
                        {...external}
                      >
                        {title(x)} ↗<small>{host(x.officialUrl)}</small>
                      </a>
                    ))}
                  </div>
                ) : path === "sitemap" ? (
                  <>
                    {links}
                    {categoryGrid}
                  </>
                ) : (
                  <div className="panel pad">
                    {path === "about" && (
                      <p>
                        {t(
                          "Find Central and Uttar Pradesh public services in English and Hindi.",
                          "हर जरूरी ऑनलाइन सेवा, अब एक ही जगह।",
                        )}
                      </p>
                    )}
                    {path === "privacy" && (
                      <p>
                        {t(
                          "Saved, visited and searched service IDs, language and theme stay in this browser. Search terms may appear in URLs. Enter only service names. Clear site data to erase preferences. External sites have their own privacy policies.",
                          "सेवा आईडी, भाषा और थीम इसी ब्राउज़र में रहती हैं। खोज URL में दिख सकती है। केवल सेवा का नाम लिखें। हटाने के लिए साइट डेटा साफ करें। बाहरी वेबसाइटों की अपनी नीतियां हैं।",
                        )}
                      </p>
                    )}
                    {path === "terms" && (
                      <p>
                        {t(
                          "Confirm availability, fees, documents and deadlines with the issuing authority. Links and procedures may change.",
                          "उपलब्धता, शुल्क, दस्तावेज़ और तारीख की पुष्टि संबंधित विभाग से करें।",
                        )}
                      </p>
                    )}
                    {path === "contact" && (
                      <>
                        {contact}
                        <Link prefetch={false} className="view" href="/report">
                          {t("Report broken link", "खराब लिंक की सूचना")}
                        </Link>
                      </>
                    )}
                    {path === "report" && (
                      <>
                        <select
                          className="max-w-full"
                          aria-label="Service"
                          value={reportId}
                          onChange={(e) => I(+e.target.value)}
                        >
                          {services.map((x) => (
                            <option key={x.id} value={x.id}>
                              {title(x)}
                            </option>
                          ))}
                        </select>
                        <p>{msg}</p>
                        <div className="tools">
                          <Button variant="outline" onClick={() => copy(msg)}>
                            {t("Copy report", "रिपोर्ट कॉपी करें")}
                          </Button>
                          <Button asChild>
                            <a
                              href={
                                "mailto:" +
                                (email || "") +
                                "?subject=SevaSetu%20link%20report&body=" +
                                encodeURIComponent(msg)
                              }
                            >
                              {t("Draft email", "ईमेल बनाएं")}
                            </a>
                          </Button>
                        </div>
                        <p>
                          {note} {contact}
                        </p>
                      </>
                    )}
                    <p>{disclaimer}</p>
                  </div>
                )}
              </>
            )}
          </div>
        )}
        <div className="wrap safety">
          <ShieldAlert />
          <div>
            <strong>{t("Stay safe online", "ऑनलाइन सुरक्षित रहें")}</strong>
            <p>{warning}</p>
          </div>
        </div>
      </main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Logo />
              <p>हर जरूरी ऑनलाइन सेवा, अब एक ही जगह।</p>
            </div>
            <div>
              <strong>{t("Popular Services", "लोकप्रिय सेवाएं")}</strong>
              {[0, 1, 2, 3, 5].map((i) => (
                <Link
                  prefetch={false}
                  key={i}
                  href={"/services/" + cats[i].slug}
                >
                  {t(cats[i].en, cats[i].hi)}
                </Link>
              ))}
            </div>
            {[
              [
                ...nav.slice(1, 5),
                ["report", "Report Broken Link", "खराब लिंक की सूचना"],
              ],
              info,
            ].map((list, i) => (
              <div key={i}>
                <strong>
                  {i
                    ? t("Information", "जानकारी")
                    : t("Quick Links", "जरूरी लिंक")}
                </strong>
                {list.map(([p, en, h]) => (
                  <Link prefetch={false} key={p} href={"/" + p}>
                    {t(en, h)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <p>{disclaimer}</p>© {new Date().getFullYear()} SevaSetu
        </div>
      </footer>
      <div className="bottom">
        {[Home, LayoutGrid, Search, Bookmark, Menu].map((Icon, i) => {
          const inner = (
            <>
              <Icon />
              {t(
                ["Home", "Categories", "Search", "Saved", "More"][i],
                ["होम", "श्रेणियां", "खोज", "सहेजे", "और"][i],
              )}
            </>
          );
          return i === 2 || i === 4 ? (
            <button key={i} onClick={() => (i === 2 ? O(true) : M(!menu))}>
              {inner}
            </button>
          ) : (
            <Link
              prefetch={false}
              key={i}
              href={["/", "/#categories", "", "/saved"][i]}
            >
              {inner}
            </Link>
          );
        })}
      </div>
    </>
  );
}
