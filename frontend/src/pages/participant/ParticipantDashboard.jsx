import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FilePlus2,
  ScrollText,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getParticipantStats, getTeam } from "../../services/participantService";

const journeys = [
  {
    to: "/participant/team",
    label: "01 / Assemble",
    title: "Your clan",
    description: "Gather your teammates and shape your team profile.",
    action: "Manage team",
    icon: Users,
    glyph: "組",
  },
  {
    to: "/participant/submit",
    label: "02 / Create",
    title: "Write your scroll",
    description: "Tell your story, share the build, and seal your submission.",
    action: "Start a submission",
    icon: FilePlus2,
    glyph: "巻",
  },
  {
    to: "/participant/submissions",
    label: "03 / Discover",
    title: "Follow your journey",
    description: "Return to your scrolls and see their review progress.",
    action: "View submissions",
    icon: ScrollText,
    glyph: "道",
  },
];

export default function ParticipantDashboard() {
  const { user } = useAuth();
  const stats = getParticipantStats();
  const team = getTeam();
  const firstName = user?.name?.trim().split(/\s+/)[0] || "Shinobi";

  const statusCards = [
    { label: "Clan status", value: stats.hasTeam ? "Formed" : "Awaiting your team", note: stats.hasTeam ? team?.name : "Your first step", icon: Users },
    { label: "Your projects", value: stats.totalProjects, note: "Scrolls in your archive", icon: ScrollText },
    { label: "Submitted", value: stats.submittedProjects, note: "Sent to the review hall", icon: Trophy },
  ];

  return (
    <main className="participant-page participant-home">
      <motion.section
        className="dojo-hero"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dojo-hero-copy">
          <div className="dojo-overline"><span /> THE PARTICIPANT DOJO</div>
          <h1>Welcome back,<br /><em>{firstName}.</em></h1>
          <p>Your path is yours to shape. Bring your team together, turn an idea into a creation, and let your work speak for itself.</p>
          <Link to={team ? "/participant/submit" : "/participant/team"} className="dojo-primary-action">
            {team ? "Continue your story" : "Form your clan"}<ArrowUpRight size={17} />
          </Link>
          <div className="dojo-mantra"><Sparkles size={14} /> CREATE WITH PURPOSE <span>·</span> LEAVE YOUR MARK</div>
        </div>
      </motion.section>

      <section className="dojo-status" aria-label="Your participant overview">
        {statusCards.map(({ label, value, note, icon: Icon }, index) => (
          <motion.article
            className="dojo-stat"
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
          >
            <div className="dojo-stat-icon"><Icon size={18} /></div>
            <div className="dojo-stat-copy"><span>{label}</span><strong>{value}</strong><small>{note || "No team yet"}</small></div>
            <span className="dojo-stat-mark">{["組", "巻", "序"][index]}</span>
          </motion.article>
        ))}
      </section>

      <section className="dojo-path">
        <div className="dojo-section-heading">
          <div><span className="dojo-overline">THE WAY FORWARD</span><h2>Choose your next path</h2></div>
          <span className="brush-divider" aria-hidden="true">✳ ──── ✳</span>
        </div>
        <div className="dojo-path-grid">
          {journeys.map(({ to, label, title, description, action, icon: Icon, glyph }, index) => (
            <motion.article
              className="dojo-path-card"
              key={to}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-35px" }}
              transition={{ delay: index * 0.09, duration: 0.55 }}
            >
              <span className="path-card-index">{label}</span>
              <div className="path-card-symbol"><Icon size={19} /><span>{glyph}</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to={to}>{action}<ArrowUpRight size={16} /></Link>
              <span className="path-card-watermark" aria-hidden="true">{glyph}</span>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
