import priesaules from "../../assets/videos/priesaules.mp4"

export default function Video() {
    return (
        <section className="bg-soft-yellow px-5 py-16 sm:px-8 md:py-20">
            <div className="mx-auto max-w-7xl rounded-sm border-2 border-deep-red bg-pure-white p-4 shadow-[10px_10px_0_0_#B51311] sm:p-7 md:p-10">
                <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="eyebrow text-deep-red/60">Mūsų aplinka</p>
                        <h2 className="mt-3 font-primary text-3xl font-bold leading-none text-deep-red sm:text-4xl">Pažvelkite iš arčiau</h2>
                    </div>
                    <p className="max-w-sm font-secondary text-sm leading-6 text-deep-red/70 sm:text-right">Rami erdvė, kurioje malonu sustoti ir pasirūpinti savimi.</p>
                </div>
                <video src={priesaules} autoPlay loop muted playsInline className="aspect-video w-full rounded-sm object-cover" aria-label="Grožio centro Prie Saulės vaizdai" />
            </div>
        </section>
    )
}