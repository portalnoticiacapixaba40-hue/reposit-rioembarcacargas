import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockLoads, mockTransactions, mockUsers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

const statusLoadVariantMap: Record<typeof mockLoads[0]['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
  disponível: 'default',
  em_transito: 'secondary',
  entregue: 'outline',
  cancelada: 'destructive',
};

const statusTransactionVariantMap: Record<typeof mockTransactions[0]['status'], 'default' | 'secondary' | 'outline'> = {
  pendente: 'secondary',
  processado: 'default',
  pago: 'outline',
};

export default function AdminDashboardPage() {
  return (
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
                {mockUsers.map(user => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name.slice(0,2)}</AvatarFallback>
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
                {mockLoads.map(load => {
                    const company = mockUsers.find(u => u.id === load.companyId);
                    const displayId = `#${load.id.replace('load-', '53200')}`;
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
                {mockTransactions.map(txn => {
                    const driver = mockUsers.find(u => u.id === txn.driverId);
                    const displayId = `#${txn.loadId.replace('load-', '53200')}`;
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
