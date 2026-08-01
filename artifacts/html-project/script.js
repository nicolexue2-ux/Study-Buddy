// Greeting + Date 
const greeting = document.querySelector("#greeting");
const todayDate = document.querySelector("#today-date");
const currentHour = new Date().getHours();
if (currentHour < 12) {
  greeting.textContent = "Good Morning! ☀️";
}
else if (currentHour < 18) {
  greeting.textContent = "Good Afternoon! 🌤️";
}
else {
  greeting.textContent = "Good Evening! 🌙";
}
const today = new Date();
const options = {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
};
todayDate.textContent = today.toLocaleDateString("en-US", options);

/* Dashboard */
const setGoalBtn = document.querySelector("#set-goal-btn");
const goalForm = document.querySelector("#goal-form");
const goalInput = document.querySelector("#goal-input");
const saveGoalBtn = document.querySelector("#save-goal-btn");
const goalDisplay = document.querySelector("#goal-display");
const goalMessage = document.querySelector("#goal-message");
const streakCount = document.querySelector("#streak-count");
const achievementsList = document.querySelector("#achievements-list");
const achievementCount = document.querySelector("#achievement-count");

const achievementDefinitions = [
  {
    id: "first-session",
    icon: "🌱",
    title: "First Step",
    description: "Complete your first study session.",
    progress: function() {
      return sessions.length >= 1 ? "Unlocked" : "Log 1 session";
    },
    isEarned: function() {
      return sessions.length >= 1;
    }
  },
  {
    id: "seven-day-streak",
    icon: "🔥",
    title: "On a Roll",
    description: "Study on seven consecutive days.",
    progress: function() {
      return `${Math.min(getLongestStudyStreak(), 7)} / 7 days`;
    },
    isEarned: function() {
      return getLongestStudyStreak() >= 7;
    }
  },
  {
    id: "ten-hours",
    icon: "⏱️",
    title: "Deep Focus",
    description: "Reach 10 total hours of study time.",
    progress: function() {
      return `${Math.min(Math.round(getTotalStudyMinutes()), 600)} / 600 min`;
    },
    isEarned: function() {
      return getTotalStudyMinutes() >= 600;
    }
  },
  {
    id: "daily-goal",
    icon: "🎯",
    title: "Goal Getter",
    description: "Reach your daily study goal.",
    progress: function() {
      const goal = Number(localStorage.getItem("studyGoal"));
      if (!goal) return "Set a daily goal";
      return `${Math.min(Math.round(getTodayStudyMinutes()), goal * 60)} / ${goal * 60} min`;
    },
    isEarned: function() {
      const goal = Number(localStorage.getItem("studyGoal"));
      return goal > 0 && getTodayStudyMinutes() >= goal * 60;
    }
  },
  {
    id: "one-hundred-sessions",
    icon: "💯",
    title: "Century Club",
    description: "Complete 100 study sessions.",
    progress: function() {
      return `${Math.min(sessions.length, 100)} / 100 sessions`;
    },
    isEarned: function() {
      return sessions.length >= 100;
    }
  }
];

function getTotalStudyMinutes() {
  return sessions.reduce(function(total, session) {
    return total + Number(session.duration || 0);
  }, 0);
}

function getTodayStudyMinutes() {
  const todayString = getTodayString();
  return sessions
    .filter(function(session) {
      return session.date === todayString;
    })
    .reduce(function(total, session) {
      return total + Number(session.duration || 0);
    }, 0);
}

function getLongestStudyStreak() {
  const dates = [...new Set(
    sessions
      .map(function(session) {
        return session.date;
      })
      .filter(Boolean)
  )].sort();

  let longest = 0;
  let current = 0;
  let previousDate = null;
  dates.forEach(function(dateString) {
    const dateParts = dateString.split("-").map(Number);
    const date = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
    if (previousDate) {
      const daysBetween = Math.round(
        (date - previousDate) / (24 * 60 * 60 * 1000)
      );
      current = daysBetween === 1 ? current + 1 : 1;
    } else {
      current = 1;
    }
    previousDate = date;
    longest = Math.max(longest, current);
  });
  return longest;
}

function getSavedAchievements() {
  try {
    const saved = JSON.parse(localStorage.getItem("achievements") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    return {};
  }
}

function updateAchievements() {
  if (!achievementsList || !achievementCount) return;

  const savedAchievements = getSavedAchievements();
  const newlyUnlocked = [];
  achievementDefinitions.forEach(function(achievement) {
    if (!savedAchievements[achievement.id] && achievement.isEarned()) {
      savedAchievements[achievement.id] = {
        unlockedAt: getTodayString()
      };
      newlyUnlocked.push(achievement);
    }
  });
  localStorage.setItem("achievements", JSON.stringify(savedAchievements));

  const unlockedCount = achievementDefinitions.filter(function(achievement) {
    return Boolean(savedAchievements[achievement.id]);
  }).length;
  achievementCount.textContent = `${unlockedCount} earned`;
  achievementsList.innerHTML = "";

  const unlockedAchievements = achievementDefinitions.filter(function(achievement) {
    return Boolean(savedAchievements[achievement.id]);
  });

  if (unlockedAchievements.length === 0) {
    achievementsList.innerHTML = `
      <div class="achievements-empty">
        <span class="achievements-empty-icon" aria-hidden="true">✨</span>
        <strong>No achievements earned yet</strong>
        <span>Your rewards will appear here as you study.</span>
      </div>
    `;
  }

  unlockedAchievements.forEach(function(achievement) {
    const isNewlyUnlocked = newlyUnlocked.some(function(newAchievement) {
      return newAchievement.id === achievement.id;
    });
    const card = document.createElement("article");
    card.className = `achievement-item unlocked${isNewlyUnlocked ? " newly-unlocked" : ""}`;
    card.innerHTML = `
      <div class="achievement-icon" aria-hidden="true">${achievement.icon}</div>
      <div class="achievement-copy">
        <strong>${achievement.title}</strong>
        <span>${achievement.description}</span>
        <small>Earned ${savedAchievements[achievement.id].unlockedAt}</small>
      </div>
      <span class="achievement-status" aria-label="Earned">✓</span>
    `;
    achievementsList.appendChild(card);
  });

  newlyUnlocked.forEach(function(achievement) {
    showAchievementMessage(`🏆 Achievement unlocked: ${achievement.title}`);
  });
}

function showAchievementMessage(message) {
  const messageElement = document.querySelector("#achievement-message");
  if (!messageElement) return;
  messageElement.textContent = message;
  messageElement.classList.add("visible");
  window.clearTimeout(showAchievementMessage.timeout);
  showAchievementMessage.timeout = window.setTimeout(function() {
    messageElement.classList.remove("visible");
  }, 5000);
}

setGoalBtn.addEventListener("click", () => {
  goalForm.classList.remove("hidden");
  goalMessage.textContent = "";
});

saveGoalBtn.addEventListener("click", () => {
  const goal = Number(goalInput.value);
  if (!goal || goal <= 0) {
    goalMessage.textContent = "⚠️ Please enter a number of hours greater than 0.";
    return;
  }
  goalMessage.textContent = "";
  localStorage.setItem("studyGoal", goal);
  goalHours = goal;
  goalDisplay.textContent = `Goal: ${goal} Hours`;
  goalForm.classList.add("hidden");
  goalInput.value = "";
  updateDashboard();
});

function updateStreak() {
  if (sessions.length === 0) {
    streakCount.textContent = "0 Days";
    return;
  }
  const studiedDates = new Set(sessions.map(session => session.date));
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  let streak = 0;
  while (studiedDates.has(getLocalDateString(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  streakCount.textContent = streak + " Days";
}

function emptyStateMarkup(icon, title, message, compact = false) {
  return `
    <div class="empty-state${compact ? " compact-empty" : ""}">
      <div class="empty-illustration" aria-hidden="true">${icon}</div>
      <strong>${title}</strong>
      <span>${message}</span>
    </div>
  `;
}

function formatStudyHours(minutes) {
  return `${(Number(minutes) / 60).toFixed(1)} Hours`;
}

function readStoredArray(key) {
  const storedValue = localStorage.getItem(key);
  if (!storedValue) return [];

  try {
    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue)
      ? parsedValue.filter(function(value) {
          return value && typeof value === "object" && !Array.isArray(value);
        })
      : [];
  } catch (error) {
    console.warn(`Could not read saved ${key}; starting with an empty list.`, error);
    localStorage.removeItem(key);
    return [];
  }
}

function textValue(value) {
  return typeof value === "string" ? value : "";
}

function escapeHtml(value) {
  return textValue(value).replace(/[&<>"']/g, function(character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

let timerSoundEnabled = localStorage.getItem("timerSoundEnabled") !== "false";
let reminderSettings = getNotificationSettings();
let audioContext = null;

function playTimerCompletionSound() {
  if (!timerSoundEnabled) return;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioContext = audioContext || new AudioContext();
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const now = audioContext.currentTime;
    [0, 0.18].forEach(function(offset, index) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = index === 0 ? 660 : 880;
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + offset);
      oscillator.stop(now + offset + 0.18);
    });
  } catch (error) {
    console.warn("Timer sound could not be played.", error);
  }
}

function getNotificationSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("notificationSettings") || "{}");
    return {
      homeworkLeadHours: [1, 3, 24].includes(Number(saved.homeworkLeadHours))
        ? Number(saved.homeworkLeadHours)
        : 24,
      dailyTime: /^\d{2}:\d{2}$/.test(saved.dailyTime) ? saved.dailyTime : "18:00",
      goalTime: /^\d{2}:\d{2}$/.test(saved.goalTime) ? saved.goalTime : "20:00"
    };
  } catch (error) {
    return { homeworkLeadHours: 24, dailyTime: "18:00", goalTime: "20:00" };
  }
}

