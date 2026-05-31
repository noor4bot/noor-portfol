import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
// 👇 IMPORT ALL IMAGES
import curtains from "./assets/curtains.png";
import img44 from "./assets/44.png";
import rr from "./assets/rr.png";
import yy from "./assets/yy.png";
import ttty from "./assets/ttyt.png";
import tt from "./assets/tt.png";
import sayegh from "./assets/sayegh.png";
import printing from "./assets/printing.png";
import aa from "./assets/aa.png";
import prin from "./assets/prin.png";
import prr from "./assets/prr.jpg";
import gg from "./assets/gg.jpg";
import ttr from "./assets/ttr.png";
import ty from "./assets/ty.png";
import yyr from "./assets/yyr.png";

export default function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

 const projects = useMemo(() => [
  {
    title: "Curtains Chic Branding",
    category: "Branding",
    img: curtains,
    desc: "Luxury identity system",
  },
  {
    title: "Branding Project",
    category: "Branding",
    img: img44,
    desc: "Luxury identity system",
  },
  {
    title: "Advertising Concept",
    category: "Advertising",
    img: rr,
    desc: "Luxury identity system",
  },
  {
    title: "Advertising Concept",
    category: "Advertising",
    img: yy,
    desc: "Luxury identity system",
  },
  {
    title: "Advertising Concept",
    category: "Advertising",
    img: ttty,
    desc: "Luxury identity system",
  },
  {
    title: "Branding Project",
    category: "Branding",
    img: tt,
    desc: "Luxury identity system",
  },
  {
    title: "Supermarket Sayegh Branding",
    category: "Branding",
    img: sayegh,
    desc: "Luxury identity system",
  },
  {
    title: "NOX Packaging",
    category: "Packaging",
    img: printing,
    desc: "Dark luxury packaging",
  },
  {
    title: "NOX Packaging",
    category: "Packaging",
    img: aa,
    desc: "Dark luxury packaging",
  },
  {
    title: "NOX Packaging",
    category: "Packaging",
    img: prin,
    desc: "Dark luxury packaging",
  },
  {
    title: "NOX Packaging",
    category: "Packaging",
    img: prr,
    desc: "Dark luxury packaging",
  },
  {
    title: "NOX Packaging",
    category: "Packaging",
    img: gg,
    desc: "Dark luxury packaging",
  },
  {
    title: "AI Vision Concept",
    category: "AI Concepts",
    img: ttr,
    desc: "Futuristic AI branding",
  },
  {
    title: "AI Vision Concept",
    category: "AI Concepts",
    img: ty,
    desc: "Futuristic AI branding",
  },
  {
    title: "AI Vision Concept",
    category: "AI Concepts",
    img: yyr,
    desc: "Futuristic AI branding",
  },
], []);

  const filtered =
    filter === "All" ? projects : projects.filter(p => p.category === filter);

  useEffect(() => {
    document.title = "Noor Al Huda | Brand Identity Designer";
  }, []);

  return (
    <div
      className={dark ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}
      onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
    >

      {/* 🌌 LEGENDARY CURSOR SPOTLIGHT */}
      <div
        className="fixed w-[500px] h-[500px] pointer-events-none rounded-full blur-3xl opacity-40 z-0"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.7), transparent 70%)",
          left: mouse.x - 250,
          top: mouse.y - 250,
          position: "fixed",
          transition: "0.06s linear",
        }}
      />

      <div
        className="fixed w-[300px] h-[300px] pointer-events-none rounded-full blur-3xl opacity-30 z-0"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.6), transparent 70%)",
          left: mouse.x - 150,
          top: mouse.y - 150,
          position: "fixed",
          transition: "0.12s linear",
        }}
      />

      {/* 🖱️ CUSTOM CURSOR */}
      <div
        className="fixed w-3 h-3 bg-white rounded-full pointer-events-none z-[999]"
        style={{
          left: mouse.x,
          top: mouse.y,
          position: "fixed",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="fixed w-8 h-8 border border-white/40 rounded-full pointer-events-none z-[998]"
        style={{
          left: mouse.x,
          top: mouse.y,
          position: "fixed",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* NAV */}
      <nav className="flex justify-between items-center px-8 py-5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">
        <h1 className="font-bold tracking-widest">NOOR STUDIO</h1>

        <div className="flex gap-4 items-center text-sm">
          <a className="hover:text-purple-400 transition" href="#work">Work</a>
          <a className="hover:text-purple-400 transition" href="#about">About</a>
          <a className="hover:text-purple-400 transition" href="#contact">Contact</a>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 border rounded-full hover:scale-105 transition"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-32 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black"
        >
          Design Beyond <span className="text-purple-400">Reality</span>
        </motion.h1>

        <p className="mt-6 opacity-70">
  Brand Identity • Graphic Design • AI Concepts • Creative Direction
</p>
      </section>

      {/* FILTER */}
      <div className="flex justify-center gap-3 flex-wrap mb-10 relative z-10">
        {[
  "All",
  "Branding",
  "Packaging",
  "Advertising",
  "AI Concepts",
  "CNC & Laser cut",
].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className="px-4 py-2 border rounded-full hover:scale-110 hover:bg-purple-500/20 transition"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* WORK */}
      <section id="work" className="grid md:grid-cols-3 gap-6 px-8 pb-20 relative z-10">
        {filtered.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.06,
              rotate: 0.5,
              filter: "brightness(1.2)",
            }}
            onClick={() => setSelected(p)}
            className="relative cursor-pointer rounded-xl overflow-hidden border bg-white/5 group"
          >

            {/* IMAGE */}
            <img
              src={p.img}
              className="h-64 w-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* LIGHT SPOT */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"
              style={{
                background: "radial-gradient(circle at center, rgba(168,85,247,0.25), transparent 70%)"
              }}
            />

            {/* TEXT */}
            <div className="p-4 relative z-10">
              <p className="text-xs opacity-60">{p.category}</p>
              <h3 className="font-bold group-hover:text-purple-400 transition">
                {p.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ABOUT */}
      <section id="about" className="px-8 py-20 relative z-10">
  <h2 className="text-4xl font-bold mb-6">About Me</h2>

  <p className="opacity-70 max-w-3xl leading-8">
    I'm Noor, a Brand Identity and Graphic Designer passionate about
    creating bold visual identities and memorable brand experiences.
    My work focuses on branding, advertising design, AI-assisted creative
    concepts, and visual storytelling.
  </p>

  <p className="opacity-70 max-w-3xl leading-8 mt-4">
    I combine strategic thinking with modern design aesthetics to build
    brands that are visually striking, meaningful, and impactful across
    digital and print media.
  </p>

  <div className="flex flex-wrap gap-3 mt-8">
    {[
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Brand Identity",
      "Logo Design",
      "Packaging Design",
      "Typography",
      "Creative Direction",
      "AI Concepts",
      "Visual Design",
    ].map((skill) => (
      <span
        key={skill}
        className="px-4 py-2 border border-white/20 rounded-full text-sm"
      >
        {skill}
      </span>
    ))}
  </div>
</section>

      {/* CONTACT */}
      <section id="contact" className="px-8 pb-20 relative z-10">
        <div className="p-8 border rounded-xl bg-white/5 hover:scale-[1.02] transition">
          <h2 className="text-3xl font-bold mb-4">Available For Freelance & Full-Time Opportunities</h2>
          <p className="opacity-70 mb-6">
  Let's create a strong visual identity for your brand.
  I'm available for freelance projects, collaborations,
  and full-time design opportunities.
</p>
          <textarea
            className="w-full p-3 mb-4 bg-black/40 border rounded"
            placeholder="Tell us about your idea..."
          />

          <a
            href="https://wa.me/96171sssss"
            className="inline-block px-6 py-3 bg-green-500 text-black font-bold rounded-full hover:scale-105 transition"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-black border p-6 rounded-xl max-w-xl"
            >
              <img src={selected.img} className="rounded-xl mb-4" />
              <h2 className="text-2xl font-bold">{selected.title}</h2>
              <p className="opacity-70 mt-2">{selected.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="text-center py-10 opacity-60 border-t relative z-10">
        © 2026 Noor Al Huda — Brand Identity & Graphic Designer
      </footer>
    </div>
  );
}