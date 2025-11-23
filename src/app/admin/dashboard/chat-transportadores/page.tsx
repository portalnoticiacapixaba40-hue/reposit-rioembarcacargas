
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminChatTransportadoresPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Chat com Transportadores</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30 p-4"
      >
        <div className="w-full">
          <Card className="bg-card/50">
            <CardHeader>
                <CardTitle>Conversas</CardTitle>
                <CardDescription>Gerencie as conversas com os motoristas interessados nas cargas.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-center p-8">Funcionalidade de chat em desenvolvimento.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
