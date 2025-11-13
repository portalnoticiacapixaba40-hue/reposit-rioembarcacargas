import { mockChatMessages, mockUsers } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChatPage({ params }: { params: { id: string } }) {
  const messages = mockChatMessages[params.id] || [];
  const currentUser = "user-2"; // Simulating current user is the driver
  const otherUser = mockUsers.find(u => u.id === 'user-1');

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
        <header className="flex items-center gap-4 p-4 border-b bg-card">
            {otherUser && (
                 <Avatar>
                    <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                    <AvatarFallback>{otherUser.name.substring(0,2)}</AvatarFallback>
                </Avatar>
            )}
            <div>
                <h2 className="text-lg font-semibold">{otherUser?.name}</h2>
                <p className="text-sm text-muted-foreground">Referente à carga para o Rio de Janeiro</p>
            </div>
        </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          const isCurrentUser = message.senderId === currentUser;
          const sender = mockUsers.find(u => u.id === message.senderId);
          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2",
                isCurrentUser ? "justify-end" : "justify-start"
              )}
            >
              {!isCurrentUser && sender && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={sender.avatarUrl} />
                  <AvatarFallback>{sender.name.substring(0,2)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
                  isCurrentUser
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                <p>{message.text}</p>
                 <p className={cn("text-xs mt-1", isCurrentUser ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                    {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="p-4 border-t bg-card">
        <form className="flex items-center gap-2">
          <Input placeholder="Digite sua mensagem..." autoComplete="off"/>
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
