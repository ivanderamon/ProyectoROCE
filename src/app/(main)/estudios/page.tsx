import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { studyProjects } from "@/lib/data";
import { Users, School } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function EstudiosPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Guía de Estudios</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explora nuestros proyectos guiados. Cada estudio incluye materiales, vídeos y datasets para facilitar el aprendizaje basado en proyectos en el aula.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {studyProjects.map((project) => (
          <Link href={`/estudios/${project.slug}`} key={project.id} className="group block">
            <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                <div className="relative aspect-video">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={project.imageHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex justify-end gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <School className="h-4 w-4" />
                        <span>{project.schoolCount} Centros</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{project.studentCount} Alumnos</span>
                    </div>
                </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
