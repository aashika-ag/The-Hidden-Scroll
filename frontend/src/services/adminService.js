import { getProjects } from "./participantService";
import { getEvaluations, getAssignments, saveAssignments } from "./judgeService";

const CRITERIA_KEY = "hidden_scroll_criteria";

function readStorage(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function getAdminOverview() {
  const users = readStorage("hidden_scroll_users", []);
  const projects = getProjects();
  const evaluations = getEvaluations();

  return {
    totalUsers: users.length,
    totalParticipants: users.filter((user) => user.role === "PARTICIPANT").length,
    totalJudges: users.filter((user) => user.role === "JUDGE").length,
    totalSubmissions: projects.length,
    totalEvaluations: evaluations.length,
    pendingSubmissions: projects.filter(
      (project) => project.status === "PENDING"
    ).length,
  };
}

export function getAllUsers() {
  return readStorage("hidden_scroll_users", []);
}

export function updateUser(userId, updates) {
  const users = getAllUsers().map((user) =>
    String(user.id) === String(userId) ? { ...user, ...updates } : user
  );

  localStorage.setItem("hidden_scroll_users", JSON.stringify(users));
  return users;
}

export function deleteUser(userId) {
  const users = getAllUsers().filter(
    (user) => String(user.id) !== String(userId)
  );

  localStorage.setItem("hidden_scroll_users", JSON.stringify(users));
  return users;
}

export function getAllSubmissions() {
  return getProjects();
}

export function updateSubmissionStatus(projectId, status) {
  const projects = getProjects();

  const updatedProjects = projects.map((project) =>
    String(project.id) === String(projectId)
      ? { ...project, status, updatedAt: new Date().toISOString() }
      : project
  );

  localStorage.setItem(
    "hidden_scroll_projects",
    JSON.stringify(updatedProjects)
  );

  return updatedProjects;
}

export function getAllAssignments() {
  return getAssignments();
}

export function assignSubmission(projectId, judgeId) {
  const assignments = getAssignments();

  const exists = assignments.some(
    (item) =>
      String(item.projectId) === String(projectId) &&
      String(item.judgeId) === String(judgeId)
  );

  if (exists) return assignments;

  const updated = [
    ...assignments,
    {
      id: `assignment-${Date.now()}`,
      projectId,
      judgeId,
      createdAt: new Date().toISOString(),
    },
  ];

  return saveAssignments(updated);
}

export function getAllEvaluations() {
  return getEvaluations();
}

export function getCriteria() {
  return readStorage(CRITERIA_KEY);
}

export function saveCriteria(criteria) {
  localStorage.setItem(CRITERIA_KEY, JSON.stringify(criteria));
  return criteria;
}

export function getAdminResults() {
  return getProjects()
    .map((project) => {
      const evaluations = getEvaluations().filter(
        (evaluation) =>
          String(evaluation.projectId) === String(project.id)
      );

      const scores = evaluations.map((evaluation) =>
        Number(evaluation.totalScore ?? evaluation.score ?? 0)
      );

      return {
        ...project,
        averageScore: scores.length
          ? Number(
              (
                scores.reduce((sum, score) => sum + score, 0) / scores.length
              ).toFixed(2)
            )
          : 0,
        evaluationCount: scores.length,
      };
    })
    .sort((a, b) => b.averageScore - a.averageScore);
}
