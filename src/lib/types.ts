export type StaffRole = "admin" | "sales" | "warehouse" | "delivery" | "viewer";
export type Role = StaffRole | "client";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
};

export type DealStage = "lead" | "qualified" | "proposal" | "won" | "lost";

export type Deal = {
  id: string;
  title: string;
  contactId: string;
  value: number;
  stage: DealStage;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  unit: string;
  sellPrice: number;
  reorderLevel: number;
};

export type MovementType = "in" | "out" | "adjust";

export type StockMovement = {
  id: string;
  productId: string;
  type: MovementType;
  quantity: number;
  note: string;
  createdAt: string;
};

export type PortalClient = {
  id: string;
  name: string;
  email: string;
  company: string;
};

export type ProjectStatus = "intake" | "in_progress" | "review" | "done";

export type Project = {
  id: string;
  portalClientId: string;
  name: string;
  summary: string;
  status: ProjectStatus;
};

export type ProjectUpdate = {
  id: string;
  projectId: string;
  body: string;
  createdAt: string;
  author: string;
};

export type ProjectAsset = {
  id: string;
  projectId: string;
  name: string;
  uploadedBy: "staff" | "client";
  createdAt: string;
};

export type FeatureStatus = "open" | "planned" | "done";

export type FeatureRequest = {
  id: string;
  projectId: string;
  title: string;
  detail: string;
  status: FeatureStatus;
  createdAt: string;
};

export type InvoiceStatus = "sent" | "paid";

export type ProjectInvoice = {
  id: string;
  projectId: string;
  title: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  fileName: string;
};

export type StaffUser = {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
};
