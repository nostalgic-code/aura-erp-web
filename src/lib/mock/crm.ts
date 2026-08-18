import type { Contact, Deal } from "@/lib/types";

export const initialContacts: Contact[] = [
  {
    id: "ct-1",
    name: "Lerato Mokoena",
    email: "lerato@northwind.example",
    phone: "+27 11 555 0142",
    company: "Northwind Retail",
  },
  {
    id: "ct-2",
    name: "James Patel",
    email: "james@harborlog.example",
    phone: "+27 21 555 0198",
    company: "Harbor Logistics",
  },
  {
    id: "ct-3",
    name: "Sindi Nkosi",
    email: "sindi@brightleaf.example",
    phone: "+27 31 555 0110",
    company: "Brightleaf Clinics",
  },
];

export const initialDeals: Deal[] = [
  {
    id: "dl-1",
    title: "POS rollout — 12 stores",
    contactId: "ct-1",
    value: 186000,
    stage: "proposal",
  },
  {
    id: "dl-2",
    title: "Warehouse scanners",
    contactId: "ct-2",
    value: 54000,
    stage: "qualified",
  },
  {
    id: "dl-3",
    title: "Annual support renewal",
    contactId: "ct-3",
    value: 28000,
    stage: "lead",
  },
  {
    id: "dl-4",
    title: "Fleet tracking add-on",
    contactId: "ct-2",
    value: 91000,
    stage: "won",
  },
];
