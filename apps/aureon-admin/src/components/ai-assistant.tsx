import { useState, useRef, useEffect } from "react";
import { useAiAssistant } from "@/context/ai-assistant-context";
import { useAiChat } from "@workspace/api-client-react";
import { AiChatMessage, AiChatMessageRole } from "@workspace/api-client-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Send, Trash2, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AiAssistantFAB() {
  const { toggleAssistant, isOpen } = useAiAssistant();

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg hover-elevate-2 bg-primary hover:bg-primary/90 text-primary-foreground relative group"
        onClick={toggleAssistant}
      >
        <Sparkles className="h-6 w-6" />
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-primary border-2 border-background"></span>
          </span>
        )}
      </Button>
    </motion.div>
  );
}

export function AiAssistantPanel() {
  const { isOpen, closeAssistant } = useAiAssistant();
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatMutation = useAiChat();

  const handleSend = () => {
    if (!input.trim() || chatMutation.isPending) return;
    
    const newMessages = [...messages, { role: AiChatMessageRole.user, content: input }];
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
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatMutation.isPending]);

  const suggestions = [
    "¿Cuáles son los platos más vendidos hoy?",
    "Sugiéreme un precio para un plato nuevo",
    "¿Cuántas reservaciones tengo esta noche?"
  ];

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeAssistant()}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col border-l border-border bg-card">
        <SheetHeader className="p-4 border-b border-border bg-muted/30">
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <Sparkles className="h-5 w-5 text-primary" />
            Insights IA
          </SheetTitle>
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClear} className="absolute right-12 top-4 h-8 text-muted-foreground hover:text-foreground">
              <Trash2 className="h-4 w-4 mr-2" />
              Limpiar
            </Button>
          )}
        </SheetHeader>

        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground mt-20 space-y-6">
              <Bot className="h-12 w-12 text-muted-foreground/50" />
              <p className="text-sm max-w-[250px]">Hola Chef, soy su asistente de cocina. ¿En qué le puedo ayudar hoy?</p>
              <div className="flex flex-col gap-2 w-full max-w-[300px]">
                {suggestions.map((s, i) => (
                  <Button key={i} variant="outline" className="text-xs h-auto py-2 whitespace-normal text-left justify-start" onClick={() => {
                    setInput(s);
                  }}>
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
                    className={`flex gap-3 max-w-[85%] ${m.role === AiChatMessageRole.user ? "ml-auto flex-row-reverse" : ""}`}
                  >
                    <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${m.role === AiChatMessageRole.user ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      {m.role === AiChatMessageRole.user ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`p-3 rounded-xl text-sm ${m.role === AiChatMessageRole.user ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"}`}>
                      {m.content}
                    </div>
                  </motion.div>
                ))}
                {chatMutation.isPending && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[85%]">
                     <div className="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center bg-muted text-muted-foreground">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="p-3 rounded-xl bg-muted text-foreground rounded-tl-sm flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>

        <div className="p-4 border-t border-border bg-card">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregúntale a la IA..."
              className="flex-1"
              disabled={chatMutation.isPending}
            />
            <Button type="submit" size="icon" disabled={!input.trim() || chatMutation.isPending}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
