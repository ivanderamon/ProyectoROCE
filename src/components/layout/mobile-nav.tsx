"use client";

import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, BookOpenCheck } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { useState } from 'react';

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir menú</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[400px]">
        <div className="flex h-full flex-col">
          <div className="p-4 border-b">
            <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <BookOpenCheck className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold">Proyecto ROCE</span>
            </Link>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-4 p-4">
            {navLinks.map((link) => (
              <SheetClose asChild key={link.href}>
                <Link
                  href={link.href}
                  className="text-2xl font-medium text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
          <div className="p-4 mt-auto border-t space-y-2">
            <SheetClose asChild>
                <Button asChild className="w-full" variant="outline">
                    <Link href="/dashboard">Acceder</Link>
                </Button>
            </SheetClose>
            <SheetClose asChild>
                <Button asChild className="w-full">
                    <Link href="/unete">Únete a la Red</Link>
                </Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
