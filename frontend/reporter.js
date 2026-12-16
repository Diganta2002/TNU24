const STORAGE_REPORTERS_KEY = "tnu24_reporters";
const STORAGE_SUBMISSIONS_KEY = "tnu24_submissions";

let subImages = [];

const el = {
  form: document.getElementById("reporter-submit-form"),
  reporter: document.getElementById("sub-reporter"),
  category: document.getElementById("sub-category"),
  district: document.getElementById("sub-district"),
  title: document.getElementById("sub-title"),
  titleBn: document.getElementById("sub-title-bn"),
  summary: document.getElementById("sub-summary"),
  summaryBn: document.getElementById("sub-summary-bn"),
  body: document.getElementById("sub-body"),
  bodyBn: document.getElementById("sub-body-bn"),
  imageFile: document.getElementById("sub-image-file"),
  imageUrl: document.getElementById("sub-image-url"),
  addUrlBtn: document.getElementById("sub-add-url-btn"),
  previewWrap: document.getElementById("sub-preview-wrap"),
  previewGrid: document.getElementById("sub-preview-grid"),
  clearImagesBtn: document.getElementById("sub-clear-images-btn"),
  status: document.getElementById("sub-status"),
  taskFilter: document.getElementById("rep-task-filter"),
  myTaskBox: document.getElementById("my-task-box"),
  sentTbody: document.getElementById("rep-sent-tbody")
};

function readStorageList(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStorageList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore storage quota error
  }
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const maxWidth = 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderImagePreviews() {
  if (subImages.length === 0) {
    el.previewGrid.innerHTML = "";
    el.previewWrap.hidden = true;
    return;
  }
  el.previewWrap.hidden = false;
  el.previewGrid.innerHTML = subImages
    .map(
      (src, idx) => `
      <div class="preview-thumb">
        <img src="${src}" alt="Picture ${idx + 1}" />
        ${idx === 0 ? '<span class="preview-cover-tag">Cover</span>' : ""}
        <button type="button" class="preview-remove-btn" data-remove-img="${idx}" aria-label="Remove picture ${idx + 1}">×</button>
      </div>
    `
    )
    .join("");
}