function updateNotificationStatus() {
  const status = document.querySelector("#notification-status");
  const enableButton = document.querySelector("#enable-notifications");
  if (!status || !enableButton) return;

  if (!("Notification" in window)) {
    status.textContent = "Not supported in this browser";
    enableButton.disabled = true;
    enableButton.textContent = "Unavailable";
    return;
  }

  if (Notification.permission === "granted") {
    status.textContent = "Enabled";
    enableButton.textContent = "Enabled";
    enableButton.disabled = true;
  } else if (Notification.permission === "denied") {
    status.textContent = "Blocked — allow notifications in browser settings";
    enableButton.textContent = "Blocked";
    enableButton.disabled = true;
  } else {
    status.textContent = "Not enabled";
    enableButton.textContent = "Enable";
    enableButton.disabled = false;
  }
}

function sendNotification(title, body, tag) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return false;
  }

  const notification = new Notification(title, {
    body: body,
    icon: "favicon.svg",
    tag: tag
  });
  notification.onclick = function() {
    window.focus();
    notification.close();
  };
  return true;
}

function getReminderDateKey() {
  const now = new Date();
  return getLocalDateString(now);
}

function getTimeToday(timeValue) {
  const [hours, minutes] = timeValue.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function checkReminders() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  const now = new Date();
  const todayKey = getReminderDateKey();
  const todayMinutes = sessions
    .filter(function(session) {
      return session.date === todayKey;
    })
    .reduce(function(total, session) {
      return total + Number(session.duration || 0);
    }, 0);

  const dailyReminderKey = `dailyStudyReminder:${todayKey}`;
  if (
    todayMinutes === 0 &&
    now >= getTimeToday(reminderSettings.dailyTime) &&
    !localStorage.getItem(dailyReminderKey)
  ) {
    if (sendNotification(
      "Study Buddy reminder",
      "Take a focused study break and make progress today.",
      dailyReminderKey
    )) {
      localStorage.setItem(dailyReminderKey, "sent");
    }
  }

  const goalReminderKey = `goalReminder:${todayKey}`;
  const hasGoal = Boolean(localStorage.getItem("studyGoal"));
  if (
    hasGoal &&
    todayMinutes < goalHours * 60 &&
    now >= getTimeToday(reminderSettings.goalTime) &&
    !localStorage.getItem(goalReminderKey)
  ) {
    if (sendNotification(
      "Your study goal is waiting",
      `You have studied ${Math.round(todayMinutes)} of ${goalHours * 60} minutes today.`,
      goalReminderKey
    )) {
      localStorage.setItem(goalReminderKey, "sent");
    }
  }

  homework.forEach(function(task) {
    if (task.completed || !task.date || !task.id) return;
    const dateParts = task.date.split("-").map(Number);
    const dueAt = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
    const reminderAt = new Date(
      dueAt.getTime() - reminderSettings.homeworkLeadHours * 60 * 60 * 1000
    );
    const reminderKey =
      `homeworkReminder:${task.id}:${task.date}:${reminderSettings.homeworkLeadHours}`;

    if (now >= reminderAt && now < dueAt && !localStorage.getItem(reminderKey)) {
      if (sendNotification(
        "Homework reminder",
        `${textValue(task.title)} is due ${task.date}.`,
        reminderKey
      )) {
        localStorage.setItem(reminderKey, "sent");
      }
    }
  });
}

function updateRecentSessions() {
  const recentSessionsList = 
    document.querySelector("#recent-sessions-list");
  if (!recentSessionsList) return;
  recentSessionsList.innerHTML = "";

  if (sessions.length === 0) {
    recentSessionsList.innerHTML = emptyStateMarkup(
      "📚",
      "No study sessions yet",
      "Log your first focused session to see it here."
    );
    return;
  }

  const recentSessions = sessions
    .slice()
    .sort(function(a, b) {
      return textValue(b.date).localeCompare(textValue(a.date));
    })
    .slice(0, 3);
  recentSessions.forEach(function(session) {
    const card = document.createElement("div");
    card.classList.add("recent-session-item");
    card.innerHTML = `
    <strong>📚 ${escapeHtml(session.subject)}</strong>
    <span>⏱️ ${session.duration} min · 📅 ${escapeHtml(session.date)}</span>
    `;
    recentSessionsList.appendChild(card);
  });
}
const viewAllButton = document.querySelector("#view-all-button");
if (viewAllButton) {
  viewAllButton.addEventListener("click", function() {
    document.querySelector('.nav-item[data-page="sessions"]').click();
  });
}
const savedGoal = localStorage.getItem("studyGoal");
let goalHours = Number(savedGoal) || 4;
if (savedGoal) {
  goalDisplay.textContent = `Goal: ${savedGoal} Hours`;
}

/* Homework Dashboard Preview */
const dashboardHomeworkList = document.querySelector("#dashboard-homework-list");
function updateDashboardHomework() {
  dashboardHomeworkList.innerHTML = "";

  if (homework.length === 0) {
     dashboardHomeworkList.innerHTML = emptyStateMarkup(
       "✓",
       "No homework due today",
       "Your schedule is clear for now.",
       true
     );
     nextHomeworkDue.textContent = "No upcoming homework";
     todaysHomework.textContent = "None";
     return;
  }

  const todayString = getTodayString();
  const incompleteHomework = homework.filter(function(task) {
    return !task.completed;
  });
  const todayTasks = incompleteHomework.filter(function(task) {
    return task.date === todayString;
  });
  const upcomingTask = incompleteHomework
    .filter(function(task) {
      return textValue(task.date) >= todayString;
    })
    .sort(function(a, b) {
      return textValue(a.date).localeCompare(textValue(b.date));
    })[0];

  nextHomeworkDue.textContent = upcomingTask
    ? `${upcomingTask.title} · ${upcomingTask.date}`
    : "No upcoming homework";
  todaysHomework.textContent = todayTasks.length > 0
    ? `${todayTasks.length} assignment${todayTasks.length === 1 ? "" : "s"}`
    : "None";

  homework
    .slice()
    .sort(function(a, b) {
      return a.date.localeCompare(b.date);
    })
    .slice(0, 3)
    .forEach(function(task) {
    const item = document.createElement("div");
    item.classList.add("homework-preview-item");

    const title = document.createElement("strong");
    title.textContent = 
       `${task.completed ? "✅" : "⏳"} ${textValue(task.title)}`;

    const due = document.createElement("span");
     due.textContent = `📅 ${textValue(task.date)}`;

    item.append(title, due);
    dashboardHomeworkList.appendChild(item);
  });
}

/* Delete confirmation modal */
const deleteConfirmModal = document.querySelector("#delete-confirm-modal");
const deleteYesBtn = document.querySelector("#delete-yes");
const deleteNoBtn = document.querySelector("#delete-no");
let pendingDelete = null;

function askDeleteSession(onYes) {
  pendingDelete = onYes;
  deleteConfirmModal.classList.add("open");
}
deleteYesBtn.addEventListener("click", function() {
  deleteConfirmModal.classList.remove("open");
  if (pendingDelete) pendingDelete();
  pendingDelete = null;
});
deleteNoBtn.addEventListener("click", function() {
  deleteConfirmModal.classList.remove("open");
  pendingDelete = null;
});

/* timer */
const timerDisplay = document.querySelector(".timer-display");
const timerToggleButton = document.querySelector("#timer-toggle");
const resetButton = document.querySelector("#reset-button");
const breakButton = document.querySelector("#break-button");
const completeMessage = document.querySelector(".complete-message")
const timerSection = document.querySelector(".timer-section");

// Switch the whole timer between Study and Break looks
function setMode(mode) {
  const studyTab = document.querySelector("#study-button");
  const breakTab = document.querySelector("#break-button");
  if (mode === "break") {
    timerSection.classList.add("break-active");
    breakTab.classList.add("active");
    studyTab.classList.remove("active");
  } else {
    timerSection.classList.remove("break-active");
    studyTab.classList.add("active");
    breakTab.classList.remove("active");
  }
}
let isBreak = false;
let selectedMinutes = Number(localStorage.getItem("defaultTime")) || 50;
let timeLeft = selectedMinutes * 60;
let completedStudyMinutes = selectedMinutes;
let timer;

function updateTimerToggle() {
  const isRunning = Boolean(timer);
  timerToggleButton.textContent = isRunning ? "⏸ Pause" : "▶ Start";
  timerToggleButton.setAttribute(
    "aria-label",
    isRunning ? "Pause timer" : "Start timer"
  );
}

const timeOptions = document.querySelectorAll(".time-option[data-time]");
timeOptions.forEach(function(button) {
  button.addEventListener("click", function() {
    const minutes = Number(button.dataset.time);
    selectedMinutes = minutes;
    clearInterval(timer);
    timer = null;
    updateTimerToggle();
    isBreak = false;
    setMode("study");
    completeMessage.textContent = "";
    timeLeft = selectedMinutes * 60;
    updateTimer();
    timeOptions.forEach(function(btn) {
      btn.classList.remove("active-time");
    });
      button.classList.add("active-time");
  });
});
const customMinutesInput = document.querySelector("#custom-minutes");
const setCustomTimeButton = document.querySelector("#set-custom-time");
setCustomTimeButton.addEventListener("click", function() {
  const minutes = Number(customMinutesInput.value);
  if (!minutes || minutes < 1 || minutes > 600) {
    completeMessage.textContent = "⚠️ Please enter a time between 1 and 600 minutes.";
    return;
  }
  completeMessage.textContent = "";
  selectedMinutes = minutes;
  clearInterval(timer);
  timer = null;
  updateTimerToggle();
  isBreak = false;
  setMode("study");
  timeLeft = selectedMinutes * 60;
  updateTimer();
  timeOptions.forEach(function(btn) {
    btn.classList.remove("active-time");
  });
  setCustomTimeButton.classList.add("active-time");
  // Clear the box so it's ready for the next time
  customMinutesInput.value = "";
});

