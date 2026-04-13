import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useListAllWorkers } from "@/hooks/useApi";
import type { Worker } from "@/types";
import { WorkerStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Search, UserRound } from "lucide-react";
import { useMemo, useState } from "react";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function WorkerCard({ worker }: { worker: Worker }) {
  const navigate = useNavigate();

  return (
    <div
      className="bg-card border border-border rounded-xl p-4 flex flex-col items-center text-center gap-3 hover:border-primary/50 transition-smooth group"
      data-ocid={`worker-card-${worker.id.toText?.() ?? String(worker.id)}`}
    >
      <Avatar className="h-16 w-16 ring-2 ring-border group-hover:ring-primary/50 transition-smooth">
        {worker.photoUrl && <AvatarImage src={worker.photoUrl} />}
        <AvatarFallback className="bg-primary/20 text-primary font-semibold text-lg">
          {initials(worker.name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 w-full">
        <p className="font-semibold text-sm text-foreground truncate">
          {worker.name}
        </p>
        {worker.jobTitle && (
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {worker.jobTitle}
          </p>
        )}
        {worker.department && (
          <Badge variant="secondary" className="mt-1.5 text-[10px] px-1.5 py-0">
            {worker.department}
          </Badge>
        )}
      </div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="w-full border-primary/30 text-primary hover:bg-primary/10 hover:border-primary text-xs"
        onClick={() =>
          navigate({
            to: "/workers/$workerId",
            params: { workerId: worker.id.toText() },
          })
        }
        data-ocid={`worker-view-profile-${worker.id.toText?.() ?? String(worker.id)}`}
      >
        <UserRound className="h-3.5 w-3.5 mr-1.5" />
        Voir le profil
      </Button>
    </div>
  );
}

export default function Explore() {
  const [query, setQuery] = useState("");
  const { data: workers = [], isLoading } = useListAllWorkers();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (workers as Worker[])
      .filter((w) => w.status === WorkerStatus.approved)
      .filter((w) => {
        if (!q) return true;
        return w.name.toLowerCase().includes(q);
      });
  }, [workers, query]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-display font-bold text-foreground mb-1">
          Explorer les travailleurs
        </h1>
        <p className="text-sm text-muted-foreground">
          Parcourez les profils de l'équipe
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher par nom…"
          className="pl-9 bg-background border-border focus-visible:ring-primary"
          data-ocid="explore-search-input"
        />
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-52 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 text-center"
          data-ocid="explore-empty-state"
        >
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-foreground/70 font-medium">
            Aucun travailleur trouvé
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            Essayez un autre terme de recherche
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((w) => (
            <WorkerCard key={w.id.toText()} worker={w} />
          ))}
        </div>
      )}
    </div>
  );
}
