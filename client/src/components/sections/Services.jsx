const services = [
    { number: "01", title: "Kūno masažai", items: ["Viso kūno masažai", "Vakuuminis masažas", "Klasikinis masažas", "Fitroll masažas"] },
    { number: "02", title: "SPA procedūros", items: ["L'esagono garų vonia", "Kūno ir veido pilingai", "Kūno įvyniojimas"] },
    { number: "03", title: "Veido masažai", items: ["Veido masažai", "Kobido masažai"] },
    { number: "04", title: "Manikiūras ir pedikiūras", items: ["Higieninis manikiūras", "Lakavimas", "Nago tvirtinimas", "Pedikiūro paslaugos"] },
    { number: "05", title: "Soliariumai", items: ["Naujos kartos soliariumai"] },
    { number: "06", title: "Kosmetologės paslaugos", items: ["Deimantinė dermabrazija", "Veido valymas"] },
    { number: "07", title: "Kirpėjos paslaugos", items: ["Moterų, vyrų ir vaikų kirpimas", "Plaukų dažymas", "Plaukų priauginimas"] },
    { number: "08", title: "Auskarų vėrimas", items: ["Į ausį", "Į lūpą", "Į antakį", "Į bambą ir liežuvį"] }
]

export default function Services() {
    return (
        <section id="services" className="flex items-center min-h-screen w-full overflow-hidden px-6 lg:px-[8%] py-24 scroll-mt-15 bg-deep-red">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-16 max-w-3xl">
                    <h2 className="uppercase mb-6 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-soft-yellow">
                        Paslaugos
                    </h2>
                    <p className="font-secondary text-xl font-medium leading-relaxed text-pure-white/90">
                        Atraskite viską, ko reikia jūsų grožiui ir gerai pašsavijai vienoje vietoje. Dėl tikslių kainų ir laisvų laikų tiesiog parašykite arba paskambinkite mums.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service, index) => (
                        <article
                            key={service.title}
                            className={`group relative flex flex-col justify-between p-8 border-2 border-pure-white rounded-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#FFF] ${index % 2 === 0 ? "bg-pure-white text-deep-red" : "bg-soft-yellow text-deep-red"
                                }`}
                        >
                            <div>
                                <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b-2 border-deep-red/20">
                                    <span className="font-secondary text-3xl font-black opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                                        {service.number}
                                    </span>
                                    <div className="h-3 w-3 rounded-sm bg-deep-red group-hover:scale-150 transition-transform duration-300" />
                                </div>
                                <h3 className="uppercase mb-6 font-primary text-2xl font-bold leading-tight">
                                    {service.title}
                                </h3>
                                <ul className="space-y-3 font-secondary text-base font-medium">
                                    {service.items.map((item) => (
                                        <li key={item} className="flex items-center gap-3">
                                            <span className="h-1.5 w-1.5 rounded-sm bg-deep-red" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}