// Switch back to Study Mode (in case Break was clicked by accident)
const studyButton = document.querySelector("#study-button");
studyButton.addEventListener("click", function() {
  clearInterval(timer);
  timer = null;
  updateTimerToggle();
  isBreak = false;
  selectedMinutes = Number(localStorage.getItem("defaultTime")) || 50;
  timeLeft = selectedMinutes * 60;
  setMode("study");
  completeMessage.textContent = "";
  timeOptions.forEach(function(btn) {
    btn.classList.remove("active-time");
  });
  setCustomTimeButton.classList.remove("active-time");
  updateTimer();
});

breakButton.addEventListener("click", function() {
  clearInterval(timer);
  timer = null;
  updateTimerToggle();
  isBreak = true;
  const breakTime = Number(localStorage.getItem("breakTime")) || 10;
  selectedMinutes = breakTime;
  timeLeft = breakTime * 60;
  setMode("break");
  completeMessage.textContent = "";
  timeOptions.forEach(function(btn) {
    btn.classList.remove("active-time");
  });
  setCustomTimeButton.classList.remove("active-time");
  updateTimer();
});

// BREAK LENGTH OPTIONS
const breakOptions = document.querySelectorAll(".time-option[data-break]");
const customBreakInput = document.querySelector("#custom-break-minutes");
const setCustomBreakButton = document.querySelector("#set-custom-break");

function setBreakLength(minutes) {
  localStorage.setItem("breakTime", minutes);
  // If we're already on a break, update the timer right away
  if (isBreak) {
    clearInterval(timer);
    timer = null;
    updateTimerToggle();
    selectedMinutes = minutes;
    timeLeft = minutes * 60;
    updateTimer();
  }
}

breakOptions.forEach(function(button) {
  button.addEventListener("click", function() {
    setBreakLength(Number(button.dataset.break));
    breakOptions.forEach(function(btn) {
      btn.classList.remove("active-time");
    });
    setCustomBreakButton.classList.remove("active-time");
    button.classList.add("active-time");
  });
});

setCustomBreakButton.addEventListener("click", function() {
  const minutes = Number(customBreakInput.value);
  if (!minutes || minutes < 1 || minutes > 120) {
    completeMessage.textContent = "⚠️ Please enter a break time between 1 and 120 minutes.";
    return;
  }
  completeMessage.textContent = "";
  setBreakLength(minutes);
  breakOptions.forEach(function(btn) {
    btn.classList.remove("active-time");
  });
  setCustomBreakButton.classList.add("active-time");
  customBreakInput.value = "";
});

// Highlight the saved break length when the page loads
const savedBreak = Number(localStorage.getItem("breakTime")) || 10;
breakOptions.forEach(function(button) {
  if (Number(button.dataset.break) === savedBreak) {
    button.classList.add("active-time");
  }
});

timerToggleButton.addEventListener("click", function () {
  if (timer) {
    clearInterval(timer);
    timer = null;
    updateTimerToggle();
    return;
  }
  timer = setInterval(function() {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimer();
    } else {
      clearInterval(timer);
      timer = null; 
      updateTimerToggle();

      if (isBreak) {
        playTimerCompletionSound();
        completeMessage.textContent = 
          "🎉 Break Finished! Ready to study again?";
        isBreak = false;
        setMode("study");
        // Switch the timer back to study time, ready to go
        selectedMinutes = Number(localStorage.getItem("defaultTime")) || 50;
        timeLeft = selectedMinutes * 60;
        updateTimer();
      } else {
        playTimerCompletionSound();
        completeMessage.textContent = "🎉 Session Complete! Take a break.";
        completedStudyMinutes = selectedMinutes;
        isBreak = true;
        const breakTime = Number(localStorage.getItem("breakTime")) || 10;
        selectedMinutes = breakTime;
        timeLeft = breakTime * 60;
        setMode("break");
        updateTimer();
        sessionCompleteModal.classList.add("open");
      }
    }
  }, 1000);
  updateTimerToggle();
});

const sessionCompleteModal = document.querySelector("#session-complete-modal");
const modalYesButton = document.querySelector("#modal-yes");
const modalNoButton = document.querySelector("#modal-no");

modalYesButton.addEventListener("click", function () {
  sessionCompleteModal.classList.remove("open");
  document.querySelector('.nav-item[data-page="sessions"]').click();
  sessionForm.style.display = "block";
  document.querySelector("#duration").value = completedStudyMinutes;
});

modalNoButton.addEventListener("click", function () {
  sessionCompleteModal.classList.remove("open");
});

resetButton.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  updateTimerToggle();
  timeLeft = selectedMinutes * 60;
  updateTimer();
});
const timerText = document.querySelector("#timer-text");
function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft %60;
  timerText.textContent = 
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const totalSeconds = selectedMinutes * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;
  timerDisplay.style.setProperty("--progress", progress);
}
updateTimer();


/* Study Sessions */
const sortSessions = document.querySelector("#sort-sessions");
const subjectFilter = document.querySelector("#subject-filter")
const searchInput = document.querySelector("#search-input");
const addSessionButton = document.querySelector("#add-session-button");
const sessionForm = document.querySelector("#session-form");
const saveSessionButton = document.querySelector("#save-session");
const cancelSessionButton = document.querySelector("#cancel-session");
const sessionList = document.querySelector("#session-list");
const formMessage = document.querySelector("#form-message")
const sessionCount = document.querySelector("#session-count");
const totalTimeDisplay = document.querySelector("#total-time");
let editingSessionId = null;
let editingCard = null;
let editingOldDuration = 0;
const progressFill = document.querySelector(".progress-fill");
const progressText = document.querySelector("#progress-text");
const goalText = document.querySelector("#goal-progress");
const statsTotalTime = document.querySelector("#stats-total-time");
const statsTotalSessions = document.querySelector("#stats-total-sessions");
const statsAverageSessions = document.querySelector("#stats-average-sessions");
const statsLongestSessions = document.querySelector("#stats-longest-sessions");
const statsFavoriteSubject = document.querySelector("#stats-favorite-subject");
const statsBestStudyDay = document.querySelector("#stats-best-study-day");
const statsTotalDays = document.querySelector("#stats-total-days");
const subjectTimePie = document.querySelector("#subject-time-pie");
const subjectTimeLegend = document.querySelector("#subject-time-legend");
const dashboardWeeklyMinutes = document.querySelector("#dashboard-weekly-minutes");
const dashboardWeeklySessions = document.querySelector("#dashboard-weekly-sessions");
const dashboardWeekRange = document.querySelector("#dashboard-week-range");
const nextHomeworkDue = document.querySelector("#next-homework-due");
const todaysHomework = document.querySelector("#todays-homework");
let totalMinutes = 0;
progressFill.style.width = "0%";
let totalStudyTime = 0;
let totalSessions = 0;
let sessions = readStoredArray("sessions").map(function(session, index) {
  return {
    ...session,
    id: session.id ?? `${Date.now()}-${index}`,
    subject: textValue(session.subject),
    duration: Number(session.duration) || 0,
    date: textValue(session.date),
    notes: textValue(session.notes)
  };
});

function readStoredSubjects() {
  try {
    const savedSubjects = JSON.parse(localStorage.getItem("studySubjects") || "null");
    if (Array.isArray(savedSubjects)) {
      return savedSubjects
        .filter(function(subject) {
          return typeof subject === "string" && subject.trim();
        })
        .map(function(subject) {
          return subject.trim();
        });
    }
  } catch (error) {
    console.warn("Could not read saved subjects; rebuilding the subject list.", error);
  }

  return [...new Set(
    sessions
      .map(function(session) {
        return textValue(session.subject).trim();
      })
      .filter(Boolean)
  )];
}

let subjects = readStoredSubjects();
localStorage.setItem("studySubjects", JSON.stringify(subjects));
const subjectInput = document.querySelector("#subject");
const subjectOptions = document.querySelector("#subject-options");
const newSubjectInput = document.querySelector("#new-subject");
const addSubjectButton = document.querySelector("#add-subject");
const subjectsList = document.querySelector("#subjects-list");
const subjectsMessage = document.querySelector("#subjects-message");

function normalizeSubject(subject) {
  return textValue(subject).trim().toLocaleLowerCase();
}

function renderSubjectControls() {
  subjectFilter.innerHTML = '<option value="all">All Subjects</option>';
  subjectOptions.innerHTML = "";
  subjectsList.innerHTML = "";

  subjects
    .slice()
    .sort(function(a, b) {
      return a.localeCompare(b);
    })
    .forEach(function(subject) {
      const filterOption = document.createElement("option");
      filterOption.value = subject;
      filterOption.textContent = subject;
      subjectFilter.appendChild(filterOption);

      const datalistOption = document.createElement("option");
      datalistOption.value = subject;
      subjectOptions.appendChild(datalistOption);

      const subjectItem = document.createElement("div");
      subjectItem.className = "subject-list-item";
      subjectItem.innerHTML = `
        <span>${escapeHtml(subject)}</span>
        <button type="button" class="remove-subject" aria-label="Remove ${escapeHtml(subject)}" data-subject="${escapeHtml(subject)}">Remove</button>
      `;
      subjectsList.appendChild(subjectItem);
    });

  if (subjects.length === 0) {
    subjectsList.innerHTML = `
      <div class="subjects-empty">
        No subjects yet. Add your classes above to create your filter list.
      </div>
    `;
  }
}

function saveSubjects() {
  localStorage.setItem("studySubjects", JSON.stringify(subjects));
  renderSubjectControls();
}

renderSubjectControls();

