import Header from "./components/Header.jsx"
import Hero from "./components/sections/Hero.jsx"
import Video from "./components/sections/Video.jsx"
import About from "./components/sections/About.jsx"
import Services from "./components/sections/Services.jsx"
import Reviews from "./components/sections/Reviews.jsx"
import Contact from "./components/sections/Contact.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Video />
                <About />
                <Services />
                <Reviews />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
