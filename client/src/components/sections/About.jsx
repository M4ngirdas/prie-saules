import { motion } from "framer-motion"
import { LuCheckCheck, LuHeart, LuAward } from "react-icons/lu"

import texts from "../../data/texts.json"

export default function About() {
    const icons = [LuCheckCheck, LuHeart, LuAward]

    return (
        <section id="apie" className="flex items-center min-h-screen w-full overflow-hidden px-4 sm:px-6 lg:px-[8%] py-12 sm:py-20 md:py-28 lg:py-32 scroll-mt-24 sm:scroll-mt-20 md:scroll-mt-16 lg:scroll-mt-15">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-8 sm:mb-14 md:mb-18 lg:mb-20 max-w-3xl">
                    <div className="overflow-hidden">
                        <motion.h2
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="uppercase mb-3 sm:mb-5 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-deep-red"
                        >
                            Apie mus
                        </motion.h2>
                    </div>
                    <div className="overflow-hidden">
                        <motion.p
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                            className="font-secondary text-lg sm:text-xl font-medium leading-relaxed text-deep-red/90"
                        >
                            {texts.about_desc}
                        </motion.p>
                    </div>
                </div>

                <div className="grid gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 items-stretch mb-8 sm:mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="relative overflow-hidden min-h-[280px] sm:min-h-[380px] lg:col-span-7 border-2 rounded-sm border-deep-red bg-pure-white shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311]"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1080&auto=format&fit=crop"
                            alt="Moteris besimėgaujanti grožio procedūromis"
                            className="select-none w-full h-full object-cover min-h-[280px] sm:min-h-[380px]"
                        />
                    </motion.div>

                    <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:col-span-5">
                        {texts.about_cards.map((item, index) => {
                            const IconComponent = icons[index]
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                                    className="flex flex-col justify-between flex-1 p-5 sm:p-8 border-2 rounded-sm border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311]"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                                            <div className="p-2 sm:p-2.5 shrink-0 border-2 rounded-sm bg-soft-yellow border-deep-red">
                                                {IconComponent ? <IconComponent className="text-lg sm:text-xl text-deep-red" /> : null}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="uppercase mb-2 sm:mb-3 font-primary text-xl sm:text-2xl font-bold leading-tight">
                                                {item.title}
                                            </h3>
                                            <p className="font-secondary text-xs sm:text-sm font-semibold leading-relaxed text-deep-red/60">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}