function renderMyAssignedTask() {
  const reporters = readStorageList(STORAGE_REPORTERS_KEY);
  const uniqueNames = [...new Set(reporters.map((r) => r.name))];

  if (el.taskFilter) {
    const prev = el.taskFilter.value;
    el.taskFilter.innerHTML =
      uniqueNames.length === 0
        ? '<option value="">No reporters assigned yet</option>'
        : uniqueNames.map((name) => `<option value="${name}">${name}</option>`).join("");
    if (prev && uniqueNames.includes(prev)) {
      el.taskFilter.value = prev;
    }
  }

  const selectedName = el.taskFilter ? el.taskFilter.value : "";
  const myTasks = reporters.filter((r) => r.name === selectedName);

  if (!el.myTaskBox) return;
  if (myTasks.length === 0) {
    el.myTaskBox.innerHTML = `<p class="muted">No task assigned yet. Check with the Admin desk.</p>`;
    return;
  }

  el.myTaskBox.innerHTML = myTasks
    .map(
      (t) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:6px 0;">
        <div>
          <span class="tag ${t.status === "Submitted" ? "tag-lead" : ""}">${t.status}</span>
          <span class="tag">${t.district}</span>
          <h4 style="margin:6px 0 2px;">${t.task}</h4>
        </div>
        <button type="button" class="tbl-btn" data-use-task="${t.name}" data-use-district="${t.district}">Use in Form ↓</button>
      </div>
    `
    )
    .join("");
}

function renderTables() {
  renderMyAssignedTask();
  const submissions = readStorageList(STORAGE_SUBMISSIONS_KEY);

  if (submissions.length === 0) {
    el.sentTbody.innerHTML = `<tr><td colspan="5" class="muted">No articles waiting for verification.</td></tr>`;
  } else {
    el.sentTbody.innerHTML = submissions
      .map((s) => {
        const count = Array.isArray(s.images) ? s.images.length : s.image ? 1 : 0;
        return `
          <tr>
            <td><strong>${s.title}</strong></td>
            <td>${s.reporter}</td>
            <td><span class="tag">${s.category}</span> · ${s.district}</td>
            <td class="tabular">${count} ${count === 1 ? "photo" : "photos"}</td>
            <td class="tabular">${s.sentAt || "Just now"}</td>
          </tr>
        `;
      })
      .join("");
  }
}

el.imageFile.addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;
  try {
    const compressed = await Promise.all(files.map((f) => compressImageFile(f)));
    subImages.push(...compressed);
    renderImagePreviews();
    el.imageFile.value = "";
  } catch {
    el.status.textContent = "Could not load one or more selected images.";
  }
});

el.addUrlBtn.addEventListener("click", () => {
  const url = el.imageUrl.value.trim();
  if (!url) return;
  subImages.push(url);
  el.imageUrl.value = "";
  renderImagePreviews();
});

el.previewGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-img]");
  if (!btn) return;
  const idx = Number(btn.dataset.removeImg);
  subImages.splice(idx, 1);
  renderImagePreviews();
});

el.clearImagesBtn.addEventListener("click", () => {
  el.imageFile.value = "";
  el.imageUrl.value = "";
  subImages = [];
  renderImagePreviews();
});

el.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bodyParagraphs = el.body.value
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const bodyBnParagraphs = el.bodyBn.value
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const nowTime = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const newSubmission = {
    id: `sub-${Date.now()}`,
    reporter: el.reporter.value.trim(),
    category: el.category.value,
    district: el.district.value,
    title: el.title.value.trim(),
    titleBn: el.titleBn.value.trim(),
    summary: el.summary.value.trim(),
    summaryBn: el.summaryBn.value.trim(),
    body: bodyParagraphs,
    bodyBn: bodyBnParagraphs,
    image: subImages[0] || "",
    images: [...subImages],
    sentAt: `Sent at ${nowTime}`
  };

  const submissions = readStorageList(STORAGE_SUBMISSIONS_KEY);
  submissions.unshift(newSubmission);
  saveStorageList(STORAGE_SUBMISSIONS_KEY, submissions);

  el.form.reset();
  subImages = [];
  renderImagePreviews();
  el.status.textContent = "Sent! Admin can now verify and approve/reject in admin.html.";
  if (el.taskFilter) {
  el.taskFilter.addEventListener("change", renderMyAssignedTask);
}

if (el.myTaskBox) {
  el.myTaskBox.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-use-task]");
    if (!btn) return;
    el.reporter.value = btn.dataset.useTask;
    el.district.value = btn.dataset.useDistrict;
    document.getElementById("submit-news").scrollIntoView({ behavior: "smooth" });
    el.title.focus();
  });
}

const API_BASE = "http://localhost:5000";
const AUTH_TOKEN_KEY = "tnu24_token";
const AUTH_USER_KEY = "tnu24_user";
const REPORTER_USER_KEY = "tnu24_reporter_user";

function initReporterSession() {
  const gate = document.getElementById("reporter-auth-gate");
  const userLabel = document.getElementById("reporter-user-label");
  const logoutBtn = document.getElementById("reporter-logout-btn");
  const gateForm = document.getElementById("reporter-gate-form");
  const gateUser = document.getElementById("rep-gate-username");
  const gatePass = document.getElementById("rep-gate-password");
  const toggleGatePass = document.getElementById("toggle-rep-gate-password");
  const gateError = document.getElementById("rep-gate-error");

  function applyReporterIdentity(signedInReporter) {
    if (userLabel) userLabel.textContent = `Signed in as ${signedInReporter}`;
    if (el.reporter && !el.reporter.value) {
      el.reporter.value = signedInReporter;
    }
    if (el.taskFilter) {
      const match = Array.from(el.taskFilter.options).find(
        (opt) => opt.value.toLowerCase() === signedInReporter.toLowerCase()
      );
      if (match) {
        el.taskFilter.value = match.value;
        renderMyAssignedTask();
      }
    }
  }

  async function verifySession() {
    let token = "";
    try {
      token = localStorage.getItem(AUTH_TOKEN_KEY) || "";
    } catch {
      token = "";
    }
    if (!token) {
      if (gate) gate.hidden = false;
      if (userLabel) userLabel.textContent = "";
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.ok && data.user && data.user.role === "reporter") {
        if (gate) gate.hidden = true;
        applyReporterIdentity(data.user.displayName || data.user.username);
        return;
      }
    } catch {
      // Session check failed
    }
    if (gate) gate.hidden = false;
    if (userLabel) userLabel.textContent = "";
  }

  if (toggleGatePass && gatePass) {
    toggleGatePass.addEventListener("click", () => {
      const showing = gatePass.type === "text";
      gatePass.type = showing ? "password" : "text";
      toggleGatePass.setAttribute("aria-pressed", String(!showing));
      toggleGatePass.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  }

  if (gateForm) {
    gateForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = gateUser.value.trim();
      const password = gatePass.value;
      gateError.textContent = "";

      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password, role: "reporter" })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          gateError.textContent = data.error || "Incorrect passcode. Use: reporter24";
          return;
        }
        localStorage.setItem(AUTH_TOKEN_KEY, data.token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(REPORTER_USER_KEY, data.user.displayName || data.user.username);
        verifySession();
      } catch {
        gateError.textContent = "Cannot reach auth server on http://localhost:5000";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await fetch(`${API_BASE}/api/auth/logout`, { method: "POST" });
      } catch {
        // Ignore
      }
      try {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(REPORTER_USER_KEY);
      } catch {
        // Ignore
      }
      window.location.href = "./viewer.html";
    });
  }

  verifySession();
}

renderTables();
initReporterSession();
});

if (el.taskFilter) {
  el.taskFilter.addEventListener("change", renderMyAssignedTask);
}

if (el.myTaskBox) {
  el.myTaskBox.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-use-task]");
    if (!btn) return;
    el.reporter.value = btn.dataset.useTask;
    el.district.value = btn.dataset.useDistrict;
    document.getElementById("submit-news").scrollIntoView({ behavior: "smooth" });
    el.title.focus();
  });
}

const API_BASE = "http://localhost:5000";
const AUTH_TOKEN_KEY = "tnu24_token";
const AUTH_USER_KEY = "tnu24_user";
const REPORTER_USER_KEY = "tnu24_reporter_user";

function initReporterSession() {
  const gate = document.getElementById("reporter-auth-gate");
  const userLabel = document.getElementById("reporter-user-label");
  const logoutBtn = document.getElementById("reporter-logout-btn");
  const gateForm = document.getElementById("reporter-gate-form");
  const gateUser = document.getElementById("rep-gate-username");
  const gatePass = document.getElementById("rep-gate-password");
  const toggleGatePass = document.getElementById("toggle-rep-gate-password");
  const gateError = document.getElementById("rep-gate-error");

  function applyReporterIdentity(signedInReporter) {
    if (userLabel) userLabel.textContent = `Signed in as ${signedInReporter}`;
    if (el.reporter && !el.reporter.value) {
      el.reporter.value = signedInReporter;
    }
    if (el.taskFilter) {
      const match = Array.from(el.taskFilter.options).find(
        (opt) => opt.value.toLowerCase() === signedInReporter.toLowerCase()
      );
      if (match) {
        el.taskFilter.value = match.value;
        renderMyAssignedTask();
      }
    }
  }

  async function verifySession() {
    let token = "";
    try {
      token = localStorage.getItem(AUTH_TOKEN_KEY) || "";
    } catch {
      token = "";
    }
    if (!token) {
      if (gate) gate.hidden = false;
      if (userLabel) userLabel.textContent = "";
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.ok && data.user && data.user.role === "reporter") {
        if (gate) gate.hidden = true;
        applyReporterIdentity(data.user.displayName || data.user.username);
        return;
      }
    } catch {
      // Session check failed
    }
    if (gate) gate.hidden = false;
    if (userLabel) userLabel.textContent = "";
  }

  if (toggleGatePass && gatePass) {
    toggleGatePass.addEventListener("click", () => {
      const showing = gatePass.type === "text";
      gatePass.type = showing ? "password" : "text";
      toggleGatePass.setAttribute("aria-pressed", String(!showing));
      toggleGatePass.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  }

  if (gateForm) {
    gateForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = gateUser.value.trim();
      const password = gatePass.value;
      gateError.textContent = "";

      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password, role: "reporter" })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          gateError.textContent = data.error || "Incorrect passcode. Use: reporter24";
          return;
        }
        localStorage.setItem(AUTH_TOKEN_KEY, data.token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(REPORTER_USER_KEY, data.user.displayName || data.user.username);
        verifySession();
      } catch {
        gateError.textContent = "Cannot reach auth server on http://localhost:5000";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await fetch(`${API_BASE}/api/auth/logout`, { method: "POST" });
      } catch {
        // Ignore
      }
      try {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(REPORTER_USER_KEY);
      } catch {
        // Ignore
      }
      window.location.href = "./viewer.html";
    });
  }

  verifySession();
}

renderTables();
initReporterSession();
