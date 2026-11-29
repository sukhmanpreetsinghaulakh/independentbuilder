import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Contact from '@/components/Contact';

export default function Home() {
  return <main><Navbar /><Hero /><Projects /><About /><Services /><Process /><Contact /><footer className="footer"><span>© {new Date().getFullYear()} Sukhman Aulakh </span><span>Independent by nature. Curious by default.</span><a href="#top">Back to top ↑</a></footer></main>;
}
