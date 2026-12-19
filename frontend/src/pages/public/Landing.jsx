import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import "./Landing.css";
import "../../styles/HiddenScrollzLanding.css";

const steps = [
  ["01", "Form a team", "Bring your collaborators together and choose your clan name."],
  ["02", "Write the scroll", "Describe the problem, your solution, and the tools behind it."],
  ["03", "Seal your work", "Share your repository, demo, and supporting files."],
  ["04", "Enter the review chamber", "Judges score each project and share thoughtful feedback."],
];

const judging = [
  ["Assignment", "Admins assign submitted projects to judges for review."],
  ["Review", "Judges explore the project, repository, demo, and supporting material."],
  ["Evaluation", "Judges score the published criteria and leave constructive feedback."],
  ["Results", "Completed evaluations contribute to the final leaderboard."],
];

function Seal({ size = 58 }) {
  return <span className="landing-seal" style={{ width: size, height: size }} aria-hidden="true"><span>巻</span></span>;
}

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function ScrollSteps({ open, onToggle }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`big-scroll ${open ? "is-open" : ""}`}>
      <button type="button" className="roller roller-btn" aria-expanded={open} aria-controls="scroll-body" onClick={onToggle}>
        <span className="sr-only">{open ? "Close the scroll" : "Open the scroll"}</span>
      </button>
      <motion.div id="scroll-body" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={reduceMotion ? { duration: 0 } : { height: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.3 } }} style={{ overflow: "hidden" }}>
        <div className="paper">
          <div className="paper-kicker">THE PATH OF A SCROLL</div>
          <h2>Four steps, one story</h2>
          <p className="paper-intro">Everything your team needs to move from a first idea to a fully reviewed submission.</p>
          <div className="steps">
            {steps.map(([number, title, description]) => <article className="step" key={number}><b>{number}</b><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </motion.div>
      <button type="button" className="roller roller-btn" tabIndex={-1} aria-hidden="true" onClick={onToggle} />
      <p className="scroll-hint">{open ? "Click the scroll to close it" : "Click the scroll to open it"}</p>
    </div>
  );
}

export default function Landing() {
  const [scrollOpen, setScrollOpen] = useState(false);
  return (
    <main className="scrollz-landing">
      <Navbar />
      <section className="hero" id="home">
        <div className="hero-embers" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <motion.div className="hero-moon" aria-hidden="true" animate={{ y: [0, 12, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="hero-kanji" aria-hidden="true">巻</motion.div>
        <motion.div className="container hero-content" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } } }}>
          <motion.div className="hero-seal" variants={{ hidden: { scale: 2.5, opacity: 0, rotate: -20 }, visible: { scale: 1, opacity: 1, rotate: -4 } }} transition={{ type: "spring", stiffness: 260, damping: 16 }}><Seal size={64} /></motion.div>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 36, filter: "blur(8px)" }, visible: { opacity: 1, y: 0, filter: "blur(0)" } }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>The <em>Hidden</em> Scroll</motion.h1>
          <motion.p className="hero-lead" variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>Where every project becomes a scroll worth opening. Bring your team, share what you created, and step into the review chamber.</motion.p>
          <motion.div className="hero-cta" variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}>
            <Link to="/register" className="scrollz-button scrollz-button-primary">Begin your journey <ArrowRight size={17} /></Link>
            <Link to="/login" className="scrollz-button scrollz-button-ghost">Enter the realm</Link>
          </motion.div>
        </motion.div>
        <div className="scroll-cue" aria-hidden="true" />
      </section>

      <section className="section scrollz-container" id="story">
        <Reveal className="section-head"><div className="eyebrow">The path of a scroll</div><h2>From first draft to final seal</h2><p>Open the scroll to see the journey your project takes through the hall.</p></Reveal>
        <ScrollSteps open={scrollOpen} onToggle={() => setScrollOpen((value) => !value)} />
      </section>

      <section className="section scrollz-container scrollz-judging" id="how-it-works">
        <Reveal className="section-head"><div className="eyebrow">How judging works</div><h2>Fair by design</h2><p>Clear assignments, thoughtful reviews, and transparent results.</p></Reveal>
        <div className="timeline">{judging.map(([title, description], index) => <Reveal className="tl-item" key={title} delay={index * 0.06}><span className="timeline-step">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></Reveal>)}</div>
      </section>

      <section className="landing-cta scrollz-cta">
        <Reveal className="cta-inner"><Seal size={48} /><span className="eyebrow">Your next chapter starts here</span><h2>Your scroll is waiting to be written.</h2><p>Take the first step. Let your ideas leave a mark.</p><Link to="/register" className="scrollz-button scrollz-button-light">Join the journey <ArrowRight size={17} /></Link></Reveal>
        <span className="cta-kanji" aria-hidden="true">巻</span>
      </section>
      <Footer />
    </main>
  );
}
