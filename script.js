const STORAGE_KEY = "studentProfile";

const defaultProfile = {
  fullName: "",
  grade: "",
  school: "",
  location: "",
  headline: "",
  about: "",
  skills: [],
  achievements: "",
  activities: "",
  certificates: [],
  updatedAt: null
};

const byId = (id) => document.getElementById(id);

const createInitials = (name) => {
  if (!name) return "SF";
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0].toUpperCase()).join("");
};

const parseSkills = (value) =>
  value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

const loadProfile = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { ...defaultProfile };
  try {
    const parsed = JSON.parse(raw);
    return { ...defaultProfile, ...parsed };
  } catch (error) {
    return { ...defaultProfile };
  }
};

const saveProfile = (profile) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
};

const studentDirectory = [
  {
    slug: "ananya-sharma",
    name: "Ananya Sharma",
    grade: "Grade 10",
    school: "OIS",
    headline: "Robotics builder and science fair finalist.",
    skills: ["Robotics", "Python", "Public Speaking"],
    activities: ["Debate Club", "Robotics Team"],
    achievements: "Finalist, State Science Fair. Math Olympiad Silver.",
    certificates: ["Robotics Foundations - STEM League", "Python Essentials - CodeSpark"]
  },
  {
    slug: "aarav-mehta",
    name: "Aarav Mehta",
    grade: "Grade 9",
    school: "DAIS",
    headline: "Design thinker focused on creative storytelling.",
    skills: ["Design", "Figma", "Storytelling"],
    activities: ["Art Club", "Yearbook"],
    achievements: "Top 10, City Design Challenge.",
    certificates: ["Design Basics - Creative Lab", "Figma UI Sprint - DesignVerse"]
  },
  {
    slug: "ishita-rao",
    name: "Ishita Rao",
    grade: "Grade 11",
    school: "TISB",
    headline: "Aspiring biologist exploring lab research.",
    skills: ["Biology", "Lab Research", "Leadership"],
    activities: ["Science Club", "Volunteer Tutor"],
    achievements: "Regional Science Symposium finalist.",
    certificates: ["Intro to Genetics - BioLab", "Research Methods - STEM Academy"]
  },
  {
    slug: "vivaan-gupta",
    name: "Vivaan Gupta",
    grade: "Grade 8",
    school: "TSR",
    headline: "Team-first athlete and youth coach.",
    skills: ["Soccer", "Teamwork", "Coaching"],
    activities: ["Soccer Team", "Peer Mentor"],
    achievements: "Captain, District Soccer League.",
    certificates: ["Youth Coaching Level 1", "Sports Leadership Workshop"]
  },
  {
    slug: "diya-nair",
    name: "Diya Nair",
    grade: "Grade 12",
    school: "CJCS",
    headline: "Math Olympiad competitor and coding club lead.",
    skills: ["Math Olympiad", "Problem Solving", "C++"],
    activities: ["Math Team", "Coding Club"],
    achievements: "Math Olympiad Silver Medalist.",
    certificates: ["C++ Algorithms - AlgoEdge", "Math Olympiad Camp"]
  },
  {
    slug: "arjun-desai",
    name: "Arjun Desai",
    grade: "Grade 7",
    school: "DPS RK Puram",
    headline: "Creative storyteller with a visual eye.",
    skills: ["Photography", "Editing", "Creative Writing"],
    activities: ["Media Club", "Library Helper"],
    achievements: "School magazine feature writer.",
    certificates: ["Photography Basics - LensCraft", "Storytelling Lab - WordWorks"]
  },
  {
    slug: "kavya-iyer",
    name: "Kavya Iyer",
    grade: "Grade 10",
    school: "OIS",
    headline: "Aspiring entrepreneur building community projects.",
    skills: ["Entrepreneurship", "Pitching", "Team Leadership"],
    activities: ["Business Club", "Community Service"],
    achievements: "Winner, Youth Startup Pitch Night.",
    certificates: ["Entrepreneurship 101 - StartupLab", "Leadership Skills - YouthLead"]
  },
  {
    slug: "rohan-verma",
    name: "Rohan Verma",
    grade: "Grade 11",
    school: "DAIS",
    headline: "Future engineer focused on clean energy.",
    skills: ["Physics", "Circuit Design", "Problem Solving"],
    activities: ["STEM Club", "Energy Project Team"],
    achievements: "Top 5, National Energy Challenge.",
    certificates: ["Renewable Energy Basics - GreenTech", "Electronics Lab - MakerHub"]
  },
  {
    slug: "meera-patel",
    name: "Meera Patel",
    grade: "Grade 9",
    school: "TISB",
    headline: "Creative coder exploring interactive media.",
    skills: ["JavaScript", "Creative Coding", "Animation"],
    activities: ["Coding Club", "Art Society"],
    achievements: "Best Interactive Project, School Showcase.",
    certificates: ["Creative Coding - ArtTech", "Intro to JS - CodeSpark"]
  },
  {
    slug: "advait-kulkarni",
    name: "Advait Kulkarni",
    grade: "Grade 12",
    school: "CJCS",
    headline: "Debater with a passion for policy research.",
    skills: ["Debate", "Research", "Public Speaking"],
    activities: ["Debate Team", "Student Council"],
    achievements: "Best Speaker, Regional Debate League.",
    certificates: ["Policy Research - CivicLab", "Debate Masterclass - SpeakUp"]
  },
  {
    slug: "kumar-singh",
    name: "Kumar Singh",
    grade: "Grade 8",
    school: "TSR",
    headline: "Artist blending design and storytelling.",
    skills: ["Illustration", "Design Thinking", "Storyboarding"],
    activities: ["Art Club", "School Magazine"],
    achievements: "Selected, City Art Showcase.",
    certificates: ["Illustration Basics - ArtRoom", "Design Thinking - CreateLab"]
  },
  {
    slug: "neel-shah",
    name: "Neel Shah",
    grade: "Grade 7",
    school: "DPS RK Puram",
    headline: "Young scientist building mini experiments.",
    skills: ["Chemistry", "Experiment Design", "Documentation"],
    activities: ["Science Club", "Eco Club"],
    achievements: "Best Experiment, School Science Day.",
    certificates: ["Lab Safety - Junior Science", "Experimental Methods - STEM Jr."]
  }
];

