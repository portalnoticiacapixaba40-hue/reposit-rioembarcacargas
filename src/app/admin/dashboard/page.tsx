'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useCollection, useFirestore, useMemoFirebase, useUser, useDoc } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

export default function AdminDashboardPage() {
  const firestore = useFirestore();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  const adminRoleDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleDocRef);

  const usersQuery = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
  const loadsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'loads') : null, [firestore]);
  const transactionsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'transactions') : null, [firestore]);

  const { data: users, isLoading: usersLoading } = useCollection(usersQuery);
  const { data: loads, isLoading: loadsLoading } = useCollection(loadsQuery);
  const { data: transactions, isLoading: transactionsLoading } = useCollection(transactionsQuery);

  const isAdmin = adminRole ? true : false;
  const isLoading = isUserLoading || isAdminRoleLoading;

  useEffect(() => {
    if (!isLoading) {
      if (!user || !isAdmin) {
        router.replace('/admin/login');
      }
    }
  }, [user, isAdmin, isLoading, router]);

  if (isLoading || !user || !isAdmin) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Carregando...</p>
        </div>
    );
  }

  const statusLoadVariantMap: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    disponível: 'default',
    em_transito: 'secondary',
    entregue: 'outline',
    cancelada: 'destructive',
  };

  const statusTransactionVariantMap: Record<string, 'default' | 'secondary' | 'outline'> = {
    pendente: 'secondary',
    processado: 'default',
    pago: 'outline',
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="loads">Cargas</TabsTrigger>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
        </TabsList>
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciamento de Usuários</CardTitle>
              <CardDescription>Visualize e gerencie todos os usuários da plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Perfil</TableHead>
                    <TableHead><span className="sr-only">Ações</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {usersLoading && [...Array(3)].map((_, i) => (
                      <TableRow key={i}>
                          <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                      </TableRow>
                  ))}
                  {users?.map(user => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                              <AvatarImage src={user.photoURL} alt={user.name} />
                              <AvatarFallback>{user.name?.slice(0,2)}</AvatarFallback>
                          </Avatar>
                          {user.name}
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                          <Badge variant={user.role === 'company' ? 'secondary' : 'default'} className="capitalize">{user.role === 'company' ? 'Empresa' : 'Motorista'}</Badge>
                      </TableCell>
                      <TableCell>
                        <AdminActionMenu />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="loads">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciamento de Cargas</CardTitle>
              <CardDescription>Acompanhe e altere o status de todas as cargas.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Origem / Destino</TableHead>
                    <TableHead>Empresa</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead><span className="sr-only">Ações</span></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loadsLoading && [...Array(3)].map((_, i) => (
                      <TableRow key={i}>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-32" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                      </TableRow>
                  ))}
                  {loads?.map(load => {
                      const company = users?.find(u => u.id === load.companyId);
                      const displayId = `#${load.id.substring(0, 8).toUpperCase()}`;
                      return (
                          <TableRow key={load.id}>
                              <TableCell className="font-mono text-xs">{displayId}</TableCell>
                              <TableCell className="font-medium">{load.origin} &rarr; {load.destination}</TableCell>
                              <TableCell>{company?.name}</TableCell>
                              <TableCell>{formatCurrency(load.value)}</TableCell>
                              <TableCell>
                                  <Badge variant={statusLoadVariantMap[load.status]} className="capitalize">{load.status.replace('_', ' ')}</Badge>
                              </TableCell>
                              <TableCell>
                                  <AdminActionMenu />
                              </TableCell>
                          </TableRow>
                      )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciamento de Transações</CardTitle>
              <CardDescription>Monitore todas as transações, taxas e pagamentos.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID da Carga</TableHead>
                    <TableHead>Motorista</TableHead>
                    <TableHead>Valor Bruto</TableHead>
                    <TableHead>Taxa (1.8%)</TableHead>
                    <TableHead>Valor Final</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactionsLoading && [...Array(2)].map((_, i) => (
                      <TableRow key={i}>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-48" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                      </TableRow>
                  ))}
                  {transactions?.map(txn => {
                      const driver = users?.find(u => u.id === txn.driverId);
                      const displayId = `#${txn.loadId.substring(0, 8).toUpperCase()}`;
                      return (
                          <TableRow key={txn.id}>
                              <TableCell className="font-mono text-xs">{displayId}</TableCell>
                              <TableCell>{driver?.name}</TableCell>
                              <TableCell>{formatCurrency(txn.value)}</TableCell>
                              <TableCell className="text-destructive">{formatCurrency(txn.fee)}</TableCell>
                              <TableCell className="font-semibold">{formatCurrency(txn.finalValue)}</TableCell>
                              <TableCell>
                                  <Badge variant={statusTransactionVariantMap[txn.status]} className="capitalize">{txn.status}</Badge>
                              </TableCell>
                          </TableRow>
                      )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


function AdminActionMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
            <DropdownMenuLabel>Ações</DropdownMenuLabel>
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Remover
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
