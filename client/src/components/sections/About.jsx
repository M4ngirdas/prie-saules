import { LuSparkles, LuHeart, LuAward } from "react-icons/lu"

export default function About() {
    const features = [
        {
            icon: LuSparkles,
            title: "Patirtis ir Kokybė",
            description: "Aukščiausios kokybės paslaugos ir profesionalios priemonės jūsų grožiui."
        },
        {
            icon: LuHeart,
            title: "Dėmesys Klientui",
            description: "Individualus požiūris į kiekvieno kliento poreikius ir norus."
        },
        {
            icon: LuAward,
            title: "Kvalifikuoti Meistrai",
            description: "Nuolatos tobulėjanti komanda, pasiruošusi išpildyti jūsų lūkesčius."
        }
    ]

    return (
        <section id="about" className="flex items-center min-h-screen w-full overflow-hidden px-6 lg:px-[8%] py-32 scroll-mt-15 bg-soft-yellow">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-20 max-w-3xl">
                    <h2 className="uppercase mb-6 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-deep-red">
                        Apie mus
                    </h2>
                    <p className="font-secondary text-xl font-medium leading-relaxed text-deep-red/90">
                        Kiekviena diena yra gera proga pasirūpinti savimi ir paeksperimentuoti su savo įvaizdžiu. Padedame jums jaustis užtikrintai, pabrėžti tai, kas geriausia, ir tiesiog atsipalaiduoti jaukaus vizito metu.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-12 items-stretch mb-12">
                    <div className="lg:col-span-7 relative border-2 border-deep-red bg-pure-white shadow-[12px_12px_0_0_#B51311] rounded-sm overflow-hidden min-h-[400px]">
                        <img
                            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1080&auto=format&fit=crop"
                            alt="Moteris besimėgaujanti grožio procedūromis"
                            className="w-full h-full object-cover min-h-[400px]"
                        />
                        <div className="absolute bottom-6 left-6 right-6 p-6 border-2 border-deep-red bg-pure-white text-deep-red shadow-[6px_6px_0_0_#B51311] rounded-sm">
                            <p className="font-secondary text-sm sm:text-base font-bold uppercase tracking-wider">
                                Kuriame grožį nuo 2017 m. gegužės 10 d.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                        {features.map((item, index) => {
                            const Icon = item.icon
                            return (
                                <div
                                    key={index}
                                    className="p-8 border-2 border-deep-red bg-pure-white text-deep-red shadow-[12px_12px_0_0_#B51311] rounded-sm flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3.5 bg-soft-yellow border-2 border-deep-red rounded-sm">
                                            <Icon className="text-2xl text-deep-red" />
                                        </div>
                                        <h3 className="font-primary text-2xl font-bold uppercase tracking-tight">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="font-secondary text-base font-medium leading-relaxed text-deep-red/80">
                                        {item.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}