import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, FileText } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Análisis de la Calidad del Aire en Entornos Urbanos",
    description: "Estudio comparativo de la calidad del aire en diferentes zonas de la ciudad y su correlación con el tráfico y zonas verdes.",
    tags: ["Sostenibilidad", "Salud", "Medio Ambiente"],
    participants: 15,
    datasets: 4,
  },
  {
    id: 2,
    title: "Impacto del Tiempo de Pantalla en el Rendimiento Académico",
    description: "Investigación sobre cómo las horas dedicadas a dispositivos electrónicos afectan las calificaciones y la concentración de los estudiantes.",
    tags: ["Salud Digital", "Académico", "Psicología"],
    participants: 22,
    datasets: 7,
  },
  {
    id: 3,
    title: "Hábitos de Consumo y Desperdicio de Alimentos",
    description: "Análisis de los patrones de consumo de alimentos en los hogares y la cantidad de comida que se desperdicia semanalmente.",
    tags: ["Sostenibilidad", "Economía", "Social"],
    participants: 8,
    datasets: 2,
  }
];

export default function ProyectosPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Proyectos Propuestos</h1>
        <p className="text-muted-foreground">
          Explora los proyectos de investigación propuestos por la comunidad. ¡Únete a uno y empieza a colaborar!
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <div className="flex gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{project.participants}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  <span>{project.datasets}</span>
                </div>
              </div>
              <Button>Unirse</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}