import Link from 'next/link';
import { Twitter, Linkedin, Youtube, BookOpenCheck } from 'lucide-react';
import { navLinks } from '@/lib/data';

const Footer = () => {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <BookOpenCheck className="h-7 w-7 text-primary" />
            <span className="text-foreground">Proyecto ROCE</span>
          </Link>
          <p className="max-w-md mx-auto mt-2 text-muted-foreground">
            Transformando datos en conocimiento para la comunidad educativa.
          </p>
          <div className="flex flex-col mt-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-foreground transition-colors duration-300 hover:text-primary">
                  {link.label}
                </Link>
              ))}
               <Link href="/unete" className="text-sm text-foreground transition-colors duration-300 hover:text-primary">
                  Únete a la Red
                </Link>
            </div>
          </div>
        </div>
        <hr className="my-6 border-border" />
        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Proyecto ROCE. Todos los derechos reservados.</p>
          <div className="flex -mx-2 mt-3 sm:mt-0">
            <a href="#" className="mx-2 text-muted-foreground transition-colors duration-300 hover:text-primary" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="mx-2 text-muted-foreground transition-colors duration-300 hover:text-primary" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="mx-2 text-muted-foreground transition-colors duration-300 hover:text-primary" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="text-center mt-4">
            <p className="text-xs text-muted-foreground">Proyecto creado por Iván de Ramón Ibáñez para el MAES de la UNIR.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
