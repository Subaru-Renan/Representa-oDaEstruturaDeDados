import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

const SetsSection = () => {
  const [setA, setSetA] = useState<Set<string>>(new Set());
  const [setB, setSetB] = useState<Set<string>>(new Set());
  const [inputA, setInputA] = useState("");
  const [inputB, setInputB] = useState("");
  const [result, setResult] = useState<{ label: string; values: string[] } | null>(null);

  const addToA = () => {
    if (!inputA.trim()) return;
    setSetA((prev) => new Set([...prev, inputA.trim()]));
    setInputA("");
  };
  const addToB = () => {
    if (!inputB.trim()) return;
    setSetB((prev) => new Set([...prev, inputB.trim()]));
    setInputB("");
  };

  const union = () => {
    const r = new Set([...setA, ...setB]);
    setResult({ label: "União (A ∪ B)", values: [...r] });
  };
  const intersection = () => {
    const r = [...setA].filter((x) => setB.has(x));
    setResult({ label: "Interseção (A ∩ B)", values: r });
  };
  const difference = () => {
    const r = [...setA].filter((x) => !setB.has(x));
    setResult({ label: "Diferença (A − B)", values: r });
  };

  const renderSet = (s: Set<string>, label: string) => (
    <div className="flex flex-wrap gap-1 items-center min-h-[40px]">
      <span className="text-sm font-semibold text-muted-foreground mr-1">{label} =</span>
      <span className="text-muted-foreground">{"{"}</span>
      {[...s].map((v, i) => (
        <span key={v} className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-sm font-mono">
          {v}{i < s.size - 1 ? "," : ""}
        </span>
      ))}
      <span className="text-muted-foreground">{"}"}</span>
      {s.size === 0 && <span className="text-muted-foreground text-sm italic ml-1">vazio</span>}
    </div>
  );

  // Simple Venn diagram
  const aOnly = [...setA].filter((x) => !setB.has(x));
  const bOnly = [...setB].filter((x) => !setA.has(x));
  const both = [...setA].filter((x) => setB.has(x));

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Conjuntos (Sets)</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input value={inputA} onChange={(e) => setInputA(e.target.value)} placeholder="Adicionar ao conjunto A" onKeyDown={(e) => e.key === "Enter" && addToA()} />
            <Button onClick={addToA} size="sm" className="gap-1"><Plus className="h-4 w-4" /> A</Button>
          </div>
          {renderSet(setA, "A")}
        </div>
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input value={inputB} onChange={(e) => setInputB(e.target.value)} placeholder="Adicionar ao conjunto B" onKeyDown={(e) => e.key === "Enter" && addToB()} />
            <Button onClick={addToB} size="sm" className="gap-1"><Plus className="h-4 w-4" /> B</Button>
          </div>
          {renderSet(setB, "B")}
        </div>
      </div>

      {/* Venn Diagram */}
      <div className="flex justify-center py-4">
        <svg width="280" height="160" viewBox="0 0 280 160">
          <circle cx="100" cy="80" r="60" fill="hsl(217 91% 60% / 0.2)" stroke="hsl(217 91% 60%)" strokeWidth="2" />
          <circle cx="180" cy="80" r="60" fill="hsl(142 71% 45% / 0.2)" stroke="hsl(142 71% 45%)" strokeWidth="2" />
          <text x="70" y="50" fontSize="10" fill="currentColor" textAnchor="middle">{aOnly.join(", ")}</text>
          <text x="140" y="80" fontSize="10" fill="currentColor" textAnchor="middle">{both.join(", ")}</text>
          <text x="210" y="50" fontSize="10" fill="currentColor" textAnchor="middle">{bOnly.join(", ")}</text>
          <text x="70" y="150" fontSize="12" fontWeight="bold" fill="currentColor" textAnchor="middle">A</text>
          <text x="210" y="150" fontSize="12" fontWeight="bold" fill="currentColor" textAnchor="middle">B</text>
        </svg>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Button onClick={union} variant="outline" disabled={setA.size === 0 && setB.size === 0}>União</Button>
        <Button onClick={intersection} variant="outline" disabled={setA.size === 0 && setB.size === 0}>Interseção</Button>
        <Button onClick={difference} variant="outline" disabled={setA.size === 0 && setB.size === 0}>Diferença</Button>
      </div>

      {result && (
        <div className="px-4 py-3 rounded-lg bg-secondary border border-border">
          <span className="text-sm font-semibold text-foreground">{result.label}: </span>
          <span className="font-mono text-sm text-foreground">
            {"{"}{result.values.join(", ")}{"}"}
          </span>
          {result.values.length === 0 && <span className="text-muted-foreground text-sm italic ml-1">∅ (vazio)</span>}
        </div>
      )}
    </div>
  );
};

export default SetsSection;
