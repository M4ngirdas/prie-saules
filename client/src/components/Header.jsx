import { useState } from "react"
import { LuMenu, LuX } from "react-icons/lu"

import texts from "../data/texts.json"
import logo from "../assets/images/logo.png"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const closeMenu = () => setIsOpen(false)

    return (
        <header className="fixed top-0 w-full z-50">
            {isOpen ? (
                <div
                    onClick={closeMenu}
                    className="fixed inset-0 z-40 transition-opacity md:hidden bg-black/45"
                />
            ) : null}
            <div className="relative z-50 px-5 py-4 sm:px-8 bg-deep-red text-pure-white">
                <div className="flex items-center justify-between gap-6 mx-auto max-w-7xl">
                    <a href="#pradzia" onClick={closeMenu} className="flex items-center">
                        <img
                            src={logo}
                            alt="Grožio centras logo"
                            className="pointer-events-none select-none h-18 w-auto object-contain"
                        />
                    </a>

                    <nav className="hidden md:block" aria-label="Pagrindinė navigacija">
                        <ul className="flex items-center gap-7 lg:gap-9 font-secondary text-sm font-bold uppercase tracking-[0.12em]">
                            {texts.header_links.map(([href, label]) => (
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
                        className="grid place-items-center h-10 w-10 rounded-sm transition-colors md:hidden text-pure-white hover:text-soft-yellow"
                        aria-label={isOpen ? "Uždaryti meniu" : "Atidaryti meniu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <LuX size={26} /> : <LuMenu size={26} />}
                    </button>
                </div>

                <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out md:hidden ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                        <nav className="mx-auto mt-4 pt-4 max-w-7xl border-t border-pure-white/15" aria-label="Mobilioji navigacija">
                            <ul className="flex flex-col gap-4 font-secondary text-sm font-bold uppercase tracking-[0.12em]">
                                {texts.header_links.map(([href, label]) => (
                                    <li key={href}>
                                        <a href={href} onClick={closeMenu} className="block transition-colors hover:text-soft-yellow">
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    )
}