const updatePreview = (profile) => {
  const previewName = byId("preview-name");
  if (!previewName) return;

  byId("preview-name").textContent = profile.fullName || "Your Name";
  byId("preview-avatar").textContent = createInitials(profile.fullName);
  byId("preview-meta").textContent = [profile.grade, profile.school]
    .filter(Boolean)
    .join(", ") || "Grade, School";
  byId("preview-headline").textContent = profile.headline || "Profile headline will appear here.";
  byId("preview-achievements").textContent = profile.achievements || "Add achievements to see them here.";
  byId("preview-activities").textContent = profile.activities || "Add activities to see them here.";

  const skillsContainer = byId("preview-skills");
  skillsContainer.innerHTML = "";
  if (profile.skills.length) {
    profile.skills.forEach((skill) => {
      const tag = document.createElement("span");
      tag.textContent = skill;
      skillsContainer.appendChild(tag);
    });
  }

  const certList = byId("preview-certificates");
  certList.innerHTML = "";
  if (!profile.certificates.length) {
    const li = document.createElement("li");
    li.textContent = "No certificates uploaded.";
    certList.appendChild(li);
    return;
  }
  profile.certificates.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    certList.appendChild(li);
  });
};

const applySearchFilter = (query, elements) => {
  const term = query.trim().toLowerCase();
  elements.forEach((element) => {
    if (!term) {
      element.classList.remove("is-hidden");
      return;
    }
    const matches = element.textContent.toLowerCase().includes(term);
    element.classList.toggle("is-hidden", !matches);
  });
};