addSubjectButton.addEventListener("click", function() {
  const subject = newSubjectInput.value.trim();
  if (!subject) {
    subjectsMessage.textContent = "Enter a subject name first.";
    return;
  }
  if (subjects.some(function(savedSubject) {
    return normalizeSubject(savedSubject) === normalizeSubject(subject);
  })) {
    subjectsMessage.textContent = "That subject is already on your list.";
    return;
  }

  subjects.push(subject);
  saveSubjects();
  newSubjectInput.value = "";
  subjectsMessage.textContent = `${subject} was added to your subject list.`;
});

newSubjectInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    addSubjectButton.click();
  }
});

subjectsList.addEventListener("click", function(event) {
  const removeButton = event.target.closest(".remove-subject");
  if (!removeButton) return;

  const subjectToRemove = removeButton.dataset.subject;
  subjects = subjects.filter(function(subject) {
    return normalizeSubject(subject) !== normalizeSubject(subjectToRemove);
  });
  if (normalizeSubject(subjectFilter.value) === normalizeSubject(subjectToRemove)) {
    subjectFilter.value = "all";
  }
  saveSubjects();
  subjectsMessage.textContent = `${subjectToRemove} was removed from your subject list.`;
  displaySessions(
    searchInput.value.toLowerCase(),
    subjectFilter.value,
    sortSessions.value
  );
});

addSessionButton.addEventListener("click", function () {
  sessionForm.style.display ="block";
});
cancelSessionButton.addEventListener("click", function () {
  sessionForm.style.display = "none";
});
saveSessionButton.addEventListener("click", function () {
  const subject = document.querySelector("#subject").value.trim();
  const durationInput = document.querySelector("#duration").value;
  const duration = Number(durationInput);
  const date = document.querySelector("#date").value;
  const notes = document.querySelector("#notes").value.trim();

  if (subject === "" || durationInput === "" || date === "") {
    formMessage.textContent = "Please fill out all fields.";
    return;
  }
  if (!(duration > 0)) {
    formMessage.textContent = "Duration must be a number greater than 0.";
    return;
  }
  formMessage.textContent = "";

  const sessionCard = document.createElement("div");
  sessionCard.classList.add("session-card");
  sessionCard.innerHTML = `
    <h3>📚${escapeHtml(subject)}</h3>
    <p>⏱️Duration: ${duration}</p>
    <p>📅Date: ${escapeHtml(date)}</p>
    <p>📝Notes: ${escapeHtml(notes)}</p>
    <button class="edit-button">✏️ Edit</button>
    <button class="delete-button">🗑️ Delete</button>
    `;

  const newSession = {
    id: editingSessionId !== null ? editingSessionId : Date.now(),
    subject: subject,
    duration: duration,
    date: date,
    notes: notes
  };

  const editButton = sessionCard.querySelector(".edit-button");
  editButton.addEventListener("click", function () {
    editingSessionId = newSession.id;
    editingCard = sessionCard;
    editingOldDuration = duration;
    document.querySelector("#subject").value = subject;
    document.querySelector("#duration").value = duration;
    document.querySelector("#date").value = date;
    document.querySelector("#notes").value = notes;
    sessionForm.style.display = "block";
  });

  const deleteButton = sessionCard.querySelector(".delete-button");
  deleteButton.addEventListener("click", function () {
    askDeleteSession(function () {
    sessionCard.remove();
    totalSessions--;
    totalMinutes -= duration;
    totalStudyTime -= duration;
    sessionCount.textContent = `${totalSessions} Sessions`;
    totalTimeDisplay.textContent = formatStudyHours(totalStudyTime);
    sessions = sessions.filter(function(s) {
      return s.id !== newSession.id;
    });
    localStorage.setItem("sessions", JSON.stringify(sessions));
    displaySessions();
    updateDashboard();
    renderCalendar();
    if (sessions.length === 0) {
      sessionList.innerHTML = emptyStateMarkup(
        "📝",
        "No study sessions yet",
        "Click “Add Session” to start your study log."
      );
    }
    });
  });

  if (editingSessionId === null) {
    sessions.push(newSession);
    totalSessions++;
    totalStudyTime += duration;
    totalMinutes += duration;
    displaySessions(
      searchInput.value.toLowerCase(),
      subjectFilter.value,
      sortSessions.value
    );
  } else {
    totalMinutes = totalMinutes - editingOldDuration + duration;
    totalStudyTime = totalStudyTime - editingOldDuration + duration;
    sessions = sessions.map(function(session) {
      if (session.id === editingSessionId) {
        return newSession;
      }
      return session;
    });
    editingCard.replaceWith(sessionCard);
    editingSessionId = null;
    editingCard = null;
    editingOldDuration = 0;
    displaySessions(
      searchInput.value.toLowerCase(),
      subjectFilter.value,
      sortSessions.value
    );
  }

  localStorage.setItem("sessions", JSON.stringify(sessions));
  updateDashboard();
  renderCalendar();

  sessionForm.style.display = "none";
  document.querySelector("#subject").value = "";
  document.querySelector("#duration").value = "";
  document.querySelector("#date").value = "";
  document.querySelector("#notes").value = "";
});
function sessionMatchesSubjectFilter(subject, selectedSubject) {
  if (selectedSubject === "all") {
    return true;
  }
  return normalizeSubject(subject) === normalizeSubject(selectedSubject);
}

function displaySessions(searchText = "", selectedSubject = "all", sortOption = "newest") {
  sessionList.innerHTML = "";
  let sortedSessions = [...sessions];
  if (sortOption === "newest") {
    sortedSessions.sort(function(a, b) {
      return textValue(b.date).localeCompare(textValue(a.date));
    });
  }
  if (sortOption === "oldest") {
    sortedSessions.sort(function(a, b) {
    return textValue(a.date).localeCompare(textValue(b.date));
    });
  }
  if (sortOption === "longest") {
    sortedSessions.sort(function(a, b) {
      return b.duration - a.duration;
    });
  }
  if (sortOption === "shortest") {
    sortedSessions.sort(function(a, b) {
      return a.duration - b.duration;
    });
  }
  if (sessions.length === 0) {
    sessionList.innerHTML = emptyStateMarkup(
      "📝",
      "No study sessions yet",
      "Click “Add Session” to start your study log."
    );
    return;
  }

  sortedSessions.forEach(function(session) {
    const matches =
      textValue(session.subject).toLowerCase().includes(searchText) ||
      textValue(session.notes).toLowerCase().includes(searchText);
    if (!matches) {
      return;
    }

    const subjectMatches = sessionMatchesSubjectFilter(
      session.subject,
      selectedSubject
    );
    if (!subjectMatches) {
        return;
      }    const sessionCard = document.createElement("div");
    sessionCard.classList.add("session-card");

    sessionCard.innerHTML = `
      <h3>📚 ${escapeHtml(session.subject)}</h3>
      <p>⏱️ Duration: ${session.duration} minutes</p>
      <p>📅 Date: ${escapeHtml(session.date)}</p>
      <p>📝 Notes: ${escapeHtml(session.notes)}</p>
      <button class="edit-button">Edit</button>
      <button class="delete-button">Delete</button>
    `;

    sessionList.appendChild(sessionCard);
    
    // EDIT BUTTON
    const editButton = sessionCard.querySelector(".edit-button");

    editButton.addEventListener("click", function() {

      editingSessionId = session.id;
      editingCard = sessionCard;
      editingOldDuration = Number(session.duration);

      document.querySelector("#subject").value = session.subject;
      document.querySelector("#duration").value = session.duration;
      document.querySelector("#date").value = session.date;
      document.querySelector("#notes").value = session.notes;

      sessionForm.style.display = "block";
    });


    // DELETE BUTTON
    const deleteButton = sessionCard.querySelector(".delete-button");

    deleteButton.addEventListener("click", function() {
      askDeleteSession(function() {
        sessions = sessions.filter(function(item) {
          return item.id !== session.id;
        });

        localStorage.setItem("sessions", JSON.stringify(sessions));

        displaySessions();
        updateStreak();
        updateDashboard();
        renderCalendar();
      });
    });

  });
  if (sessionList.children.length === 0) {
    sessionList.innerHTML = emptyStateMarkup(
      "🔎",
      "No matching sessions",
      "Try a different search or clear one of the filters."
    );
  }
}
subjectFilter.addEventListener("change", function() {
  const searchText = searchInput.value.toLowerCase();
  displaySessions(
    searchText, 
    subjectFilter.value, 
    sortSessions.value
  );
});
sortSessions.addEventListener("change", function() {
  const searchText = searchInput.value.toLowerCase();
  displaySessions(
    searchText, 
    subjectFilter.value, 
    sortSessions.value
  );
});
function updateDashboard() {
  totalSessions = sessions.length;
  totalStudyTime = 0;
  sessions.forEach(function(session){
    totalStudyTime += Number(session.duration);
  });
  sessionCount.textContent = `${totalSessions} Sessions`;
  totalTimeDisplay.textContent = formatStudyHours(totalStudyTime);

  totalMinutes = totalStudyTime;
  updateProgressBar();
  updateStatistics();
  updateWeeklyChart();
  updateDashboardWeeklySummary();
  updateStreak();
  updateAchievements();
  updateRecentSessions();
}

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateProgressBar() {
  const today = getTodayString();
  let todayMinutes = 0;
  sessions.forEach(function(session) {
    if (session.date === today) {
      todayMinutes += Number(session.duration);
    }
  });
  let progress = (todayMinutes / (goalHours * 60)) * 100;
  if (progress > 100) progress = 100;
  if (progress < 0) progress = 0;
  progressFill.style.width = progress + "%";
  const hours = (todayMinutes / 60).toFixed(1);
  if (localStorage.getItem("studyGoal")) {
    goalText.classList.remove("hidden");
    progressText.classList.remove("hidden");
    goalText.textContent = `${hours} / ${goalHours} Hours`;
    progressText.textContent = `${hours} / ${goalHours} Hours`;
  } else {
    goalText.classList.add("hidden");
    progressText.classList.add("hidden");
  }
}
displaySessions();
updateDashboard();
updateStreak();

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page-section");
const sidebar = document.querySelector("#sidebar");
const mobileMenuToggle = document.querySelector("#mobile-menu-toggle");
const mobileNavOverlay = document.querySelector("#mobile-nav-overlay");
const profileSettingsButton = document.querySelector("#profile-settings-button");

