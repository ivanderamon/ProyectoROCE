import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stats } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Target, Users, BookOpenCheck } from "lucide-react";
import Image from "next/image";

export default function SobreNosotrosPage() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="space-y-4 mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Sobre el Proyecto ROCE</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          La Red de Observatorios de Centros Educativos (ROCE) es una iniciativa pionera que busca transformar la enseñanza de la estadística y el análisis de datos en las aulas.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
        <div>
            {aboutImage && (
                <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={600}
                    height={400}
                    className="rounded-lg object-cover shadow-lg"
                    data-ai-hint={aboutImage.imageHint}
                />
            )}
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Target className="w-8 h-8 text-primary"/>
                    <CardTitle className="m-0">Nuestra Misión</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Fomentar el pensamiento crítico y las habilidades de análisis de datos en estudiantes de secundaria y bachillerato a través de proyectos de investigación reales, relevantes y colaborativos.
                    </p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <BookOpenCheck className="w-8 h-8 text-primary"/>
                    <CardTitle className="m-0">Nuestra Visión</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Crear una comunidad educativa interconectada donde el aprendizaje basado en proyectos y datos sea una herramienta fundamental para entender y mejorar el mundo que nos rodea.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
      
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">Nuestro Impacto en Cifras</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
        {stats.map((stat) => (
          <Card key={stat.label} className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <p className="text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-muted-foreground mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}
