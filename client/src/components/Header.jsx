import { useState } from "react"
import { LuMenu, LuX } from "react-icons/lu"

const links = [["#about", "Apie mus"], ["#services", "Paslaugos"], ["#reviews", "Atsiliepimai"], ["#contact", "Kontaktai"]]

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const closeMenu = () => setIsOpen(false)
    return (
        <header className="sticky top-0 z-50 w-full">
            <div className="relative bg-deep-red px-5 py-8 text-pure-white sm:px-8">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
                    <a href="#top" className="uppercase font-primary text-3xl font-bold tracking-wider text-pure-white hover:text-soft-yellow transition-colors">
                        Grožio centras | Prie saulės
                    </a>
                    <nav className="hidden md:block" aria-label="Pagrindinė navigacija">
                        <ul className="flex items-center gap-7 font-secondary text-sm font-bold uppercase tracking-[0.12em] lg:gap-9">
                            {links.map(([href, label]) => (
                                <li key={href}>
                                    <a href={href} className="transition-colors hover:text-soft-yellow">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="grid h-10 w-10 place-items-center text-pure-white transition-colors hover:text-soft-yellow md:hidden rounded-sm"
                        aria-label={isOpen ? "Uždaryti meniu" : "Atidaryti meniu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <LuX size={26} /> : <LuMenu size={26} />}
                    </button>
                </div>
                {isOpen && (
                    <nav className="mx-auto mt-4 max-w-7xl border-t border-pure-white/15 pt-4 md:hidden" aria-label="Mobilioji navigacija">
                        <ul className="grid gap-1 font-secondary text-base font-bold">
                            {links.map(([href, label]) => (
                                <li key={href}>
                                    <a href={href} onClick={closeMenu} className="block rounded-sm px-2 py-3 hover:bg-pure-white/10">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    )
}