import { motion } from "framer-motion"
import { LuMapPin, LuPhone, LuMail, LuClock, LuArrowUpRight } from "react-icons/lu"

import texts from "../../data/texts.json"
import info from "../../data/info.json"

export default function Contact() {
    const hours = Object.entries(info.working_hours)

    return (
        <section id="kontaktai" className="flex items-center min-h-screen w-full overflow-hidden px-4 sm:px-6 lg:px-[8%] py-12 sm:py-20 md:py-28 lg:py-32 scroll-mt-24 sm:scroll-mt-20 md:scroll-mt-16 lg:scroll-mt-15">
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
                            Kontaktai
                        </motion.h2>
                    </div>
                    <div className="overflow-hidden">
                        <motion.p
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                            className="font-secondary text-xl font-medium leading-relaxed text-deep-red/90"
                        >
                            {texts.contact_desc}
                        </motion.p>
                    </div>
                </div>

                <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-8 sm:mb-14 md:mb-18 lg:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="p-6 sm:p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                <LuMapPin className="text-2xl text-deep-red" />
                            </div>
                            <a
                                href="https://www.google.com/maps/place/Prie+saules,+grozio+centras/@55.9297516,23.3125214,17z/data=!3m1!4b1!4m6!3m5!1s0x46e5e31d2465e253:0xea7d7c7ed570cd43!8m2!3d55.9297516!4d23.3125214!16s%2Fg%2F1tvt90nb?hl=lt&entry=ttu&g_ep=EgoyMDI2MDgxNi4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Atidaryti žemėlapyje"
                                className="p-2 text-deep-red hover:bg-soft-yellow/50 border border-transparent hover:border-deep-red rounded-sm transition-all"
                            >
                                <LuArrowUpRight className="text-2xl" />
                            </a>
                        </div>
                        <div>
                            <span className="text-xs uppercase tracking-widest font-bold text-deep-red/60 block mb-2">
                                Adresas
                            </span>
                            <p className="font-secondary text-xl font-bold">
                                {info.address.street}, {info.address.city}
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="p-6 sm:p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                <LuPhone className="text-2xl text-deep-red" />
                            </div>
                            <a
                                href={`tel:${info.phone_number}`}
                                className="p-2 text-deep-red hover:bg-soft-yellow/50 border border-transparent hover:border-deep-red rounded-sm transition-all"
                                aria-label="Skambinti"
                            >
                                <LuArrowUpRight className="text-2xl" />
                            </a>
                        </div>
                        <div>
                            <span className="text-xs uppercase tracking-widest font-bold text-deep-red/60 block mb-2">
                                Telefonas
                            </span>
                            <a
                                href={`tel:${info.phone_number}`}
                                className="font-secondary text-xl font-bold hover:underline block"
                            >
                                {info.phone_number}
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                        className="p-6 sm:p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between sm:col-span-2 lg:col-span-1"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                <LuMail className="text-2xl text-deep-red" />
                            </div>
                            <a
                                href={`mailto:${info.email}`}
                                className="p-2 text-deep-red hover:bg-soft-yellow/50 border border-transparent hover:border-deep-red rounded-sm transition-all"
                                aria-label="Rašyti laišką"
                            >
                                <LuArrowUpRight className="text-2xl" />
                            </a>
                        </div>
                        <div>
                            <span className="text-xs uppercase tracking-widest font-bold text-deep-red/60 block mb-2">
                                El. paštas
                            </span>
                            <a
                                href={`mailto:${info.email}`}
                                className="font-secondary text-xl font-bold hover:underline block break-all"
                            >
                                {info.email}
                            </a>
                        </div>
                    </motion.div>
                </div>

                <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-stretch">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.4 }}
                        className="lg:col-span-5 p-6 sm:p-8 md:p-10 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center gap-3.5 mb-8 pb-5 border-b-2 border-deep-red/20">
                                <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                    <LuClock className="text-2xl text-deep-red" />
                                </div>
                                <h3 className="uppercase font-primary text-3xl font-bold tracking-tight">
                                    Darbo laikas
                                </h3>
                            </div>
                            <ul className="space-y-4 font-secondary text-base font-medium">
                                {hours.map(([day, time]) => (
                                    <li key={day} className="flex justify-between items-center gap-4 border-b border-deep-red/10 pb-3">
                                        <span className="text-deep-red/80">{day}</span>
                                        <span className="font-bold text-deep-red">{time}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="mt-10 pt-5 border-t border-deep-red/10 font-secondary text-xs uppercase tracking-wider font-bold text-deep-red/60">
                            * Švenčių dienomis darbo laikas gali skirtis
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.5 }}
                        className="lg:col-span-7 min-h-[350px] sm:min-h-[450px] lg:min-h-[500px] border-2 border-deep-red bg-pure-white shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311] rounded-sm overflow-hidden"
                    >
                        <iframe
                            title="Grožio centro Prie Saulės žemėlapis"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2222.385387469792!2d23.30994647690184!3d55.92975457314545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e5e31d2465e253%3A0xea7d7c7ed570cd43!2sPrie%20saules%2C%20grozio%20centras!5e0!3m2!1slt!2slt!4v1701234567890!5m2!1slt!2slt"
                            className="w-full h-full min-h-[350px] sm:min-h-[450px] lg:min-h-[500px]"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}