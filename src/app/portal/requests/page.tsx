"use client";

import { FormEvent } from "react";
import { FeatureBadge } from "@/components/badges";
import { Button, Card, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { DEMO_PORTAL_CLIENT_ID } from "@/lib/portal-session";
import { useStore } from "@/lib/store";

export default function PortalRequestsPage() {
  const { projects, requests, addRequest } = useStore();
  const mine = projects.filter((project) => project.portalClientId === DEMO_PORTAL_CLIENT_ID);
  const items = requests.filter((request) => mine.some((project) => project.id === request.projectId));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addRequest({
      projectId: String(data.get("projectId")),
      title: String(data.get("title") || "").trim(),
      detail: String(data.get("detail") || "").trim(),
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title="Feature requests"
        description="Ask for changes on a project you are already working on with the Aura team."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-5">
          <ul className="space-y-4">
            {items.map((request) => {
              const project = mine.find((item) => item.id === request.projectId);
              return (
                <li key={request.id} className="rounded-lg border border-slate-100 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{request.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{request.detail}</p>
                      <p className="mt-2 text-xs text-slate-400">{project?.name}</p>
                    </div>
                    <FeatureBadge status={request.status} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-medium">New request</h2>
          <form className="space-y-3" onSubmit={onSubmit}>
            <Field label="Project">
              <Select name="projectId" required>
                {mine.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Title">
              <TextInput name="title" required />
            </Field>
            <Field label="Detail">
              <TextArea name="detail" required />
            </Field>
            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
