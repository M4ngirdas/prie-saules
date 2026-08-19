import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

import texts from "../../data/texts.json"
import priesaules from "../../assets/videos/priesaules.mp4"

export default function Video() {
    const videoRef = useRef(null)

    useEffect(() => {
        const videoElement = videoRef.current
        if (!videoElement) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    entry.isIntersecting
                        ? videoElement.play().catch(() => { })
                        : videoElement.pause()
                })
            },
            { threshold: 0.25 }
        )

        observer.observe(videoElement)

        return () => {
            observer.disconnect()
        }
    }, [])

    return (
        <section className="flex items-center justify-center min-h-screen w-full overflow-hidden px-6 lg:px-8 py-40 bg-soft-yellow">
            <motion.div
                className="mx-auto max-w-7xl rounded-sm border-2 p-4 sm:p-6 md:p-8 border-deep-red bg-pure-white shadow-[6px_6px_0_0_#B51311] sm:shadow-[8px_8px_0_0_#B51311] md:shadow-[10px_10px_0_0_#B51311]"
                initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <div className="flex flex-col gap-2 mb-4 sm:mb-6">
                    <motion.h2
                        className="font-primary text-2xl font-bold uppercase sm:text-3xl md:text-4xl text-deep-red"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        Pažvelkite iš arčiau
                    </motion.h2>
                    <motion.p
                        className="max-w-xl font-secondary text-sm font-medium leading-relaxed sm:text-base text-deep-red/80"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                    >
                        {texts.video_desc}
                    </motion.p>
                </div>
                <motion.div
                    className="max-h-[65vh] w-full overflow-hidden rounded-sm border-2 border-deep-red"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeInOut" }}
                >
                    <video
                        ref={videoRef}
                        src={priesaules}
                        loop
                        muted
                        playsInline
                        className="aspect-[21/9] w-full rounded-sm object-cover"
                        aria-label="Grožio centro Prie Saulės vaizdai"
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}