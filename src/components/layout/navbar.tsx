import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BookOpenCheck } from 'lucide-react';
import MobileNav from './mobile-nav';
import { navLinks } from '@/lib/data';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center gap-2">
            <BookOpenCheck className="h-6 w-6 text-primary" />
            <span className="font-bold">Proyecto ROCE</span>
          </Link>
        </div>

        <div className="md:hidden">
          <MobileNav />
        </div>

        <nav className="hidden md:flex md:items-center md:gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Acceder</Link>
          </Button>
          <Button asChild>
            <Link href="/unete">Únete a la Red</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
