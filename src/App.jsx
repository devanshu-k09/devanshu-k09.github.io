import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0A0A0A] pt-3 sm:pt-4">
      <Navbar />
      <Hero />
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 md:space-y-24 md:px-12 md:py-24">
        <About />
        <Projects />
        <Credentials />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
