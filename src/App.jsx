import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { flavors } from "./data";
import IceCream from "./components/IceCream";
import { Ingredient } from "./components/Ingredients";
import Logo from "./components/Logo";

const AUTOPLAY_MS = 6500;
const ease = [0.22, 1, 0.36, 1];

export default function App() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const flavor = flavors[index];

  const go = useCallback((next) => {
    setIndex((cur) => {
      const target = (next + flavors.length) % flavors.length;
      setDir(target > cur || (cur === flavors.length - 1 && target === 0) ? 1 : -1);
      return target;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const [c1, c2, c3] = flavor.bg;

  return (
    <motion.main
      className="hero"
      animate={{ background: `radial-gradient(circle at 72% 45%, ${c1} 0%, ${c2} 48%, ${c3} 100%)` }}
      transition={{ duration: 0.9, ease }}
      style={{ "--accent": flavor.accent, "--deep": c3, "--mid": c2 }}
    >
      <div className="grain" aria-hidden="true" />

      <header className="nav">
        <Logo />
        <nav className={menuOpen ? "links open" : "links"}>
          <a href="#">Sabores</a>
          <a href="#">Heladerías</a>
          <a href="#">Delivery</a>
          <a href="#">Nosotros</a>
        </nav>
        <div className="nav-right">
          <a className="btn-pill" href="#">Pedí ahora</a>
          <button className="burger" aria-label="Abrir menú" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={flavor.key + "-word"}
          className="bg-word"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.8, ease }}
          aria-hidden="true"
        >
          {flavor.word}
        </motion.div>
      </AnimatePresence>

      <section className="stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="copy">
          <AnimatePresence mode="wait">
            <motion.div
              key={flavor.key}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ show: { transition: { staggerChildren: 0.07 } }, exit: { transition: { staggerChildren: 0.03 } } }}
            >
              {[
                <p className="eyebrow" key="e">
                  <span>{String(index + 1).padStart(2, "0")}</span> / {String(flavors.length).padStart(2, "0")} · Edición de temporada
                </p>,
                <h1 key="h">{flavor.name}</h1>,
                <p className="tagline" key="t">{flavor.tagline}</p>,
                <p className="desc" key="d">{flavor.description}</p>,
                <ul className="badges" key="b">
                  {flavor.badges.map((b) => <li key={b}>{b}</li>)}
                </ul>,
                <div className="cta" key="c">
                  <a className="btn-main" href="#">Pedir este sabor <span>{flavor.price}</span></a>
                  <a className="btn-ghost" href="#">Ver ingredientes</a>
                </div>,
              ].map((el, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
                    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
                    exit: { opacity: 0, y: -18, filter: "blur(4px)", transition: { duration: 0.3 } },
                  }}
                >
                  {el}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="visual">
          <div className="halo" aria-hidden="true" />
          <AnimatePresence mode="popLayout" custom={dir}>
            <motion.div
              key={flavor.key + "-floats"}
              className="floats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {flavor.floating.map((f, i) => (
                <motion.div
                  key={i}
                  className="float"
                  style={{ left: `${f.x}%`, top: `${f.y}%`, width: f.size, height: f.size, filter: f.blur ? `blur(${f.blur}px)` : undefined }}
                  initial={{ scale: 0.2, rotate: f.rot - 90, opacity: 0 }}
                  animate={{
                    scale: 1,
                    rotate: [f.rot, f.rot + 8, f.rot],
                    y: [0, -14, 0],
                    opacity: 1,
                  }}
                  transition={{
                    scale: { duration: 0.9, delay: 0.15 + i * 0.06, ease },
                    opacity: { duration: 0.5, delay: 0.15 + i * 0.06 },
                    rotate: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
                    y: { duration: 3.5 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <Ingredient type={f.type} color={f.color} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="popLayout" custom={dir}>
            <motion.div
              key={flavor.key + "-product"}
              className="product"
              custom={dir}
              variants={{
                enter: (d) => ({ x: d * 260, y: 80, rotate: d * 25, opacity: 0, scale: 0.8 }),
                center: { x: 0, y: 0, rotate: -6, opacity: 1, scale: 1 },
                leave: (d) => ({ x: d * -260, y: 120, rotate: d * -30, opacity: 0, scale: 0.75 }),
              }}
              initial="enter"
              animate="center"
              exit="leave"
              transition={{ duration: 0.9, ease }}
            >
              <motion.div
                className="bob"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <IceCream flavor={flavor} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="shadow" aria-hidden="true" />
        </div>
      </section>

      <footer className="dock">
        <div className="arrows">
          <button aria-label="Sabor anterior" onClick={() => go(index - 1)}>←</button>
          <button aria-label="Sabor siguiente" onClick={() => go(index + 1)}>→</button>
        </div>
        <ul className="picker">
          {flavors.map((f, i) => (
            <li key={f.key}>
              <button className={i === index ? "active" : ""} onClick={() => go(i)} aria-label={f.name}>
                <span className="dot" style={{ background: `linear-gradient(135deg, ${f.product.scoops[1][1]}, ${f.product.scoops[0][2]})` }} />
                <span className="pname">{f.name}</span>
                {i === index && (
                  <span className="bar">
                    <span key={index + (paused ? "p" : "r")} className={paused ? "fill paused" : "fill"} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </motion.main>
  );
}
