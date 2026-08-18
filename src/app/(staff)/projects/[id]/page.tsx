"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { InvoiceBadge, ProjectBadge } from "@/components/badges";
import { Button, Card, Field, PageHeader, Select, TextArea, TextInput } from "@/components/ui";
import { formatDate, formatMoney, labelize, projectStatuses } from "@/lib/format";
import { demoFileAction } from "@/lib/demo";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import type { FeatureStatus, ProjectStatus } from "@/lib/types";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const store = useStore();
  const project = store.projects.find((item) => item.id === id);
  const client = store.portalClients.find((item) => item.id === project?.portalClientId);
  const [tab, setTab] = useState<"progress" | "assets" | "requests" | "invoices">("progress");

  if (!project || !client) {
    return (
      <div>
        <PageHeader title="Project not found" />
        <Link href="/projects" className="text-sm text-accent hover:underline">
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

  function onUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    store.addUpdate({
      projectId,
      body: String(data.get("body") || "").trim(),
      author: user?.name || "You",
    });
    form.reset();
  }

  function onAsset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];
    if (!file) return;
    store.addAsset({ projectId, name: file.name, uploadedBy: "staff" });
    form.reset();
  }

  function onInvoice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];
    store.addInvoice({
      projectId,
      title: String(data.get("title") || "").trim(),
      amount: Number(data.get("amount") || 0),
      dueDate: String(data.get("dueDate") || ""),
      fileName: file?.name || "invoice.pdf",
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title={project.name}
        description={`${client.company} · ${client.name} · ${client.email}`}
        actions={
          <Link href="/projects" className="text-sm text-accent hover:underline">
            All projects
          </Link>
        }
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <ProjectBadge status={project.status} />
        <Select
          className="w-48"
          value={project.status}
          onChange={(event) => store.setProjectStatus(project.id, event.target.value as ProjectStatus)}
        >
          {projectStatuses.map((status) => (
            <option key={status} value={status}>
              {labelize(status)}
            </option>
          ))}
        </Select>
      </div>
      <p className="mb-6 max-w-3xl text-sm text-slate-600">{project.summary}</p>
      <div className="mb-5 flex flex-wrap gap-2">
        {(["progress", "assets", "requests", "invoices"] as const).map((item) => (
          <Button key={item} variant={tab === item ? "primary" : "secondary"} onClick={() => setTab(item)}>
            {item === "requests" ? "Feature requests" : labelize(item)}
          </Button>
        ))}
      </div>

      {tab === "progress" ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Updates the client can see</h2>
            <ul className="space-y-4">
              {updates.map((item) => (
                <li key={item.id} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <p className="text-sm">{item.body}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.author} · {formatDate(item.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Post progress</h2>
            <form className="space-y-3" onSubmit={onUpdate}>
              <Field label="Note">
                <TextArea name="body" required />
              </Field>
              <Button type="submit" className="w-full">
                Share update
              </Button>
            </form>
          </Card>
        </div>
      ) : null}

      {tab === "assets" ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="p-5">
            <ul className="space-y-3">
              {assets.map((asset) => (
                <li key={asset.id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{asset.name}</p>
                    <p className="text-xs text-slate-500">
                      {asset.uploadedBy} · {formatDate(asset.createdAt)}
                    </p>
                  </div>
                  <Button type="button" variant="secondary" onClick={demoFileAction}>
                    View
                  </Button>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Upload asset</h2>
            <form className="space-y-3" onSubmit={onAsset}>
              <Field label="File">
                <TextInput name="file" type="file" required />
              </Field>
              <Button type="submit" className="w-full">
                Attach filename
              </Button>
              <p className="text-xs text-slate-400">UI only — the file is not stored.</p>
            </form>
          </Card>
        </div>
      ) : null}

      {tab === "requests" ? (
        <Card className="p-5">
          <ul className="space-y-4">
            {requests.map((request) => (
              <li key={request.id} className="rounded-lg border border-slate-100 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{request.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{request.detail}</p>
                  </div>
                  <Select
                    className="w-32"
                    value={request.status}
                    onChange={(event) =>
                      store.setRequestStatus(request.id, event.target.value as FeatureStatus)
                    }
                  >
                    <option value="open">open</option>
                    <option value="planned">planned</option>
                    <option value="done">done</option>
                  </Select>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {tab === "invoices" ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Card className="p-5">
            <ul className="space-y-3">
              {invoices.map((invoice) => (
                <li key={invoice.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{invoice.title}</p>
                    <p className="text-xs text-slate-500">
                      {formatMoney(invoice.amount)} · due {invoice.dueDate} · {invoice.fileName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <InvoiceBadge status={invoice.status} />
                    {invoice.status === "sent" ? (
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => store.setInvoiceStatus(invoice.id, "paid")}
                      >
                        Mark paid
                      </Button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Send invoice PDF</h2>
            <form className="space-y-3" onSubmit={onInvoice}>
              <Field label="Title">
                <TextInput name="title" required />
              </Field>
              <Field label="Amount (ZAR)">
                <TextInput name="amount" type="number" min={0} required />
              </Field>
              <Field label="Due date">
                <TextInput name="dueDate" type="date" required />
              </Field>
              <Field label="PDF">
                <TextInput name="file" type="file" accept="application/pdf" />
              </Field>
              <Button type="submit" className="w-full">
                Send to client
              </Button>
            </form>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
