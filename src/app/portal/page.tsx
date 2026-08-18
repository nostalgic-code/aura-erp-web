"use client";

import Link from "next/link";
import { ProjectBadge } from "@/components/badges";
import { Card, PageHeader } from "@/components/ui";
import { DEMO_PORTAL_CLIENT_ID } from "@/lib/portal-session";
import { useStore } from "@/lib/store";

export default function PortalHomePage() {
  const { projects, portalClients } = useStore();
  const client = portalClients.find((item) => item.id === DEMO_PORTAL_CLIENT_ID);
  const mine = projects.filter((project) => project.portalClientId === DEMO_PORTAL_CLIENT_ID);

  return (
    <div>
      <PageHeader
        title={`Welcome${client ? `, ${client.name}` : ""}`}
        description="Track delivery work, upload assets, request features, and view invoices. This portal does not use CRM data."
      />
      <div className="grid gap-4">
        {mine.map((project) => (
          <Link key={project.id} href={`/portal/projects/${project.id}`}>
            <Card className="p-5 transition hover:border-teal-200">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{project.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{project.summary}</p>
                </div>
                <ProjectBadge status={project.status} />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
