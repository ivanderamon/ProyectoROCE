import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

const pendingSubmissions = [
  {
    id: "sub1",
    type: "Informe",
    title: "Estudio sobre el sedentarismo en adolescentes",
    author: "IES Mediterráneo",
    date: "2024-05-20",
  },
  {
    id: "sub2",
    type: "Dataset",
    title: "Consumo de snacks y bebidas en el instituto",
    author: "IES Mediterráneo",
    date: "2024-05-19",
  },
  {
    id: "sub3",
    type: "Informe",
    title: "Efectividad de las campañas de reciclaje",
    author: "Liceo Francés",
    date: "2024-05-18",
  },
   {
    id: "sub4",
    type: "Dataset",
    title: "Percepción sobre la carga de deberes",
    author: "Colegio Cervantes",
    date: "2024-05-17",
  },
];

export default function ValidarInformesPage() {
  return (
    <div className="space-y-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Validar Contribuciones</h1>
        <p className="text-muted-foreground">
          Revisa los informes y datasets enviados por la comunidad antes de que se publiquen.
        </p>
      </div>

       <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Autor/Centro</TableHead>
              <TableHead>Fecha de Envío</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingSubmissions.map((submission) => (
              <TableRow key={submission.id}>
                <TableCell className="font-medium">{submission.title}</TableCell>
                <TableCell>
                    <Badge variant={submission.type === 'Informe' ? 'default' : 'secondary'}>{submission.type}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{submission.author}</TableCell>
                <TableCell className="text-muted-foreground">{submission.date}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="sr-only">Aprobar</span>
                  </Button>
                   <Button variant="ghost" size="icon" className="text-destructive hover:text-red-700">
                    <XCircle className="h-5 w-5" />
                    <span className="sr-only">Rechazar</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}