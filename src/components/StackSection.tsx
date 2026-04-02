import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUp, ArrowDown } from "lucide-react";

const StackSection = () => {
  const [stack, setStack] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const push = () => {
    if (!input.trim()) return;
    setStack((prev) => [...prev, input.trim()]);
    setInput("");
  };

  const pop = () => {
    setStack((prev) => prev.slice(0, -1));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Pilha (Stack)</h3>
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Valor para empilhar"
          onKeyDown={(e) => e.key === "Enter" && push()}
        />
        <Button onClick={push} className="gap-1">
          <ArrowUp className="h-4 w-4" /> Push
        </Button>
        <Button onClick={pop} variant="outline" className="gap-1" disabled={stack.length === 0}>
          <ArrowDown className="h-4 w-4" /> Pop
        </Button>
      </div>

      <div className="flex flex-col-reverse gap-1 min-h-[100px]">
        {stack.length === 0 && (
          <p className="text-muted-foreground text-sm italic">Pilha vazia</p>
        )}
        {stack.map((item, i) => (
          <div
            key={i}
            className={`px-4 py-2 rounded-md text-sm font-medium border transition-all ${
              i === stack.length - 1
                ? "bg-primary text-primary-foreground border-primary shadow-md"
                : "bg-card text-card-foreground border-border"
            }`}
          >
            {item}
            {i === stack.length - 1 && (
              <span className="ml-2 text-xs opacity-80">← topo</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StackSection;
