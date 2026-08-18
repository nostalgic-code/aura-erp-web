"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { DealBadge } from "@/components/badges";
import { Card, PageHeader } from "@/components/ui";
import { formatMoney } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function ContactDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { contacts, deals } = useStore();
  const contact = contacts.find((item) => item.id === id);
  const related = deals.filter((deal) => deal.contactId === id);

  if (!contact) {
    return (
      <div>
        <PageHeader title="Contact not found" />
        <Link href="/crm" className="text-sm text-accent hover:underline">
          Back to CRM
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={contact.name}
        description={`${contact.company} · sales contact (not a portal client)`}
        actions={
          <Link href="/crm" className="text-sm text-accent hover:underline">
            Back to CRM
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <h2 className="mb-3 font-medium">Details</h2>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-slate-500">Email</dt>
              <dd>{contact.email}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Phone</dt>
              <dd>{contact.phone || "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Company</dt>
              <dd>{contact.company}</dd>
            </div>
          </dl>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-3 font-medium">Deals</h2>
          {related.length === 0 ? (
            <p className="text-sm text-slate-500">No deals for this contact.</p>
          ) : (
            <ul className="space-y-3">
              {related.map((deal) => (
                <li key={deal.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{deal.title}</p>
                    <p className="text-xs text-slate-500">{formatMoney(deal.value)}</p>
                  </div>
                  <DealBadge stage={deal.stage} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
