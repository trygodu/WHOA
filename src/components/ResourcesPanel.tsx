import { RESOURCES } from "@/data/resources";
import Badge from "./ui/Badge";

const TYPE_LABEL: Record<string, string> = {
  caption: "Caption",
  story: "Story idea",
  guide: "Tip",
};

export default function ResourcesPanel({ code }: { code: string }) {
  return (
    <div className="space-y-4">
      {RESOURCES.map((resource) => (
        <div
          key={resource.title}
          className="rounded-md border border-ink-700 bg-ink-900 p-5"
        >
          <div className="flex items-center gap-2">
            <Badge tone="bone">{TYPE_LABEL[resource.type]}</Badge>
            <h3 className="text-sm font-semibold text-bone-50">
              {resource.title}
            </h3>
          </div>
          <p className="mt-3 text-sm text-bone-200/70">
            {resource.description.replace("[CODE]", code)}
          </p>
        </div>
      ))}
    </div>
  );
}
