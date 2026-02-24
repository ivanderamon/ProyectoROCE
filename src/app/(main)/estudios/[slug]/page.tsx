import { studyProjects, instructionalVideos, datasets } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle, Download, FileText, BookOpen, Users, School, ChevronsRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

export default function StudyProjectPage({ params }: { params: { slug: string } }) {
  const project = studyProjects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const projectVideos = instructionalVideos.filter(v => project.videoIds.includes(v.id));
  const projectDatasets = datasets.filter(d => d.theme === project.datasetTheme);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="lg:w-1/3">
          <Card className="overflow-hidden sticky top-24">
            <div className="relative aspect-video">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                data-ai-hint={project.imageHint}
              />
            </div>
             <CardContent className="p-4">
                 <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <School className="h-4 w-4" />
                        <span>{project.schoolCount} Centros</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        <span>{project.studentCount} Alumnos</span>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:w-2/3">
          <Badge variant="secondary" className="mb-2">Guía de Proyecto</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-4">{project.title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{project.enunciado}</p>

          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Download className="h-5 w-5"/> Recursos Descargables</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {project.resources.map(resource => (
                         <li key={resource.name}>
                            <a href={resource.url} className="flex items-center gap-3 text-primary hover:underline">
                                <FileText className="h-5 w-5 text-muted-foreground"/>
                                <span>{resource.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-16">
        {/* Instructional Videos */}
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-3"><BookOpen className="text-primary"/> Material de Aprendizaje</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectVideos.map((video) => (
                <a href="#" key={video.id} className="group">
                    <Card className="overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1">
                    <div className="relative aspect-video">
                        <Image
                        src={video.imageUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        data-ai-hint={video.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <PlayCircle className="h-16 w-16 text-white/70" />
                        </div>
                    </div>
                    <CardContent className="p-4">
                        <h3 className="font-semibold leading-snug group-hover:text-primary">{video.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
                    </CardContent>
                    </Card>
                </a>
                ))}
            </div>
        </div>

        {/* Related Datasets */}
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-3"><FileText className="text-primary"/> Datasets Relacionados</h2>
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Título del Dataset</TableHead>
                        <TableHead className="hidden md:table-cell">Centro Educativo</TableHead>
                        <TableHead className="hidden sm:table-cell">Curso</TableHead>
                        <TableHead className="text-right">Acción</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projectDatasets.length > 0 ? (
                        projectDatasets.map((dataset) => (
                            <TableRow key={dataset.id}>
                            <TableCell className="font-medium">{dataset.title}</TableCell>
                            <TableCell className="hidden md:table-cell text-muted-foreground">
                                {dataset.school}
                            </TableCell>
                             <TableCell className="hidden sm:table-cell text-muted-foreground">
                                {dataset.course}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon">
                                <Download className="h-4 w-4" />
                                <span className="sr-only">Descargar</span>
                                </Button>
                            </TableCell>
                            </TableRow>
                        ))
                        ) : (
                        <TableRow>
                            <TableCell colSpan={4} className="text-center h-24">
                            No se encontraron datasets para este tema.
                            </TableCell>
                        </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
             <div className="mt-4 flex justify-end">
                <Button asChild variant="link">
                    <Link href="/datos">Ver todos los datasets <ChevronsRight className="h-4 w-4 ml-1" /></Link>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}

// This is for Next.js to know which slugs are available at build time
export async function generateStaticParams() {
  return studyProjects.map((project) => ({
    slug: project.slug,
  }));
}
