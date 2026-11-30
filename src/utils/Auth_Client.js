import axios from "axios";
import { API_URL } from "../api/config";

const authUrl = `${API_URL}/auth`;

function failure(error, fallback) {
  const message = error.response?.data?.message;
  return { success: false, message: typeof message === "string" ? message : fallback };
}

export async function sessionUser({ renew = false, signal } = {}) {
  let { data } = await axios.get(`${authUrl}/get-session`, { signal, timeout: 25_000 });
  if (renew && data?.needsRefresh) {
    ({ data } = await axios.post(`${authUrl}/get-session`, {}, { signal, timeout: 25_000 }));
  }
  if (data === null || data === "") return null;
  if (!data?.user?.id) throw new Error("Invalid session response");
  return data.user;
}

export async function currentAccount(signal) {
  const user = await sessionUser({ renew: true, signal });
  if (!user) return null;
  const { data } = await axios.get(`${API_URL}/users/me`, { signal, timeout: 25_000 });
  if (!data?.success || data.user?.id !== user.id ||
      typeof data.registrationCompleted !== "boolean" ||
      (data.registrationCompleted && !data.profile?.role)) {
    throw new Error("Unable to verify account");
  }
  return data;
}

export async function login(email, password) {
  try {
    const { data } = await axios.post(`${authUrl}/sign-in/email`, { email, password });
    if (!data?.user?.id) return { success: false, message: "Unable to confirm login" };
    return { success: true, user: data.user };
  } catch (error) {
    return failure(error, "Login failed. Please try again.");
  }
}

export async function completeRegistration(userId, role, companyName) {
  try {
    const user = await sessionUser();
    if (!user || user.id !== userId) {
      return { success: false, message: "Please log in to complete registration." };
    }
    const { data } = await axios.post(`${API_URL}/users/complete-registration`, { role, companyName });
    if (!data?.success || data.user?.user_id !== userId || !data.profile) {
      return { success: false, message: "Unable to confirm registration" };
    }
    return { success: true, user };
  } catch (error) {
    return failure(error, "Unable to complete registration. Please try again.");
  }
}

export async function signup(name, email, password, role, companyName) {
  try {
    const { data } = await axios.post(`${authUrl}/sign-up/email`, { name, email, password });
    if (!data?.user?.id) return { success: false, message: "Unable to confirm signup" };
    return await completeRegistration(data.user.id, role, companyName);
  } catch (error) {
    return failure(error, "Signup failed. Please try again.");
  }
}

export async function logout() {
  try {
    const { data } = await axios.post(`${authUrl}/sign-out`, { disableRedirect: true });
    if (!data?.success || await sessionUser()) {
      return { success: false, message: "Unable to confirm logout. Please try again." };
    }
    return { success: true };
  } catch (error) {
    return failure(error, "Logout failed. Please try again.");
  }
}

export async function loginWithGoogle() {
  try {
    const { data } = await axios.post(`${authUrl}/sign-in/social`, {
      provider: "google",
      callbackURL: window.location.origin + "/google-return",
      errorCallbackURL: window.location.origin + "/login",
      disableRedirect: true,
    });
    const target = new URL(data.url);
    if (target.origin !== "https://accounts.google.com") throw new Error();
    window.location.assign(target.href);
    return { success: true };
  } catch {
    return { success: false, message: "Unable to start Google sign-in. Please try again." };
  }
}

export async function requestPasswordReset(email) {
  try {
    const { data } = await axios.post(authUrl + "/request-password-reset", { email: email.trim() });
    return { success: data?.status === true };
  } catch (error) {
    return { success: false, limited: error.response?.status === 429 };
  }
}

export async function resetPassword(token, newPassword) {
  try {
    const { data } = await axios.post(authUrl + "/reset-password", { token, newPassword });
    return { success: data?.status === true };
  } catch (error) {
    return {
      success: false,
      expired: error.response?.data?.code === "INVALID_TOKEN",
      limited: error.response?.status === 429,
    };
  }
}
