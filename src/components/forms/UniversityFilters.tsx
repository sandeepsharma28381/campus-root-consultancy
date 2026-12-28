"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { INDIAN_STATES_AND_UTS, STUDY_MODES } from "@/lib/constants";
import { STATIC_COURSES } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export function UniversityFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [state, setState] = React.useState(searchParams.get("state") ?? "");
  const [course, setCourse] = React.useState(searchParams.get("course") ?? "");
  const [mode, setMode] = React.useState(searchParams.get("mode") ?? "");

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (state) params.set("state", state);
    if (course) params.set("course", course);
    if (mode) params.set("mode", mode);
    const qs = params.toString();
    router.push(qs ? `/universities?${qs}` : "/universities");
  };

  const resetFilters = () => {
    setQ("");
    setState("");
    setCourse("");
    setMode("");
    router.push("/universities");
  };

  const hasFilters = Boolean(q || state || course || mode);

  return (
    <form
      onSubmit={applyFilters}
      className="card-subtle p-5 sm:p-6"
      aria-label="Filter universities and colleges"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label
            htmlFor="uni-search"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            Search
          </label>
          <div className="relative mt-1.5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="uni-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Institution name or city"
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-3 text-sm text-navy placeholder:text-muted/70 focus:border-forest focus:outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="uni-state"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            State / UT
          </label>
          <select
            id="uni-state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-navy focus:border-forest focus:outline-none"
          >
            <option value="">All States / UTs</option>
            {INDIAN_STATES_AND_UTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="uni-course"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            Course
          </label>
          <select
            id="uni-course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-navy focus:border-forest focus:outline-none"
          >
            <option value="">All Courses</option>
            {STATIC_COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.shortCode} — {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="uni-mode"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            Study Mode
          </label>
          <select
            id="uni-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-navy focus:border-forest focus:outline-none"
          >
            <option value="">Any Mode</option>
            {STUDY_MODES.filter((m) => m !== "Not Sure Yet").map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="sm">
          Apply Filters
        </Button>
        {hasFilters ? (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            <X className="h-4 w-4" aria-hidden="true" />
            Clear Filters
          </Button>
        ) : null}
      </div>
    </form>
  );
}
