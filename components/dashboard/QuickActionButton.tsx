import { LucideIcon } from "lucide-react";

type QuickAction = {
  title: string;
  icon: LucideIcon;
};

type QuickActionButtonProps = {
  action: QuickAction;
};

export default function QuickActionButton({
  action,
}: QuickActionButtonProps) {
  const Icon = action.icon;

  return (
    <button className="flex items-center gap-3 rounded-xl border p-4 transition hover:bg-muted">
      <Icon className="h-5 w-5" />

      <span className="text-sm font-medium">
        {action.title}
      </span>
    </button>
  );
}