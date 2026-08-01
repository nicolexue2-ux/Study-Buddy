import { Clerk } from "@clerk/clerk-js";
import { ClerkUI } from "@clerk/ui/entry";
import { publishableKeyFromHost } from "@clerk/shared/keys";

const authGate = document.querySelector("#auth-gate");
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
const apiBase = `${basePath}/api`;
const publishableKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const progressKeys = [
  "achievements",
  "bio",
  "breakTime",
  "colorTheme",
  "dailyQuoteDate",
  "dailyQuoteIndex",
  "darkMode",
  "defaultTime",
  "homework",
  "notificationSettings",
  "role",
  "sessions",
  "studyGoal",
  "studyPlan",
  "studyPlans",
  "studySubjects",
  "timerSoundEnabled",
  "username",
];

let isRestoring = false;
let syncTimer = null;
let progressSyncInstalled = false;
let appStarted = false;
let mountedAuthNode = null;

function setGateMessage(title, message) {
  authGate.innerHTML = `
    <div class="auth-loading">
      <div class="auth-brand-mark" aria-hidden="true">📖</div>
      <h1>${title}</h1>
      <p>${message}</p>
    </div>
  `;
}

function snapshotLocalProgress() {
  const data = {};
  progressKeys.forEach(function(key) {
    const value = localStorage.getItem(key);
    if (value !== null) data[key] = value;
  });
  Object.keys(localStorage).forEach(function(key) {
    if (key.startsWith("dailyStudyReminder:") || key.startsWith("goalReminder:") || key.startsWith("homeworkReminder:")) {
      data[key] = localStorage.getItem(key);
    }
  });
  return data;
}

function restoreLocalProgress(data) {
  isRestoring = true;
  try {
    Object.entries(data || {}).forEach(function([key, value]) {
      if (typeof value === "string") localStorage.setItem(key, value);
    });
  } finally {
    isRestoring = false;
  }
}

function clearLocalProgress() {
  isRestoring = true;
  try {
    progressKeys.forEach(function(key) {
      localStorage.removeItem(key);
    });
    Object.keys(localStorage).forEach(function(key) {
      if (key.startsWith("dailyStudyReminder:") || key.startsWith("goalReminder:") || key.startsWith("homeworkReminder:")) {
        localStorage.removeItem(key);
      }
    });
  } finally {
    isRestoring = false;
  }
}

function hasLocalProgress(data) {
  return Object.keys(data).some(function(key) {
    return !["dailyQuoteDate", "dailyQuoteIndex"].includes(key);
  });
}

async function requestProgress(method, body) {
  const response = await fetch(`${apiBase}/progress`, {
    method,
    credentials: "include",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new Error(`Progress request failed (${response.status})`);
  return response.status === 204 ? null : response.json();
}

function scheduleProgressSync() {
  if (isRestoring) return;
  window.clearTimeout(syncTimer);
  syncTimer = window.setTimeout(async function() {
    try {
      await requestProgress("PUT", { data: snapshotLocalProgress() });
    } catch (error) {
      console.warn("Study Buddy progress could not be synced.", error);
    }
  }, 700);
}

function installProgressSync() {
  if (progressSyncInstalled) return;
  progressSyncInstalled = true;
  const originalSetItem = Storage.prototype.setItem;
  const originalRemoveItem = Storage.prototype.removeItem;
  Storage.prototype.setItem = function(key, value) {
    originalSetItem.call(this, key, value);
    if (this === localStorage && !isRestoring) scheduleProgressSync();
  };
  Storage.prototype.removeItem = function(key) {
    originalRemoveItem.call(this, key);
    if (this === localStorage && !isRestoring) scheduleProgressSync();
  };
}

function showSignedInApp() {
  document.body.classList.add("auth-ready");
  authGate.hidden = true;
}

function mountAuthScreen(clerk) {
  document.body.classList.remove("auth-ready");
  authGate.hidden = false;
  if (mountedAuthNode) {
    clerk.unmountSignIn(mountedAuthNode);
    clerk.unmountSignUp(mountedAuthNode);
  }
  authGate.innerHTML = '<div class="clerk-auth-card" id="clerk-auth-card"></div>';
  mountedAuthNode = document.querySelector("#clerk-auth-card");
  const showingSignUp = window.location.hash.includes("sign-up");
  const authProps = {
    routing: "hash",
    signInUrl: `${window.location.origin}${basePath}/#sign-in`,
    signUpUrl: `${window.location.origin}${basePath}/#sign-up`,
    fallbackRedirectUrl: `${window.location.origin}${basePath}/`,
    appearance: {
      variables: {
        colorPrimary: "#7C5CFF",
        colorText: "#1e293b",
        colorTextSecondary: "#64748b",
        colorBackground: "#ffffff",
        colorInputBackground: "#FAFAF9",
        borderRadius: "16px",
        fontFamily: "Outfit, sans-serif",
      },
      elements: {
        card: "auth-clerk-card",
        formButtonPrimary: "auth-clerk-primary",
        footerActionLink: "auth-clerk-link",
      },
    },
  };
  if (showingSignUp) {
    clerk.mountSignUp(mountedAuthNode, authProps);
  } else {
    clerk.mountSignIn(mountedAuthNode, { ...authProps, withSignUp: true });
  }
}

async function boot() {
  if (!publishableKey) {
    setGateMessage("Sign in unavailable", "The authentication service is not configured yet.");
    return;
  }

  const clerk = new Clerk(publishableKey, {
    proxyUrl: import.meta.env.VITE_CLERK_PROXY_URL || undefined,
    signInUrl: `${window.location.origin}${basePath}/`,
    signUpUrl: `${window.location.origin}${basePath}/`,
  });
  await clerk.load({
    clerkUICtor: ClerkUI,
    appearance: {
      variables: {
        colorPrimary: "#7C5CFF",
        colorText: "#1e293b",
        colorTextSecondary: "#64748b",
        colorBackground: "#ffffff",
        colorInputBackground: "#FAFAF9",
        borderRadius: "16px",
        fontFamily: "Outfit, sans-serif",
      },
    },
  });

  const handleAuthState = async function() {
    if (!clerk.isSignedIn) {
      mountAuthScreen(clerk);
      return;
    }

    try {
      const localData = snapshotLocalProgress();
      const result = await requestProgress("GET");
      if (result?.data) {
        clearLocalProgress();
        restoreLocalProgress(result.data);
      } else if (!localStorage.getItem("studyBuddyCloudUserId") && hasLocalProgress(localData)) {
        await requestProgress("PUT", { data: localData });
      } else if (localStorage.getItem("studyBuddyCloudUserId") !== clerk.user?.id) {
        clearLocalProgress();
        await requestProgress("PUT", { data: {} });
      }
      restoreLocalProgress({ studyBuddyCloudUserId: clerk.user?.id || "" });
      installProgressSync();
      showSignedInApp();
      if (!appStarted) {
        appStarted = true;
        await import(/* @vite-ignore */ `${basePath}/script.js`);
        const signOutButton = document.querySelector("#sign-out");
        signOutButton?.addEventListener("click", function() {
          clerk.signOut({ redirectUrl: window.location.href });
        });
      }
    } catch (error) {
      console.error(error);
      setGateMessage("Could not load your study space", "Please refresh and try again.");
    }
  };

  clerk.addListener(function() {
    void handleAuthState();
  });
  window.addEventListener("hashchange", function() {
    if (!clerk.isSignedIn) mountAuthScreen(clerk);
  });
  await handleAuthState();
}

boot().catch(function(error) {
  console.error(error);
  setGateMessage("Sign in unavailable", "Please refresh and try again.");
});