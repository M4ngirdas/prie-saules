import texts from "../data/texts.json"
import info from "../data/info.json"
import logo from "../assets/images/logo.png"

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="w-full overflow-hidden bg-deep-red px-4 sm:px-6 lg:px-[8%] py-12 sm:py-16 text-pure-white">
            <div className="flex w-full flex-col justify-center max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-8 sm:gap-10 border-b-2 border-pure-white/20 pb-10 sm:pb-12">
                    <div>
                        <img
                            src={logo}
                            alt="Prie Saulės"
                            className="h-24 sm:h-32 w-auto mb-3 sm:mb-4 object-contain"
                        />
                        <p className="max-w-sm font-secondary text-base font-medium leading-relaxed text-pure-white/80">
                            {texts.hero_desc}
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-3 sm:mb-4 font-primary text-xl sm:text-2xl font-bold uppercase text-soft-yellow">
                            Kontaktai
                        </h3>
                        <ul className="space-y-2 font-secondary text-base font-medium text-pure-white/80">
                            <li>{info.address.street}, {info.address.city}</li>
                            <li>
                                <a
                                    href={`tel:${info.phone_number}`}
                                    className="transition-colors duration-300 hover:text-soft-yellow"
                                >
                                    {info.phone_number}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${info.email}`}
                                    className="transition-colors duration-300 hover:text-soft-yellow break-all"
                                >
                                    {info.email}
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                        <h3 className="mb-3 sm:mb-4 font-primary text-xl sm:text-2xl font-bold uppercase text-soft-yellow">
                            Nuorodos
                        </h3>
                        <div className="flex flex-wrap gap-3 sm:gap-4">
                            <a
                                href={info.facebook_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 border-pure-white bg-pure-white text-deep-red rounded-sm transition-all duration-300 hover:bg-deep-red hover:text-pure-white hover:shadow-[8px_8px_0_0_#FFFFFF]"
                            >
                                Facebook
                            </a>
                            <a
                                href={info.dovanusala_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 border-pure-white bg-pure-white text-deep-red rounded-sm transition-all duration-300 hover:bg-deep-red hover:text-pure-white hover:shadow-[8px_8px_0_0_#FFFFFF]"
                            >
                                Gera Dovana
                            </a>
                        </div>
                    </div>
                </div>

                <p className="pt-6 sm:pt-8 text-center font-secondary text-xs sm:text-sm font-medium text-pure-white/60">
                    © {currentYear} {texts.copyright}
                </p>
            </div>
        </footer>
    )
}