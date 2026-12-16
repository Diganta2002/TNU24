const API_BASE = window.location.port === "5000" ? "" : "http://localhost:5000";
const AUTH_TOKEN_KEY = "tnu24_token";
const AUTH_USER_KEY = "tnu24_user";
const ADMIN_USER_KEY = "tnu24_admin_user";
const STORAGE_STORIES_KEY = "tnu24_stories";
const STORAGE_SUBSCRIBERS_KEY = "tnu24_subscribers";

const PALETTES = {
  crimson: ["#1e293b", "#b91c1c", "#f59e0b"],
  forest: ["#14532d", "#ca8a04", "#faf8f5"],
  slate: ["#0f172a", "#0284c7", "#94a3b8"],
  amber: ["#1c1917", "#d97706", "#fde68a"],
  indigo: ["#312e81", "#b91c1c", "#e2e8f0"]
};

const DEFAULT_STORIES = [
  {
    id: "story-1",
    title: "Agartala Smart City Phase II drainage and urban mobility upgrade begins across 14 wards",
    titleBn: "আগরতলা স্মার্ট সিটি দ্বিতীয় পর্যায়ে ১৪টি ওয়ার্ডে নিকাশি ও যানচলাচল উন্নয়ন কাজ শুরু",
    summary:
      "Municipal engineers have started stormwater conduit upgrades and sensor-linked traffic corridors from Battala to Radhanagar to ease monsoon waterlogging.",
    summaryBn:
      "বর্ষার জলজট কমাতে বটতলা থেকে রাধানগর পর্যন্ত ভূগর্ভস্থ নিকাশি নালা ও সেন্সর-নিয়ন্ত্রিত ট্রাফিক করিডোরের কাজ শুরু করেছেন পুর প্রকৌশলীরা।",
    body: [
      "AGARTALA — The Agartala Smart City Mission has initiated Phase II civil works covering 14 core municipal wards, prioritizing underground stormwater conduits and redesigned pedestrian crossings.",
      "Officials from the Urban Development Department confirmed that work along the Battala–Orient Chowmuhani stretch is scheduled in night shifts to minimize daytime commuter disruption.",
      "Automated water-level sensors will also be installed at six low-lying junctions, feeding real-time alerts to the Integrated Command and Control Centre."
    ],
    bodyBn: [
      "আগরতলা — আগরতলা স্মার্ট সিটি মিশনের অধীনে শহরের ১৪টি মূল ওয়ার্ডে দ্বিতীয় পর্যায়ের পরিকাঠামো উন্নয়ন কাজ শুরু হয়েছে।",
      "নগরোন্নয়ন দপ্তরের আধিকারিকরা জানিয়েছেন, বটতলা থেকে ওরিয়েন্ট চৌমুহনী অংশে মূল কাজ রাতের শিফটে সম্পন্ন করা হবে।",
      "ছয়টি নিচু সংযোগস্থলে স্বয়ংক্রিয় জলস্তর সেন্সর বসানো হবে।"
    ],
    category: "Agartala",
    district: "West Tripura",
    author: "Anirban Debbarma",
    authorBn: "অনির্বাণ দেববর্মা",
    minutesAgo: 12,
    reads: 4820,
    featured: true,
    palette: PALETTES.crimson
  },
  {
    id: "story-2",
    title: "Tripura bamboo artisans secure direct export corridor via Akhaura integrated check post",
    titleBn: "আখাউড়া চেকপোস্ট হয়ে সরাসরি রপ্তানি করিডোর পেলেন ত্রিপুরার বাঁশ ও বেত শিল্পীরা",
    summary:
      "A new cold-chain and craft-grading facility near Agartala will cut transit times by 36 hours for handicraft cooperatives shipping to regional buyers.",
    summaryBn:
      "আগরতলার কাছে নতুন গ্রেডিং ও প্যাকিং কেন্দ্র চালু হওয়ায় হস্তশিল্প সমবায়গুলির পণ্য পরিবহণের সময় প্রায় ৩৬ ঘণ্টা কমে যাবে।",
    body: [
      "WEST TRIPURA — Over 420 bamboo and cane artisan collectives from Mohanpur and Bishalgarh will now be able to clear export documentation directly at the upgraded Akhaura check post desk.",
      "The State Industries Department noted that standardized moisture-testing and eco-packaging units have been set up to help rural clusters meet international retail norms."
    ],
    bodyBn: [
      "পশ্চিম ত্রিপুরা — মোহনপুর ও বিশালগড়ের ৪২০টিরও বেশি বাঁশ ও বেত শিল্পী সমবায় এখন উন্নত আখাউড়া ইন্টিগ্রেটেড চেকপোস্ট ডেস্ক থেকেই সরাসরি রপ্তানি নথিপত্র ছাড়পত্র পাবে।"
    ],
    category: "Development",
    district: "West Tripura",
    author: "Srabani Chakraborty",
    authorBn: "শ্রাবণী চক্রবর্তী",
    minutesAgo: 28,
    reads: 3690,
    featured: false,
    palette: PALETTES.forest
  },
  {
    id: "story-3",
    title: "IMD issues yellow alert for heavy showers across Dhalai and North Tripura districts",
    titleBn: "ধলাই ও উত্তর ত্রিপুরায় ভারী বৃষ্টির পূর্বাভাস, হলুদ সতর্কতা জারি আবহাওয়া দপ্তরের",
    summary:
      "District disaster response teams in Ambassa and Dharmanagar have been placed on standby as pre-monsoon squalls intensify over the hills.",
    summaryBn:
      "পাহাড়ি এলাকায় ঝোড়ো হাওয়াসহ বৃষ্টির সম্ভাবনায় আমবাসা ও ধর্মনগরে জেলা বিপর্যয় মোকাবিলা দলকে প্রস্তুত রাখা হয়েছে।",
    body: [
      "AMBASSA — The India Meteorological Department's Agartala centre has issued a 48-hour yellow weather advisory for Dhalai, Unakoti, and North Tripura, forecasting 65–90 mm of rainfall in isolated pockets."
    ],
    bodyBn: [
      "আমবাসা — ভারতীয় আবহাওয়া দপ্তরের আগরতলা কেন্দ্র ধলাই, ঊনকোটি ও উত্তর ত্রিপুরা জেলার জন্য ৪৮ ঘণ্টার হলুদ সতর্কতা জারি করেছে।"
    ],
    category: "Tripura",
    district: "Dhalai",
    author: "Subhajit Saha",
    authorBn: "শুভজিৎ সাহা",
    minutesAgo: 45,
    reads: 5140,
    featured: false,
    palette: PALETTES.slate
  },
  {
    id: "story-4",
    title: "Gomati launches solar microgrid pilot to power 18 remote tribal hamlets around Matabari",
    titleBn: "মাতাবাড়ির ১৮টি দুর্গম জনজাতি গ্রামে সৌর মাইক্রোগ্রিড প্রকল্পের সূচনা গোমতীতে",
    summary:
      "Community-managed battery banks will deliver 24-hour clean electricity to schools, primary health centres, and irrigation pumps.",
    summaryBn:
      "স্থানীয়দের দ্বারা পরিচালিত ব্যাটারি ব্যাংকের মাধ্যমে বিদ্যালয়, প্রাথমিক স্বাস্থ্যকেন্দ্র ও সেচ পাম্পে ২৪ ঘণ্টা নিরবচ্ছিন্ন বিদ্যুৎ মিলবে।",
    body: [
      "UDAIPUR — Tripura Renewable Energy Development Agency (TREDA) has commissioned a 320 kW solar microgrid network serving 18 hill hamlets in Gomati district."
    ],
    bodyBn: [
      "উদয়পুর — ত্রিপুরা পুনর্নবীকরণযোগ্য শক্তি উন্নয়ন সংস্থা (ট্রেডা) গোমতী জেলার ১৮টি পাহাড়ি জনপদে ৩২০ কিলোওয়াট ক্ষমতার সৌর মাইক্রোগ্রিড নেটওয়ার্ক চালু করেছে।"
    ],
    category: "Development",
    district: "Gomati",
    author: "Rituja Jamatia",
    authorBn: "ঋতুজা জমাতিয়া",
    minutesAgo: 74,
    reads: 2910,
    featured: false,
    palette: PALETTES.amber
  },
  {
    id: "story-5",
    title: "Assembly committee reviews border haat expansion and cross-border rail freight timetable",
    titleBn: "সীমান্ত হাট সম্প্রসারণ ও রেল পণ্য পরিবহণের সময়সূচি পর্যালোচনা বিধানসভা কমিটির",
    summary:
      "Legislators met commerce and railway officials in Agartala to finalize cold-storage quotas and weekly freight slots for agricultural produce.",
    summaryBn:
      "আগরতলায় বাণিজ্য ও রেল আধিকারিকদের সঙ্গে বৈঠকে কৃষিপণ্যের জন্য কোল্ড-স্টোরেজ ও সাপ্তাহিক ফ্রেইট স্লট চূড়ান্ত করা হয়েছে।",
    body: [
      "AGARTALA — A bipartisan Assembly standing committee reviewed operational readiness for expanded border haat trading hours and Nischintapur rail yard cargo handling."
    ],
    bodyBn: [
      "আগরতলা — বিধানসভার একটি সর্বদলীয় স্থায়ী কমিটি সীমান্ত হাটের ব্যবসার সময়সীমা বৃদ্ধি ও নিশ্চিন্তপুর রেল ইয়ার্ডের পণ্য ওঠানামার প্রস্তুতি পর্যালোচনা করেছে।"
    ],
    category: "Politics",
    district: "Sepahijala",
    author: "Prasenjit Das",
    authorBn: "প্রসেনজিৎ দাস",
    minutesAgo: 110,
    reads: 3180,
    featured: false,
    palette: PALETTES.indigo
  },
  {
    id: "story-6",
    title: "Unakoti heritage circuit adds night illumination and guided audio trails for winter visitors",
    titleBn: "শীতের পর্যটকদের জন্য ঊনকোটিতে নৈশ আলোকসজ্জা ও বহুভাষিক অডিও গাইড চালু",
    summary:
      "Archaeological conservationists and state tourism officials unveiled low-glare sandstone lighting around the ancient rock-cut reliefs.",
    summaryBn:
      "প্রাচীন শিলাখোদাই ভাস্কর্যের সংরক্ষণ বজায় রেখেই বিশেষ আলো ও ককবরক-বাংলা সহ চারটি ভাষায় অডিও ট্রেইল উদ্বোধন হয়েছে।",
    body: [
      "KAILASHAHAR — Visitors to the iconic Unakoti rock-cut heritage site can now experience curated evening walks with multilingual audio guides in Kokborok, Bengali, Hindi, and English."
    ],
    bodyBn: [
      "কৈলাসহর — ঐতিহাসিক ঊনকোটি পর্যটন কেন্দ্রে আগত দর্শনার্থীরা এখন সন্ধ্যার পর ককবরক, বাংলা, হিন্দি ও ইংরেজি ভাষায় অডিও গাইডের মাধ্যমে ভ্রমণের অভিজ্ঞতা নিতে পারবেন।"
    ],
    category: "Culture & Sports",
    district: "Unakoti",
    author: "Meghna Reang",
    authorBn: "মেঘনা রিয়াং",
    minutesAgo: 155,
    reads: 2740,
    featured: false,
    palette: PALETTES.amber
  },
  {
    id: "story-7",
    title: "Northeast rail-highway logistics summit in Guwahati highlights Sabroom multi-modal hub",
    titleBn: "গুয়াহাটির উত্তর-পূর্ব লজিস্টিকস সম্মেলনে বিশেষ গুরুত্ব পেল সাব্রুম মাল্টি-মোডাল হাব",
    summary:
      "Transport planners underscored how the southern Tripura terminal connects regional tea, rubber, and agro-processing units to maritime routes.",
    summaryBn:
      "দক্ষিণ ত্রিপুরার এই টার্মিনাল কীভাবে চা, রাবার ও কৃষি-প্রক্রিয়াজাত পণ্যকে সমুদ্রপথের সঙ্গে যুক্ত করছে তা তুলে ধরেন পরিবহণ বিশেষজ্ঞরা।",
    body: [
      "GUWAHATI / SABROOM — Regional transport secretaries meeting in Guwahati spotlighted Sabroom's integrated logistics park as a pivotal southern gateway for Northeast India."
    ],
    bodyBn: [
      "গুয়াহাটি / সাব্রুম — গুয়াহাটিতে আয়োজিত আঞ্চলিক পরিবহণ সচিবদের সম্মেলনে সাব্রুম ইন্টিগ্রেটেড লজিস্টিকস পার্ককে উত্তর-পূর্ব ভারতের অন্যতম প্রধান দক্ষিণ প্রবেশদ্বার হিসেবে চিহ্নিত করা হয়েছে।"
    ],
    category: "Northeast",
    district: "South Tripura",
    author: "Dipankar Roy",
    authorBn: "দীপঙ্কর রায়",
    minutesAgo: 210,
    reads: 2450,
    featured: false,
    palette: PALETTES.forest
  },
  {
    id: "story-8",
    title: "Tripura U-19 football squad advances to Northeast zonal semi-finals after 3–1 win in Khowai",
    titleBn: "খোয়াইয়ে ৩–১ গোলে জয়, উত্তর-পূর্ব জোনাল সেমিফাইনালে ত্রিপুরা অনূর্ধ্ব-১৯ ফুটবল দল",
    summary:
      "Two second-half strikes sealed a disciplined victory before a packed district stadium crowd, setting up Friday's clash.",
    summaryBn:
      "দর্শকপূর্ণ জেলা স্টেডিয়ামে দ্বিতীয়ার্ধের দুই গোলে দাপুটে জয় তুলে নিয়ে শুক্রবারের সেমিফাইনাল নিশ্চিত করল রাজ্য দল।",
    body: [
      "KHOWAI — Buoyed by a vocal home crowd at the Khowai District Stadium, the Tripura Under-19 side overturned an early deficit to beat their zonal rivals 3–1."
    ],
    bodyBn: [
      "খোয়াই — খোয়াই জেলা স্টেডিয়ামে ঘরের মাঠের দর্শকদের বিপুল সমর্থনে পিছিয়ে পড়েও দারুণ প্রত্যাবর্তন করে ৩–১ গোলে জয় ছিনিয়ে নিয়েছে ত্রিপুরা অনূর্ধ্ব-১৯ দল।"
    ],
    category: "Culture & Sports",
    district: "Khowai",
    author: "Koushik Sen",
    authorBn: "কৌশিক সেন",
    minutesAgo: 265,
    reads: 3920,
    featured: false,
    palette: PALETTES.slate
  }
];

