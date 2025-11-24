
'use client';

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search, User, Map } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import Link from "next/link";


const formatDate = (timestamp: any) => {
    if (timestamp instanceof Timestamp) {
        return timestamp.toDate().toLocaleDateString('pt-BR');
    }
    return '...';
}

const formatCurrency = (value: number) => {
    if (typeof value !== 'number') return '';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

const statusVariantMap: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  disponível: 'default',
  em_transito: 'secondary',
  entregue: 'outline',
  cancelada: 'destructive',
};

const generateDisplayId = (id: string) => {
  if (!id) return '';
  return `#5320${id.substring(0, 4).toUpperCase()}`;
}

export default function AdminLoadsPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const loadsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'loads'));
  }, [firestore]);
  
  const { data: loads, isLoading } = useCollection(loadsQuery);

  const filteredLoads = loads?.filter(load => {
    return load.id.toLowerCase().includes(searchTerm.toLowerCase());
  });


  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Gerenciamento de Cargas</h1>
        <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
            type="search"
            placeholder="Buscar por ID da carga"
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30"
      >
        <div className="w-full">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Origem</TableHead>
                    <TableHead>Destino</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Embarcador</TableHead>
                    <TableHead>
                        <span className="sr-only">Ações</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading && [...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-8 w-28" /></TableCell>
                            <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                        </TableRow>
                    ))}
                    {!isLoading && filteredLoads?.map((load) => (
                        <TableRow key={load.id}>
                            <TableCell className="font-mono text-xs">{load.id}</TableCell>
                            <TableCell className="font-medium">{load.origin}</TableCell>
                            <TableCell>{load.destination}</TableCell>
                            <TableCell>{formatCurrency(load.value)}</TableCell>
                            <TableCell>
                                <Badge variant={statusVariantMap[load.status] || 'outline'} className="capitalize">{load.status.replace('_', ' ')}</Badge>
                            </TableCell>
                            <TableCell>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/admin/dashboard/users/${load.companyId}`}>
                                        <User className="mr-2 h-4 w-4"/>
                                        Ver Embarcador
                                    </Link>
                                </Button>
                            </TableCell>
                            <TableCell>
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/admin/dashboard/loads/${load.id}/track`}>
                                            <Map className="mr-2 h-4 w-4"/>
                                            Rastrear Carga
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/admin/dashboard/loads/${load.id}/edit`}>Editar Carga</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-destructive">Remover</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             {!isLoading && (!filteredLoads || filteredLoads.length === 0) && (
                <div className="text-center p-8 text-muted-foreground">
                    {searchTerm ? 'Nenhuma carga encontrada com este ID.' : 'Nenhuma carga encontrada.'}
                </div>
            )}
        </div>
      </div>
    </>
  );
}