function setMobileNav(open) {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  open = Boolean(open && isMobile);
  sidebar.classList.toggle("mobile-open", open);
  mobileNavOverlay.classList.toggle("open", open);
  mobileMenuToggle.classList.toggle("is-open", open);
  mobileMenuToggle.setAttribute("aria-expanded", String(open));
  mobileMenuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.body.classList.toggle("nav-open", open);
  document.documentElement.classList.toggle("nav-open", open);
}

mobileMenuToggle.addEventListener("click", function() {
  setMobileNav(!sidebar.classList.contains("mobile-open"));
});
mobileNavOverlay.addEventListener("click", function() {
  setMobileNav(false);
});

profileSettingsButton.addEventListener("click", function() {
  const settingsNavItem = document.querySelector('.nav-item[data-page="settings"]');
  if (settingsNavItem) {
    settingsNavItem.click();
  }
});

navItems.forEach(function(item) {

  item.addEventListener("click", function() {

    const page = item.dataset.page;

    pages.forEach(function(section) {
      section.classList.remove("active");
    });

    const targetSection = document.getElementById(page);
    if (targetSection) {
      targetSection.classList.add("active");
    }

    navItems.forEach(function(nav) {
      nav.classList.remove("active");
    });

    item.classList.add("active");
    setMobileNav(false);

  });

});

searchInput.addEventListener("input", function() {
  const searchText = searchInput.value.toLowerCase();
  displaySessions(
    searchText, 
    subjectFilter.value, 
    sortSessions.value
  );
});
sessions.forEach(function(sessions) {
});

/* Weekly Chart */
function updateWeeklyChart() {
    const totals = [0, 0, 0, 0, 0, 0, 0];
    const weekStart = new Date();
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    const weekStartString = getLocalDateString(weekStart);
    const weekEndString = getLocalDateString(weekEnd);

    sessions.forEach(function(session) {
        if (session.date < weekStartString || session.date > weekEndString) {
          return;
        }
        const dateParts = session.date.split("-").map(Number);
        const day = new Date(
          dateParts[0],
          dateParts[1] - 1,
          dateParts[2]
        ).getDay();
        totals[day] += Number(session.duration);
    });

    const maxMinutes = Math.max(...totals, 1);

    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];

    totals.forEach(function(minutes, index) {
        const bar = document.querySelector("#bar" + index);
        const formattedTime = minutes >= 60
          ? `${(minutes / 60).toFixed(1)} hours`
          : `${minutes} minutes`;
        const height = (minutes / maxMinutes) * 160;

        bar.style.height = height + "px";
        bar.setAttribute(
          "aria-label",
          `${dayNames[index]}: ${formattedTime} studied`
        );
        bar.setAttribute(
          "data-tooltip",
          `${dayNames[index]} · ${formattedTime}`
        );
    });
}

