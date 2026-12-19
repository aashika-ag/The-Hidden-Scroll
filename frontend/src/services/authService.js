import { apiRequest, hasAccessToken, setAccessToken } from "./apiClient";

const PREVIEW_SESSION_KEY = "hidden_scroll_preview_user";
const PREVIEW_PARTICIPANT_RESET_KEY = "hidden_scroll_preview_participant_reset";

function resetParticipantPreview() {
  localStorage.removeItem("hidden_scroll_team");
  localStorage.removeItem("hidden_scroll_projects");
  sessionStorage.setItem(PREVIEW_PARTICIPANT_RESET_KEY, "done");
}

function normalizeAuthResponse(response) {
  const token = response?.accessToken || response?.token;
  const user = response?.user || response?.data?.user || response?.data || response;
  if (token) setAccessToken(token);
  if (!user || !user.id || !user.role) {
    throw new Error("The API response is missing the signed-in user or role.");
  }
  return { ...user, role: String(user.role).toUpperCase() };
}

export async function getCurrentUser() {
  try {
    const previewUser = JSON.parse(sessionStorage.getItem(PREVIEW_SESSION_KEY));
    if (previewUser) {
      if (previewUser.role === "PARTICIPANT" && !sessionStorage.getItem(PREVIEW_PARTICIPANT_RESET_KEY)) resetParticipantPreview();
      return previewUser;
    }
  } catch {
    sessionStorage.removeItem(PREVIEW_SESSION_KEY);
  }
  if (!hasAccessToken()) return null;
  try {
    const response = await apiRequest("/auth/me");
    const user = response?.user || response?.data || response;
    return user?.id && user?.role ? { ...user, role: String(user.role).toUpperCase() } : null;
  } catch (error) {
    if (error.status === 401) setAccessToken(null);
    throw error;
  }
}

export function enterPreview(role) {
  const normalizedRole = String(role || "").toUpperCase();
  if (!["PARTICIPANT", "JUDGE", "ADMIN"].includes(normalizedRole)) {
    throw new Error("Choose a valid preview role.");
  }
  const roleName = normalizedRole.charAt(0) + normalizedRole.slice(1).toLowerCase();
  const user = {
    id: `preview-${normalizedRole.toLowerCase()}`,
    name: `${roleName} Preview`,
    email: `${normalizedRole.toLowerCase()}@local.preview`,
    role: normalizedRole,
    isPreview: true,
  };
  if (normalizedRole === "PARTICIPANT") resetParticipantPreview();
  sessionStorage.setItem(PREVIEW_SESSION_KEY, JSON.stringify(user));
  return user;
}

export async function login({ email, password }) {
  return normalizeAuthResponse(await apiRequest("/auth/login", {
    method: "POST",
    body: { email: email.trim(), password },
  }));
}

export async function register({ name, email, password }) {
  return normalizeAuthResponse(await apiRequest("/auth/register", {
    method: "POST",
    body: { name: name.trim(), email: email.trim(), password },
  }));
}

export async function logout() {
  try {
    if (hasAccessToken()) await apiRequest("/auth/logout", { method: "POST" });
  } finally {
    setAccessToken(null);
    sessionStorage.removeItem(PREVIEW_SESSION_KEY);
    sessionStorage.removeItem(PREVIEW_PARTICIPANT_RESET_KEY);
  }
}
