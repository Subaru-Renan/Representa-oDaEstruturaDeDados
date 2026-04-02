import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2 } from "lucide-react";

const DictionarySection = () => {
  const [dict, setDict] = useState<Record<string, string>>({});
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const add = () => {
    if (!key.trim()) return;
    setDict((prev) => ({ ...prev, [key.trim()]: value.trim() }));
    setKey("");
    setValue("");
  };

  const remove = (k: string) => {
    setDict((prev) => {
      const next = { ...prev };
      delete next[k];
      return next;
    });
  };

  const entries = Object.entries(dict);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Dicionário (Dict)</h3>
      <div className="flex gap-2">
        <Input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Chave" />
        <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Valor" onKeyDown={(e) => e.key === "Enter" && add()} />
        <Button onClick={add} className="gap-1">
          <Plus className="h-4 w-4" /> Adicionar
        </Button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        {entries.length === 0 ? (
          <p className="text-muted-foreground text-sm italic p-4">Dicionário vazio { }</p>
        ) : (
          <div className="divide-y divide-border">
            {entries.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between px-4 py-2 bg-card hover:bg-secondary/50 transition-colors">
                <div className="font-mono text-sm">
                  <span className="text-primary font-semibold">"{k}"</span>
                  <span className="text-muted-foreground mx-2">:</span>
                  <span className="text-foreground">"{v}"</span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => remove(k)} className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DictionarySection;
