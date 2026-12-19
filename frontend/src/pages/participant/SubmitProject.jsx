
import "../../styles/Participant.css";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ScrollOpening from "../../animations/ScrollOpening";
import {
  FilePlus2,
  Code2,
  Globe,
  Upload,
  Send,
  ChevronDown,
  Check,
  ArrowRight,
  UsersRound,
} from "lucide-react";
import {
  getTeam,
  saveProject,
} from "../../services/participantService";

const categories = [
  "Web Development",
  "Artificial Intelligence",
  "Mobile Application",
  "Data Science",
  "Other",
];

export default function SubmitProject() {
  const navigate = useNavigate();
  const team = getTeam();
  const dropdownRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    technologies: "",
    github: "",
    demo: "",
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [supportingDocument, setSupportingDocument] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    window.document.addEventListener("mousedown", handleOutsideClick);
    window.document.addEventListener("keydown", handleEscape);

    return () => {
      window.document.removeEventListener("mousedown", handleOutsideClick);
      window.document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const update = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const selectCategory = (category) => {
    setForm((previous) => ({
      ...previous,
      category,
    }));

    setDropdownOpen(false);
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!team) {
      setMessage("Create your team profile before submitting a project.");
      return;
    }

    if (!form.category) {
      setMessage("Please select a project category.");
      setDropdownOpen(true);
      return;
    }

    try {
      setSaving(true);

      const project = {
        id: `project-${Date.now()}`,
        ...form,
        technologies: form.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        teamId: team.id,
        teamName: team.name,
        documentName: supportingDocument?.name || "",
        submittedAt: new Date().toISOString(),
        status: "SUBMITTED",
      };

      saveProject(project);
      navigate("/participant/submissions");
    } catch (error) {
      console.error("Project submission failed:", error);
      setMessage("Unable to save your submission. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="participant-page">
      <div className="page-heading">
        <div>
          <div className="section-kicker">REVEAL YOUR CREATION</div>
          <h1>
            Submit your <span>Scroll.</span>
          </h1>
          <p>Tell the realm what your team has created.</p>
        </div>

        <div className="heading-decoration">
          <FilePlus2 size={30} />
        </div>
      </div>

      {!team && (
        <div className="team-required-card">
          <div className="team-required-emblem"><UsersRound size={23} /></div>
          <div className="team-required-copy">
            <div className="section-kicker">CLAN REGISTRATION</div>
            <h2>Gather your team before you seal your scroll</h2>
            <p>Add your team name and members first. Your project submission will be ready as soon as your clan is registered.</p>
          </div>
          <Link className="team-required-action" to="/participant/team">Create your team <ArrowRight size={16} /></Link>
        </div>
      )}

      {team && (
        <div className="team-context">
          <strong>Submitting as</strong>
          <span>{team.name}</span>
        </div>
      )}

      <ScrollOpening
        defaultOpen
        alwaysOpen
        className="submission-scroll"
        title="Your project scroll"
      >
      <form className="portal-form submission-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <FilePlus2 size={22} />
          <div>
            <h2>Project details</h2>
            <p>
              Provide the information judges need to review your work.
            </p>
          </div>
        </div>

        <label htmlFor="title">Project title *</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={update}
          placeholder="Give your project a name"
          required
        />

        <label id="category-label">Project category *</label>

        <div
          className={`custom-select ${dropdownOpen ? "dropdown-active" : ""}`}
          ref={dropdownRef}
        >
          <button
            type="button"
            className={`custom-select-trigger ${dropdownOpen ? "active" : ""}`}
            onClick={() => setDropdownOpen((open) => !open)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            aria-labelledby="category-label"
          >
            <span className={form.category ? "selected" : "placeholder"}>
              {form.category || "Choose your project category"}
            </span>

            <ChevronDown
              size={19}
              className={`select-chevron ${dropdownOpen ? "rotated" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div
              className="custom-select-menu"
              role="listbox"
              aria-labelledby="category-label"
            >
              <div className="select-menu-heading">
                SELECT A CATEGORY
              </div>

              {categories.map((category, index) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={form.category === category}
                  key={category}
                  className={`custom-select-option ${
                    form.category === category ? "chosen" : ""
                  }`}
                  onClick={() => selectCategory(category)}
                >
                  <span className="category-index">0{index + 1}</span>
                  <span>{category}</span>
                  {form.category === category && (
                    <Check size={17} className="category-check" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <label htmlFor="description">Project description *</label>
        <textarea
          id="description"
          name="description"
          rows="6"
          value={form.description}
          onChange={update}
          placeholder="Explain the problem, your solution, key features and impact..."
          required
        />

        <label htmlFor="technologies">Technologies used *</label>
        <input
          id="technologies"
          name="technologies"
          value={form.technologies}
          onChange={update}
          placeholder="React, Java, PostgreSQL..."
          required
        />
        <p className="form-hint">Separate technologies with commas.</p>

        <div className="form-subheading">
          <h3>Project links</h3>
          <span>Required</span>
        </div>

        <label htmlFor="github">GitHub repository URL *</label>
        <div className="portal-input-icon">
          <Code2 size={18} />
          <input
            id="github"
            name="github"
            type="url"
            value={form.github}
            onChange={update}
            placeholder="https://github.com/your-team/project"
            required
          />
        </div>

        <label htmlFor="demo">Live demo URL *</label>
        <div className="portal-input-icon">
          <Globe size={18} />
          <input
            id="demo"
            name="demo"
            type="url"
            value={form.demo}
            onChange={update}
            placeholder="https://your-project.vercel.app"
            required
          />
        </div>

        <div className="form-subheading">
          <h3>Supporting document</h3>
          <span>Optional</span>
        </div>

        <label className="upload-area" htmlFor="document">
          <Upload size={25} />
          <strong>
            {supportingDocument
              ? supportingDocument.name
              : "Choose a supporting document"}
          </strong>
          <span>PDF, DOC or DOCX</span>

          <input
            id="document"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => {
              const selectedFile = event.target.files?.[0] || null;

              if (
                selectedFile &&
                selectedFile.size > 10 * 1024 * 1024
              ) {
                setMessage("File size must be less than 10 MB.");
                event.target.value = "";
                return;
              }

              setSupportingDocument(selectedFile);
              setMessage("");
            }}
          />
        </label>

        <p className="form-hint">
          Maximum file size: 10 MB. Actual file storage will be
          connected to the backend.
        </p>

        {message && (
          <div className="form-message" role="alert">
            {message}
          </div>
        )}

        <button
          className="portal-primary-button"
          type="submit"
          disabled={!team || saving}
        >
          <Send size={17} />
          {saving ? "Submitting..." : "Submit project"}
        </button>
      </form>
      </ScrollOpening>
    </div>
  );
}
