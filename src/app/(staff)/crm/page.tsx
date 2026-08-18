"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button, Card, Field, PageHeader, Select, TextInput } from "@/components/ui";
import { dealStages, formatMoney, labelize } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { DealStage } from "@/lib/types";

export default function CrmPage() {
  const { contacts, deals, addContact, addDeal, setDealStage } = useStore();
  const [tab, setTab] = useState<"contacts" | "deals">("contacts");

  function onAddContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addContact({
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      company: String(data.get("company") || "").trim(),
    });
    form.reset();
  }

  function onAddDeal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addDeal({
      title: String(data.get("title") || "").trim(),
      contactId: String(data.get("contactId") || contacts[0]?.id || ""),
      value: Number(data.get("value") || 0),
      stage: String(data.get("stage") || "lead") as DealStage,
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title="CRM"
        description="Sales contacts and deals only. Delivery clients live under Projects and never appear here."
      />
      <div className="mb-5 flex gap-2">
        <Button variant={tab === "contacts" ? "primary" : "secondary"} onClick={() => setTab("contacts")}>
          Contacts
        </Button>
        <Button variant={tab === "deals" ? "primary" : "secondary"} onClick={() => setTab("deals")}>
          Deals
        </Button>
      </div>

      {tab === "contacts" ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Phone</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact.id} className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <Link href={`/crm/${contact.id}`} className="font-medium text-accent hover:underline">
                        {contact.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{contact.company}</td>
                    <td className="px-4 py-3 text-slate-600">{contact.email}</td>
                    <td className="px-4 py-3 text-slate-600">{contact.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Add contact</h2>
            <form className="space-y-3" onSubmit={onAddContact}>
              <Field label="Name">
                <TextInput name="name" required />
              </Field>
              <Field label="Company">
                <TextInput name="company" required />
              </Field>
              <Field label="Email">
                <TextInput name="email" type="email" required />
              </Field>
              <Field label="Phone">
                <TextInput name="phone" />
              </Field>
              <Button type="submit" className="w-full">
                Save contact
              </Button>
            </form>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="mb-4 font-medium">New deal</h2>
            <form className="grid gap-3 md:grid-cols-4" onSubmit={onAddDeal}>
              <Field label="Title">
                <TextInput name="title" required />
              </Field>
              <Field label="Contact">
                <Select name="contactId" required>
                  {contacts.map((contact) => (
                    <option key={contact.id} value={contact.id}>
                      {contact.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Value (ZAR)">
                <TextInput name="value" type="number" min={0} required />
              </Field>
              <Field label="Stage">
                <Select name="stage" defaultValue="lead">
                  {dealStages.map((stage) => (
                    <option key={stage} value={stage}>
                      {labelize(stage)}
                    </option>
                  ))}
                </Select>
              </Field>
              <div className="md:col-span-4">
                <Button type="submit">Add deal</Button>
              </div>
            </form>
          </Card>
          <div className="grid gap-4 xl:grid-cols-5">
            {dealStages.map((stage) => (
              <Card key={stage} className="p-3">
                <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {labelize(stage)}
                </p>
                <div className="space-y-2">
                  {deals
                    .filter((deal) => deal.stage === stage)
                    .map((deal) => {
                      const contact = contacts.find((item) => item.id === deal.contactId);
                      return (
                        <div key={deal.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                          <p className="text-sm font-medium">{deal.title}</p>
                          <p className="text-xs text-slate-500">{contact?.company}</p>
                          <p className="mt-2 text-sm">{formatMoney(deal.value)}</p>
                          <Select
                            className="mt-2"
                            value={deal.stage}
                            onChange={(event) => setDealStage(deal.id, event.target.value as DealStage)}
                          >
                            {dealStages.map((option) => (
                              <option key={option} value={option}>
                                {labelize(option)}
                              </option>
                            ))}
                          </Select>
                        </div>
                      );
                    })}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
