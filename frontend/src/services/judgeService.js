
import { getProjects } from "./participantService";

const EVALUATIONS_KEY = "hidden_scroll_evaluations";
const ASSIGNMENTS_KEY = "hidden_scroll_assignments";
const JUDGE_PREVIEW_PROJECTS_KEY = "hidden_scroll_judge_preview_projects";
const JUDGE_PREVIEW_ASSIGNMENTS_KEY = "hidden_scroll_judge_preview_assignments";

const judgePreviewProject = {
  id: "preview-project-kitsune",
  title: "Kitsune Campus Connect",
  category: "Community & Education",
  description: "A campus discovery platform that helps new students find welcoming clubs, peer mentors, and small events. The experience pairs a calm map with trusted recommendations so every student can find their place.",
  technologies: ["React", "Node.js", "PostgreSQL", "Mapbox"],
  github: "https://github.com/",
  demo: "https://example.com/",
  teamId: "preview-team-crimson",
  teamName: "Crimson Lanterns",
  submittedAt: "2026-12-17T10:30:00.000Z",
  status: "SUBMITTED",
  isPreview: true,
};

export function seedJudgePreviewData() {
  writeStorage(JUDGE_PREVIEW_PROJECTS_KEY, [judgePreviewProject]);
  writeStorage(JUDGE_PREVIEW_ASSIGNMENTS_KEY, [{ judgeId: "preview-judge", projectId: judgePreviewProject.id }]);
}

export function clearJudgePreviewData() {
  localStorage.removeItem(JUDGE_PREVIEW_PROJECTS_KEY);
  localStorage.removeItem(JUDGE_PREVIEW_ASSIGNMENTS_KEY);
  writeStorage(EVALUATIONS_KEY, getEvaluations().filter((evaluation) => String(evaluation.projectId) !== judgePreviewProject.id));
}

export function getJudgePreviewProjects() {
  return readStorage(JUDGE_PREVIEW_PROJECTS_KEY);
}

function readStorage(key, fallback = []) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ASSIGNMENTS
export function getAssignments() {
  return readStorage(ASSIGNMENTS_KEY);
}

export function saveAssignments(assignments) {
  const safeAssignments = Array.isArray(assignments) ? assignments : [];
  writeStorage(ASSIGNMENTS_KEY, safeAssignments);
  return safeAssignments;
}

export function getJudgeAssignments(judgeId) {
  const assignments = getAssignments();
  if (String(judgeId) === "preview-judge") {
    assignments.push(...readStorage(JUDGE_PREVIEW_ASSIGNMENTS_KEY));
  }

  if (!judgeId) return assignments;

  return assignments.filter(
    (assignment) =>
      String(assignment.judgeId) === String(judgeId)
  );
}

// EVALUATIONS
export function getEvaluations(judgeId) {
  const evaluations = readStorage(EVALUATIONS_KEY);

  if (!judgeId) return evaluations;

  return evaluations.filter(
    (evaluation) =>
      String(evaluation.judgeId) === String(judgeId)
  );
}

export function getEvaluationByProject(projectId, judgeId) {
  return getEvaluations(judgeId).find(
    (evaluation) =>
      String(evaluation.projectId) === String(projectId)
  ) || null;
}

export function saveEvaluation(evaluation) {
  const evaluations = getEvaluations();

  const updatedEvaluation = {
    ...evaluation,
    id: evaluation.id || `evaluation-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  };

  const index = evaluations.findIndex(
    (item) =>
      String(item.projectId) === String(updatedEvaluation.projectId) &&
      String(item.judgeId) === String(updatedEvaluation.judgeId)
  );

  if (index >= 0) {
    evaluations[index] = updatedEvaluation;
  } else {
    evaluations.push(updatedEvaluation);
  }

  writeStorage(EVALUATIONS_KEY, evaluations);
  return updatedEvaluation;
}

// JUDGE STATISTICS
export function getJudgeStats(judgeId) {
  const assignments = getJudgeAssignments(judgeId);
  const evaluations = getEvaluations(judgeId);

  const completedEvaluations = evaluations.length;

  return {
    assigned: assignments.length,
    evaluated: completedEvaluations,
    completedEvaluations,
    pending: Math.max(assignments.length - completedEvaluations, 0),
  };
}

// LEADERBOARD
export function getLeaderboard() {
  const evaluations = getEvaluations();
  const projects = getProjects();

  return projects
    .map((project) => {
      const projectEvaluations = evaluations.filter(
        (evaluation) =>
          String(evaluation.projectId) === String(project.id)
      );

      const scores = projectEvaluations.map((evaluation) =>
        Number(
          evaluation.totalScore ??
          evaluation.score ??
          0
        )
      );

      const averageScore = scores.length
        ? scores.reduce((total, score) => total + score, 0) /
          scores.length
        : 0;

      return {
        ...project,
        averageScore: Number(averageScore.toFixed(2)),
        totalScore: Number(averageScore.toFixed(2)),
        evaluationCount: scores.length,
      };
    })
    .filter((project) => project.evaluationCount > 0)
    .sort((a, b) => b.averageScore - a.averageScore);
}
