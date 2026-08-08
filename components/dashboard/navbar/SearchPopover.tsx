"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const searchItems = [
  {
    title: "Google",
    subtitle: "Software Engineer Intern",
    category: "Application",
  },
  {
    title: "Microsoft",
    subtitle: "SDE Intern",
    category: "Application",
  },
  {
    title: "Google Interview",
    subtitle: "Frontend Intern",
    category: "Interview",
  },
];

export default function SearchPopover() {
  const [query, setQuery] = useState("");

  const results = searchItems.filter((item) =>
    `${item.title} ${item.subtitle} ${item.category}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-lg border transition hover:bg-muted"
          />
        }
      >
        <Search className="h-5 w-5" />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-[calc(100vw-2rem)] p-0 sm:w-96"
      >
        <div className="flex items-center border-b px-3">
          <Search className="mr-2 h-4 w-4 text-muted-foreground" />

          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search applications, interviews..."
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            autoFocus
          />
        </div>

        <div className="p-2">
          {query === "" ? (
            <p className="px-2 py-4 text-sm text-muted-foreground">
              Start typing to search.
            </p>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((item) => (
                <div
                  key={`${item.category}-${item.title}`}
                  className="cursor-pointer rounded-md px-3 py-2 hover:bg-muted"
                >
                  <p className="text-sm font-medium">
                    {item.title}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {item.category} · {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="px-2 py-4 text-sm text-muted-foreground">
              No results found.
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}