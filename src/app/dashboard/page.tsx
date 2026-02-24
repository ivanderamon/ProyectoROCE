import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">¡Bienvenido de nuevo!</h1>
                    <p className="text-muted-foreground">Aquí tienes un resumen de tu actividad en Proyecto ROCE.</p>
                </div>
                <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Subir nuevo informe
                </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Mis Informes</CardTitle>
                        <CardDescription>Informes que has subido</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">5</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Informes Pendientes</CardTitle>
                        <CardDescription>Esperando validación por la comunidad</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">2</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Datasets Descargados</CardTitle>
                        <CardDescription>Datos que has utilizado</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">12</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
