import About from "@/components/About";
import CounterUp from "@/components/Counterup";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Service from "@/components/Service";
import ClientFeedback from "@/components/ClientFeedback";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";

const page = () => {
  return (
    <div>

      
        <Navbar />
        <Hero />
        <Service />
        <CounterUp />
        <About />
        <Projects />
        <ClientFeedback />
        <Pricing />
        <Contact />
        <Divider />
        <Footer />



    </div>
  )
}

export default page