import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Lock, AlertTriangle } from "lucide-react";

const TupleSection = () => {
  const [tuple] = useState<(string | number)[]>(["Python", 42, "Tupla", 3.14, "Imutável"]);
  const [error, setError] = useState(false);

  const tryModify = () => {
    setError(true);
    setTimeout(() => setError(false), 3000);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <Lock className="h-5 w-5 text-muted-foreground" /> Tupla (Tuple)
      </h3>

      <div className="flex gap-1 flex-wrap">
        <span className="text-muted-foreground font-mono text-lg">(</span>
        {tuple.map((item, i) => (
          <span key={i} className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm font-mono border border-border">
            {typeof item === "string" ? `"${item}"` : item}
            {i < tuple.length - 1 && <span className="text-muted-foreground ml-1">,</span>}
          </span>
        ))}
        <span className="text-muted-foreground font-mono text-lg">)</span>
      </div>

      <Button onClick={tryModify} variant="destructive" className="gap-1">
        <AlertTriangle className="h-4 w-4" /> Tentar Modificar
      </Button>

      {error && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm font-medium animate-in fade-in">
          <AlertTriangle className="h-4 w-4" />
          TypeError: 'tuple' object does not support item assignment
        </div>
      )}
    </div>
  );
};

export default TupleSection;
