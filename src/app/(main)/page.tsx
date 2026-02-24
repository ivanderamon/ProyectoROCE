import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { stats } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <>
      <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center text-center">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-primary/30" />
        <div className="relative z-10 container px-4 md:px-6 text-primary-foreground">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Transformando Datos en Conocimiento
            </h1>
            <p className="text-lg md:text-xl">
              Proyecto ROCE es la Red de Observatorios de Centros Educativos donde los alumnos realizan proyectos de estadística con datos reales y anonimizados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/datos">Explorar Datos</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/unete">Únete a la Red</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </section>
    </>
  );
}
