"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { uid, nowIso } from "@/lib/ids";
import { initialContacts, initialDeals } from "@/lib/mock/crm";
import { initialMovements, initialProducts } from "@/lib/mock/inventory";
import {
  initialAssets,
  initialInvoices,
  initialPortalClients,
  initialProjects,
  initialRequests,
  initialUpdates,
} from "@/lib/mock/projects";
import { onHand } from "@/lib/format";
import type {
  Contact,
  Deal,
  DealStage,
  FeatureRequest,
  FeatureStatus,
  InvoiceStatus,
  MovementType,
  PortalClient,
  Product,
  Project,
  ProjectAsset,
  ProjectInvoice,
  ProjectStatus,
  ProjectUpdate,
  StockMovement,
} from "@/lib/types";

type Store = {
  contacts: Contact[];
  deals: Deal[];
  products: Product[];
  movements: StockMovement[];
  portalClients: PortalClient[];
  projects: Project[];
  updates: ProjectUpdate[];
  assets: ProjectAsset[];
  requests: FeatureRequest[];
  invoices: ProjectInvoice[];
  addContact: (input: Omit<Contact, "id">) => void;
  addDeal: (input: Omit<Deal, "id">) => void;
  setDealStage: (id: string, stage: DealStage) => void;
  addMovement: (input: {
    productId: string;
    type: MovementType;
    quantity: number;
    note: string;
  }) => void;
  addPortalClient: (input: Omit<PortalClient, "id">) => void;
  addProject: (input: Omit<Project, "id">) => void;
  setProjectStatus: (id: string, status: ProjectStatus) => void;
  addUpdate: (input: { projectId: string; body: string; author: string }) => void;
  addAsset: (input: {
    projectId: string;
    name: string;
    uploadedBy: "staff" | "client";
  }) => void;
  addRequest: (input: { projectId: string; title: string; detail: string }) => void;
  setRequestStatus: (id: string, status: FeatureStatus) => void;
  addInvoice: (input: Omit<ProjectInvoice, "id" | "status">) => void;
  setInvoiceStatus: (id: string, status: InvoiceStatus) => void;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [deals, setDeals] = useState(initialDeals);
  const [products] = useState(initialProducts);
  const [movements, setMovements] = useState(initialMovements);
  const [portalClients, setPortalClients] = useState(initialPortalClients);
  const [projects, setProjects] = useState(initialProjects);
  const [updates, setUpdates] = useState(initialUpdates);
  const [assets, setAssets] = useState(initialAssets);
  const [requests, setRequests] = useState(initialRequests);
  const [invoices, setInvoices] = useState(initialInvoices);

  const addContact = useCallback((input: Omit<Contact, "id">) => {
    setContacts((list) => [...list, { ...input, id: uid("ct") }]);
  }, []);

  const addDeal = useCallback((input: Omit<Deal, "id">) => {
    setDeals((list) => [...list, { ...input, id: uid("dl") }]);
  }, []);

  const setDealStage = useCallback((id: string, stage: DealStage) => {
    setDeals((list) => list.map((deal) => (deal.id === id ? { ...deal, stage } : deal)));
  }, []);

  const addMovement = useCallback(
    (input: { productId: string; type: MovementType; quantity: number; note: string }) => {
      setMovements((list) => [
        ...list,
        {
          id: uid("mv"),
          productId: input.productId,
          type: input.type,
          quantity: input.quantity,
          note: input.note,
          createdAt: nowIso(),
        },
      ]);
    },
    [],
  );

  const addPortalClient = useCallback((input: Omit<PortalClient, "id">) => {
    setPortalClients((list) => [...list, { ...input, id: uid("pc") }]);
  }, []);

  const addProject = useCallback((input: Omit<Project, "id">) => {
    setProjects((list) => [...list, { ...input, id: uid("pj") }]);
  }, []);

  const setProjectStatus = useCallback((id: string, status: ProjectStatus) => {
    setProjects((list) =>
      list.map((project) => (project.id === id ? { ...project, status } : project)),
    );
  }, []);

  const addUpdate = useCallback((input: { projectId: string; body: string; author: string }) => {
    setUpdates((list) => [
      {
        id: uid("up"),
        projectId: input.projectId,
        body: input.body,
        author: input.author,
        createdAt: nowIso(),
      },
      ...list,
    ]);
  }, []);

  const addAsset = useCallback(
    (input: { projectId: string; name: string; uploadedBy: "staff" | "client" }) => {
      setAssets((list) => [
        {
          id: uid("as"),
          projectId: input.projectId,
          name: input.name,
          uploadedBy: input.uploadedBy,
          createdAt: nowIso(),
        },
        ...list,
      ]);
    },
    [],
  );

  const addRequest = useCallback((input: { projectId: string; title: string; detail: string }) => {
    setRequests((list) => [
      {
        id: uid("fr"),
        projectId: input.projectId,
        title: input.title,
        detail: input.detail,
        status: "open",
        createdAt: nowIso(),
      },
      ...list,
    ]);
  }, []);

  const setRequestStatus = useCallback((id: string, status: FeatureStatus) => {
    setRequests((list) =>
      list.map((request) => (request.id === id ? { ...request, status } : request)),
    );
  }, []);

  const addInvoice = useCallback((input: Omit<ProjectInvoice, "id" | "status">) => {
    setInvoices((list) => [
      { ...input, id: uid("in"), status: "sent" },
      ...list,
    ]);
  }, []);

  const setInvoiceStatus = useCallback((id: string, status: InvoiceStatus) => {
    setInvoices((list) =>
      list.map((invoice) => (invoice.id === id ? { ...invoice, status } : invoice)),
    );
  }, []);

  const value = useMemo<Store>(
    () => ({
      contacts,
      deals,
      products,
      movements,
      portalClients,
      projects,
      updates,
      assets,
      requests,
      invoices,
      addContact,
      addDeal,
      setDealStage,
      addMovement,
      addPortalClient,
      addProject,
      setProjectStatus,
      addUpdate,
      addAsset,
      addRequest,
      setRequestStatus,
      addInvoice,
      setInvoiceStatus,
    }),
    [
      contacts,
      deals,
      products,
      movements,
      portalClients,
      projects,
      updates,
      assets,
      requests,
      invoices,
      addContact,
      addDeal,
      setDealStage,
      addMovement,
      addPortalClient,
      addProject,
      setProjectStatus,
      addUpdate,
      addAsset,
      addRequest,
      setRequestStatus,
      addInvoice,
      setInvoiceStatus,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function useStock(productId: string) {
  const { movements } = useStore();
  return onHand(productId, movements);
}
