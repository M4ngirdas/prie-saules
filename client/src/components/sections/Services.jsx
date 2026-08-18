import { motion } from "framer-motion"
import { LuExternalLink } from "react-icons/lu"

import texts from "../../data/texts.json"
import servicesData from "../../data/services.json"

export default function Services() {

    const { services } = servicesData

    return (
        <section id="paslaugos" className="flex items-center min-h-screen w-full overflow-hidden px-4 sm:px-6 lg:px-[8%] py-12 sm:py-20 md:py-28 lg:py-32 scroll-mt-24 sm:scroll-mt-20 md:scroll-mt-16 lg:scroll-mt-15 bg-deep-red">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-8 sm:mb-14 md:mb-18 lg:mb-20 max-w-3xl">
                    <div className="overflow-hidden">
                        <motion.h2
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="uppercase mb-3 sm:mb-5 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-soft-yellow"
                        >
                            Paslaugos
                        </motion.h2>
                    </div>
                    <div className="overflow-hidden">
                        <motion.p
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                            className="font-secondary text-xl font-medium leading-relaxed text-pure-white/90"
                        >
                            {texts.services_desc}
                        </motion.p>
                    </div>
                </div>

                <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
                    {services.map((service, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
                            className="min-h-[280px] sm:min-h-[380px] p-5 sm:p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#FFF5B8] sm:shadow-[8px_8px_0_0_#FFF5B8] md:shadow-[12px_12px_0_0_#FFF5B8] rounded-sm flex flex-col justify-between"
                        >
                            <div className="flex flex-col flex-grow">
                                <h3 className="uppercase mb-2 sm:mb-3 font-primary text-xl sm:text-2xl font-bold leading-tight">
                                    {service.title}
                                </h3>
                                <p className="font-secondary text-xs sm:text-sm text-deep-red/60 mb-4 sm:mb-6 font-semibold">
                                    Trukmė: {service.duration}
                                </p>
                            </div>

                            <div className="mt-auto">
                                <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
                                    <span className="font-secondary text-2xl sm:text-3xl font-extrabold text-deep-red">
                                        {service.price}
                                    </span>
                                    {service.originalPrice && (
                                        <span className="font-secondary text-sm sm:text-base text-deep-red/50 line-through">
                                            {service.originalPrice}
                                        </span>
                                    )}
                                </div>
                                <a
                                    href={service.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full px-6 sm:px-8 py-2.5 sm:py-3 font-secondary text-sm sm:text-base font-bold uppercase tracking-widest text-center border-2 border-deep-red bg-deep-red text-pure-white rounded-sm transition-all duration-300 hover:bg-pure-white hover:text-deep-red hover:shadow-[8px_8px_0_0_#B51311]"
                                >
                                    Užsisakyti <LuExternalLink className="text-base sm:text-lg" />
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}