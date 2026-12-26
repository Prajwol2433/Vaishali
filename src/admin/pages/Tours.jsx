import { useMemo, useState } from "react";
import { Pencil, Plus, Search } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { Button } from "../components/ui/button";
import { Card, CardDescription, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { formatNPR } from "../data";

export function Tours({ tours, connected }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tours;
    return tours.filter((tour) =>
      `${tour.title} ${tour.location} ${tour.category}`.toLowerCase().includes(q)
    );
  }, [tours, query]);

  const publishedCount = tours.filter((tour) => tour.published).length;

  return (
    <>
      <PageHeader
        title="Tours"
        subtitle={`${tours.length} tour packages · ${publishedCount} published · ${tours.length - publishedCount} draft`}
      >
        <Button asChild>
          <a href="#/tours/new">
            <Plus />
            New tour
          </a>
        </Button>
      </PageHeader>

      <main className="flex flex-1 flex-col gap-6 px-6 pt-6 pb-10 lg:px-8">
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-0.5 px-5 py-4">
            <CardTitle>All tours</CardTitle>
            <CardDescription>Click a tour to see its details, or click Edit to change it.</CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-y border-border bg-background px-5 py-3">
            <div className="relative w-full sm:w-[280px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tour, place or category…"
                className="pl-9"
                aria-label="Search tours"
              />
            </div>
          </div>

          <Table className="min-w-[880px]">
            <TableHeader>
              <TableRow className="border-b border-border bg-background hover:bg-background">
                <TableHead className="px-5 py-2.5">Tour</TableHead>
                <TableHead className="w-[170px] px-5 py-2.5">Category</TableHead>
                <TableHead className="w-[80px] px-5 py-2.5">Days</TableHead>
                <TableHead className="w-[130px] px-5 py-2.5">Price</TableHead>
                <TableHead className="w-[110px] px-5 py-2.5">Status</TableHead>
                <TableHead className="w-[110px] px-5 py-2.5 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length ? (
                filtered.map((tour) => (
                  <TableRow key={tour.id} className="hover:bg-background/60">
                    <TableCell className="px-5">
                      <a href={`#/tours/${tour.id}`} className="group flex items-center gap-3">
                        {tour.image ? (
                          <img
                            src={tour.image}
                            alt=""
                            className="h-11 w-16 shrink-0 rounded-md border border-border object-cover"
                          />
                        ) : null}
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="text-sm font-semibold group-hover:underline">{tour.title}</span>
                          <span className="text-xs text-muted-foreground">{tour.location}</span>
                        </span>
                      </a>
                    </TableCell>
                    <TableCell className="px-5 text-sm whitespace-nowrap text-muted-foreground">{tour.category}</TableCell>
                    <TableCell className="px-5 text-sm whitespace-nowrap">{tour.days} days</TableCell>
                    <TableCell className="px-5 font-mono text-sm whitespace-nowrap">{formatNPR(tour.price)}</TableCell>
                    <TableCell className="px-5">
                      <Badge variant={tour.published ? "success" : "neutral"}>
                        {tour.published ? "Published" : "Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-5">
                      <div className="flex items-center justify-end">
                        <Button variant="secondary" size="sm" asChild>
                          <a href={`#/tours/${tour.id}/edit`} aria-label={`Edit ${tour.title}`}>
                            <Pencil />
                            Edit
                          </a>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="px-5 py-10 text-center text-sm text-muted-foreground">
                    No tours match your search.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>

        <p className="text-[13px] text-muted-foreground">
          {connected
            ? "Live tours from the SQL Server backend. Edits save to the database."
            : "Backend not reachable — showing sample data. Start the API to load your tours."}
        </p>
      </main>
    </>
  );
}
