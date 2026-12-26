export interface Service {
  id: number;
  slug: string;
  title: string;
  titleHindi: string;
  category: string;
  description: string;
  descriptionHindi: string;
  department: string;
  state: string;
  keywords: string[];
  actionType: string[];
  officialUrl: string;
  applyUrl?: string;
  statusUrl?: string;
  downloadUrl?: string;
  verificationUrl?: string;
  sourceUrl: string;
  requiredDocuments: string[];
  eligibility: string[];
  fee?: string;
  processingTime?: string;
  applicationSteps: string[];
  serviceMode: string;
  isPopular: boolean;
  isVerified: boolean;
  lastVerified?: string;
  availability: string;
  resources: string[][];
  audience: string[];
  guide: string;
  direct: boolean;
}
import entries from "./entries.json";
import groups from "./categories.json";
import sources from "./sources.json";
export const cats = groups.map(([slug, en, hi, alias]) => ({
  slug,
  en,
  hi,
  alias,
}));
export const actions: Record<string, string[]> = {
  a: ["Apply Online", "ऑनलाइन आवेदन"],
  s: ["Check Status", "स्थिति देखें"],
  d: ["Downloads", "डाउनलोड"],
  v: ["Verification", "सत्यापन"],
  g: ["Government Schemes", "सरकारी योजनाएं"],
  f: ["Find a Centre", "केंद्र खोजें"],
  u: ["Update / Correction", "सुधार"],
  r: ["Registration", "पंजीकरण"],
  p: ["Payment", "भुगतान"],
  c: ["Complaint", "शिकायत"],
  l: ["Lookup / Login", "खोज या लॉगिन"],
  i: ["Information", "जानकारी"],
};
export const modes = [
  ["Fully Online", "ऑनलाइन"],
  ["Centre Visit Required", "केंद्र जाना आवश्यक"],
  ["Offline", "ऑफलाइन"],
  ["Information Only", "केवल जानकारी"],
];
export const users = [
  ["Students", "छात्र"],
  ["Farmers", "किसान"],
  ["Senior Citizens", "वरिष्ठ नागरिक"],
  ["Women", "महिलाएं"],
  ["Job Seekers", "नौकरी तलाशने वाले"],
  ["Employees", "कर्मचारी"],
  ["Business Owners", "व्यवसायी"],
  ["General Citizens", "सभी नागरिक"],
];
export const popular = [1, 16, 31, 43, 44, 55, 56, 57, 68, 106, 115, 123];
const aliases: Record<number, string> = {
  1: "download aadhaar",
  43: "budhapa vridha",
  44: "vidhwa",
  55: "aay",
  56: "jati jaati",
  57: "niwas nivas",
  76: "khatoni khatauni",
  78: "khasra",
  79: "naksha",
  85: "dakhil kharij",
};
const documents: Record<number, string[]> = {
  55: [
    "Self-declaration|स्वप्रमाणित घोषणा पत्र",
    "Ration card copy|राशन कार्ड की प्रति",
    "Latest payslip if salaried|वेतनभोगी के लिए अद्यतन वेतन पर्ची",
    "Aadhaar e-KYC|आधार ई-केवाईसी",
  ],
  56: [
    "Photo|फोटो",
    "Self-declaration|स्वप्रमाणित घोषणा पत्र",
    "Caste evidence|जाति संबंधी दस्तावेज़",
    "Identity and residence evidence|निवास और पहचान के दस्तावेज़",
    "Aadhaar e-KYC|आधार ई-केवाईसी",
  ],
  57: [
    "Self-declaration|स्वप्रमाणित घोषणा पत्र",
    "Ration card copy or electricity bill|राशन कार्ड प्रति या बिजली बिल",
    "Voter ID copy|मतदाता पहचान पत्र प्रति",
    "Education certificate if studying|विद्यार्थी के लिए शैक्षणिक प्रमाण पत्र",
    "Aadhaar e-KYC|आधार ई-केवाईसी",
  ],
};
export const services: Service[] = entries.map((row) => {
  const [id, k, title, titleHindi, acts] = row as [
    number,
    number,
    string,
    string,
    string,
  ];
  const cat = cats[k],
    src = sources.find((x) => x.id === id)!,
    officialUrl = src.url;
  const state =
    (id >= 43 && id <= 48) ||
    id === 50 ||
    id === 51 ||
    (id >= 55 && id <= 85) ||
    [
      110, 123, 124, 125, 128, 132, 136, 139, 140, 154, 155, 156, 157, 158, 159,
      160, 172, 174,
    ].includes(id)
      ? "Uttar Pradesh"
      : "All India";
  const audience = [
    7,
    ...(k === 11
      ? [0]
      : k === 9
        ? [1]
        : k === 3
          ? [2]
          : k === 12
            ? [4]
            : k === 13
              ? [5]
              : k === 16
                ? [6]
                : []),
    ...([44, 62].includes(id) ? [3] : []),
  ].map((i) => users[i][0]);
  const mode =
    acts === "i" || acts === "ig" || src.info
      ? 3
      : [13, 80, 83, 87, 92, 98, 99, 102, 122].includes(id)
        ? 1
        : 0;
  return {
    id,
    resources: src.resources,
    category: cat.slug,
    title,
    titleHindi,
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, ""),
    description: cat.en + " • " + src.guide,
    descriptionHindi: cat.hi + " • " + titleHindi,
    department: src.org,
    state,
    keywords: [cat.en, cat.hi, cat.alias, aliases[id] || ""],
    actionType: [...acts],
    officialUrl,
    sourceUrl: src.source,
    guide: src.guide,
    direct: src.direct,
    requiredDocuments: documents[id] || [],
    eligibility: [],
    applicationSteps: [src.guide, title],
    serviceMode: modes[mode][0],
    isPopular: popular.includes(id),
    isVerified: src.checked,
    lastVerified: src.checked ? src.reviewedAt || undefined : undefined,
    availability: src.checked ? "Destination reviewed" : "Manual review",
    audience,
    ...(src.direct
      ? {
          applyUrl: acts.includes("a") ? officialUrl : undefined,
          statusUrl: acts.includes("s") ? officialUrl : undefined,
          downloadUrl: acts.includes("d") ? officialUrl : undefined,
          verificationUrl: acts.includes("v") ? officialUrl : undefined,
        }
      : {}),
  };
});
export const route = (s: Service) => "/services/" + s.category + "/" + s.slug;
export const base =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export const pages = [
  "all",
  "saved",
  "important",
  "about",
  "contact",
  "privacy",
  "terms",
  "disclaimer",
  "sitemap",
  "report",
  ...Object.keys(actions).map((a) => "action/" + a),
  ...cats.map((c) => "services/" + c.slug),
  ...services.map((s) => route(s).slice(1)),
];
