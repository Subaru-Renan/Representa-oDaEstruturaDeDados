import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, ArrowLeft } from "lucide-react";

const QueueSection = () => {
  const [queue, setQueue] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const enqueue = () => {
    if (!input.trim()) return;
    setQueue((prev) => [...prev, input.trim()]);
    setInput("");
  };

  const dequeue = () => {
    setQueue((prev) => prev.slice(1));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Fila (Queue)</h3>
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Valor para enfileirar"
          onKeyDown={(e) => e.key === "Enter" && enqueue()}
        />
        <Button onClick={enqueue} className="gap-1">
          <ArrowRight className="h-4 w-4" /> Enqueue
        </Button>
        <Button onClick={dequeue} variant="outline" className="gap-1" disabled={queue.length === 0}>
          <ArrowLeft className="h-4 w-4" /> Dequeue
        </Button>
      </div>

      <div className="flex gap-1 flex-wrap min-h-[60px]">
        {queue.length === 0 && (
          <p className="text-muted-foreground text-sm italic">Fila vazia</p>
        )}
        {queue.map((item, i) => (
          <div
            key={i}
            className={`px-4 py-2 rounded-md text-sm font-medium border transition-all ${
              i === 0
                ? "bg-accent text-accent-foreground border-accent shadow-md"
                : i === queue.length - 1
                ? "bg-primary text-primary-foreground border-primary shadow-md"
                : "bg-card text-card-foreground border-border"
            }`}
          >
            {item}
            {i === 0 && <span className="ml-1 text-xs opacity-80">início</span>}
            {i === queue.length - 1 && i !== 0 && <span className="ml-1 text-xs opacity-80">fim</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueueSection;
