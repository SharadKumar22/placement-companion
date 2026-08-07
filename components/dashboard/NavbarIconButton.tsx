import { LucideIcon } from "lucide-react";

type NavbarIconButtonProps = {
  icon: LucideIcon;
};

export default function NavbarIconButton({
  icon: Icon,
}: NavbarIconButtonProps) {
  return (
    <button
      className="rounded-lg border p-2 transition hover:bg-muted"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}