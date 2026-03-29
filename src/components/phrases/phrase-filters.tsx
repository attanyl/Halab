"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export function PhraseFilters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/phrases?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        placeholder="Search phrases..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          updateParams("q", e.target.value);
        }}
        className="sm:max-w-xs"
      />
      <Select
        value={searchParams.get("category") ?? ""}
        onChange={(e) => updateParams("category", e.target.value)}
        className="sm:max-w-[200px]"
      >
        <option value="">All categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </Select>
    </div>
  );
}