function loadStories() {
  try {
    const raw = localStorage.getItem(STORAGE_STORIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to defaults
  }
  const seeded = [...DEFAULT_STORIES];
  saveStories(seeded);
  return seeded;
}

function saveStories(stories) {
  try {
    localStorage.setItem(STORAGE_STORIES_KEY, JSON.stringify(stories));
    return true;
  } catch {
    return false;
  }
}

function loadSubscribers() {
  try {
    const raw = localStorage.getItem(STORAGE_SUBSCRIBERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

let stories = loadStories();
let searchTerm = "";

const el = {
  kpiStories: document.getElementById("kpi-stories"),
  kpiReads: document.getElementById("kpi-reads"),
  kpiDistricts: document.getElementById("kpi-districts"),
  leadPreview: document.getElementById("lead-preview"),
  categoryBreakdown: document.getElementById("category-breakdown"),
  storiesTbody: document.getElementById("stories-tbody"),
  adminSearch: document.getElementById("admin-search"),
  storyForm: document.getElementById("story-form"),
  editStoryId: document.getElementById("edit-story-id"),
  formHeading: document.getElementById("form-heading"),
  submitBtn: document.getElementById("submit-story-btn"),
  cancelEditBtn: document.getElementById("cancel-edit-btn"),
  formStatus: document.getElementById("form-status"),
  quickPostBtn: document.getElementById("quick-post-btn"),
  resetDemoBtn: document.getElementById("reset-demo-btn"),
  category: document.getElementById("story-category"),
  district: document.getElementById("story-district"),
  palette: document.getElementById("story-palette"),
  author: document.getElementById("story-author"),
  authorBn: document.getElementById("story-author-bn"),
  title: document.getElementById("story-title"),
  titleBn: document.getElementById("story-title-bn"),
  summary: document.getElementById("story-summary"),
  summaryBn: document.getElementById("story-summary-bn"),
  body: document.getElementById("story-body"),
  bodyBn: document.getElementById("story-body-bn"),
  featured: document.getElementById("story-featured"),
  imageFile: document.getElementById("story-image-file"),
  imageUrl: document.getElementById("story-image-url"),
  addImageUrlBtn: document.getElementById("add-image-url-btn"),
  imagePreviewWrap: document.getElementById("image-preview-wrap"),
  imagePreviewGrid: document.getElementById("image-preview-grid"),
  clearImageBtn: document.getElementById("clear-image-btn")
};

let currentImages = [];

function renderImagePreviews() {
  if (currentImages.length === 0) {
    el.imagePreviewGrid.innerHTML = "";
    el.imagePreviewWrap.hidden = true;
    return;
  }
  el.imagePreviewWrap.hidden = false;
  el.imagePreviewGrid.innerHTML = currentImages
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

function setImagesList(list) {
  currentImages = Array.isArray(list) ? list.filter(Boolean) : [];
  renderImagePreviews();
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

function renderOverview() {
  const totalReads = stories.reduce((sum, s) => sum + (s.reads || 0), 0);
  const coveredDistricts = new Set(stories.map((s) => s.district)).size;

  el.kpiStories.textContent = stories.length;
  el.kpiReads.textContent = totalReads.toLocaleString("en-IN");
  el.kpiDistricts.textContent = `${coveredDistricts} / 8`;

  const lead = stories.find((s) => s.featured) || stories[0];
  if (lead) {
    el.leadPreview.innerHTML = `
      <span class="tag tag-lead">${lead.category} · ${lead.district}</span>
      <h4>${lead.title}</h4>
      <p class="muted">By ${lead.author} · ${(lead.reads || 0).toLocaleString("en-IN")} reads</p>
    `;
  } else {
    el.leadPreview.innerHTML = `<p class="muted">No stories published yet.</p>`;
  }

  const counts = {};
  stories.forEach((s) => {
    counts[s.category] = (counts[s.category] || 0) + 1;
  });
  el.categoryBreakdown.innerHTML = Object.entries(counts)
    .map(
      ([cat, count]) => `
        <div class="breakdown-row">
          <span>${cat}</span>
          <span class="tag tabular">${count} ${count === 1 ? "story" : "stories"}</span>
        </div>
      `
    )
    .join("");
}

function renderStoriesTable() {
  const q = searchTerm.trim().toLowerCase();
  const filtered = stories.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.district.toLowerCase().includes(q) ||
      s.author.toLowerCase().includes(q)
  );

  el.storiesTbody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td>
          <strong>${s.title}</strong>
          <div class="muted">By ${s.author}</div>
        </td>
        <td><span class="tag">${s.category}</span></td>
        <td>${s.district}</td>
        <td class="num-col tabular">${(s.reads || 0).toLocaleString("en-IN")}</td>
        <td>${s.featured ? '<span class="tag tag-lead">Lead Story</span>' : '<span class="tag">Standard</span>'}</td>
        <td class="actions-col">
          ${!s.featured ? `<button type="button" class="tbl-btn" data-action="feature" data-id="${s.id}">Set Lead</button>` : ""}
          <button type="button" class="tbl-btn" data-action="edit" data-id="${s.id}">Edit</button>
          <button type="button" class="tbl-btn tbl-btn-danger" data-action="delete" data-id="${s.id}">Delete</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderAll() {
  renderOverview();
  renderStoriesTable();
}

function resetForm() {
  el.storyForm.reset();
  el.editStoryId.value = "";
  setImagesList([]);
  el.formHeading.textContent = "Post New Content";
  el.submitBtn.textContent = "Publish Story";
  el.cancelEditBtn.hidden = true;
}

function startEditStory(id) {
  const story = stories.find((s) => s.id === id);
  if (!story) return;
  el.editStoryId.value = story.id;
  el.category.value = story.category;
  el.district.value = story.district;
  el.author.value = story.author || "";
  el.authorBn.value = story.authorBn || "";
  el.title.value = story.title || "";
  el.titleBn.value = story.titleBn || "";
  el.summary.value = story.summary || "";
  el.summaryBn.value = story.summaryBn || "";
  el.body.value = Array.isArray(story.body) ? story.body.join("\n\n") : "";
  el.bodyBn.value = Array.isArray(story.bodyBn) ? story.bodyBn.join("\n\n") : "";
  el.featured.checked = Boolean(story.featured);
  const existingImages = Array.isArray(story.images) && story.images.length > 0
    ? story.images
    : story.image
      ? [story.image]
      : [];
  setImagesList(existingImages);
  el.imageUrl.value = "";

  el.formHeading.textContent = "Edit Published Story";
  el.submitBtn.textContent = "Save Changes";
  el.cancelEditBtn.hidden = false;
  document.getElementById("publish").scrollIntoView({ behavior: "smooth" });
}

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem(AUTH_TOKEN_KEY) || "";
  const headers = { ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

async function uploadFilesToBackend(files) {
  const token = localStorage.getItem(AUTH_TOKEN_KEY) || "";
  const formData = new FormData();
  files.forEach((f) => formData.append("images", f));
  const res = await fetch(`${API_BASE}/api/uploads`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData
  });
  const data = await res.json();
  if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed");
  return data.urls;
}

async function syncAdminFromBackend() {
  try {
    const [sData, rData, subData] = await Promise.all([
      apiRequest("/api/stories"),
      apiRequest("/api/reporters"),
      apiRequest("/api/submissions")
    ]);
    stories = sData.stories;
    reporters = rData.reporters;
    submissions = subData.submissions;
    saveStories(stories);
    saveList(STORAGE_REPORTERS_KEY, reporters);
    saveList(STORAGE_SUBMISSIONS_KEY, submissions);
    renderAll();
    renderReportersSection();
  } catch {
    // Keep local fallback if unauthenticated or offline
  }
}

el.storyForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = el.editStoryId.value;
  const isFeatured = el.featured.checked;

  const bodyParagraphs = el.body.value
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const bodyBnParagraphs = el.bodyBn.value
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const payload = {
    category: el.category.value,
    district: el.district.value,
    palette: PALETTES[el.palette.value] || PALETTES.crimson,
    author: el.author.value.trim(),
    authorBn: el.authorBn.value.trim() || el.author.value.trim(),
    title: el.title.value.trim(),
    titleBn: el.titleBn.value.trim(),
    summary: el.summary.value.trim(),
    summaryBn: el.summaryBn.value.trim(),
    body: bodyParagraphs,
    bodyBn: bodyBnParagraphs,
    images: [...currentImages],
    featured: isFeatured
  };

  try {
    if (editId) {
      await apiRequest(`/api/stories/${encodeURIComponent(editId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      el.formStatus.textContent = "Story updated in SQLite & live on viewer.html.";
    } else {
      await apiRequest("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      el.formStatus.textContent = "Published to SQLite! Live on viewer.html.";
    }
    await syncAdminFromBackend();
    resetForm();
  } catch (err) {
    el.formStatus.textContent = err.message || "Could not save story to backend.";
  }
});

el.cancelEditBtn.addEventListener("click", () => {
  resetForm();
  el.formStatus.textContent = "";
});

el.imageFile.addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;
  el.formStatus.textContent = `Uploading ${files.length} ${files.length === 1 ? "picture" : "pictures"}...`;
  try {
    const urls = await uploadFilesToBackend(files);
    currentImages.push(...urls);
    renderImagePreviews();
    el.formStatus.textContent = `Uploaded ${urls.length} ${urls.length === 1 ? "picture" : "pictures"}.`;
  } catch (err) {
    if (err instanceof TypeError) {
      try {
        const compressedList = await Promise.all(files.map((f) => compressImageFile(f)));
        currentImages.push(...compressedList);
        renderImagePreviews();
        el.formStatus.textContent = `Attached ${compressedList.length} ${compressedList.length === 1 ? "picture" : "pictures"}.`;
        return;
      } catch {
        // Fall through
      }
    }
    el.formStatus.textContent = err.message || "Could not upload selected image files.";
  }
});

el.addImageUrlBtn.addEventListener("click", () => {
  const url = el.imageUrl.value.trim();
  if (!url) return;
  currentImages.push(url);
  el.imageUrl.value = "";
  renderImagePreviews();
});

el.imagePreviewGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-img]");
  if (!btn) return;
  const idx = Number(btn.dataset.removeImg);
  currentImages.splice(idx, 1);
  renderImagePreviews();
});

el.clearImageBtn.addEventListener("click", () => {
  el.imageFile.value = "";
  el.imageUrl.value = "";
  setImagesList([]);
});

el.storiesTbody.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;

  try {
    if (action === "feature") {
      await apiRequest(`/api/stories/${encodeURIComponent(id)}/feature`, { method: "PATCH" });
      await syncAdminFromBackend();
    } else if (action === "edit") {
      startEditStory(id);
    } else if (action === "delete") {
      await apiRequest(`/api/stories/${encodeURIComponent(id)}`, { method: "DELETE" });
      await syncAdminFromBackend();
    }
  } catch (err) {
    el.formStatus.textContent = err.message || "Action failed.";
  }
});

el.adminSearch.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderStoriesTable();
});

el.quickPostBtn.addEventListener("click", () => {
  resetForm();
  document.getElementById("publish").scrollIntoView({ behavior: "smooth" });
  el.title.focus();
});

el.resetDemoBtn.addEventListener("click", () => {
  stories = [...DEFAULT_STORIES];
  saveStories(stories);
  el.formStatus.textContent = "Reset to default 8 Tripura stories.";
  renderAll();
});

function checkAdminAuth() {
  const gate = document.getElementById("admin-auth-gate");
  const userLabel = document.getElementById("admin-user-label");
  const logoutBtn = document.getElementById("admin-logout-btn");
  const gateForm = document.getElementById("admin-gate-form");
  const gateUser = document.getElementById("gate-username");
  const gatePass = document.getElementById("gate-password");
  const toggleGatePass = document.getElementById("toggle-gate-password");
  const gateError = document.getElementById("gate-error");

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
      if (res.ok && data.ok && data.user && data.user.role === "admin") {
        if (gate) gate.hidden = true;
        if (userLabel) {
          userLabel.textContent = `Signed in as ${data.user.displayName || data.user.username}`;
        }
        syncAdminFromBackend();
        return;
      }
    } catch {
      // Token check failed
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
      const phone = gateUser.value.trim();
      const password = gatePass.value;
      gateError.textContent = "";

      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, password, role: "admin" })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          gateError.textContent = data.error || "Invalid registered phone number or password.";
          return;
        }
        localStorage.setItem(AUTH_TOKEN_KEY, data.token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(ADMIN_USER_KEY, data.user.displayName || data.user.username);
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
        // Ignore network error on logout
      }
      try {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(AUTH_USER_KEY);
        localStorage.removeItem(ADMIN_USER_KEY);
      } catch {
        // Ignore storage error
      }
      window.location.href = "./viewer.html";
    });
  }

  verifySession();
}

const STORAGE_REPORTERS_KEY = "tnu24_reporters";
const STORAGE_SUBMISSIONS_KEY = "tnu24_submissions";

const DEFAULT_REPORTERS = [
  {
    id: "rep-1",
    name: "Anirban Debbarma",
    district: "West Tripura",
    task: "Agartala Smart City Phase II drainage progress report",
    status: "In Progress"
  },
  {
    id: "rep-2",
    name: "Srabani Chakraborty",
    district: "West Tripura",
    task: "Akhaura bamboo & cane artisan export interviews",
    status: "Submitted"
  },
  {
    id: "rep-3",
    name: "Subhajit Saha",
    district: "Dhalai",
    task: "Monsoon readiness & NH-8 landslide monitoring in Ambassa",
    status: "In Progress"
  },
  {
    id: "rep-4",
    name: "Rituja Jamatia",
    district: "Gomati",
    task: "Matabari solar microgrid village feedback",
    status: "Completed"
  },
  {
    id: "rep-5",
    name: "Prasenjit Das",
    district: "Sepahijala",
    task: "Nischintapur rail freight & border haat coverage",
    status: "In Progress"
  },
  {
    id: "rep-6",
    name: "Meghna Reang",
    district: "Unakoti",
    task: "Unakoti night illumination tourism feature",
    status: "Submitted"
  }
];

const DEFAULT_SUBMISSIONS = [
  {
    id: "sub-1",
    title: "Agartala Municipal Corporation opens 4 new e-waste collection kiosks",
    summary: "Residents across Ward 5, 11, 18, and 24 can now drop off old electronics for certified recycling.",
    body: [
      "AGARTALA — The Agartala Municipal Corporation has inaugurated four dedicated e-waste drop-off kiosks in partnership with state pollution control officials.",
      "Citizens depositing old chargers, batteries, and appliances receive digital recycling receipts."
    ],
    category: "Agartala",
    district: "West Tripura",
    reporter: "Anirban Debbarma",
    sentAt: "18m ago"
  },
  {
    id: "sub-2",
    title: "Kailashahar district hospital adds 24-hour digital X-ray and blood storage unit",
    summary: "Patients in Unakoti will no longer need to travel to Agartala for emergency diagnostic imaging.",
    body: [
      "KAILASHAHAR — Health Department officials commissioned a new digital radiography suite and automated blood component unit at Unakoti District Hospital.",
      "Hospital superintendent Dr. A. Das confirmed round-the-clock technician shifts have begun."
    ],
    category: "Development",
    district: "Unakoti",
    reporter: "Meghna Reang",
    sentAt: "42m ago"
  },
  {
    id: "sub-3",
    title: "Sepahijala pineapple growers form cold-storage cooperative ahead of harvest",
    summary: "Over 180 farmers in Bishalgarh sub-division pooled resources to lease solar-assisted grading chambers.",
    body: [
      "BISHALGARH — Queen pineapple cultivators in Sepahijala have formed a new producer cooperative to reduce post-harvest spoilage during peak summer transit."
    ],
    category: "Tripura",
    district: "Sepahijala",
    reporter: "Prasenjit Das",
    sentAt: "1h ago"
  }
];

function loadList(key, defaults) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem(key, JSON.stringify(defaults));
  } catch {
    // Fallback
  }
  return [...defaults];
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Ignore
  }
}

let reporters = loadList(STORAGE_REPORTERS_KEY, DEFAULT_REPORTERS);
let submissions = loadList(STORAGE_SUBMISSIONS_KEY, DEFAULT_SUBMISSIONS);

function renderReportersSection() {
  const kpiReporters = document.getElementById("kpi-reporters");
  const kpiTasks = document.getElementById("kpi-tasks");
  const kpiSubmissions = document.getElementById("kpi-submissions");
  const reportersTbody = document.getElementById("reporters-tbody");
  const submissionsTbody = document.getElementById("submissions-tbody");

  if (!reportersTbody || !submissionsTbody) return;

  reporters = loadList(STORAGE_REPORTERS_KEY, DEFAULT_REPORTERS);
  submissions = loadList(STORAGE_SUBMISSIONS_KEY, DEFAULT_SUBMISSIONS);

  kpiReporters.textContent = reporters.length;
  kpiTasks.textContent = reporters.filter((r) => r.status !== "Completed").length;
  kpiSubmissions.textContent = submissions.length;

  reportersTbody.innerHTML = reporters
    .map(
      (r) => `
      <tr>
        <td><strong>${r.name}</strong></td>
        <td>${r.district}</td>
        <td>${r.task}</td>
        <td class="actions-col">
          <button type="button" class="tbl-btn tbl-btn-danger" data-rep-action="remove" data-id="${r.id}">Remove</button>
        </td>
      </tr>
    `
    )
    .join("");

  if (submissions.length === 0) {
    submissionsTbody.innerHTML = `<tr><td colspan="5" class="muted">No pending reporter submissions.</td></tr>`;
    return;
  }

  submissionsTbody.innerHTML = submissions
    .map((sub) => {
      const picCount = Array.isArray(sub.images) ? sub.images.length : sub.image ? 1 : 0;
      const picNote = picCount > 0 ? `<div class="muted">${picCount} ${picCount === 1 ? "picture" : "pictures"} attached</div>` : "";
      return `
      <tr>
        <td>
          <strong>${sub.title}</strong>
          <div class="muted">${sub.summary}</div>
          ${picNote}
        </td>
        <td>${sub.reporter}</td>
        <td><span class="tag">${sub.category}</span> · ${sub.district}</td>
        <td class="tabular">${sub.sentAt}</td>
        <td class="actions-col">
          <button type="button" class="tbl-btn" data-sub-action="publish" data-id="${sub.id}">Approve &amp; Publish</button>
          <button type="button" class="tbl-btn tbl-btn-danger" data-sub-action="reject" data-id="${sub.id}">Reject</button>
        </td>
      </tr>
    `;
    })
    .join("");
}

function initReportersSection() {
  const dashboardView = document.getElementById("dashboard-view");
  const reportersView = document.getElementById("reporters-view");
  const pageTitle = document.getElementById("page-title");
  const navButtons = document.querySelectorAll(".sidebar-nav .nav-row");
  const reporterForm = document.getElementById("reporter-form");
  const repStatus = document.getElementById("rep-status");
  const reportersTbody = document.getElementById("reporters-tbody");
  const submissionsTbody = document.getElementById("submissions-tbody");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      navButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      const showReporters = view === "reporters";
      dashboardView.hidden = showReporters;
      reportersView.hidden = !showReporters;
      if (pageTitle) {
        pageTitle.textContent = showReporters ? "Reporters & Submissions" : "Newsroom Overview";
      }
      if (showReporters) renderReportersSection();
    });
  });

  if (reporterForm) {
    reporterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("rep-name").value.trim();
      const phone = document.getElementById("rep-phone").value.trim();
      const password = document.getElementById("rep-password").value;
      const district = document.getElementById("rep-district").value;
      const task = document.getElementById("rep-task").value.trim();
      if (!name || !phone || !password || !task) return;

      try {
        await apiRequest("/api/auth/register-reporter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, password })
        });
        await apiRequest("/api/reporters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, district, task })
        });
        reporterForm.reset();
        if (repStatus) repStatus.textContent = `Registered ${name} (${phone}) and assigned task.`;
        await syncAdminFromBackend();
      } catch (err) {
        if (repStatus) repStatus.textContent = err.message || "Could not register reporter.";
      }
    });
  }

  if (reportersTbody) {
    reportersTbody.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-rep-action]");
      if (!btn) return;
      const { repAction, id } = btn.dataset;
      if (repAction === "remove") {
        await apiRequest(`/api/reporters/${encodeURIComponent(id)}`, { method: "DELETE" });
        await syncAdminFromBackend();
      }
    });
  }

  if (submissionsTbody) {
    submissionsTbody.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-sub-action]");
      if (!btn) return;
      const { subAction, id } = btn.dataset;
      if (subAction === "publish") {
        await apiRequest(`/api/submissions/${encodeURIComponent(id)}/approve`, { method: "POST" });
        await syncAdminFromBackend();
      } else if (subAction === "reject") {
        await apiRequest(`/api/submissions/${encodeURIComponent(id)}`, { method: "DELETE" });
        await syncAdminFromBackend();
      }
    });
  }

  renderReportersSection();
}

checkAdminAuth();
renderAll();
initReportersSection();
