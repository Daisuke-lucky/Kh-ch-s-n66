import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Rooms from "@/components/rooms"
import Services from "@/components/services"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Chatbot from "@/components/chatbot"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Services />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  )
}