function updateDashboardWeeklySummary() {
  const weekStart = new Date();
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekStartString = getLocalDateString(weekStart);
  const weekEndString = getLocalDateString(weekEnd);
  let minutes = 0;
  let weekSessions = 0;

  sessions.forEach(function(session) {
    if (session.date >= weekStartString && session.date <= weekEndString) {
      minutes += Number(session.duration);
      weekSessions += 1;
    }
  });

  dashboardWeeklyMinutes.textContent = `${minutes} min`;
  dashboardWeeklySessions.textContent = String(weekSessions);
  dashboardWeekRange.textContent =
    `${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ` +
    `${weekEnd.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
}

/* Statistics */
function updateStatistics() {
  let statsMinutes = 0;
  let longest = 0;
  const subjectCounts = {};
  const subjectMinutes = {};
  const dayMinutes = [0, 0, 0, 0, 0, 0, 0];
  const studiedDates = new Set();

  sessions.forEach(function(session) {
    const duration = Number(session.duration);
    statsMinutes += duration;
    studiedDates.add(session.date);
    if (duration > longest) {
      longest = duration;
    }
    if (session.subject) {
      subjectCounts[session.subject] = (subjectCounts[session.subject] || 0) + 1;
      subjectMinutes[session.subject] = (subjectMinutes[session.subject] || 0) + duration;
    }
    const dateParts = session.date.split("-").map(Number);
    const day = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).getDay();
    dayMinutes[day] += duration;
  });

  const count = sessions.length;
  const average = count > 0 ? Math.round(statsMinutes / count) : 0;

  let favorite = "None";
  let favoriteCount = 0;
  for (const subject in subjectCounts) {
    if (subjectCounts[subject] > favoriteCount) {
      favoriteCount = subjectCounts[subject];
      favorite = subject;
    }
  }

  statsTotalTime.textContent = (statsMinutes / 60).toFixed(1) + " Hours";
  statsTotalSessions.textContent = count + " Sessions";
  statsAverageSessions.textContent = average + " Min";
  statsLongestSessions.textContent = longest + " Min";
  statsFavoriteSubject.textContent = favorite;
  statsTotalDays.textContent = `${studiedDates.size} ${studiedDates.size === 1 ? "Day" : "Days"}`;

  const bestDayMinutes = Math.max(...dayMinutes);
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  statsBestStudyDay.textContent = bestDayMinutes > 0
    ? `${dayNames[dayMinutes.indexOf(bestDayMinutes)]} (${bestDayMinutes} min)`
    : "No data";
  updateSubjectTimePie(subjectMinutes, statsMinutes);
}

function updateSubjectTimePie(subjectMinutes, totalMinutes) {
  const subjects = Object.keys(subjectMinutes);
  subjectTimeLegend.innerHTML = "";

  if (subjects.length === 0 || totalMinutes === 0) {
    subjectTimePie.style.background = "var(--chip-bg)";
    const empty = document.createElement("span");
    empty.textContent = "No study data yet";
    subjectTimeLegend.appendChild(empty);
    return;
  }

  const colors = ["#7C5CFF", "#10B981", "#F97316", "#3B82F6", "#EC4899", "#EAB308"];
  let start = 0;
  const slices = [];
  subjects.forEach(function(subject, index) {
    const percentage = (subjectMinutes[subject] / totalMinutes) * 100;
    slices.push(`${colors[index % colors.length]} ${start}% ${start + percentage}%`);
    start += percentage;

    const legendItem = document.createElement("div");
    legendItem.classList.add("subject-time-legend-item");
    const swatch = document.createElement("i");
    swatch.style.backgroundColor = colors[index % colors.length];
    const label = document.createElement("span");
    label.textContent = `${subject}: ${subjectMinutes[subject]} min`;
    legendItem.append(swatch, label);
    subjectTimeLegend.appendChild(legendItem);
  });
  subjectTimePie.style.background = `conic-gradient(${slices.join(", ")})`;
}

/* dashboard quotes */
const quotes = [
  "Believe you can and you're halfway there.",
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.", 
  "Do something today that your future self will thank you for.", 
  "Success is the sum of small efforts, repeated day in and day out.",
  "Don't watch the clock; do what it does. Keep going.",
  "Small progress is still progress.",
  "You don’t have to be great to start, but you have to start to be great.",
  "study now so your future self will thank you later.",
  "Consistency beats motivation.",
  "The expert in anything was once a beginner.",
  "One focused hour today is better than none.",
  "Dream big. Start small. Stay consistent."
];

const quoteDisplay = document.querySelector("#daily-quote");
const quoteDateKey = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");
const savedQuoteDate = localStorage.getItem("dailyQuoteDate");
let dailyQuoteIndex = Number(localStorage.getItem("dailyQuoteIndex"));

// Pick one quote for the whole day instead of changing on every refresh.
if (
  savedQuoteDate !== quoteDateKey ||
  !Number.isInteger(dailyQuoteIndex) ||
  dailyQuoteIndex < 0 ||
  dailyQuoteIndex >= quotes.length
) {
  dailyQuoteIndex = Math.floor(Math.random() * quotes.length);
  localStorage.setItem("dailyQuoteDate", quoteDateKey);
  localStorage.setItem("dailyQuoteIndex", String(dailyQuoteIndex));
}

quoteDisplay.textContent = quotes[dailyQuoteIndex];

// CALENDAR
const monthYear = document.querySelector("#month-year");
const calendarGrid = document.querySelector("#calendar-grid");
const previousMonth = document.querySelector("#previous-month");
const nextMonth = document.querySelector("#next-month");

let currentDate = new Date();

function renderCalendar() {
    calendarGrid.innerHTML = "";
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent =
        currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth =
        new Date(year, month + 1, 0).getDate();

    // Empty spaces
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarGrid.appendChild(empty);
    }

    // Days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const dayBox = document.createElement("div");
        dayBox.classList.add("calendar-day");
        const dayNumber = document.createElement("span");
        dayNumber.classList.add("calendar-day-number");
        dayNumber.textContent = day;
        dayBox.appendChild(dayNumber);

        // The full date for this box, like "2026-07-24"
        const dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        // Highlight today
        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dayBox.classList.add("today");
        }

        // Highlight days based on study sessions and homework due dates
        const sessionCount = sessions.filter(function(session) {
            return session.date === dateString;
        }).length;
        const homeworkCount = homework.filter(function(task) {
            return task.date === dateString;
        }).length;
        const hasSessions = sessionCount > 0;
        const hasHomework = homeworkCount > 0;

        if (hasSessions || hasHomework) {
            dayBox.classList.add("has-event");
        }
        if (hasSessions) {
            dayBox.classList.add("has-session");
        }
        if (hasSessions && hasHomework) {
            dayBox.classList.add("has-session-and-homework");
        } else if (hasSessions) {
            dayBox.classList.add("has-session-only");
        } else if (hasHomework) {
            dayBox.classList.add("has-homework-only");
        }
        const countLabel = document.createElement("span");
        countLabel.classList.add("calendar-session-count");
        const eventLabels = [];
        if (hasSessions) {
            eventLabels.push(`${sessionCount} ${sessionCount === 1 ? "session" : "sessions"}`);
        }
        if (hasHomework) {
            eventLabels.push(`${homeworkCount} homework`);
        }
        countLabel.textContent = eventLabels.length > 0 ? eventLabels.join(" · ") : "No events";
        dayBox.setAttribute(
          "aria-label",
          `${dateString}: ${eventLabels.length > 0 ? eventLabels.join(" and ") : "No events"}`
        );
        dayBox.appendChild(countLabel);

        // Show sessions when a day is clicked
        dayBox.addEventListener("click", function() {
            document.querySelectorAll(".calendar-day").forEach(function(d) {
                d.classList.remove("selected");
            });
            dayBox.classList.add("selected");
            showSessionsForDate(dateString, day, month, year);
        });

        calendarGrid.appendChild(dayBox);
    }
}

// Show study sessions and homework for a clicked calendar day
const calendarSessions = document.querySelector("#calendar-sessions");
function showSessionsForDate(dateString, day, month, year) {
    const daySessions = sessions.filter(function(session) {
        return session.date === dateString;
    });
    const dayHomework = homework.filter(function(task) {
        return task.date === dateString;
    });

    calendarSessions.innerHTML = "";

    if (daySessions.length === 0 && dayHomework.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No study sessions or homework on this day.";
        calendarSessions.appendChild(emptyMessage);
        return;
    }

    const monthName = new Date(year, month, day).toLocaleString("default", { month: "long" });
    const heading = document.createElement("h3");
    heading.textContent = `Plans for ${monthName} ${day}, ${year}`;
    calendarSessions.appendChild(heading);

    if (daySessions.length > 0) {
      const sessionsHeading = document.createElement("h4");
      sessionsHeading.textContent = "Study Sessions";
      calendarSessions.appendChild(sessionsHeading);
    }

    daySessions.forEach(function(session) {
        const card = document.createElement("div");
        card.classList.add("session-card");

        const subject = document.createElement("h3");
        subject.textContent = `📚 ${session.subject}`;

        const duration = document.createElement("p");
        duration.textContent = `⏱️ Duration: ${session.duration} minutes`;

        const notes = document.createElement("p");
        notes.textContent = `📝 Notes: ${session.notes}`;

        card.appendChild(subject);
        card.appendChild(duration);
        card.appendChild(notes);
        calendarSessions.appendChild(card);
    });

    if (dayHomework.length > 0) {
      const homeworkHeading = document.createElement("h4");
      homeworkHeading.textContent = "Homework";
      calendarSessions.appendChild(homeworkHeading);
    }

    dayHomework.forEach(function(task) {
        const card = document.createElement("div");
        card.classList.add("session-card", "calendar-homework-card");

        const title = document.createElement("h3");
        title.textContent = `📋 ${task.title}`;

        const subject = document.createElement("p");
        subject.textContent = `📚 Subject: ${task.subject}`;

        const status = document.createElement("p");
        status.textContent = task.completed ? "✅ Completed" : "📝 To do";

        const notes = document.createElement("p");
        notes.textContent = `📝 Notes: ${task.notes}`;

        card.append(title, subject, status, notes);
        calendarSessions.appendChild(card);
    });
}
// Calendar navigation arros
previousMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// DARK MODE
const darkModeToggle = document.querySelector("#dark-mode-toggle");

// Check if dark mode was already saved
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  darkModeToggle.checked = true;
}

// Turn dark mode on/off 
darkModeToggle.addEventListener("change", () => {
  if (darkModeToggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("darkMode", "enabled");

  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("darkMode", "disabled");
  }
});
// PROFILE SETTINGS 
const usernameInput = document.getElementById("username");
const roleInput = document.getElementById("role");
const bioInput = document.getElementById("bio");
const saveProfileButton = document.getElementById("save-profile");

// UPDATE SIDEBAR PROFILE
const sidebarName = document.getElementById("sidebar-name");
const sidebarRole = document.getElementById("sidebar-role");
const sidebarBio = document.getElementById("sidebar-bio");

if (localStorage.getItem("username")) {
  sidebarName.textContent = localStorage.getItem("username");
}
if (localStorage.getItem("role")) {
  sidebarRole.textContent = localStorage.getItem("role");
}
if (localStorage.getItem("bio")) {
  sidebarBio.textContent = localStorage.getItem("bio");
}
saveProfileButton.addEventListener("click", () => {
  const name = usernameInput.value.trim() || "Nicole";
  const role = roleInput.value.trim() || "Student";
  const bio = bioInput.value.trim() || "I love studying!";
  localStorage.setItem("username", name);
  localStorage.setItem("role", role);
  localStorage.setItem("bio", bio);
  sidebarName.textContent = name;
  sidebarRole.textContent = role;
  sidebarBio.textContent = bio;
  usernameInput.value = "";
  roleInput.value = "";
  bioInput.value = "";
});

// TIMER SETTINGS

const defaultTimeInput = document.querySelector("#default-time");
const breakTimeInput = document.querySelector("#break-time");
const saveTimerSettings = document.querySelector("#save-timer-settings");

saveTimerSettings.addEventListener("click", function() {
    const newDefault = Number(defaultTimeInput.value);
    const newBreak = Number(breakTimeInput.value);
    if (!newDefault || newDefault < 1 || newDefault > 600) {
        alert("⚠️ Enter a study time between 1 and 600 minutes.");
        return;
    }
    if (!newBreak || newBreak < 1 || newBreak > 120) {
        alert("⚠️ Enter a break time between 1 and 120 minutes.");
        return;
    }
    localStorage.setItem("defaultTime", defaultTimeInput.value);
    localStorage.setItem("breakTime", breakTimeInput.value);
    // Clear the boxes so they're ready for next time
    defaultTimeInput.value = "";
    breakTimeInput.value = "";
    // Apply the new default to the timer right away (if it's not running)
    if (!timer) {
        selectedMinutes = newDefault;
        timeLeft = selectedMinutes * 60;
        updateTimer();
    }
    alert("Timer settings saved!");
});

// NOTIFICATIONS & REMINDERS
const notificationStatus = document.querySelector("#notification-status");
const enableNotificationsButton = document.querySelector("#enable-notifications");
const homeworkReminderLead = document.querySelector("#homework-reminder-lead");
const dailyReminderTime = document.querySelector("#daily-reminder-time");
const goalReminderTime = document.querySelector("#goal-reminder-time");
const timerSoundToggle = document.querySelector("#timer-sound-toggle");
const saveNotificationSettingsButton = document.querySelector("#save-notification-settings");
const notificationSettingsMessage = document.querySelector("#notification-settings-message");

homeworkReminderLead.value = String(reminderSettings.homeworkLeadHours);
dailyReminderTime.value = reminderSettings.dailyTime;
goalReminderTime.value = reminderSettings.goalTime;
timerSoundToggle.checked = timerSoundEnabled;
updateNotificationStatus();

enableNotificationsButton.addEventListener("click", async function() {
  if (!("Notification" in window)) {
    updateNotificationStatus();
    return;
  }

  try {
    await Notification.requestPermission();
    updateNotificationStatus();
    if (Notification.permission === "granted") {
      sendNotification(
        "Study Buddy notifications enabled",
        "You’ll receive reminders while the app is open.",
        "notifications-enabled"
      );
    }
  } catch (error) {
    notificationStatus.textContent = "Permission request was unavailable";
  }
});

saveNotificationSettingsButton.addEventListener("click", function() {
  reminderSettings = {
    homeworkLeadHours: Number(homeworkReminderLead.value),
    dailyTime: dailyReminderTime.value || "18:00",
    goalTime: goalReminderTime.value || "20:00"
  };
  timerSoundEnabled = timerSoundToggle.checked;
  localStorage.setItem("notificationSettings", JSON.stringify(reminderSettings));
  localStorage.setItem("timerSoundEnabled", String(timerSoundEnabled));
  notificationSettingsMessage.textContent =
    "Notification settings saved. Reminders run while the app is open.";
  checkReminders();
});

/* Homework age */
const addHomeworkButton = document.querySelector("#add-homework-button");
const homeworkForm = document.querySelector("#homework-form");
const cancelHomeworkButton = document.querySelector("#cancel-homework");

addHomeworkButton.addEventListener("click", function () {
  homeworkForm.style.display = "flex";
});

cancelHomeworkButton.addEventListener("click", function () {
  homeworkForm.style.display = "none";
}); 

// HOMEWORK 
const homeworkTitle = document.querySelector("#homework-title");
const homeworkSubject = document.querySelector("#homework-subject");
const homeworkDate = document.querySelector("#homework-date");
const homeworkDateField = document.querySelector(".homework-date-field");
const homeworkNotes = document.querySelector("#homework-notes");
const saveHomeworkButton = document.querySelector("#save-homework");
const homeworkList = document.querySelector("#homework-list");
const homeworkProgressText = document.querySelector("#homework-progress-text");
const homeworkProgressFill = document.querySelector("#homework-progress-fill");

let homework = readStoredArray("homework").map(function(task) {
  return {
    ...task,
    title: textValue(task.title),
    subject: textValue(task.subject),
    date: textValue(task.date),
    notes: textValue(task.notes),
    completed: Boolean(task.completed)
  };
});

// Give any old homework items an id (just like sessions have)
homework.forEach(function(task, index) {
  if (!task.id) {
    task.id = Date.now() + index;
  }
});
localStorage.setItem("homework", JSON.stringify(homework));
renderCalendar();

let editingHomeworkId = null;

function updateHomeworkDatePlaceholder() {
  homeworkDateField.classList.toggle("has-value", Boolean(homeworkDate.value));
}

homeworkDate.addEventListener("input", updateHomeworkDatePlaceholder);
homeworkDate.addEventListener("change", updateHomeworkDatePlaceholder);
updateHomeworkDatePlaceholder();

const homeworkSearch = document.querySelector("#homework-search");
const homeworkFilter = document.querySelector("#homework-filter");
const homeworkSort = document.querySelector("#homework-sort");

document.querySelector("#view-homework-button").addEventListener("click", function () {
  document.querySelector('.nav-item[data-page="homework"]').click();
}); 

//Display Saved Homework 
function displayHomework(searchText = "", filterOption = "all", sortOption = "soonest") {
  homeworkList.innerHTML = "";
  updateHomeworkProgress();

  if (homework.length === 0) {
    homeworkList.innerHTML = emptyStateMarkup(
      "✓",
      "No homework yet",
      "Add an assignment to keep your study plan moving."
    );
    return;
  }

  // Sort by due date
  let sortedHomework = [...homework];
  if (sortOption === "soonest") {
    sortedHomework.sort(function(a, b) {
      return textValue(a.date).localeCompare(textValue(b.date));
    });
  }
  if (sortOption === "latest") {
    sortedHomework.sort(function(a, b) {
      return textValue(b.date).localeCompare(textValue(a.date));
    });
  }

  sortedHomework.forEach(function(task) {
    // Search by title, subject, or notes
    const matches =
      textValue(task.title).toLowerCase().includes(searchText) ||
      textValue(task.subject).toLowerCase().includes(searchText) ||
      textValue(task.notes).toLowerCase().includes(searchText);
    if (!matches) {
      return;
    }

    // Filter by completed / to do
    if (filterOption === "todo" && task.completed) {
      return;
    }
    if (filterOption === "completed" && !task.completed) {
      return;
    }

    const homeworkCard = document.createElement("div");
    homeworkCard.classList.add("homework-item");
    if (task.completed) {
      homeworkCard.classList.add("completed");
    }

    // Top row: checkbox + title + subject pill
    const topRow = document.createElement("div");
    topRow.classList.add("homework-top");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", function() {
      completeHomework(task.id);
    });

    const title = document.createElement("h3");
    title.textContent = textValue(task.title);

    const subject = document.createElement("span");
    subject.classList.add("homework-subject");
    subject.textContent = `📚 ${textValue(task.subject)}`;

    topRow.append(checkbox, title, subject);

    // Details: due date + notes
    const details = document.createElement("div");
    details.classList.add("homework-details");

    const dueDate = document.createElement("p");
    dueDate.textContent = `📅 Due: ${textValue(task.date)}`;

    const notes = document.createElement("p");
    notes.textContent = `📝 ${textValue(task.notes)}`;

    details.append(dueDate, notes);

    const status = getHomeworkStatus(task);
    const statusBadge = document.createElement("span");
    statusBadge.classList.add("homework-status-badge", status.className);
    statusBadge.textContent = status.label;
    topRow.appendChild(statusBadge);

    // Edit button
    const editButton = document.createElement("button");
    editButton.classList.add("edit-homework-button");
    editButton.textContent = "✏️ Edit";
    editButton.addEventListener("click", function() {
      editingHomeworkId = task.id;
      homeworkTitle.value = textValue(task.title);
      homeworkSubject.value = textValue(task.subject);
      homeworkDate.value = textValue(task.date);
      updateHomeworkDatePlaceholder();
      homeworkNotes.value = textValue(task.notes);
      homeworkForm.style.display = "flex";
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-homework-button");
    deleteButton.textContent = "🗑️ Delete";
    deleteButton.addEventListener("click", function() {
      deleteHomework(task.id);
    });

    const buttonRow = document.createElement("div");
    buttonRow.classList.add("homework-buttons");
    buttonRow.append(editButton, deleteButton);

    homeworkCard.append(topRow, details, buttonRow);
    homeworkList.appendChild(homeworkCard);
  });
  if (homeworkList.children.length === 0) {
    homeworkList.innerHTML = emptyStateMarkup(
      "🔎",
      "No matching homework",
      "Try a different search or change the selected filter."
    );
  }
}

function getHomeworkStatus(task) {
  if (task.completed) {
    return { label: "Completed", className: "status-completed" };
  }

  const todayString = getTodayString();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowString = getLocalDateString(tomorrow);

  if (task.date < todayString) {
    return { label: "Overdue", className: "status-overdue" };
  }
  if (task.date === todayString) {
    return { label: "Due today", className: "status-today" };
  }
  if (task.date === tomorrowString) {
    return { label: "Due tomorrow", className: "status-tomorrow" };
  }
  return { label: "Upcoming", className: "status-upcoming" };
}

function updateHomeworkProgress() {
  const total = homework.length;
  const completed = homework.filter(function(task) {
    return task.completed;
  }).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  homeworkProgressText.textContent = `${completed} of ${total} completed`;
  homeworkProgressFill.style.width = `${percentage}%`;
  homeworkProgressFill.setAttribute("aria-valuenow", String(percentage));
}

// Save Homework (new or edited)
saveHomeworkButton.addEventListener("click", function() {
  const title = homeworkTitle.value.trim();
  const subject = homeworkSubject.value.trim();
  const date = homeworkDate.value;
  const notes = homeworkNotes.value.trim();

  if (!title || !subject || !date) {
    alert("Please enter an assignment title, subject, and due date.");
    return;
  }

  if (editingHomeworkId !== null) {
    // We are editing an existing homework
    homework.forEach(function(task) {
      if (task.id === editingHomeworkId) {
        task.title = title;
        task.subject = subject;
        task.date = date;
        task.notes = notes;
      }
    });
    editingHomeworkId = null;
  } else {
    const newHomework = {
      id: Date.now(),
      title,
      subject,
      date,
      notes,
      completed: false
    };
    homework.push(newHomework);
  }
  localStorage.setItem(
    "homework",
    JSON.stringify(homework)
  );

  refreshHomework();
  updateDashboardHomework();
  renderCalendar();

  homeworkTitle.value = "";
  homeworkSubject.value = "";
  homeworkDate.value = "";
  updateHomeworkDatePlaceholder();
  homeworkNotes.value = "";

  document.querySelector("#homework-form").style.display = "none";
});

// Delete Homework
function deleteHomework(id) {
  homework = homework.filter(function(task) {
    return task.id !== id;
  });
  localStorage.setItem(
    "homework",
    JSON.stringify(homework)
  );
  refreshHomework();
  updateDashboardHomework();
  renderCalendar();
}

function completeHomework(id) {
  homework.forEach(function(task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });
  localStorage.setItem(
    "homework",
    JSON.stringify(homework)
  ); 
  refreshHomework();
  updateDashboardHomework();
  renderCalendar();
}

// Re-display homework using the current search / filter / sort choices
function refreshHomework() {
  displayHomework(
    homeworkSearch.value.toLowerCase(),
    homeworkFilter.value,
    homeworkSort.value
  );
}

homeworkSearch.addEventListener("input", refreshHomework);
homeworkFilter.addEventListener("change", refreshHomework);
homeworkSort.addEventListener("change", refreshHomework);

/* Study Planner */
const studyPlannerForm = document.querySelector("#study-planner-form");
const plannerSubject = document.querySelector("#planner-subject");
const plannerAssignment = document.querySelector("#planner-assignment");
const plannerTestDate = document.querySelector("#planner-test-date");
const plannerTotalHours = document.querySelector("#planner-total-hours");
const plannerFormMessage = document.querySelector("#planner-form-message");
const plannerOutput = document.querySelector("#planner-output");
const plannerPlansList = document.querySelector("#planner-plans-list");
let plannerPlans = [];

function getPlannerDateString(date) {
  return getLocalDateString(date);
}

function formatPlannerDate(dateString, includeYear = false) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(includeYear ? { year: "numeric" } : {})
  });
}

function getPlannerDays(testDateString) {
  const todayString = getPlannerDateString(new Date());
  const [todayYear, todayMonth, todayDay] = todayString.split("-").map(Number);
  const [testYear, testMonth, testDay] = testDateString.split("-").map(Number);
  const start = new Date(todayYear, todayMonth - 1, todayDay);
  const end = new Date(testYear, testMonth - 1, testDay);
  const days = [];

  for (let cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
    days.push(getPlannerDateString(cursor));
  }
  return days;
}

function allocatePlannerHours(totalHours, dayCount) {
  const totalQuarterHours = Math.round(totalHours * 4);
  const allocations = Array(dayCount).fill(0);
  const weights = Array.from({ length: dayCount }, function(_, index) {
    return 1 + (index / Math.max(dayCount - 1, 1));
  });
  const weightTotal = weights.reduce(function(sum, weight) {
    return sum + weight;
  }, 0);
  const exactUnits = weights.map(function(weight) {
    return (totalQuarterHours * weight) / weightTotal;
  });

  exactUnits.forEach(function(units, index) {
    allocations[index] = Math.floor(units);
  });

  let remainingUnits = totalQuarterHours - allocations.reduce(function(sum, units) {
    return sum + units;
  }, 0);
  const remainderOrder = exactUnits
    .map(function(units, index) {
      return { index, remainder: units - Math.floor(units) };
    })
    .sort(function(a, b) {
      return b.remainder - a.remainder;
    });

  let remainderIndex = 0;
  while (remainingUnits > 0) {
    allocations[remainderOrder[remainderIndex % remainderOrder.length].index] += 1;
    remainingUnits -= 1;
    remainderIndex += 1;
  }

  return allocations.map(function(units) {
    return units / 4;
  });
}

function getPlannerFocus(index, totalDays) {
  if (totalDays === 1) return "Final review";
  if (index === totalDays - 1) return "Final review & confidence check";
  if (index >= Math.ceil(totalDays * 0.7)) return "Practice & review";
  return "Learn & build your notes";
}

function saveStudyPlans() {
  localStorage.setItem("studyPlans", JSON.stringify(plannerPlans));
  localStorage.removeItem("studyPlan");
}

function createPlannerPlanId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizePlannerPlan(plan) {
  if (!plan || typeof plan !== "object" || !Array.isArray(plan.days) || plan.days.length === 0) {
    return null;
  }

  return {
    ...plan,
    id: textValue(plan.id) || createPlannerPlanId(),
    days: plan.days.map(function(day) {
      return {
        ...day,
        completed: Boolean(day.completed)
      };
    })
  };
}

function renderStudyPlan(plan, isCompact = false) {
  const planCard = document.createElement("article");
  planCard.className = "planner-saved-plan";

  const planHeader = document.createElement("div");
  planHeader.className = "planner-saved-plan-header";

  const titleText = `${textValue(plan.subject)}: ${textValue(plan.assignment)}`;
  const planTitle = document.createElement("h3");
  const clearPlanButton = document.createElement("button");
  clearPlanButton.type = "button";
  clearPlanButton.className = "secondary-button planner-clear-plan";
  clearPlanButton.textContent = "Clear Plan";
  clearPlanButton.setAttribute("aria-label", `Clear study plan for ${titleText}`);
  clearPlanButton.addEventListener("click", function() {
    plannerPlans = plannerPlans.filter(function(savedPlan) {
      return savedPlan.id !== plan.id;
    });
    saveStudyPlans();
    renderStudyPlans();
  });

  if (isCompact) {
    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "planner-plan-toggle";
    toggleButton.setAttribute("aria-expanded", "false");
    toggleButton.setAttribute("aria-label", `Expand study plan for ${titleText}`);
    planTitle.textContent = titleText;

    const toggleIcon = document.createElement("span");
    toggleIcon.className = "planner-plan-toggle-icon";
    toggleIcon.setAttribute("aria-hidden", "true");
    toggleIcon.textContent = "⌄";
    toggleButton.append(planTitle, toggleIcon);
    planHeader.append(toggleButton, clearPlanButton);
  } else {
    planTitle.textContent = titleText;
    planHeader.append(planTitle, clearPlanButton);
  }
  planCard.appendChild(planHeader);

  const planDetails = document.createElement("div");
  planDetails.className = "planner-plan-details";
  planDetails.hidden = isCompact;

  const summary = document.createElement("div");
  summary.className = "planner-summary";
  [
    [`${plan.totalHours} hrs`, "Total study time"],
    [`${plan.days.length}`, "Study days"],
    [formatPlannerDate(plan.testDate, true), "Test date"]
  ].forEach(function(item) {
    const summaryItem = document.createElement("div");
    const value = document.createElement("strong");
    const label = document.createElement("span");
    value.textContent = item[0];
    label.textContent = item[1];
    summaryItem.append(value, label);
    summary.appendChild(summaryItem);
  });
  planDetails.appendChild(summary);

  const timeline = document.createElement("div");
  timeline.className = "planner-timeline";

  plan.days.forEach(function(day, index) {
    const dayCard = document.createElement("article");
    const hasStudyTime = day.hours > 0;
    dayCard.className = `planner-day${hasStudyTime ? "" : " planner-rest-day"}${day.completed ? " planner-day-completed" : ""}`;

    const dayCheckLabel = document.createElement("label");
    dayCheckLabel.className = "planner-day-check";
    const dayCheckbox = document.createElement("input");
    dayCheckbox.type = "checkbox";
    dayCheckbox.checked = day.completed;
    dayCheckbox.setAttribute("aria-label", `Mark day ${index + 1} complete`);
    const dayCheckText = document.createElement("span");
    dayCheckText.textContent = "Done";
    dayCheckLabel.append(dayCheckbox, dayCheckText);

    const dateBlock = document.createElement("div");
    dateBlock.className = "planner-day-date";
    const dayNumber = document.createElement("span");
    dayNumber.textContent = `Day ${index + 1}`;
    const date = document.createElement("strong");
    date.textContent = formatPlannerDate(day.date);
    dateBlock.append(dayNumber, date);

    const focusBlock = document.createElement("div");
    focusBlock.className = "planner-day-focus";
    const focus = document.createElement("strong");
    focus.textContent = hasStudyTime ? getPlannerFocus(index, plan.days.length) : "Rest day";
    const focusDescription = document.createElement("span");
    focusDescription.textContent = hasStudyTime
      ? `Study ${day.hours} ${day.hours === 1 ? "hour" : "hours"}`
      : "Take a break or do a light review";
    focusBlock.append(focus, focusDescription);

    const hours = document.createElement("div");
    hours.className = "planner-day-hours";
    hours.textContent = hasStudyTime ? `${day.hours}h` : "—";

    dayCheckbox.addEventListener("change", function() {
      day.completed = dayCheckbox.checked;
      dayCard.classList.toggle("planner-day-completed", day.completed);
      saveStudyPlans();
    });

    dayCard.append(dayCheckLabel, dateBlock, focusBlock, hours);
    timeline.appendChild(dayCard);
  });

  planDetails.appendChild(timeline);
  planCard.appendChild(planDetails);

  if (isCompact) {
    const toggleButton = planHeader.querySelector(".planner-plan-toggle");
    toggleButton.addEventListener("click", function() {
      const expanded = !toggleButton.getAttribute("aria-expanded") || toggleButton.getAttribute("aria-expanded") === "false";
      toggleButton.setAttribute("aria-expanded", String(expanded));
      toggleButton.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} study plan for ${titleText}`);
      planDetails.hidden = !expanded;
      planCard.classList.toggle("planner-plan-expanded", expanded);
    });
  }

  return planCard;
}

