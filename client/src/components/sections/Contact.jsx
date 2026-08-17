import { LuMapPin, LuPhone, LuMail, LuClock, LuArrowUpRight } from "react-icons/lu"
import info from "../../data/info.json"

export default function Contact() {
    const hours = Object.values(info.working_hours)

    return (
        <section id="contact" className="flex items-center min-h-screen w-full overflow-hidden px-6 lg:px-[8%] py-32 scroll-mt-15 bg-soft-yellow">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-20 max-w-3xl">
                    <h2 className="uppercase mb-6 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-deep-red">
                        Kontaktai
                    </h2>
                    <p className="font-secondary text-xl font-medium leading-relaxed text-deep-red/90">
                        Turite klausimų ar norite užsiregistruoti? Susisiekite telefonu, el. paštu arba tiesiog užsukite pas mus.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-12">
                    <div className="p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                <LuMapPin className="text-2xl text-deep-red" />
                            </div>
                            <a
                                href="https://www.google.com/maps/place/Prie+saules,+grozio+centras/@55.9297546,23.3099465,17z"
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
                            <p className="font-secondary text-xl font-bold leading-snug">
                                {`${info.address.street}, ${info.address.city}`}
                            </p>
                        </div>
                    </div>

                    <div className="p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                <LuPhone className="text-2xl text-deep-red" />
                            </div>
                            <a
                                href={`tel:${info.phone_number.replace(/\s+/g, "")}`}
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
                                href={`tel:${info.phone_number.replace(/\s+/g, "")}`}
                                className="font-secondary text-xl font-bold hover:underline block"
                            >
                                {info.phone_number}
                            </a>
                        </div>
                    </div>

                    <div className="p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between sm:col-span-2 lg:col-span-1 transition-transform hover:-translate-y-1 duration-200">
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
                    </div>
                </div>

                <div className="grid gap-12 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 p-8 sm:p-10 border-2 border-deep-red bg-pure-white text-deep-red shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3.5 mb-8 pb-5 border-b-2 border-deep-red/20">
                                <LuClock className="text-3xl text-deep-red" />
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
                    </div>

                    <div className="lg:col-span-7 min-h-[500px] border-2 border-deep-red bg-pure-white shadow-[12px_12px_0_0_#B51311] rounded-sm overflow-hidden">
                        <iframe
                            title="Grožio centro Prie Saulės žemėlapis"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2222.385387469792!2d23.30994647690184!3d55.92975457314545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e5e31d2465e253%3A0xea7d7c7ed570cd43!2sPrie%20saules%2C%20grozio%20centras!5e0!3m2!1sen!2slt!4v1701234567890!5m2!1sen!2slt"
                            className="w-full h-full min-h-[500px]"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}