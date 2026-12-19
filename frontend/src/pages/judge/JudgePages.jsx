
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ClipboardCheck,
  Clock3,
  FileText,
  Trophy,
  Star,
  ArrowRight,
  Search,
  CheckCircle2,
  Send,
  Eye,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getProjects } from "../../services/participantService";
import {
  getJudgeAssignments,
  getEvaluations,
  getEvaluationByProject,
  saveEvaluation,
  getJudgeStats,
  getLeaderboard,
  getJudgePreviewProjects,
} from "../../services/judgeService";

import evaluationCriteria from "../../data/evaluationCriteria";
import "../../styles/Participant.css";
import "./Judge.css";

// HELPERS

const getStatus = (status) => {
  const value = (status || "SUBMITTED").toUpperCase();

  if (value === "APPROVED") return "Approved";
  if (value === "REJECTED") return "Rejected";
  if (value === "UNDER_REVIEW") return "Under review";

  return "Pending";
};

const getProjectDate = (project) => {
  if (!project?.submittedAt) return "Date unavailable";
  return new Date(project.submittedAt).toLocaleDateString();
};

const getScore = (evaluation) => {
  if (!evaluation) return 0;

  if (typeof evaluation.averageScore === "number") {
    return evaluation.averageScore;
  }

  if (typeof evaluation.totalScore === "number") {
    return evaluation.totalScore;
  }

  if (typeof evaluation.score === "number") {
    return evaluation.score;
  }

  if (evaluation.scores) {
    return Object.values(evaluation.scores).reduce(
      (total, score) => total + Number(score || 0),
      0
    );
  }

  return 0;
};

const getAssignedProjects = (judgeId) => {
  const assignments = getJudgeAssignments(judgeId) || [];
  const projects = [...getProjects(), ...(String(judgeId) === "preview-judge" ? getJudgePreviewProjects() : [])];

  return assignments
    .map((assignment) => {
      const projectId =
        typeof assignment === "string"
          ? assignment
          : assignment.projectId || assignment.submissionId;

      return projects.find(
        (project) => String(project.id) === String(projectId)
      );
    })
    .filter(Boolean);
};

function PageHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="page-heading">
      <div>
        <div className="section-kicker">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="heading-decoration">
        <Icon size={30} />
      </div>
    </div>
  );
}

function AssignmentScrollCard({ project }) {
  return (
    <Link className="judge-mini-scroll" to={`/judge/review/${project.id}`} aria-label={`Review ${project.title}`}>
      <span className="judge-scroll-endcap" aria-hidden="true" />
      <span className="judge-scroll-seal" aria-hidden="true">忍</span>
      <span className="judge-mini-scroll-copy"><small>{project.category || "PROJECT SUBMISSION"}{project.isPreview ? " · LOCAL PREVIEW" : ""}</small><strong>{project.title || "Untitled project"}</strong><span>{project.teamName || "Team not specified"} <i /> {getStatus(project.status)}</span></span>
      <span className="judge-mini-scroll-action">Review <ArrowRight size={15} /></span>
      <span className="judge-scroll-endcap judge-scroll-endcap-end" aria-hidden="true" />
    </Link>
  );
}

// JUDGE DASHBOARD

export function JudgeDashboard() {
  const { user } = useAuth();

  const assignedProjects = getAssignedProjects(user?.id);
  const evaluations = getEvaluations(user?.id) || [];
  const stats = getJudgeStats(user?.id) || {};

  const pendingCount = assignedProjects.filter(
    (project) => !getEvaluationByProject(project.id, user?.id)
  ).length;

  return (
    <div className="participant-page judge-chamber-page">
      <section className="judge-chamber-banner">
        <div className="judge-chamber-copy">
          <div className="judge-chamber-kicker"><span /> THE REVIEW CHAMBER</div>
          <h1>Welcome, <em>{user?.name?.split(" ")[0] || "Judge"}.</em></h1>
          <p>Enter the quiet of the chamber. Each assigned scroll carries a team’s effort, craft, and idea. Review with care.</p>
        </div>
      </section>

      <div className="participant-stats">
        <article className="stat-card">
          <div className="stat-icon">
            <FileText size={21} />
          </div>
          <span>Assigned scrolls</span>
          <strong>{assignedProjects.length}</strong>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <Clock3 size={21} />
          </div>
          <span>Pending reviews</span>
          <strong>{pendingCount}</strong>
        </article>

        <article className="stat-card">
          <div className="stat-icon">
            <ClipboardCheck size={21} />
          </div>
          <span>Evaluations completed</span>
          <strong>
            {evaluations.length || stats.completedEvaluations || 0}
          </strong>
        </article>
      </div>

      <section className="participant-section judge-queue-section">
        <div className="section-title-row">
          <div>
            <div className="section-kicker">YOUR ASSIGNMENTS</div>
            <h2>Scrolls awaiting your review</h2>
          </div>

          <Link to="/judge/assignments">
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {assignedProjects.length === 0 ? (
          <div className="judge-request-empty">
            <div><div className="section-kicker">INCOMING REVIEW REQUESTS</div><h2>The chamber is ready.</h2><p>No scrolls have been assigned to you yet. New review requests will appear here when the organizer assigns a submission.</p></div>
          </div>
        ) : (
          <div className="judge-scroll-stack">
            {assignedProjects.slice(0, 3).map((project) => <AssignmentScrollCard key={project.id} project={project} />)}
          </div>
        )}
      </section>
    </div>
  );
}

