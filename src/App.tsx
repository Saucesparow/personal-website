import { useScrollReveal } from './hooks/useScrollReveal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About, Clients, Contact, Footer, Proof, Work } from './components/Sections';

export function App() {
  useScrollReveal();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Clients />
        <Work />
        <About />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