function renderStudyPlans() {
  plannerOutput.hidden = plannerPlans.length === 0;
  plannerPlansList.innerHTML = "";
  const isCompact = plannerPlans.length > 1;
  plannerPlans.forEach(function(plan) {
    plannerPlansList.appendChild(renderStudyPlan(plan, isCompact));
  });
}

function loadSavedStudyPlans() {
  try {
    const savedPlans = JSON.parse(localStorage.getItem("studyPlans") || "null");
    const legacyPlan = JSON.parse(localStorage.getItem("studyPlan") || "null");
    const plansToLoad = Array.isArray(savedPlans) ? savedPlans : (legacyPlan ? [legacyPlan] : []);
    plannerPlans = plansToLoad.map(normalizePlannerPlan).filter(Boolean);
    if (plannerPlans.length > 0) {
      saveStudyPlans();
      renderStudyPlans();
    }
  } catch (error) {
    localStorage.removeItem("studyPlans");
    localStorage.removeItem("studyPlan");
  }
}

const plannerToday = getPlannerDateString(new Date());
plannerTestDate.min = plannerToday;

studyPlannerForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const subject = plannerSubject.value.trim();
  const assignment = plannerAssignment.value.trim();
  const testDate = plannerTestDate.value;
  const totalHours = Number(plannerTotalHours.value);
  const today = new Date(`${plannerToday}T00:00:00`);
  const selectedTestDate = testDate ? new Date(`${testDate}T00:00:00`) : null;

  plannerFormMessage.textContent = "";
  if (!subject || !assignment || !testDate || !totalHours) {
    plannerFormMessage.textContent = "Please fill in every field to generate your plan.";
    return;
  }
  if (totalHours < 0.25 || totalHours > 500) {
    plannerFormMessage.textContent = "Enter between 0.25 and 500 total study hours.";
    return;
  }
  if (!selectedTestDate || selectedTestDate < today) {
    plannerFormMessage.textContent = "Choose today or a future test date.";
    return;
  }

  const days = getPlannerDays(testDate);
  const allocations = allocatePlannerHours(totalHours, days.length);
  const plan = {
    id: createPlannerPlanId(),
    subject,
    assignment,
    testDate,
    totalHours: Number(totalHours.toFixed(2)),
    days: days.map(function(date, index) {
      return { date, hours: allocations[index], completed: false };
    })
  };

  plannerPlans.unshift(plan);
  saveStudyPlans();
  renderStudyPlans();
  studyPlannerForm.reset();
  plannerTestDate.min = plannerToday;
  plannerFormMessage.textContent = "";
});

loadSavedStudyPlans();
refreshHomework();
updateDashboardHomework();
checkReminders();
window.setInterval(checkReminders, 30000);

/* Color Theme */
const colorSwatches = document.querySelectorAll(".color-swatch");

function applyColorTheme(theme) {
  document.body.classList.remove(
    "theme-pink", "theme-blue", "theme-mint", "theme-peach"
  );
  if (theme !== "purple") {
    document.body.classList.add("theme-" + theme);
  }
  colorSwatches.forEach(function(swatch) {
    swatch.classList.toggle("active", swatch.dataset.theme === theme);
  });
  localStorage.setItem("colorTheme", theme);
}

colorSwatches.forEach(function(swatch) {
  swatch.addEventListener("click", function() {
    applyColorTheme(swatch.dataset.theme);
  });
});

applyColorTheme(localStorage.getItem("colorTheme") || "purple");