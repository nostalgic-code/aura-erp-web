"use client";

import { InvoiceBadge } from "@/components/badges";
import { Button, Card, PageHeader } from "@/components/ui";
import { formatMoney } from "@/lib/format";
import { demoFileAction } from "@/lib/demo";
import { DEMO_PORTAL_CLIENT_ID } from "@/lib/portal-session";
import { useStore } from "@/lib/store";

export default function PortalInvoicesPage() {
  const { projects, invoices } = useStore();
  const mine = projects.filter((project) => project.portalClientId === DEMO_PORTAL_CLIENT_ID);
  const items = invoices.filter((invoice) => mine.some((project) => project.id === invoice.projectId));

  return (
    <div>
      <PageHeader
        title="Invoices"
        description="PDFs sent by the Aura team. Download is a demo action for this UI pass."
      />
      <Card className="p-5">
        <ul className="space-y-4">
          {items.map((invoice) => {
            const project = mine.find((item) => item.id === invoice.projectId);
            return (
              <li key={invoice.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium">{invoice.title}</p>
                  <p className="text-sm text-slate-500">
                    {project?.name} · {formatMoney(invoice.amount)} · due {invoice.dueDate}
                  </p>
                  <p className="text-xs text-slate-400">{invoice.fileName}</p>
                </div>
                <div className="flex items-center gap-2">
                  <InvoiceBadge status={invoice.status} />
                  <Button type="button" variant="secondary" onClick={demoFileAction}>
                    Download
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
