"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  resourcesChecked,
  tagLabels,
  type Resource,
  type ResourceTag,
} from "@/lib/resources";

const filters: { id: "all" | ResourceTag; label: string }[] = [
  { id: "all", label: "All seven" },
  { id: "shelter", label: "A place to stay" },
  { id: "work", label: "Work" },
  { id: "county", label: "County help" },
];

export function ResourceBoard({ resources }: { resources: Resource[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<(typeof filters)[number]["id"]>("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const tagOk = tag === "all" || resource.tags.includes(tag);
      if (!tagOk) return false;
      if (!needle) return true;
      const haystack = [
        resource.name,
        resource.area,
        resource.forWhom,
        resource.summary,
        resource.say,
        resource.address?.join(" "),
        ...resource.tags.map((item) => tagLabels[item]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, resources, tag]);

  return (
    <div>
      <div className="no-print flex flex-col gap-4 border border-border bg-card p-4 md:flex-row md:items-end md:justify-between">
        <div className="grid flex-1 gap-1.5">
          <label htmlFor="resource-search" className="text-sm font-medium">
            Search the seven
          </label>
          <Input
            id="resource-search"
            value={query}
            placeholder="Try job, Claremont, shelter, Skid Row"
            className="h-11 bg-background px-3 text-base md:text-base"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          className="h-11 bg-background px-4 text-base"
          onClick={() => window.print()}
        >
          Print this list
        </Button>
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter resources">
        {filters.map((filter) => {
          const active = tag === filter.id;
          return (
            <Button
              key={filter.id}
              type="button"
              variant={active ? "default" : "outline"}
              aria-pressed={active}
              className={
                active
                  ? "h-10 px-3 text-sm"
                  : "h-10 bg-background px-3 text-sm"
              }
              onClick={() => setTag(filter.id)}
            >
              {filter.label}
            </Button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Showing {visible.length} of {resources.length}. Checked {resourcesChecked}.
      </p>

      {visible.length === 0 ? (
        <div className="mt-4 border border-dashed border-border bg-card p-6" role="status">
          <h2 className="text-2xl">Nothing matches that.</h2>
          <p className="mt-2 max-w-xl text-base leading-7">
            Clear the search, or dial 2-1-1 and ask for a shelter or a job
            program in Los Angeles County.
          </p>
          <Button
            type="button"
            className="mt-4 h-11 px-4 text-base"
            onClick={() => {
              setQuery("");
              setTag("all");
            }}
          >
            Show all seven
          </Button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4">
          {visible.map((resource) => (
            <article key={resource.id} className="border border-border bg-card p-5 md:p-6">
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((item) => (
                  <Badge key={item} variant="outline" className="h-auto px-2 py-1 text-xs">
                    {tagLabels[item]}
                  </Badge>
                ))}
              </div>
              <h2 className="mt-3 text-3xl leading-tight">{resource.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{resource.area}</p>
              <p className="mt-4 text-base leading-7">{resource.summary}</p>
              <p className="mt-3 text-base leading-7">
                <span className="font-medium">Who it is for. </span>
                {resource.forWhom}
              </p>
              <p className="mt-3 border-l-2 border-primary pl-3 text-base leading-7">
                <span className="font-medium">What to say. </span>
                {resource.say}
              </p>
              {resource.hours ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{resource.hours}</p>
              ) : null}
              {resource.address ? (
                <address className="mt-3 text-sm leading-6 not-italic">
                  {resource.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              ) : null}
              {resource.email ? (
                <p className="mt-2 text-sm">
                  <a className="underline underline-offset-4" href={`mailto:${resource.email}`}>
                    {resource.email}
                  </a>
                </p>
              ) : null}
              <p className="mt-2 text-sm">
                <a
                  className="underline underline-offset-4"
                  href={resource.web.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {resource.web.label}
                </a>
              </p>
              {resource.note ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{resource.note}</p>
              ) : null}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {resource.phones.map((phone) => (
                  <a
                    key={phone.tel + phone.label}
                    href={`tel:${phone.tel}`}
                    className={buttonVariants({
                      className: "h-11 justify-center px-4 text-base",
                    })}
                  >
                    {phone.label}: {phone.display}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
