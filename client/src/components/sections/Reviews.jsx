import { motion } from "framer-motion"

import texts from "../../data/texts.json"
import profile1 from "../../assets/images/profile_1.png"
import profile2 from "../../assets/images/profile_2.png"
import profile3 from "../../assets/images/profile_3.png"

export default function Reviews() {

    const avatars = {
        profile1,
        profile2,
        profile3
    }

    return (
        <section id="atsiliepimai" className="flex items-center min-h-screen w-full overflow-hidden px-4 sm:px-6 lg:px-[8%] py-12 sm:py-20 md:py-28 lg:py-32 scroll-mt-24 sm:scroll-mt-20 md:scroll-mt-16 lg:scroll-mt-15">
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
                            Atsiliepimai
                        </motion.h2>
                    </div>
                    <div className="overflow-hidden">
                        <motion.p
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                            className="font-secondary text-xl font-medium leading-relaxed text-deep-red"
                        >
                            {texts.reviews_desc}
                        </motion.p>
                    </div>
                </div>

                <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch mb-8 sm:mb-14 md:mb-18 lg:mb-20">
                    {texts.reviews.map((review, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.15 }}
                            className="flex flex-col justify-between min-h-[380px] p-6 sm:p-8 border-2 rounded-sm border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[12px_12px_0_0_#B51311]"
                        >
                            <div className="flex flex-col justify-between h-full">
                                <div>
                                    <div className="flex items-center gap-3 mb-4 sm:mb-6 pb-4 border-b-2 border-deep-red/20">
                                        <img
                                            src={avatars[review.avatar]}
                                            alt={review.author}
                                            className="w-12 h-12 object-cover shrink-0"
                                        />
                                        <div className="flex flex-col">
                                            <span className="font-secondary text-base font-bold uppercase tracking-wider text-deep-red">
                                                {review.author}
                                            </span>
                                            <div className="flex gap-1 mt-0.5 text-deep-red">
                                                {[...Array(review.rating)].map((_, i) => (
                                                    <span key={i} className="text-base font-bold leading-none">★</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="font-secondary text-base sm:text-lg font-medium leading-relaxed italic">
                                        "{review.quote}"
                                    </p>
                                </div>
                                <div className="font-primary text-4xl font-bold leading-none mt-4 text-deep-red/20">
                                    “
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="flex justify-center w-full"
                >
                    <a
                        href="https://www.google.com/maps/place/Prie+saules,+grozio+centras/@55.9297546,23.3099465,17z/data=!4m8!3m7!1s0x46e5e31d2465e253:0xea7d7c7ed570cd43!8m2!3d55.9297516!4d23.3125214!9m1!1b1!16s%2Fg%2F1tvt90nb?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 rounded-sm transition-all duration-300 border-deep-red bg-deep-red text-pure-white hover:bg-pure-white hover:text-deep-red hover:shadow-[8px_8px_0_0_#B51311]"
                    >
                        Palikti atsiliepimą
                    </a>
                </motion.div>
            </div>
        </section>
    )
}