const setupFormPage = () => {
  const form = byId("profile-form");
  if (!form) return;

  const status = byId("save-status");
  const fileInput = byId("certificates");
  const fileList = byId("file-list");
  const clearButton = byId("clear-profile");

  const profile = loadProfile();
  form.fullName.value = profile.fullName;
  form.grade.value = profile.grade;
  form.school.value = profile.school;
  form.location.value = profile.location;
  form.headline.value = profile.headline;
  form.about.value = profile.about;
  form.skills.value = profile.skills.join(", ");
  form.achievements.value = profile.achievements;
  form.activities.value = profile.activities;

  if (profile.certificates.length) {
    fileList.textContent = profile.certificates.join(", ");
  }

  updatePreview(profile);

  const syncPreview = () => {
    const nextProfile = {
      ...profile,
      fullName: form.fullName.value.trim(),
      grade: form.grade.value.trim(),
      school: form.school.value.trim(),
      location: form.location.value.trim(),
      headline: form.headline.value.trim(),
      about: form.about.value.trim(),
      skills: parseSkills(form.skills.value),
      achievements: form.achievements.value.trim(),
      activities: form.activities.value.trim(),
      certificates: profile.certificates
    };
    updatePreview(nextProfile);
  };

  form.addEventListener("input", syncPreview);

  fileInput.addEventListener("change", () => {
    const files = Array.from(fileInput.files || []);
    profile.certificates = files.map((file) => file.name);
    fileList.textContent = profile.certificates.length
      ? profile.certificates.join(", ")
      : "No files selected";
    syncPreview();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const updatedProfile = {
      fullName: form.fullName.value.trim(),
      grade: form.grade.value.trim(),
      school: form.school.value.trim(),
      location: form.location.value.trim(),
      headline: form.headline.value.trim(),
      about: form.about.value.trim(),
      skills: parseSkills(form.skills.value),
      achievements: form.achievements.value.trim(),
      activities: form.activities.value.trim(),
      certificates: profile.certificates,
      updatedAt: new Date().toISOString()
    };
    saveProfile(updatedProfile);
    status.textContent = "Saved";
    status.style.background = "#e8f0ff";
    status.style.color = "#1252a8";
    updatePreview(updatedProfile);
  });

  clearButton.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    form.reset();
    profile.certificates = [];
    fileList.textContent = "No files selected";
    status.textContent = "Cleared";
    updatePreview({ ...defaultProfile });
  });
};

const setupMyProfilePage = () => {
  const pageRoot = byId("my-profile");
  if (!pageRoot) return;

  const profile = loadProfile();
  const emptyState = byId("my-empty");
  const hasProfile =
    profile.fullName ||
    profile.school ||
    profile.skills.length ||
    profile.achievements ||
    profile.activities ||
    profile.certificates.length;

  if (!hasProfile) {
    emptyState.classList.remove("is-hidden");
    byId("my-profile-card").classList.add("is-hidden");
    return;
  }

  byId("my-avatar").textContent = createInitials(profile.fullName);
  byId("my-name").textContent = profile.fullName || "Your Name";
  byId("my-meta").textContent = [profile.grade, profile.school]
    .filter(Boolean)
    .join(", ") || "Grade, School";
  byId("my-headline").textContent = profile.headline || "Profile headline will appear here.";
  byId("my-achievements").textContent = profile.achievements || "Add achievements to see them here.";
  byId("my-activities").textContent = profile.activities || "Add activities to see them here.";
  const updatedEl = byId("my-updated");
  if (updatedEl) {
    updatedEl.textContent = profile.updatedAt
      ? new Date(profile.updatedAt).toLocaleDateString()
      : "Not saved yet";
  }

  const skillsContainer = byId("my-skills");
  skillsContainer.innerHTML = "";
  if (profile.skills.length) {
    profile.skills.forEach((skill) => {
      const tag = document.createElement("span");
      tag.textContent = skill;
      skillsContainer.appendChild(tag);
    });
  }

  const certList = byId("my-certificates");
  certList.innerHTML = "";
  if (!profile.certificates.length) {
    const li = document.createElement("li");
    li.textContent = "No certificates uploaded.";
    certList.appendChild(li);
    return;
  }
  profile.certificates.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    certList.appendChild(li);
  });
};

