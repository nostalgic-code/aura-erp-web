"use client";

import Link from "next/link";
import { FormEvent } from "react";
import { ProjectBadge } from "@/components/badges";
import { Button, Card, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { labelize, projectStatuses } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { ProjectStatus } from "@/lib/types";

export default function ProjectsPage() {
  const { portalClients, projects, addPortalClient, addProject } = useStore();

  function onClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addPortalClient({
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      company: String(data.get("company") || "").trim(),
    });
    form.reset();
  }

  function onProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addProject({
      name: String(data.get("name") || "").trim(),
      summary: String(data.get("summary") || "").trim(),
      portalClientId: String(data.get("portalClientId") || portalClients[0]?.id || ""),
      status: String(data.get("status") || "intake") as ProjectStatus,
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Onboard portal clients and run delivery work here. This module does not read CRM contacts or deals."
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Portal client</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const client = portalClients.find((item) => item.id === project.portalClientId);
                return (
                  <tr key={project.id} className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <Link href={`/projects/${project.id}`} className="font-medium text-accent hover:underline">
                        {project.name}
                      </Link>
                      <p className="text-xs text-slate-500">{project.summary}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p>{client?.company}</p>
                      <p className="text-xs text-slate-500">{client?.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <ProjectBadge status={project.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Onboard portal client</h2>
            <form className="space-y-3" onSubmit={onClient}>
              <Field label="Contact name">
                <TextInput name="name" required />
              </Field>
              <Field label="Company">
                <TextInput name="company" required />
              </Field>
              <Field label="Email">
                <TextInput name="email" type="email" required />
              </Field>
              <Button type="submit" className="w-full">
                Invite to portal
              </Button>
            </form>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 font-medium">New project</h2>
            <form className="space-y-3" onSubmit={onProject}>
              <Field label="Name">
                <TextInput name="name" required />
              </Field>
              <Field label="Portal client">
                <Select name="portalClientId" required>
                  {portalClients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.company}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Status">
                <Select name="status" defaultValue="intake">
                  {projectStatuses.map((status) => (
                    <option key={status} value={status}>
                      {labelize(status)}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Summary">
                <TextArea name="summary" required />
              </Field>
              <Button type="submit" className="w-full">
                Create project
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
