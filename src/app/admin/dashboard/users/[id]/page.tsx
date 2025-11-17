
'use client';

import { useParams, useRouter } from "next/navigation";
import { useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Mail, Phone, User, BadgeCent, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const roleLabelMap: Record<string, string> = {
    company: 'Empresa',
    driver: 'Motorista',
    admin: 'Admin'
};

const formatPhoneNumber = (phone: string) => {
    // Remove non-digit characters
    return phone.replace(/\D/g, '');
}

export default function UserDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const firestore = useFirestore();

    const id = typeof params.id === 'string' ? params.id : null;

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'users', id);
    }, [firestore, id]);

    const { data: user, isLoading } = useDoc(userDocRef);
    
    const handleContactWhatsApp = () => {
        if (!user?.phone) return;
        const phoneNumber = formatPhoneNumber(user.phone);
        const message = `Olá, ${user.name}! Sou da administração da Embarca Cargas.`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }

    if (isLoading) {
        return <UserDetailsSkeleton />;
    }

    if (!user) {
        return (
            <div className="flex flex-1 justify-center items-center">
                <Card className="w-full max-w-md text-center p-8">
                    <CardTitle>Usuário não encontrado</CardTitle>
                    <CardDescription className="mt-2">O usuário que você está procurando não existe ou foi removido.</CardDescription>
                    <Button variant="outline" className="mt-6" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Voltar
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center mb-4">
                 <Button variant="outline" size="sm" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
            </div>
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                        <User className="w-8 h-8 text-primary" />
                        <span>{user.name}</span>
                    </CardTitle>
                    <CardDescription>Detalhes do perfil do usuário.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="font-medium">{user.email}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Phone className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Telefone / WhatsApp</p>
                            <p className="font-medium">{user.phone || 'Não informado'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <BadgeCent className="w-5 h-5 text-muted-foreground" />
                         <div>
                            <p className="text-sm text-muted-foreground">Perfil</p>
                            <Badge variant="secondary">{roleLabelMap[user.role] || user.role}</Badge>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" onClick={handleContactWhatsApp} disabled={!user.phone}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Contatar no WhatsApp
                    </Button>
                </CardFooter>
            </Card>
        </>
    )
}

function UserDetailsSkeleton() {
    return (
        <>
             <div className="flex items-center mb-4">
                 <Skeleton className="h-9 w-24" />
            </div>
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <Skeleton className="w-8 h-8 rounded-full" />
                         <Skeleton className="h-8 w-48" />
                    </div>
                     <Skeleton className="h-4 w-64 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                     <Skeleton className="h-16 w-full" />
                     <Skeleton className="h-16 w-full" />
                     <Skeleton className="h-16 w-full" />
                </CardContent>
                <CardFooter>
                     <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        </>
    )
}
