"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent } from "react";
import { FeatureBadge, InvoiceBadge, ProjectBadge } from "@/components/badges";
import { Button, Card, Field, PageHeader, TextArea, TextInput } from "@/components/ui";
import { formatDate, formatMoney } from "@/lib/format";
import { demoFileAction } from "@/lib/demo";
import { DEMO_PORTAL_CLIENT_ID } from "@/lib/portal-session";
import { useStore } from "@/lib/store";

export default function PortalProjectPage() {
  const { id } = useParams<{ id: string }>();
  const store = useStore();
  const project = store.projects.find(
    (item) => item.id === id && item.portalClientId === DEMO_PORTAL_CLIENT_ID,
  );

  if (!project) {
    return (
      <div>
        <PageHeader title="Project not found" />
        <Link href="/portal" className="text-sm text-accent hover:underline">
          Back to projects
        </Link>
      </div>
    );
  }

  const projectId = project.id;
  const updates = store.updates.filter((item) => item.projectId === projectId);
  const assets = store.assets.filter((item) => item.projectId === projectId);
  const requests = store.requests.filter((item) => item.projectId === projectId);
  const invoices = store.invoices.filter((item) => item.projectId === projectId);

  function onAsset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];
    if (!file) return;
    store.addAsset({ projectId, name: file.name, uploadedBy: "client" });
    form.reset();
  }

  function onRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    store.addRequest({
      projectId,
      title: String(data.get("title") || "").trim(),
      detail: String(data.get("detail") || "").trim(),
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title={project.name}
        description={project.summary}
        actions={
          <Link href="/portal" className="text-sm text-accent hover:underline">
            All projects
          </Link>
        }
      />
      <div className="mb-6">
        <ProjectBadge status={project.status} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 font-medium">Progress</h2>
          <ul className="space-y-4">
            {updates.map((item) => (
              <li key={item.id}>
                <p className="text-sm">{item.body}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {item.author} · {formatDate(item.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-medium">Upload an asset</h2>
          <form className="space-y-3" onSubmit={onAsset}>
            <Field label="Project file">
              <TextInput name="file" type="file" required />
            </Field>
            <Button type="submit">Upload</Button>
            <p className="text-xs text-slate-400">Filename is kept in this session only.</p>
          </form>
          <ul className="mt-5 space-y-2 text-sm">
            {assets.map((asset) => (
              <li key={asset.id} className="flex justify-between gap-3">
                <span>{asset.name}</span>
                <span className="text-xs text-slate-400">{asset.uploadedBy}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-medium">Request a feature</h2>
          <form className="space-y-3" onSubmit={onRequest}>
            <Field label="Title">
              <TextInput name="title" required />
            </Field>
            <Field label="Detail">
              <TextArea name="detail" required />
            </Field>
            <Button type="submit">Submit request</Button>
          </form>
          <ul className="mt-5 space-y-3">
            {requests.map((request) => (
              <li key={request.id} className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{request.title}</p>
                  <p className="text-xs text-slate-500">{request.detail}</p>
                </div>
                <FeatureBadge status={request.status} />
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-medium">Invoices</h2>
          <ul className="space-y-3">
            {invoices.map((invoice) => (
              <li key={invoice.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{invoice.title}</p>
                  <p className="text-xs text-slate-500">
                    {formatMoney(invoice.amount)} · {invoice.fileName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <InvoiceBadge status={invoice.status} />
                  <Button type="button" variant="secondary" onClick={demoFileAction}>
                    Download
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
