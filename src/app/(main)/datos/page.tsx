import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { datasets } from "@/lib/data";
import { Download, Search } from "lucide-react";

export default function DatosAbiertosPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Datos Abiertos</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explora y descarga datasets anonimizados de otros centros educativos para tus proyectos de estadística. Filtra por temática o curso para encontrar los datos que necesitas.
        </p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Buscar por título o centro..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Temática" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="salud">Salud</SelectItem>
            <SelectItem value="salud-digital">Salud Digital</SelectItem>
            <SelectItem value="sostenibilidad">Sostenibilidad</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Curso" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2-eso">2º ESO</SelectItem>
            <SelectItem value="3-eso">3º ESO</SelectItem>
            <SelectItem value="4-eso">4º ESO</SelectItem>
            <SelectItem value="1-bach">1º Bachillerato</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título del Dataset</TableHead>
              <TableHead className="hidden md:table-cell">Centro Educativo</TableHead>
              <TableHead className="hidden sm:table-cell">Temática</TableHead>
              <TableHead className="hidden lg:table-cell">Curso</TableHead>
              <TableHead className="text-right">Acción</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {datasets.map((dataset) => (
              <TableRow key={dataset.id}>
                <TableCell className="font-medium">{dataset.title}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{dataset.school}</TableCell>
                <TableCell className="hidden sm:table-cell text-muted-foreground">{dataset.theme}</TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">{dataset.course}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Descargar</span>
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
