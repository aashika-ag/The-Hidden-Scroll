
import { motion } from "framer-motion";
import { ScrollText, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ScrollCard({
  project,
  to,
  status = "Pending",
  description,
  actionLabel = "Open scroll",
  onClick,
}) {
  const reviewed = status.toLowerCase() === "reviewed" ||
    status.toLowerCase() === "approved";

  const content = (
    <>
      <div className="scroll-card-top">
        <div className="scroll-card-icon"><ScrollText size={22} /></div>
        <span className={`scroll-card-status ${reviewed ? "completed" : ""}`}>
          {reviewed ? <CheckCircle2 size={13} /> : <Clock size={13} />}
          {status}
        </span>
      </div>

      <div className="scroll-card-kicker">
        {project?.category || "PROJECT SUBMISSION"}
      </div>

      <h3>{project?.title || "Untitled Scroll"}</h3>

      <p>
        {description || project?.description || "No description provided."}
      </p>

      <div className="scroll-card-meta">
        <span>{project?.teamName || "Unnamed Clan"}</span>
        <span>{project?.technologies?.length || 0} technologies</span>
      </div>

      <div className="scroll-card-action">
        {actionLabel} <ArrowUpRight size={16} />
      </div>
    </>
  );

  return (
    <motion.article
      className="scroll-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
    >
      {to ? (
        <Link to={to} className="scroll-card-link">
          {content}
        </Link>
      ) : (
        <button
          type="button"
          className="scroll-card-button"
          onClick={onClick}
        >
          {content}
        </button>
      )}

      <style>{`
        .scroll-card {
          position: relative;
          background: #f8f0e2;
          border: 1px solid #dfcdb2;
          box-shadow: 0 5px 18px rgba(63, 42, 25, .06);
          overflow: hidden;
        }
        .scroll-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background: #941f2b;
        }
        .scroll-card-link, .scroll-card-button {
          display: block;
          width: 100%;
          height: 100%;
          padding: 24px;
          color: inherit;
          text-align: left;
          text-decoration: none;
          background: transparent;
          border: 0;
          cursor: pointer;
          font: inherit;
        }
        .scroll-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 22px;
        }
        .scroll-card-icon {
          color: #941f2b;
          background: #efdfd0;
          padding: 11px;
        }
        .scroll-card-status {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #946b3e;
          font-size: 11px;
        }
        .scroll-card-status.completed { color: #52744c; }
        .scroll-card-kicker {
          color: #98785f;
          font-size: 9px;
          letter-spacing: 2px;
        }
        .scroll-card h3 {
          margin: 10px 0;
          color: #3b2923;
          font: 500 22px Georgia, serif;
        }
        .scroll-card p {
          min-height: 48px;
          color: #806e60;
          font-size: 13px;
          line-height: 1.7;
        }
        .scroll-card-meta {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          padding: 14px 0;
          margin-top: 10px;
          border-top: 1px solid #e5d5bf;
          color: #927d6a;
          font-size: 10px;
        }
        .scroll-card-action {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #941f2b;
          font-size: 12px;
          letter-spacing: .5px;
        }
      `}</style>
    </motion.article>
  );
}
