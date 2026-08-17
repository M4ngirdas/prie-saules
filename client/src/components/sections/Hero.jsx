import texts from "../../data/texts.json"
import building from "../../assets/images/building.jpg"
import nails from "../../assets/images/nails.jpg"

export default function Hero() {
    return (
        <section className="min-h-screen w-full overflow-hidden px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto h-full">
                <div className="flex flex-col justify-center w-full lg:w-[41.666667%]">
                    <h1 className="uppercase mb-6 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-deep-red">
                        Atraskite <br /> savo tikrajį <br /> grožį pas mus
                    </h1>
                    <p className="mb-8 max-w-md font-secondary text-lg sm:text-xl font-medium text-deep-red/80">
                        {texts.hero_desc}
                    </p>
                    <nav className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
                        <a
                            href="#services"
                            className="flex items-center justify-center px-10 py-4 font-secondary text-lg font-bold uppercase tracking-widest text-center border-2 shadow-xl transition-all duration-300 rounded-sm bg-deep-red border-deep-red text-pure-white hover:bg-pure-white hover:text-deep-red"
                        >
                            Paslaugos
                        </a>
                        <a
                            href="#contact"
                            className="flex items-center justify-center px-10 py-4 font-secondary text-lg font-bold uppercase tracking-widest text-center border-2 transition-all duration-300 rounded-sm bg-transparent border-deep-red text-deep-red hover:bg-deep-red hover:text-pure-white"
                        >
                            Kontaktai
                        </a>
                    </nav>
                </div>

                <div className="relative w-full lg:w-[58.333333%] h-[700px] flex items-center justify-center">
                    <div className="relative w-full max-w-2xl h-full flex items-center justify-center">
                        <figure className="absolute w-72 h-96 rounded-sm overflow-hidden shadow-2xl z-30 -translate-x-20 -translate-y-12 -rotate-6 transition-all duration-500 hover:rotate-0 hover:scale-105 border-4 border-pure-white">
                            <img src={building} alt="Salono atmosfera" className="w-full h-full object-cover" />
                        </figure>

                        <figure className="absolute w-72 h-96 rounded-sm overflow-hidden shadow-2xl z-20 translate-x-24 -translate-y-16 rotate-8 transition-all duration-500 hover:rotate-0 hover:scale-105 border-4 border-pure-white">
                            <img src={nails} alt="Manikiūras" className="w-full h-full object-cover" />
                        </figure>

                        <figure className="absolute w-72 h-96 rounded-sm overflow-hidden shadow-2xl z-10 -translate-x-40 translate-y-16 -rotate-12 transition-all duration-500 hover:rotate-0 hover:scale-105 border-4 border-pure-white">
                            <img src={building} alt="Styling paslaugos" className="w-full h-full object-cover" />
                        </figure>

                        <figure className="absolute w-72 h-96 rounded-sm overflow-hidden shadow-2xl z-20 translate-x-36 translate-y-12 rotate-6 transition-all duration-500 hover:rotate-0 hover:scale-105 border-4 border-pure-white">
                            <img src={nails} alt="Plaukų dažymas" className="w-full h-full object-cover" />
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    )
}