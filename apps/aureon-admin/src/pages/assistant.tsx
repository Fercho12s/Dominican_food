import { useState, useEffect, useRef } from "react";
import { useAiChat, AiChatMessage, AiChatMessageRole } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Send, Trash2, Bot, User, ChefHat } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Assistant() {
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatMutation = useAiChat();

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;
    
    const userMessage: AiChatMessage = { role: AiChatMessageRole.user, content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");

    chatMutation.mutate({ data: { messages: newMessages } }, {
      onSuccess: (data) => {
        setMessages([...newMessages, { role: AiChatMessageRole.assistant, content: data.reply }]);
      }
    });
  };

  const handleClear = () => setMessages([]);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, chatMutation.isPending]);

  const suggestions = [
    "¿Qué platos tienen bajo stock?",
    "Resumen de órdenes de hoy",
    "¿Cuáles son los tipos de comida disponibles?"
  ];

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <h1 className="text-3xl font-serif tracking-tight font-bold flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Asistente Aureon
          </h1>
          <p className="text-muted-foreground text-sm">IA entrenada con los datos reales de tu restaurante.</p>
        </div>
        {messages.length > 0 && (
          <Button variant="ghost" size="sm" onClick={handleClear} className="text-destructive hover:text-destructive hover:bg-destructive/10">
            <Trash2 className="h-4 w-4 mr-2" /> Limpiar
          </Button>
        )}
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden shadow-lg border-primary/10">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 px-6 space-y-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <ChefHat className="h-10 w-10 text-primary" />
              </div>
              <div className="max-w-sm">
                <h3 className="text-lg font-bold mb-2">¡Hola, Chef!</h3>
                <p className="text-sm text-muted-foreground">Estoy listo para ayudarte a gestionar tu restaurante. ¿En qué puedo apoyarte?</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {suggestions.map((s, i) => (
                  <Button key={i} variant="outline" size="sm" className="rounded-full text-xs" onClick={() => setInput(s)}>
                    {s}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4 pb-4">
              <AnimatePresence>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${m.role === AiChatMessageRole.user ? "flex-row-reverse" : ""}`}
                  >
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${m.role === AiChatMessageRole.user ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      {m.role === AiChatMessageRole.user ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${m.role === AiChatMessageRole.user ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-muted rounded-tl-none"}`}>
                      <div className="whitespace-pre-wrap">{m.content}</div>
                    </div>
                  </motion.div>
                ))}
                {chatMutation.isPending && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="p-3 rounded-2xl bg-muted rounded-tl-none flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>

        <div className="p-4 border-t bg-card">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregúntame algo sobre tu menú o ventas..."
              className="flex-1"
              disabled={chatMutation.isPending}
            />
            <Button type="submit" size="icon" disabled={!input.trim() || chatMutation.isPending}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
