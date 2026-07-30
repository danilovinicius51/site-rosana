import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, User } from 'lucide-react';

const links = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Método', href: '#metodo' },
    { label: 'Áreas', href: '#areas' },
    { label: 'Publicações', href: '#publicacoes' },
    { label: 'Artigos & Mídia', href: '#artigos' },
    { label: 'Cursos', href: '#cursos' },
    { label: 'Contato', href: '#contato' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 border-b border-[#DDE1E4] ${scrolled
                    ? 'bg-[#FBFCFD]/95 backdrop-blur-md shadow-md'
                    : 'bg-gradient-to-b from-[#FBFCFD] to-[#EAEDEF]'
                }`}
        >
            <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-3">
                {/* Logo e Marca */}
                <a href="#top" className="flex items-center gap-3">
                    <div className="flex flex-col leading-none">
                        <span className="font-['Montserrat'] text-[15px] font-semibold tracking-[3px] text-[#5f4453]">
                            ROSANA RAMIRES
                        </span>
                        <span className="text-[9px] font-normal tracking-[5px] text-[#8D6679]">
                            A D V O C A C I A
                        </span>
                    </div>
                </a>

                {/* Links Desktop */}
                <div className="hidden items-center gap-6 xl:flex">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-[13.5px] font-medium text-[#4a4048] transition-colors hover:text-[#8D6679]"
                        >
                            {l.label}
                        </a>
                    ))}

                    {/* Botão Área do Cliente */}
                    <a
                        href="#cliente"
                        className="flex items-center gap-1.5 rounded-full border-[1.5px] border-[#8D6679] px-4 py-1.5 text-[13.5px] font-medium text-[#8D6679] transition-all hover:bg-[#8D6679] hover:text-white"
                    >
                        <User className="h-3.5 w-3.5" />
                        Area do Cliente
                    </a>

                    {/* Botão WhatsApp */}
                    <a
                        href="https://wa.me/5565999477727"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-full bg-[#8D6679] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#5f4453]"
                    >
                        <Phone className="h-3.5 w-3.5" />
                        Fale no WhatsApp
                    </a>
                </div>

                {/* Botão Menu Mobile */}
                <button
                    className="text-[#8D6679] xl:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Menu"
                >
                    {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                </button>
            </div>

            {/* Menu Mobile Dropdown */}
            {open && (
                <div className="border-t border-[#DDE1E4] bg-[#FBFCFD] px-6 pb-6 pt-2 xl:hidden shadow-lg">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-[#DDE1E4]/50 py-3 text-sm font-medium text-[#4a4048]"
                        >
                            {l.label}
                        </a>
                    ))}
                    <a
                        href="#cliente"
                        onClick={() => setOpen(false)}
                        className="mt-4 flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#8D6679] px-5 py-2.5 text-xs font-semibold uppercase text-[#8D6679]"
                    >
                        Area do Cliente
                    </a>
                    <a
                        href="https://wa.me/5565999477727"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold uppercase text-white"
                    >
                        <Phone className="h-4 w-4" /> Falar no WhatsApp
                    </a>
                </div>
            )}
        </header>
    );
};

export default Navbar;
