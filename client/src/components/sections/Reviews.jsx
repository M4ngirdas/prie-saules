import profile1 from "../../assets/images/profile_1.png"
import profile2 from "../../assets/images/profile_2.png"
import profile3 from "../../assets/images/profile_3.png"

export default function Reviews() {

    const reviewsData = [
        {
            quote: "Turėjau veido valymo procedūrą šiame salone. Meistrė buvo labai mandagi ir maloni, papasakojo viską išsamiai apie tai,kokias procedūras atliks. Aplinka labai jauki ir rami. Esu labai patenkinta! Rekomenduoju!",
            author: "Greta K.",
            rating: 5,
            avatar: profile1
        },
        {
            quote: "Vakar turėjau nuostabų viso kūno masažą su specialistė Raminta! Labai senai taip nebuvau atsipalaidavusi! Viskas buvo labai puiku tiek bendravimas tiek aptarnavimas!! Ačiū labai! Būtinai apsilankysiu dar!",
            author: "Rolanda K.",
            rating: 5,
            avatar: profile2
        },
        {
            quote: "Labai malonus aptarnavimas. Personalas labai kvalifikuotas ir įsiklauso į klientų pageidavimus.",
            author: "Leopoldas J.",
            rating: 5,
            avatar: profile3
        }
    ]

    return (
        <section id="reviews" className="flex items-center min-h-screen w-full overflow-hidden px-6 lg:px-[8%] py-24 scroll-mt-15">
            <div className="flex flex-col justify-center w-full max-w-7xl mx-auto">
                <div className="mb-16 max-w-3xl">
                    <h2 className="uppercase mb-6 font-primary text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-deep-red">
                        Atsiliepimai
                    </h2>
                    <p className="font-secondary text-xl font-medium leading-relaxed text-deep-red">
                        Geriausias įvertinimas mums ir jūsų šypsenos. Štai ką apie mus sako klientai.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
                    {reviewsData.map((review, index) => (
                        <article
                            key={index}
                            className="relative flex flex-col justify-between p-8 border-2 border-deep-red bg-pure-white text-deep-red rounded-sm -translate-y-2 shadow-[12px_12px_0_0_#B51311]"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-deep-red/20">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={review.avatar}
                                            alt={review.author}
                                            className="w-10 h-10"
                                        />
                                        <div className="font-secondary text-base font-bold uppercase tracking-wider text-deep-red">
                                            {review.author}
                                        </div>
                                    </div>
                                    <div className="flex gap-1 text-deep-red">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <span key={i} className="text-lg font-bold">★</span>
                                        ))}
                                    </div>
                                </div>
                                <p className="font-secondary text-lg font-medium leading-relaxed italic mb-8">
                                    "{review.quote}"
                                </p>
                            </div>
                            <div className="font-primary text-4xl font-bold leading-none text-deep-red/20">
                                “
                            </div>
                        </article>
                    ))}
                </div>

                <div className="flex justify-center w-full">
                    <a
                        href="https://www.google.com/maps/place/Prie+saules,+grozio+centras/@55.9297546,23.3099465,17z/data=!4m8!3m7!1s0x46e5e31d2465e253:0xea7d7c7ed570cd43!8m2!3d55.9297516!4d23.3125214!9m1!1b1!16s%2Fg%2F1tvt90nb?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center px-8 py-3 font-secondary text-base font-bold uppercase tracking-widest text-center border-2 border-deep-red bg-deep-red text-pure-white rounded-sm transition-all duration-300 hover:bg-pure-white hover:text-deep-red hover:shadow-[8px_8px_0_0_#B51311]"
                    >
                        Palikti atsiliepimą
                    </a>
                </div>
            </div>
        </section>
    )
}