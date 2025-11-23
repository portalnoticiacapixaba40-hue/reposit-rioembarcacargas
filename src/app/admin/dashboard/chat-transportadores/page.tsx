
'use client';

import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, orderBy, query } from "firebase/firestore";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, MessageSquare } from "lucide-react";
import { useUser } from "@/firebase";

// Mock, replace with real user fetching
const useChatUsers = (chat: any) => {
    const firestore = useFirestore();
    const { user: currentUser } = useUser();

    const otherUserId = chat.user1Id === currentUser?.uid ? chat.user2Id : chat.user1Id;

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !otherUserId) return null;
        return query(collection(firestore, "users"), where("id", "==", otherUserId));
    }, [firestore, otherUserId]);

    const { data: users, isLoading } = useCollection(userDocRef);
    
    return { user: users?.[0], isLoading };
};

const getInitials = (name: string | null | undefined): string => {
  if (!name) return 'U';
  const nameParts = name.split(' ');
  const firstInitial = nameParts[0] ? nameParts[0][0] : '';
  const lastInitial = nameParts.length > 1 && nameParts[nameParts.length - 1] ? nameParts[nameParts.length - 1][0] : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
}


function ChatListItem({ chat }: { chat: any }) {
    const { user: otherUser, isLoading } = useChatUsers(chat);
    
    if (isLoading) {
        return (
            <div className="flex items-center gap-4 p-2">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                </div>
            </div>
        )
    }

    return (
        <Link href={`/admin/dashboard/chat/${chat.id}`} className="block hover:bg-muted/50 rounded-lg">
            <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                        <AvatarFallback>{getInitials(otherUser?.name)}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                        <p className="text-sm font-semibold leading-none">{otherUser?.name}</p>
                        <p className="text-sm text-muted-foreground truncate">
                           {chat.lastMessage || 'Clique para ver a conversa'}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

export default function AdminChatTransportadoresPage() {
  const firestore = useFirestore();
  const chatsQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, 'chats'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: chats, isLoading } = useCollection(chatsQuery);


  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Chat com Transportadores</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30"
      >
        <div className="w-full">
          <Card className="bg-card/50 h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><MessageSquare /> Conversas</CardTitle>
                <CardDescription>Gerencie as conversas com os motoristas interessados nas cargas.</CardDescription>
            </CardHeader>
            <CardContent>
               {isLoading && (
                 <div className="space-y-4">
                    {[...Array(3)].map((_, i) => <ChatListItem key={i} chat={{}} />)}
                 </div>
               )}
               {!isLoading && chats && chats.length > 0 ? (
                 <div className="flex flex-col gap-2">
                    {chats.map(chat => <ChatListItem key={chat.id} chat={chat} />)}
                 </div>
               ) : (
                <div className="text-center p-8 text-muted-foreground">
                    <p>Nenhuma conversa iniciada ainda.</p>
                </div>
               )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
