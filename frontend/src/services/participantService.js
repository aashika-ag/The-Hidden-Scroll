
const TEAM_KEY = "hidden_scroll_team";
const PROJECTS_KEY = "hidden_scroll_projects";


const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return fallback;
  }
};

const writeStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// TEAM
export const getTeam = () => {
  return readStorage(TEAM_KEY, null);
};

export const saveTeam = (team) => {
  const savedTeam = {
    ...team,
    id: team.id || `team-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  };

  writeStorage(TEAM_KEY, savedTeam);
  return savedTeam;
};

// PROJECTS
export const getProjects = () => {
  const projects = readStorage(PROJECTS_KEY, []);
  return Array.isArray(projects) ? projects : [];
};

export const getProjectById = (id) => {
  return getProjects().find((project) => project.id === id) || null;
};

export const saveProject = (project) => {
  const projects = getProjects();

  const savedProject = {
    ...project,
    id: project.id || `project-${Date.now()}`,
    technologies: Array.isArray(project.technologies)
      ? project.technologies
      : [],
    status: project.status || "SUBMITTED",
    updatedAt: new Date().toISOString(),
  };

  const existingIndex = projects.findIndex(
    (item) => item.id === savedProject.id
  );

  if (existingIndex >= 0) {
    projects[existingIndex] = savedProject;
  } else {
    projects.unshift(savedProject);
  }

  writeStorage(PROJECTS_KEY, projects);
  return savedProject;
};

export const deleteProject = (id) => {
  const updatedProjects = getProjects().filter(
    (project) => project.id !== id
  );

  writeStorage(PROJECTS_KEY, updatedProjects);
  return updatedProjects;
};

// PARTICIPANT DASHBOARD STATISTICS
export const getParticipantStats = () => {
  const projects = getProjects();
  const team = getTeam();

  const submittedProjects = projects.filter(
    (project) =>
      project.status &&
      project.status.toUpperCase() !== "DRAFT"
  ).length;

  const approvedProjects = projects.filter(
    (project) => project.status?.toUpperCase() === "APPROVED"
  ).length;

  const pendingProjects = projects.filter((project) =>
    ["SUBMITTED", "PENDING", "UNDER_REVIEW"].includes(
      project.status?.toUpperCase()
    )
  ).length;

  return {
    hasTeam: Boolean(team),

    // Names used by ParticipantDashboard.jsx
    totalProjects: projects.length,
    submittedProjects,

    // Additional statistics used by other dashboard views
    totalSubmissions: projects.length,
    approvedSubmissions: approvedProjects,
    pendingSubmissions: pendingProjects,
  };
};
