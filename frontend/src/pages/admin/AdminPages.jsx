
import { useMemo, useState } from "react";
import {
  Users,
  ScrollText,
  ClipboardCheck,
  Trophy,
  ShieldCheck,
  Search,
  Trash2,
  Save,
  UserPlus,
  Star,
} from "lucide-react";

import {
  getAdminOverview,
  getAllUsers,
  updateUser,
  deleteUser,
  getAllSubmissions,
  updateSubmissionStatus,
  getAllAssignments,
  assignSubmission,
  getAllEvaluations,
  getCriteria,
  saveCriteria,
  getAdminResults,
} from "../../services/adminService";

import { getProjects } from "../../services/participantService";
import evaluationCriteria from "../../data/evaluationCriteria";
import "../../styles/Participant.css";
import "./Admin.css";

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString() : "Not available";

function Heading({ eyebrow, title, description, icon: Icon }) {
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

function Stat({ icon: Icon, label, value }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">
        <Icon size={21} />
      </div>
      <span>{label}</span>
      <strong>{value ?? 0}</strong>
    </article>
  );
}

function Empty({ title, description }) {
  return (
    <div className="empty-state">
      <ScrollText size={40} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

// ADMIN DASHBOARD

export function AdminDashboard() {
  const overview = getAdminOverview() || {};
  const users = getAllUsers() || [];
  const submissions = getAllSubmissions() || [];
  const evaluations = getAllEvaluations() || [];

  return (
    <div className="participant-page">
      <Heading
        eyebrow="THE CONTROL ROOM"
        title={<>Admin <span>Dashboard.</span></>}
        description="Monitor the hackathon, manage participants and oversee evaluations."
        icon={ShieldCheck}
      />

      <div className="participant-stats">
        <Stat
          icon={Users}
          label="Registered users"
          value={overview.totalUsers ?? users.length}
        />
        <Stat
          icon={ScrollText}
          label="Submissions"
          value={overview.totalSubmissions ?? submissions.length}
        />
        <Stat
          icon={ClipboardCheck}
          label="Evaluations"
          value={overview.totalEvaluations ?? evaluations.length}
        />
        <Stat
          icon={Trophy}
          label="Pending submissions"
          value={overview.pendingSubmissions ?? 0}
        />
      </div>

      <section className="participant-section">
        <div className="section-title-row">
          <div>
            <div className="section-kicker">EVENT OVERVIEW</div>
            <h2>Hackathon activity</h2>
          </div>
        </div>

        <div className="action-grid">
          <a href="/admin/users" className="action-card">
            <div className="action-card-icon">
              <Users size={23} />
            </div>
            <h3>Manage users</h3>
            <p>Review participant, judge and administrator accounts.</p>
          </a>

          <a href="/admin/submissions" className="action-card">
            <div className="action-card-icon">
              <ScrollText size={23} />
            </div>
            <h3>Review submissions</h3>
            <p>Monitor submitted projects and their statuses.</p>
          </a>

          <a href="/admin/assignments" className="action-card">
            <div className="action-card-icon">
              <ClipboardCheck size={23} />
            </div>
            <h3>Judge assignments</h3>
            <p>Assign project scrolls to judges.</p>
          </a>
        </div>
      </section>
    </div>
  );
}

// USERS

export function AdminUsers() {
  const [users, setUsers] = useState(() => getAllUsers() || []);
  const [search, setSearch] = useState("");

  const refresh = () => setUsers(getAllUsers() || []);

  const filtered = users.filter((user) =>
    `${user.name || ""} ${user.email || ""} ${user.role || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const changeRole = (id, role) => {
    updateUser(id, { role });
    refresh();
  };

  const removeUser = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    deleteUser(id);
    refresh();
  };

  return (
    <div className="participant-page">
      <Heading
        eyebrow="ACCOUNT MANAGEMENT"
        title={<>Manage <span>Users.</span></>}
        description="View and manage registered accounts and their roles."
        icon={Users}
      />

      <div className="judge-search">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, email or role..."
        />
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.role}
                    onChange={(event) =>
                      changeRole(user.id, event.target.value)
                    }
                  >
                    <option value="PARTICIPANT">Participant</option>
                    <option value="JUDGE">Judge</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </td>
                <td>
                  <button
                    className="admin-icon-button"
                    onClick={() => removeUser(user.id)}
                    title="Delete user"
                    type="button"
                  >
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <Empty
            title="No users found."
            description="Try another search."
          />
        )}
      </div>
    </div>
  );
}

// TEAMS

export function AdminTeams() {
  const [teams] = useState(() => {
    try {
      const team = JSON.parse(localStorage.getItem("hidden_scroll_team"));
      return team ? [team] : [];
    } catch {
      return [];
    }
  });

  return (
    <div className="participant-page">
      <Heading
        eyebrow="PARTICIPANT ORGANISATION"
        title={<>Registered <span>Teams.</span></>}
        description="View team profiles and registered members."
        icon={Users}
      />

      {teams.length === 0 ? (
        <Empty
          title="No teams registered yet."
          description="Teams will appear here after participants create their profiles."
        />
      ) : (
        <div className="submission-list">
          {teams.map((team) => (
            <article className="submission-card" key={team.id}>
              <div className="submission-icon">
                <Users size={23} />
              </div>

              <h2>{team.name}</h2>
              <p>{team.description || "No team introduction provided."}</p>

              <div className="section-kicker">TEAM MEMBERS</div>

              {(team.members || []).map((member, index) => (
                <div
                  className="submission-meta"
                  key={`${member.email || member.name}-${index}`}
                >
                  <span>{member.name}</span>
                  <span>{member.email}</span>
                </div>
              ))}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

// SUBMISSIONS

export function AdminSubmissions() {
  const [submissions, setSubmissions] = useState(
    () => getAllSubmissions() || []
  );
  const [search, setSearch] = useState("");

  const refresh = () => setSubmissions(getAllSubmissions() || []);

  const changeStatus = (id, status) => {
    updateSubmissionStatus(id, status);
    refresh();
  };

  const filtered = submissions.filter((project) =>
    `${project.title || ""} ${project.teamName || ""} ${project.category || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="participant-page">
      <Heading
        eyebrow="PROJECT MODERATION"
        title={<>All <span>Submissions.</span></>}
        description="Review projects and manage their submission status."
        icon={ScrollText}
      />

      <div className="judge-search">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects or teams..."
        />
      </div>

      {filtered.length === 0 ? (
        <Empty
          title="No submissions found."
          description="Submitted projects will appear here."
        />
      ) : (
        <div className="submission-list">
          {filtered.map((project) => (
            <article className="submission-card" key={project.id}>
              <div className="submission-card-top">
                <div className="submission-icon">
                  <ScrollText size={23} />
                </div>
                <span className="status-pill">
                  {project.status || "SUBMITTED"}
                </span>
              </div>

              <div className="section-kicker">
                {project.category || "PROJECT"}
              </div>

              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="submission-meta">
                <span>Team: {project.teamName || "Not specified"}</span>
                <span>{formatDate(project.submittedAt)}</span>
              </div>

              <div className="submission-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                )}
              </div>

              <label htmlFor={`status-${project.id}`}>
                Update status
              </label>

              <select
                id={`status-${project.id}`}
                value={project.status || "SUBMITTED"}
                onChange={(event) =>
                  changeStatus(project.id, event.target.value)
                }
              >
                <option value="SUBMITTED">Submitted</option>
                <option value="PENDING">Pending</option>
                <option value="UNDER_REVIEW">Under review</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

// JUDGE ASSIGNMENTS

export function AdminAssignments() {
  const [assignments, setAssignments] = useState(
    () => getAllAssignments() || []
  );
  const [judgeId, setJudgeId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [message, setMessage] = useState("");

  const users = getAllUsers() || [];
  const judges = users.filter((user) => user.role === "JUDGE");
  const projects = getProjects();

  const refresh = () => setAssignments(getAllAssignments() || []);

  const handleAssign = (event) => {
    event.preventDefault();
    setMessage("");

    if (!judgeId || !projectId) {
      setMessage("Select both a judge and a project.");
      return;
    }

    const alreadyAssigned = assignments.some(
      (item) =>
        String(item.judgeId) === String(judgeId) &&
        String(item.projectId || item.submissionId) === String(projectId)
    );

    if (alreadyAssigned) {
      setMessage("This project is already assigned to this judge.");
      return;
    }

    assignSubmission(projectId, judgeId);
    refresh();
    setProjectId("");
    setMessage("Project assigned successfully.");
  };

  const getJudgeName = (id) =>
    users.find((user) => String(user.id) === String(id))?.name ||
    "Unknown judge";

  const getProjectName = (id) =>
    projects.find((project) => String(project.id) === String(id))?.title ||
    "Unknown project";

  return (
    <div className="participant-page">
      <Heading
        eyebrow="REVIEW DISTRIBUTION"
        title={<>Judge <span>Assignments.</span></>}
        description="Allocate project submissions to judges."
        icon={ClipboardCheck}
      />

      <form className="portal-form" onSubmit={handleAssign}>
        <div className="form-heading">
          <UserPlus size={22} />
          <div>
            <h2>Assign a project</h2>
            <p>Assign one project to several judges by creating a separate review assignment for each judge.</p>
          </div>
        </div>

        <label htmlFor="judge-select">Select judge</label>
        <select
          id="judge-select"
          value={judgeId}
          onChange={(event) => setJudgeId(event.target.value)}
          required
        >
          <option value="">Choose a judge</option>
          {judges.map((judge) => (
            <option key={judge.id} value={judge.id}>
              {judge.name} — {judge.email}
            </option>
          ))}
        </select>

        <label htmlFor="project-select">Select project</label>
        <select
          id="project-select"
          value={projectId}
          onChange={(event) => setProjectId(event.target.value)}
          required
        >
          <option value="">Choose a project</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title} — {project.teamName || "No team"}
            </option>
          ))}
        </select>

        {message && <div className="form-message">{message}</div>}

        <button className="portal-primary-button" type="submit">
          <ClipboardCheck size={17} />
          Assign project
        </button>
      </form>

      <section className="participant-section">
        <div className="section-kicker">CURRENT ALLOCATIONS</div>
        <h2>Assignment records</h2>

        {assignments.length === 0 ? (
          <Empty
            title="No assignments yet."
            description="Your allocations will appear here."
          />
        ) : (
          <div className="submission-list">
            {assignments.map((assignment, index) => (
              <article
                className="submission-card"
                key={assignment.id || index}
              >
                <h3>
                  {getProjectName(
                    assignment.projectId || assignment.submissionId
                  )}
                </h3>
                <p>Assigned to: {getJudgeName(assignment.judgeId)}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// EVALUATION CRITERIA

export function AdminCriteria() {
  const [criteria, setCriteria] = useState(() => {
    const saved = getCriteria();
    return saved.length ? saved : evaluationCriteria;
  });

  const [message, setMessage] = useState("");

  const updateCriterion = (id, field, value) => {
    setCriteria((previous) =>
      previous.map((criterion) =>
        criterion.id === id
          ? {
              ...criterion,
              [field]:
                field === "maxScore" || field === "weight"
                  ? Number(value)
                  : value,
            }
          : criterion
      )
    );
  };

  const handleSave = (event) => {
    event.preventDefault();

    saveCriteria(criteria);
    setMessage("Evaluation criteria saved successfully.");
  };

  return (
    <div className="participant-page">
      <Heading
        eyebrow="SCORING CONFIGURATION"
        title={<>Evaluation <span>Criteria.</span></>}
        description="Manage the criteria judges use to evaluate submissions."
        icon={Star}
      />

      <form className="portal-form" onSubmit={handleSave}>
        {criteria.map((criterion) => (
          <div className="judge-criterion" key={criterion.id}>
            <label htmlFor={`criterion-${criterion.id}`}>
              Criterion name
            </label>

            <input
              id={`criterion-${criterion.id}`}
              value={criterion.name || ""}
              onChange={(event) =>
                updateCriterion(criterion.id, "name", event.target.value)
              }
              required
            />

            <label htmlFor={`description-${criterion.id}`}>
              Description
            </label>

            <textarea
              id={`description-${criterion.id}`}
              rows="2"
              value={criterion.description || ""}
              onChange={(event) =>
                updateCriterion(
                  criterion.id,
                  "description",
                  event.target.value
                )
              }
            />

            <div className="admin-criteria-fields">
              <div>
                <label htmlFor={`score-${criterion.id}`}>
                  Maximum score
                </label>
                <input
                  id={`score-${criterion.id}`}
                  type="number"
                  min="1"
                  value={criterion.maxScore ?? 10}
                  onChange={(event) =>
                    updateCriterion(
                      criterion.id,
                      "maxScore",
                      event.target.value
                    )
                  }
                />
              </div>

              <div>
                <label htmlFor={`weight-${criterion.id}`}>
                  Weight (%)
                </label>
                <input
                  id={`weight-${criterion.id}`}
                  type="number"
                  min="0"
                  max="100"
                  value={criterion.weight ?? 0}
                  onChange={(event) =>
                    updateCriterion(
                      criterion.id,
                      "weight",
                      event.target.value
                    )
                  }
                />
              </div>
            </div>
          </div>
        ))}

        {criteria.length === 0 && (
          <Empty
            title="No criteria configured."
            description="Add evaluation criteria to get started."
          />
        )}

        {message && <div className="form-message">{message}</div>}

        <button className="portal-primary-button" type="submit">
          <Save size={17} />
          Save criteria
        </button>
      </form>
    </div>
  );
}

// RESULTS

export function AdminResults() {
  const results = getAdminResults() || [];

  const sortedResults = useMemo(
    () =>
      [...results].sort(
        (a, b) =>
          Number(b.averageScore ?? b.totalScore ?? 0) -
          Number(a.averageScore ?? a.totalScore ?? 0)
      ),
    [results]
  );

  return (
    <div className="participant-page">
      <Heading
        eyebrow="FINAL STANDINGS"
        title={<>Hackathon <span>Results.</span></>}
        description="Review project rankings and evaluation outcomes."
        icon={Trophy}
      />

      {sortedResults.length === 0 ? (
        <Empty
          title="Results are not available yet."
          description="Rankings will appear after judges evaluate projects."
        />
      ) : (
        <div className="leaderboard-list">
          {sortedResults.map((result, index) => (
            <article
              className="leaderboard-card"
              key={result.id || index}
            >
              <div className="leaderboard-rank">{index + 1}</div>

              <div className="leaderboard-project">
                <h3>{result.title}</h3>
                <p>{result.teamName || "Team not specified"}</p>
              </div>

              <div className="leaderboard-score">
                <Trophy size={16} />
                <strong>
                  {Number(result.averageScore ?? 0).toFixed(2)}
                </strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
