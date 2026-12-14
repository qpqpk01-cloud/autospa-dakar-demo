import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Header } from "./components/Header";
import { Menu } from "./components/Menu";
import { Hero } from "./components/Hero";
import { Compare } from "./components/Compare";
import { Calculator } from "./components/Calculator";
import { Lounge } from "./components/Lounge";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";
import { Dock } from "./components/Dock";

export function App() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page">
        <a className="skip" href="#content">
          К содержанию
        </a>
        <Header open={open} onOpen={() => setOpen(true)} />
        <AnimatePresence>
          {open ? <Menu onClose={close} /> : null}
        </AnimatePresence>
        <main id="content">
          <Hero />
          <Compare />
          <Calculator />
          <Lounge />
          <Contacts />
        </main>
        <Footer />
        <Dock />
        <div className="spine" aria-hidden="true" />
      </div>
    </MotionConfig>
  );
}