const setupCertificatesPage = () => {
  const pageRoot = byId("certificates-page");
  if (!pageRoot) return;

  const profile = loadProfile();
  const searchInput = byId("certificate-search");
  const list = byId("certificate-list");
  const empty = byId("certificate-empty");
  const meta = byId("certificate-meta");
  const allCertificates = profile.certificates.slice();

  const renderList = (items) => {
    list.innerHTML = "";
    if (!items.length) {
      empty.classList.remove("is-hidden");
      return;
    }
    empty.classList.add("is-hidden");
    items.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  };

  meta.textContent = profile.fullName
    ? `Saved for ${profile.fullName}`
    : "Saved certificates";

  renderList(allCertificates);

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      const term = event.target.value.trim().toLowerCase();
      const filtered = allCertificates.filter((item) =>
        item.toLowerCase().includes(term)
      );
      renderList(filtered);
    });
  }
};

const setupPeoplePage = () => {
  const pageRoot = byId("people-page");
  if (!pageRoot) return;

  const searchInput = byId("people-search");
  const list = byId("people-list");
  const result = byId("people-result");
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";

  const renderList = (items) => {
    list.innerHTML = "";
    if (!items.length) {
      result.textContent = "No students matched that search.";
      return;
    }

    result.textContent = `${items.length} student${items.length === 1 ? "" : "s"} found`;
    items.forEach((student) => {
      const card = document.createElement("a");
      card.className = "card people-card people-link";
      card.href = `profile-detail.html?student=${encodeURIComponent(student.slug)}`;
      card.innerHTML = `
        <div class="people-avatar">${createInitials(student.name)}</div>
        <div class="people-main">
          <h3>${student.name}</h3>
          <div class="people-meta">${student.grade} · ${student.school}</div>
          <div class="tag-list">
            ${student.skills.map((skill) => `<span>${skill}</span>`).join("")}
          </div>
        </div>
        <div class="people-actions">View profile</div>
      `;
      list.appendChild(card);
    });
  };

  const runSearch = (query) => {
    const term = query.trim().toLowerCase();
    const filtered = studentDirectory.filter((student) => {
      const haystack = [
        student.name,
        student.grade,
        student.school,
        ...student.skills,
        ...student.activities
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
    renderList(filtered);
  };

  searchInput.value = initialQuery;
  runSearch(initialQuery);

  searchInput.addEventListener("input", (event) => {
    runSearch(event.target.value);
  });
};

const setupProfileDetailPage = () => {
  const pageRoot = byId("profile-detail");
  if (!pageRoot) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("student");
  const student = studentDirectory.find((entry) => entry.slug === slug);
  const missing = byId("detail-missing");
  const detailSections = Array.from(pageRoot.querySelectorAll(".detail-section"));

  if (!student) {
    missing.classList.remove("is-hidden");
    detailSections.forEach((section) => section.classList.add("is-hidden"));
    return;
  }

  byId("detail-avatar").textContent = createInitials(student.name);
  byId("detail-name").textContent = student.name;
  byId("detail-meta").textContent = `${student.grade} · ${student.school}`;
  byId("detail-headline").textContent = student.headline || "";
  byId("detail-about").textContent = student.headline || "Profile summary will appear here.";
  byId("detail-activities").textContent = student.activities.join(", ");
  byId("detail-achievements").textContent = student.achievements || "No achievements listed.";

  const skills = byId("detail-skills");
  skills.innerHTML = "";
  student.skills.forEach((skill) => {
    const tag = document.createElement("span");
    tag.textContent = skill;
    skills.appendChild(tag);
  });

  const certs = byId("detail-certificates");
  certs.innerHTML = "";
  const certList = student.certificates || [];
  if (!certList.length) {
    const li = document.createElement("li");
    li.textContent = "No certificates listed.";
    certs.appendChild(li);
    return;
  }
  certList.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    certs.appendChild(li);
  });
};

window.addEventListener("DOMContentLoaded", () => {
  setupFormPage();
  setupMyProfilePage();
  setupCertificatesPage();
  setupPeoplePage();
  setupProfileDetailPage();
});
