export default function Footer() {
    return (
        <footer className="w-full overflow-hidden bg-deep-red px-6 py-16 text-pure-white lg:px-[8%]">
            <div className="flex w-full flex-col justify-center">
                <div className="grid gap-10 border-b-2 border-pure-white/20 pb-12 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <h3 className="mb-4 font-primary text-4xl font-bold uppercase text-soft-yellow">
                            Prie Saulės
                        </h3>
                        <p className="max-w-sm font-secondary text-base font-medium leading-relaxed text-pure-white/80">
                            Grožio, plaukų priežiūros ir SPA paslaugos Šiauliuose.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 font-primary text-2xl font-bold uppercase text-soft-yellow">
                            Kontaktai
                        </h3>
                        <ul className="space-y-2 font-secondary text-base font-medium text-pure-white/80">
                            <li>Tilžės g. 134, Šiauliai</li>
                            <li>
                                <a href="tel:+37067333141" className="transition-colors duration-300 hover:text-soft-yellow">
                                    +370 673 33141
                                </a>
                            </li>
                            <li>
                                <a href="mailto:tvenkinio5@gmail.com" className="transition-colors duration-300 hover:text-soft-yellow">
                                    tvenkinio5@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 font-primary text-2xl font-bold uppercase text-soft-yellow">
                            Sekite mus
                        </h3>
                        <div className="flex flex-wrap gap-4 font-secondary text-base font-bold uppercase tracking-wider">
                            <a
                                href="#"
                                className="rounded-sm border-2 border-pure-white bg-transparent px-6 py-2 transition-all duration-300 hover:bg-pure-white hover:text-deep-red"
                            >
                                Facebook
                            </a>
                            <a
                                href="#"
                                className="rounded-sm border-2 border-pure-white bg-transparent px-6 py-2 transition-all duration-300 hover:bg-pure-white hover:text-deep-red"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>
                </div>

                <p className="pt-8 text-center font-secondary text-sm font-medium text-pure-white/60">
                    © 2026 Grožio centras „Prie Saulės“. Visos teisės saugomos.
                </p>
            </div>
        </footer>
    )
}