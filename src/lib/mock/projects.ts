import type {
  FeatureRequest,
  PortalClient,
  Project,
  ProjectAsset,
  ProjectInvoice,
  ProjectUpdate,
} from "@/lib/types";

export const initialPortalClients: PortalClient[] = [
  {
    id: "pc-1",
    name: "Thandi Botha",
    email: "thandi@oakandco.example",
    company: "Oak & Co.",
  },
  {
    id: "pc-2",
    name: "Miguel Santos",
    email: "miguel@riverbank.example",
    company: "Riverbank Mutual",
  },
];

export const initialProjects: Project[] = [
  {
    id: "pj-1",
    portalClientId: "pc-1",
    name: "Customer app rebuild",
    summary: "Replace the legacy booking app with a web + mobile experience.",
    status: "in_progress",
  },
  {
    id: "pj-2",
    portalClientId: "pc-2",
    name: "Member portal phase 1",
    summary: "Claims status, documents, and advisor messaging for members.",
    status: "review",
  },
];

export const initialUpdates: ProjectUpdate[] = [
  {
    id: "up-1",
    projectId: "pj-1",
    body: "Design system locked. Starting checkout flow this week.",
    createdAt: "2026-08-15T10:00:00.000Z",
    author: "You",
  },
  {
    id: "up-2",
    projectId: "pj-1",
    body: "Staging environment is live. Please review the booking calendar.",
    createdAt: "2026-08-17T09:30:00.000Z",
    author: "You",
  },
  {
    id: "up-3",
    projectId: "pj-2",
    body: "Claims list and filters are in review. Auth still outstanding.",
    createdAt: "2026-08-16T13:15:00.000Z",
    author: "You",
  },
];

export const initialAssets: ProjectAsset[] = [
  {
    id: "as-1",
    projectId: "pj-1",
    name: "brand-guidelines.pdf",
    uploadedBy: "client",
    createdAt: "2026-08-08T08:00:00.000Z",
  },
  {
    id: "as-2",
    projectId: "pj-1",
    name: "checkout-wireframes.fig",
    uploadedBy: "staff",
    createdAt: "2026-08-14T12:40:00.000Z",
  },
  {
    id: "as-3",
    projectId: "pj-2",
    name: "member-journey.docx",
    uploadedBy: "client",
    createdAt: "2026-08-11T15:20:00.000Z",
  },
];

export const initialRequests: FeatureRequest[] = [
  {
    id: "fr-1",
    projectId: "pj-1",
    title: "Gift cards at checkout",
    detail: "Allow a gift-card code before payment. Should stack with promo codes.",
    status: "planned",
    createdAt: "2026-08-12T11:00:00.000Z",
  },
  {
    id: "fr-2",
    projectId: "pj-2",
    title: "Download annual statement",
    detail: "PDF of contributions and claims for the selected year.",
    status: "open",
    createdAt: "2026-08-13T09:45:00.000Z",
  },
];

export const initialInvoices: ProjectInvoice[] = [
  {
    id: "in-1",
    projectId: "pj-1",
    title: "Milestone 1 — discovery",
    amount: 45000,
    dueDate: "2026-08-20",
    status: "paid",
    fileName: "INV-2041-oak.pdf",
  },
  {
    id: "in-2",
    projectId: "pj-1",
    title: "Milestone 2 — build",
    amount: 72000,
    dueDate: "2026-09-05",
    status: "sent",
    fileName: "INV-2048-oak.pdf",
  },
  {
    id: "in-3",
    projectId: "pj-2",
    title: "Phase 1 deposit",
    amount: 38000,
    dueDate: "2026-08-28",
    status: "sent",
    fileName: "INV-2050-riverbank.pdf",
  },
];
