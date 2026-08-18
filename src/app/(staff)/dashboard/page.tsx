"use client";

import Link from "next/link";
import { Card, PageHeader } from "@/components/ui";
import { DealBadge, ProjectBadge } from "@/components/badges";
import { formatMoney, onHand } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { deals, contacts, products, movements, projects, portalClients } = useStore();
  const openDeals = deals.filter((deal) => deal.stage !== "won" && deal.stage !== "lost");
  const pipeline = openDeals.reduce((sum, deal) => sum + deal.value, 0);
  const lowStock = products.filter((product) => onHand(product.id, movements) <= product.reorderLevel);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="A snapshot of sales, stock, and delivery work. CRM and the client portal stay separate."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Open pipeline</p>
          <p className="mt-2 text-2xl font-semibold">{formatMoney(pipeline)}</p>
          <p className="mt-1 text-xs text-slate-400">{openDeals.length} open deals</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500">Low stock</p>
          <p className="mt-2 text-2xl font-semibold">{lowStock.length}</p>
          <p className="mt-1 text-xs text-slate-400">At or below reorder level</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500">Active projects</p>
          <p className="mt-2 text-2xl font-semibold">
            {projects.filter((project) => project.status !== "done").length}
          </p>
          <p className="mt-1 text-xs text-slate-400">{portalClients.length} portal clients</p>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium">Recent deals</h2>
            <Link href="/crm" className="text-sm text-accent hover:underline">
              Open CRM
            </Link>
          </div>
          <ul className="space-y-3">
            {deals.slice(0, 4).map((deal) => {
              const contact = contacts.find((item) => item.id === deal.contactId);
              return (
                <li key={deal.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{deal.title}</p>
                    <p className="text-xs text-slate-500">{contact?.company}</p>
                  </div>
                  <DealBadge stage={deal.stage} />
                </li>
              );
            })}
          </ul>
        </Card>
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium">Low stock</h2>
            <Link href="/inventory" className="text-sm text-accent hover:underline">
              Open inventory
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-500">All products are above reorder level.</p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map((product) => (
                <li key={product.id} className="flex items-center justify-between text-sm">
                  <span>{product.name}</span>
                  <span className="font-medium text-rose-700">
                    {onHand(product.id, movements)} {product.unit}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium">Delivery projects</h2>
            <Link href="/projects" className="text-sm text-accent hover:underline">
              Open projects
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => {
              const client = portalClients.find((item) => item.id === project.portalClientId);
              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="rounded-lg border border-slate-100 p-4 hover:border-teal-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-xs text-slate-500">{client?.company}</p>
                    </div>
                    <ProjectBadge status={project.status} />
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
