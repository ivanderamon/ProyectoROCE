import { Card, CardContent } from "@/components/ui/card";
import { instructionalVideos } from "@/lib/data";
import { PlayCircle } from "lucide-react";
import Image from "next/image";

export default function AulaInvertidaPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Aula Invertida</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Recursos y vídeos instruccionales para que aprendas a tu ritmo las herramientas necesarias para tus proyectos de estadística.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {instructionalVideos.map((video) => (
          <a href="#" key={video.id} className="group">
            <Card className="overflow-hidden h-full transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="relative aspect-video">
                <Image
                  src={video.imageUrl}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  data-ai-hint={video.imageHint}
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white/70 transform transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold leading-snug group-hover:text-primary transition-colors">{video.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
}
