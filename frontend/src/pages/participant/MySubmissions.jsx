import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock3, Globe2, Github, Trophy } from "lucide-react";
import { getProjects, getTeam } from "../../services/participantService";
import { getLeaderboard } from "../../services/judgeService";

function SubmissionScroll({ project, rank }) {
  const [isOpen, setIsOpen] = useState(false);
  const team = getTeam();
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : String(project.technologies || "").split(",").map((item) => item.trim()).filter(Boolean);
  const submitted = project.submittedAt || project.createdAt;

  return (
    <div className={`submission-scroll-entry ${isOpen ? "is-open" : ""}`}>
      {!isOpen && (
        <button className="sealed-project-scroll" type="button" onClick={() => setIsOpen(true)} aria-expanded="false" aria-label={`Open scroll for ${project.title}`}>
          <span className="scroll-roller-cap" aria-hidden="true" />
          <span className="sealed-scroll-mark" aria-hidden="true">巻</span>
          <span className="sealed-scroll-copy"><small>{project.category || "PROJECT SCROLL"}</small><strong>{project.title || "Untitled project"}</strong></span>
          <span className="sealed-scroll-status"><Clock3 size={14} /> {project.status || "Submitted"}</span>
          <span className="sealed-scroll-open">Unfurl <ArrowUpRight size={16} /></span>
          <span className="scroll-roller-cap" aria-hidden="true" />
        </button>
      )}

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.article
            className="submission-card opened-submission-scroll"
            initial={{ clipPath: "inset(0 50% 0 50%)", opacity: 0, scaleX: 0.92 }}
            animate={{ clipPath: "inset(0 0% 0 0%)", opacity: 1, scaleX: 1 }}
            exit={{ clipPath: "inset(0 50% 0 50%)", opacity: 0, scaleX: 0.92 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="submission-card-top">
              <div className="submission-seal" aria-hidden="true">忍</div>
              <span className="status-pill"><Clock3 size={14} /> {project.status || "Submitted"}</span>
            </div>
            <div className="submission-detail-top"><div className="section-kicker">{project.category || "PROJECT CATEGORY"}</div><span className="submission-japanese-mark" aria-hidden="true">影</span></div>
            <h2>{project.title || "Untitled project"}</h2>
            <p className="submission-description">{project.description || "No project description has been added yet."}</p>
            <div className="submission-meta">
              <span><small>CLAN</small>{project.teamName || team?.name || "Your team"}</span>
              {submitted && <time dateTime={submitted}><small>SEALED ON</small>{new Date(submitted).toLocaleDateString()}</time>}
            </div>
            {technologies.length > 0 && <div className="submission-detail-group"><div className="submission-field-label">TOOLS OF THE TRADE</div><div className="technology-list">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>}
            {(project.github || project.demo) && <div className="submission-detail-group"><div className="submission-field-label">TRAILS TO THE CREATION</div><div className="submission-links">
              {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source repository <ArrowUpRight size={13} /></a>}
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><Globe2 size={15} /> Live demonstration <ArrowUpRight size={13} /></a>}
            </div></div>}
            <div className="team-standing"><Trophy size={18} /><div><small>LEADERBOARD STANDING</small><strong>{rank ? `#${rank} · ${project.teamName || team?.name || "Your team"}` : "Awaiting evaluation"}</strong></div></div>
            <button type="button" className="scroll-rollup" onClick={() => setIsOpen(false)}>Close this record</button>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MySubmissions() {
  const projects = getProjects();
  const leaderboard = useMemo(() => getLeaderboard(), []);
  const ranks = new Map(leaderboard.map((project, index) => [String(project.id), index + 1]));

  return (
    <div className="participant-page submissions-page">
      <div className="page-heading"><div><div className="section-kicker">YOUR RECORD OF CREATION</div><h1>My <span>Submissions.</span></h1><p>Keep track of your projects and their progress.</p></div></div>
      {projects.length ? <div className="submission-list">{projects.map((project) => <SubmissionScroll key={project.id} project={project} rank={ranks.get(String(project.id))} />)}</div> : (
        <div className="empty-state"><h2>Your first record begins here</h2><p>Submit your team’s creation and it will be kept here.</p></div>
      )}
    </div>
  );
}
