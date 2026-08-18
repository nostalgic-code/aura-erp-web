"use client";

import { FormEvent } from "react";
import { Button, Card, Field, PageHeader, Select, TextInput } from "@/components/ui";
import { formatDate } from "@/lib/format";
import { demoFileAction } from "@/lib/demo";
import { DEMO_PORTAL_CLIENT_ID } from "@/lib/portal-session";
import { useStore } from "@/lib/store";

export default function PortalAssetsPage() {
  const { projects, assets, addAsset } = useStore();
  const mine = projects.filter((project) => project.portalClientId === DEMO_PORTAL_CLIENT_ID);
  const files = assets.filter((asset) => mine.some((project) => project.id === asset.projectId));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = (form.elements.namedItem("file") as HTMLInputElement).files?.[0];
    if (!file) return;
    addAsset({
      projectId: String(data.get("projectId")),
      name: file.name,
      uploadedBy: "client",
    });
    form.reset();
  }

  return (
    <div>
      <PageHeader
        title="Project assets"
        description="Upload brand files, briefs, and other delivery assets. Files are not stored on a server yet."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-5">
          <ul className="space-y-3">
            {files.map((asset) => {
              const project = mine.find((item) => item.id === asset.projectId);
              return (
                <li key={asset.id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{asset.name}</p>
                    <p className="text-xs text-slate-500">
                      {project?.name} · {asset.uploadedBy} · {formatDate(asset.createdAt)}
                    </p>
                  </div>
                  <Button type="button" variant="secondary" onClick={demoFileAction}>
                    Download
                  </Button>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-medium">Upload</h2>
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
            <Field label="File">
              <TextInput name="file" type="file" required />
            </Field>
            <Button type="submit" className="w-full">
              Upload
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
