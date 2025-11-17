"use client";

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '#mission', label: 'Our Mission' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#home" className="flex items-center space-x-2" aria-label="Mufaro Association Home">
            <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
              M
            </div>
            <span className="text-2xl font-extrabold text-primary">
              Mufaro Association
            </span>
          </a>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-gray-700 hover:text-accent transition duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
             <Button asChild className="font-semibold rounded-lg shadow-sm text-white bg-accent hover:bg-primary transition duration-300 transform hover:scale-105">
                <a href="#support">Support Us Today</a>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-6 w-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm bg-card">
                <div className="flex flex-col h-full">
                  <div className="p-6">
                     <a href="#home" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold">M</div>
                        <span className="text-2xl font-extrabold text-primary">Mufaro Association</span>
                    </a>
                  </div>
                  <nav className="flex-grow px-4 space-y-2">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-secondary/20 transition duration-150"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                   <div className="p-4 border-t">
                      <Button asChild className="w-full text-center font-semibold rounded-md text-white bg-accent hover:bg-primary transition duration-300">
                         <a href="#support" onClick={() => setIsMobileMenuOpen(false)}>Support Us Today</a>
                     </Button>
                   </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