// ASSIGNED PROJECTS

export function JudgeAssignments() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const assignedProjects = getAssignedProjects(user?.id);

  const filteredProjects = assignedProjects.filter((project) =>
    `${project.title || ""} ${project.teamName || ""} ${
      project.category || ""
    }`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="participant-page">
      <PageHeading
        eyebrow="YOUR REVIEW QUEUE"
        title={
          <>
            Assigned <span>Scrolls.</span>
          </>
        }
        description="Explore the projects assigned to you for evaluation."
        icon={ClipboardCheck}
      />

      <div className="judge-search">
        <Search size={18} />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects or teams..."
        />
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <ClipboardCheck size={42} />
          <h2>No assigned scrolls found.</h2>
          <p>
            Try another search or check back when assignments are available.
          </p>
        </div>
      ) : (
        <div className="judge-scroll-stack">
          {filteredProjects.map((project) => (
            <AssignmentScrollCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

// REVIEW SUBMISSION

export function JudgeReview() {
  const { projectId: id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const project = [...getProjects(), ...(String(user?.id) === "preview-judge" ? getJudgePreviewProjects() : [])].find(
    (item) => String(item.id) === String(id)
  );

  const existingEvaluation = getEvaluationByProject(id, user?.id);

  const [scores, setScores] = useState(
    existingEvaluation?.scores ||
      Object.fromEntries(
        evaluationCriteria.map((criterion) => [criterion.id, 0])
      )
  );

  const [feedback, setFeedback] = useState(
    existingEvaluation?.feedback || ""
  );

  const [verdict, setVerdict] = useState(
    existingEvaluation?.verdict || "PENDING"
  );

  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const totalScore = useMemo(
    () =>
      evaluationCriteria.reduce(
        (total, criterion) =>
          total + (Number(scores[criterion.id] || 0) / criterion.maxScore) * criterion.weight,
        0
      ),
    [scores]
  );

  const maximumScore = evaluationCriteria.reduce((sum, criterion) => sum + criterion.weight, 0);

  if (!project) {
    return (
      <div className="participant-page">
        <div className="empty-state">
          <ClipboardCheck size={42} />
          <h2>Scroll not found.</h2>
          <Link to="/judge/assignments">
            Return to assignments
          </Link>
        </div>
      </div>
    );
  }

  const handleScoreChange = (criterionId, value) => {
    setScores((previous) => ({
      ...previous,
      [criterionId]: Number(value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!feedback.trim()) {
      setMessage("Please provide feedback before submitting.");
      return;
    }

    try {
      setSaving(true);

      const evaluation = {
        id: existingEvaluation?.id || `evaluation-${Date.now()}`,
        projectId: project.id,
        projectTitle: project.title,
        judgeId: user?.id,
        judgeName: user?.name,
        scores,
        totalScore,
        feedback: feedback.trim(),
        verdict,
        evaluatedAt: new Date().toISOString(),
      };

      saveEvaluation(evaluation);
      navigate("/judge/evaluations");
    } catch (error) {
      console.error("Evaluation save failed:", error);
      setMessage("Unable to save evaluation. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="participant-page">
      <PageHeading
        eyebrow="THE REVIEW CHAMBER"
        title={
          <>
            Evaluate the <span>Scroll.</span>
          </>
        }
        description="Study the submission and record your evaluation."
        icon={ClipboardCheck}
      />

      <div className="judge-review-layout">
      <div className="judge-review-project">
        <div className="section-kicker">
          {project.category || "PROJECT SUBMISSION"}
        </div>

        <h2>{project.title}</h2>
        <p>{project.description}</p>

        <div className="submission-meta">
          <span>Team: {project.teamName || "Not specified"}</span>
          <span>{getProjectDate(project)}</span>
        </div>

        <div className="technology-list">
          {(project.technologies || []).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="submission-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub repository <ArrowRight size={14} />
            </a>
          )}

          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live demo <ArrowRight size={14} />
            </a>
          )}
        </div>
      </div>

      <form
        className="portal-form judge-evaluation-form"
        onSubmit={handleSubmit}
      >
        <div className="form-heading">
          <Star size={22} />
          <div>
            <h2>Evaluation criteria</h2>
            <p>Score each category from 0 to 10. Each category contributes according to its weighting.</p>
          </div>
        </div>

        {evaluationCriteria.map((criterion) => (
          <div className="judge-criterion" key={criterion.id}>
            <div className="judge-criterion-heading">
              <div>
                <strong>{criterion.name} <span className="criterion-weight">{criterion.weight}%</span></strong>
                <p>{criterion.description}</p>
              </div>

              <strong className="criterion-score">
                {scores[criterion.id] || 0}/{criterion.maxScore}
              </strong>
            </div>

            <input
              type="range"
              min="0"
              max={criterion.maxScore}
              step="1"
              value={scores[criterion.id] || 0}
              style={{ "--fill": `${((scores[criterion.id] || 0) / criterion.maxScore) * 100}%` }}
              onChange={(event) =>
                handleScoreChange(criterion.id, event.target.value)
              }
            />
          </div>
        ))}

        <div className="judge-total-score">
          <span>Weighted total</span>
          <strong>
            {totalScore.toFixed(1)}/{maximumScore}
          </strong>
        </div>

        <label htmlFor="verdict">Verdict</label>

        <select
          id="verdict"
          value={verdict}
          onChange={(event) => setVerdict(event.target.value)}
        >
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>

        <label htmlFor="feedback">Judge feedback *</label>

        <textarea
          id="feedback"
          rows="5"
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Share constructive feedback about this project..."
          required
        />

        {message && (
          <div className="form-message" role="alert">
            {message}
          </div>
        )}

        <button
          className="portal-primary-button"
          type="submit"
          disabled={saving}
        >
          <Send size={17} />
          {saving ? "Saving evaluation..." : "Save evaluation"}
        </button>
      </form>
      </div>
    </div>
  );
}

// COMPLETED EVALUATIONS

export function JudgeEvaluations() {
  const { user } = useAuth();

  const evaluations = getEvaluations(user?.id) || [];
  const projects = getProjects();

  const myEvaluations = evaluations.map((evaluation) => ({
    ...evaluation,
    project:
      projects.find(
        (project) =>
          String(project.id) === String(evaluation.projectId)
      ) || null,
  }));

  return (
    <div className="participant-page">
      <PageHeading
        eyebrow="YOUR JUDGING RECORD"
        title={
          <>
            My <span>Evaluations.</span>
          </>
        }
        description="Review the evaluations you have completed."
        icon={ClipboardCheck}
      />

      {myEvaluations.length === 0 ? (
        <div className="empty-state">
          <ClipboardCheck size={42} />
          <h2>No evaluations completed yet.</h2>
          <p>Your submitted evaluations will appear here.</p>
          <Link to="/judge/assignments">
            Explore assigned scrolls
          </Link>
        </div>
      ) : (
        <div className="submission-list">
          {myEvaluations.map((evaluation) => (
            <article className="submission-card" key={evaluation.id}>
              <div className="submission-card-top">
                <div className="submission-icon">
                  <CheckCircle2 size={23} />
                </div>

                <span className="status-pill">
                  {getStatus(evaluation.verdict)}
                </span>
              </div>

              <h2>
                {evaluation.projectTitle || evaluation.project?.title}
              </h2>

              <div className="judge-total-score">
                <span>Score awarded</span>
                <strong>{getScore(evaluation)}</strong>
              </div>

              <p>{evaluation.feedback}</p>

              <div className="submission-meta">
                <span>
                  {evaluation.evaluatedAt
                    ? new Date(evaluation.evaluatedAt).toLocaleDateString()
                    : "Date unavailable"}
                </span>
              </div>

              {evaluation.project && (
                <Link
                  to={`/judge/review/${evaluation.project.id}`}
                  className="portal-primary-button"
                >
                  <Eye size={16} />
                  View evaluation
                </Link>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

// LEADERBOARD

export function JudgeLeaderboard() {
  const leaderboard = getLeaderboard() || [];

  return (
    <div className="participant-page">
      <PageHeading
        eyebrow="THE HALL OF ACHIEVEMENT"
        title={
          <>
            Project <span>Leaderboard.</span>
          </>
        }
        description="Explore project scores and evaluation standings."
        icon={Trophy}
      />

      {leaderboard.length === 0 ? (
        <div className="empty-state">
          <Trophy size={42} />
          <h2>The leaderboard is waiting.</h2>
          <p>
            Rankings will appear after projects have been evaluated.
          </p>
        </div>
      ) : (
        <div className="leaderboard-list">
          {leaderboard.map((entry, index) => (
            <article
              className="leaderboard-card"
              key={entry.id || index}
            >
              <div className="leaderboard-rank">
                {index + 1}
              </div>

              <div className="leaderboard-project">
                <h3>{entry.title}</h3>
                <p>{entry.teamName || "Team not specified"}</p>
              </div>

              <div className="leaderboard-score">
                <Star size={16} />
                <strong>{getScore(entry)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
