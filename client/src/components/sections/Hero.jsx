import { motion } from "framer-motion"

import texts from "../../data/texts.json"
import hero1 from "../../assets/images/hero_1.jpg"
import hero2 from "../../assets/images/hero_2.jpg"
import hero3 from "../../assets/images/hero_3.jpg"

export default function Hero() {
    return (
        <section id="pradzia" className="flex items-center justify-center min-h-screen w-full overflow-hidden px-6 lg:px-8 py-45 bg-soft-yellow">
            <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto gap-12 lg:gap-8 my-auto">
                <motion.div
                    className="flex flex-col justify-center items-start w-full lg:w-[45%] text-left"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h1 className="uppercase mb-6 font-primary text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[105%] text-deep-red">
                        Atraskite <br /> savo tikrajį <br /> grožį pas mus
                    </h1>

                    <p className="mb-8 max-w-md font-secondary text-base sm:text-lg lg:text-xl font-medium text-deep-red/80">
                        {texts.hero_desc}
                    </p>

                    <nav className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
                        <a
                            href="#services"
                            className="inline-flex items-center justify-center px-8 py-3 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 rounded-sm transition-all duration-300 border-deep-red bg-deep-red text-pure-white hover:bg-pure-white hover:text-deep-red hover:shadow-[8px_8px_0_0_#B51311]"
                        >
                            Paslaugos
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-3 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 rounded-sm transition-all duration-300 border-deep-red bg-transparent text-deep-red hover:bg-pure-white hover:text-deep-red hover:shadow-[8px_8px_0_0_#B51311]"
                        >
                            Kontaktai
                        </a>
                    </nav>
                </motion.div>

                <div className="flex justify-center lg:justify-end w-full lg:w-[55%]">
                    <div className="relative w-full max-w-lg sm:max-w-2xl h-[450px] sm:h-[560px] lg:h-[640px] select-none">
                        <motion.div
                            className="absolute top-1/2 left-1/2 z-0 h-[340px] w-[340px] sm:h-[450px] sm:w-[450px] lg:h-[520px] lg:w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-deep-red/25"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        />

                        <div className="absolute left-1/2 top-1/2 z-0 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl bg-deep-red/10" />

                        <motion.figure
                            className="absolute right-[6%] top-[2%] z-20 h-[260px] sm:h-[340px] lg:h-[410px] w-[56%] overflow-hidden rounded-sm border-4 border-deep-red bg-pure-white shadow-[12px_12px_0_0_#B51311] sm:shadow-[18px_18px_0_0_#B51311]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, rotate: 6 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                        >
                            <img
                                src={hero1}
                                alt="Salono atmosfera"
                                className="h-full w-full object-cover pointer-events-none select-none"
                                draggable="false"
                            />
                        </motion.figure>

                        <motion.figure
                            className="absolute left-[2%] top-[22%] z-30 h-[210px] sm:h-[280px] lg:h-[330px] w-[46%] overflow-hidden rounded-sm border-4 border-deep-red bg-pure-white shadow-[10px_10px_0_0_#B51311] sm:shadow-[14px_14px_0_0_#B51311]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, rotate: -8 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                        >
                            <img
                                src={hero2}
                                alt="Manikiūras"
                                className="h-full w-full object-cover pointer-events-none select-none"
                                draggable="false"
                            />
                        </motion.figure>

                        <motion.figure
                            className="absolute bottom-[4%] right-[14%] z-40 h-[190px] sm:h-[250px] lg:h-[300px] w-[52%] overflow-hidden rounded-sm border-4 border-deep-red bg-pure-white shadow-[10px_10px_0_0_#B51311] sm:shadow-[14px_14px_0_0_#B51311]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0, rotate: 2 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                        >
                            <img
                                src={hero3}
                                alt="Styling paslaugos"
                                className="h-full w-full object-cover pointer-events-none select-none"
                                draggable="false"
                            />
                        </motion.figure>
                    </div>
                </div>
            </div>
        </section>
    )
}