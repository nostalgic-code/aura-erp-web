import { Badge } from "@/components/ui";
import type { DealStage, FeatureStatus, InvoiceStatus, ProjectStatus } from "@/lib/types";
import { labelize } from "@/lib/format";

export function DealBadge({ stage }: { stage: DealStage }) {
  const tone = {
    lead: "slate",
    qualified: "sky",
    proposal: "violet",
    won: "teal",
    lost: "rose",
  } as const;
  return <Badge tone={tone[stage]}>{labelize(stage)}</Badge>;
}

export function ProjectBadge({ status }: { status: ProjectStatus }) {
  const tone = {
    intake: "slate",
    in_progress: "sky",
    review: "amber",
    done: "teal",
  } as const;
  return <Badge tone={tone[status]}>{labelize(status)}</Badge>;
}

export function FeatureBadge({ status }: { status: FeatureStatus }) {
  const tone = { open: "amber", planned: "sky", done: "teal" } as const;
  return <Badge tone={tone[status]}>{status}</Badge>;
}

export function InvoiceBadge({ status }: { status: InvoiceStatus }) {
  return <Badge tone={status === "paid" ? "teal" : "amber"}>{status}</Badge>;
}
