import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative">
      <Search
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />

      <input
        type="text"
        placeholder="Search applications..."
        className="w-full rounded-xl border bg-background py-2 pl-10 pr-4 outline-none transition focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}