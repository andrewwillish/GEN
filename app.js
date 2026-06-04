const today = new Date("2026-06-04T00:00:00+07:00");

const initialState = {
  clients: [
    {
      id: "nusantara",
      name: "SMA Nusantara",
      users: 420,
      industry: "School",
      admin: "admin@smanusantara.sch.id",
      subClients: [
        { role: "Teacher", count: 38 },
        { role: "Student", count: 382 }
      ]
    },
    {
      id: "citra",
      name: "SD Citra Bangsa",
      users: 280,
      industry: "School",
      admin: "operator@citrabangsa.sch.id",
      subClients: [
        { role: "Teacher", count: 24 },
        { role: "Student", count: 256 }
      ]
    },
    {
      id: "harapan",
      name: "MA Harapan Ilmu",
      users: 190,
      industry: "School",
      admin: "admin@harapanilmu.sch.id",
      subClients: [
        { role: "Teacher", count: 20 },
        { role: "Student", count: 170 }
      ]
    }
  ],
  courses: [
    {
      id: "scorm-compliance-101",
      title: "Compliance Essentials 101",
      category: "Literasi Digital",
      grade: "SMP1",
      duration: "45 min",
      version: "SCORM 1.2",
      gradient: "linear-gradient(135deg, #007f75, #f5b841)"
    },
    {
      id: "scorm-cyber-awareness",
      title: "Cybersecurity Awareness",
      category: "Literasi Digital",
      grade: "SMA1",
      duration: "60 min",
      version: "SCORM 2004",
      gradient: "linear-gradient(135deg, #263234, #00a995)"
    },
    {
      id: "scorm-service-excellence",
      title: "Service Excellence",
      category: "Bahasa Indonesia",
      grade: "SMP1",
      duration: "35 min",
      version: "SCORM 1.2",
      gradient: "linear-gradient(135deg, #e45f43, #f5b841)"
    },
    {
      id: "scorm-sales-foundation",
      title: "Sales Foundation",
      category: "Matematika",
      grade: "SD6",
      duration: "50 min",
      version: "SCORM 2004",
      gradient: "linear-gradient(135deg, #0d6b64, #8fd3c7)"
    },
    {
      id: "scorm-clinical-safety",
      title: "Clinical Safety Basics",
      category: "Sains",
      grade: "SMP2",
      duration: "40 min",
      version: "SCORM 2004",
      gradient: "linear-gradient(135deg, #364447, #e45f43)"
    }
  ],
  packages: [
    {
      id: "starter",
      name: "Starter Compliance",
      price: "Rp 9.5m / year",
      courseIds: ["scorm-compliance-101", "scorm-cyber-awareness"]
    },
    {
      id: "growth",
      name: "Growth Academy",
      price: "Rp 18m / year",
      courseIds: ["scorm-compliance-101", "scorm-service-excellence", "scorm-sales-foundation"]
    },
    {
      id: "health",
      name: "Healthcare Core",
      price: "Rp 14m / year",
      courseIds: ["scorm-compliance-101", "scorm-clinical-safety"]
    }
  ],
  assignments: [
    {
      id: "a-1",
      clientId: "nusantara",
      type: "package",
      packageId: "growth",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      seats: 400
    },
    {
      id: "a-2",
      clientId: "citra",
      type: "package",
      packageId: "starter",
      startDate: "2026-04-01",
      endDate: "2026-09-30",
      seats: 200
    },
    {
      id: "a-3",
      clientId: "harapan",
      type: "course",
      courseId: "scorm-clinical-safety",
      startDate: "2026-06-01",
      endDate: "2026-08-31",
      seats: 120
    },
    {
      id: "a-4",
      clientId: "nusantara",
      type: "book",
      bookId: "book-sains-terapan",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      seats: 420
    },
    {
      id: "a-5",
      clientId: "nusantara",
      type: "book",
      bookId: "book-literasi",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
      seats: 420
    }
  ],
  pdfBooks: [
    {
      id: "book-sains-terapan",
      title: "Modul Sains Terapan",
      grade: "SMP1",
      category: "Sains",
      publisher: "GEN Publisher Partner",
      pages: 128,
      fileSize: "18 MB"
    },
    {
      id: "book-literasi",
      title: "Bank Aktivitas Literasi",
      grade: "SD5",
      category: "Bahasa Indonesia",
      publisher: "GEN Publisher Partner",
      pages: 96,
      fileSize: "12 MB"
    },
    {
      id: "book-panduan-guru",
      title: "Panduan Guru Merdeka Belajar",
      grade: "Guru",
      category: "Pedagogi",
      publisher: "GEN Publisher Partner",
      pages: 142,
      fileSize: "22 MB"
    }
  ],
  grades: ["SD1", "SD2", "SD3", "SD4", "SD5", "SD6", "SMP1", "SMP2", "SMP3", "SMA1", "SMA2", "SMA3", "Guru"],
  categories: ["Literasi Digital", "Bahasa Indonesia", "Matematika", "Sains", "Pedagogi", "Karakter"],
  logs: [
    { time: "2026-06-04 09:42", actor: "Super Admin", action: "Assigned license", target: "SMA Nusantara - Growth Academy", status: "success" },
    { time: "2026-06-04 08:15", actor: "Content Admin", action: "Updated category", target: "Literasi Digital Siswa", status: "success" },
    { time: "2026-06-03 16:20", actor: "School Admin", action: "Created sub-client", target: "SD Citra Bangsa - Teacher", status: "success" },
    { time: "2026-06-03 14:05", actor: "System", action: "Subscription reminder", target: "MA Harapan Ilmu", status: "sent" }
  ],
  progress: {
    "nusantara:scorm-compliance-101": 72,
    "nusantara:scorm-service-excellence": 38,
    "citra:scorm-cyber-awareness": 15,
    "harapan:scorm-clinical-safety": 55
  }
};

let state = loadState();
state.progress = state.progress || {};
state.pdfBooks = state.pdfBooks || structuredClone(initialState.pdfBooks);
state.grades = state.grades || structuredClone(initialState.grades);
state.categories = state.categories || structuredClone(initialState.categories);
state.logs = state.logs || structuredClone(initialState.logs);
if (!state.assignments.some((assignment) => assignment.type === "book")) {
  state.assignments.push(...structuredClone(initialState.assignments.filter((assignment) => assignment.type === "book")));
}
state.clients = state.clients.map((client, index) => ({
  admin: `admin${index + 1}@school.id`,
  subClients: [
    { role: "Teacher", count: Math.max(8, Math.round((client.users || 100) * 0.1)) },
    { role: "Student", count: Math.max(1, (client.users || 100) - Math.max(8, Math.round((client.users || 100) * 0.1))) }
  ],
  ...client
}));
let activeCourseId = null;

const nodes = {
  activeLearner: document.querySelector("#activeLearner"),
  clientSelect: document.querySelector("#clientSelect"),
  packageSelect: document.querySelector("#packageSelect"),
  courseSelect: document.querySelector("#courseSelect"),
  bookSelect: document.querySelector("#bookSelect"),
  grantType: document.querySelector("#grantType"),
  packageField: document.querySelector("#packageField"),
  courseField: document.querySelector("#courseField"),
  bookField: document.querySelector("#bookField"),
  startDate: document.querySelector("#startDate"),
  endDate: document.querySelector("#endDate"),
  seatCount: document.querySelector("#seatCount"),
  assignmentForm: document.querySelector("#assignmentForm"),
  assignmentRows: document.querySelector("#assignmentRows"),
  assignmentCount: document.querySelector("#assignmentCount"),
  packageCards: document.querySelector("#packageCards"),
  courseCards: document.querySelector("#courseCards"),
  bookCards: document.querySelector("#bookCards"),
  clientCards: document.querySelector("#clientCards"),
  clientForm: document.querySelector("#clientForm"),
  newClientName: document.querySelector("#newClientName"),
  newClientIndustry: document.querySelector("#newClientIndustry"),
  newClientUsers: document.querySelector("#newClientUsers"),
  clientRecordCount: document.querySelector("#clientRecordCount"),
  clientManagementCards: document.querySelector("#clientManagementCards"),
  analyticsGrid: document.querySelector("#analyticsGrid"),
  subscriptionHealth: document.querySelector("#subscriptionHealth"),
  recentLogs: document.querySelector("#recentLogs"),
  gradeList: document.querySelector("#gradeList"),
  categoryList: document.querySelector("#categoryList"),
  logRows: document.querySelector("#logRows"),
  adminPageTitle: document.querySelector("#adminPageTitle"),
  adminMenuItems: document.querySelectorAll(".admin-menu-item"),
  adminPanels: document.querySelectorAll("[data-admin-panel]"),
  schoolMenuItems: document.querySelectorAll(".school-menu-item"),
  schoolPanels: document.querySelectorAll("[data-school-panel]"),
  schoolPageTitle: document.querySelector("#schoolPageTitle"),
  schoolHomeTitle: document.querySelector("#schoolHomeTitle"),
  schoolAnalyticsGrid: document.querySelector("#schoolAnalyticsGrid"),
  schoolActivityList: document.querySelector("#schoolActivityList"),
  schoolLicenseList: document.querySelector("#schoolLicenseList"),
  schoolMateriCards: document.querySelector("#schoolMateriCards"),
  schoolBookCards: document.querySelector("#schoolBookCards"),
  schoolUserRows: document.querySelector("#schoolUserRows"),
  schoolSettingName: document.querySelector("#schoolSettingName"),
  schoolSettingEmail: document.querySelector("#schoolSettingEmail"),
  userMenuItems: document.querySelectorAll(".user-menu-item"),
  userPanels: document.querySelectorAll("[data-user-panel]"),
  userPageTitle: document.querySelector("#userPageTitle"),
  userAnalyticsGrid: document.querySelector("#userAnalyticsGrid"),
  lastOpenedList: document.querySelector("#lastOpenedList"),
  userActivityList: document.querySelector("#userActivityList"),
  materiGradeFilter: document.querySelector("#materiGradeFilter"),
  materiCategoryFilter: document.querySelector("#materiCategoryFilter"),
  bookGradeFilter: document.querySelector("#bookGradeFilter"),
  bookCategoryFilter: document.querySelector("#bookCategoryFilter"),
  learnerBookCatalog: document.querySelector("#learnerBookCatalog"),
  learnerCatalog: document.querySelector("#learnerCatalog"),
  learnerTitle: document.querySelector("#learnerTitle"),
  learnerSummary: document.querySelector("#learnerSummary"),
  scormPlayer: document.querySelector("#scormPlayer"),
  playerTitle: document.querySelector("#playerTitle"),
  playerMeta: document.querySelector("#playerMeta"),
  playerProgressText: document.querySelector("#playerProgressText"),
  playerProgressBar: document.querySelector("#playerProgressBar"),
  completeLesson: document.querySelector("#completeLesson"),
  closePlayer: document.querySelector("#closePlayer"),
  metricClients: document.querySelector("#metricClients"),
  metricContent: document.querySelector("#metricContent"),
  resetData: document.querySelector("#resetData"),
  tabs: document.querySelectorAll(".tab"),
  tabPanels: document.querySelectorAll("[data-tab-panel]"),
  emptyStateTemplate: document.querySelector("#emptyStateTemplate")
};

function loadState() {
  const saved = localStorage.getItem("udlMockState");
  return saved ? JSON.parse(saved) : structuredClone(initialState);
}

function saveState() {
  localStorage.setItem("udlMockState", JSON.stringify(state));
}

function progressKey(clientId, courseId) {
  return `${clientId}:${courseId}`;
}

function byId(collection, id) {
  return collection.find((item) => item.id === id);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00+07:00`));
}

function assignmentStatus(assignment) {
  const start = new Date(`${assignment.startDate}T00:00:00+07:00`);
  const end = new Date(`${assignment.endDate}T23:59:59+07:00`);
  if (today < start) return "upcoming";
  if (today > end) return "expired";
  return "active";
}

function coursesForAssignment(assignment) {
  if (assignment.type === "course") return [byId(state.courses, assignment.courseId)].filter(Boolean);
  if (assignment.type === "book") return [byId(state.pdfBooks, assignment.bookId)].filter(Boolean);
  const pkg = byId(state.packages, assignment.packageId);
  return pkg ? pkg.courseIds.map((id) => byId(state.courses, id)).filter(Boolean) : [];
}

function fillSelect(select, options, selectedValue) {
  if (!select) return;
  select.innerHTML = options.map((option) => `<option value="${option.value}">${option.label}</option>`).join("");
  select.value = selectedValue;
}

function renderAdminSelects() {
  const clientOptions = state.clients.map((client) => ({ value: client.id, label: client.name }));
  const packageOptions = state.packages.map((pkg) => ({ value: pkg.id, label: pkg.name }));
  const courseOptions = state.courses.map((course) => ({ value: course.id, label: course.title }));
  const bookOptions = state.pdfBooks.map((book) => ({ value: book.id, label: book.title }));

  fillSelect(nodes.clientSelect, clientOptions, nodes.clientSelect?.value || state.clients[0].id);
  fillSelect(nodes.packageSelect, packageOptions, nodes.packageSelect?.value || state.packages[0].id);
  fillSelect(nodes.courseSelect, courseOptions, nodes.courseSelect?.value || state.courses[0].id);
  fillSelect(nodes.bookSelect, bookOptions, nodes.bookSelect?.value || state.pdfBooks[0].id);
}

function renderLearnerSelect() {
  const clientOptions = state.clients.map((client) => ({ value: client.id, label: client.name }));
  fillSelect(nodes.activeLearner, clientOptions, nodes.activeLearner?.value || state.clients[0].id);
}

function renderMetrics() {
  if (nodes.metricClients) nodes.metricClients.textContent = state.clients.length;
  if (nodes.metricContent) nodes.metricContent.textContent = state.courses.length;
}

function renderAssignments() {
  if (!nodes.assignmentRows) return;
  nodes.assignmentCount.textContent = `${state.assignments.length} records`;
  nodes.assignmentRows.innerHTML = state.assignments.map((assignment) => {
    const client = byId(state.clients, assignment.clientId);
    const pkg = byId(state.packages, assignment.packageId);
    const courses = coursesForAssignment(assignment);
    const accessName = assignment.type === "package" ? pkg?.name : courses[0]?.title;
    const status = assignmentStatus(assignment);
    return `
      <tr>
        <td><strong>${client?.name ?? "Unknown client"}</strong><br><span class="meta-row">${client?.industry ?? ""}</span></td>
        <td><strong>${accessName ?? "Unresolved"}</strong><br><span class="meta-row">${assignment.type === "book" ? "PDF book" : assignment.type}</span></td>
        <td>${courses.map((course) => course.title).join("<br>")}</td>
        <td>${formatDate(assignment.startDate)}<br>${formatDate(assignment.endDate)}</td>
        <td>${assignment.seats.toLocaleString("id-ID")}</td>
        <td><span class="status ${status}">${status}</span></td>
      </tr>
    `;
  }).join("");
}

function renderPackages() {
  if (!nodes.packageCards) return;
  nodes.packageCards.innerHTML = state.packages.map((pkg) => {
    const courses = pkg.courseIds.map((id) => byId(state.courses, id)).filter(Boolean);
    return `
      <article class="package-card">
        <div class="panel-heading">
          <h3>${pkg.name}</h3>
          <span class="badge">${courses.length} SCORM</span>
        </div>
        <strong>${pkg.price}</strong>
        <ul>${courses.map((course) => `<li>${course.title}</li>`).join("")}</ul>
      </article>
    `;
  }).join("");
}

function courseCard(course, extra = "") {
  const meta = course.version
    ? `${course.category} - ${course.duration} - ${course.version}`
    : `${course.category} - ${course.pages} pages - PDF`;
  const thumb = course.gradient || "linear-gradient(135deg, #263234, #8fd3c7)";
  return `
    <article class="course-card">
      <div class="course-thumb" style="--thumb: ${thumb}"></div>
      <div class="course-card-body">
        <div>
          <h3>${course.title}</h3>
          <div class="meta-row">${meta}</div>
        </div>
        ${extra}
      </div>
    </article>
  `;
}

function renderCourses() {
  if (!nodes.courseCards) return;
  nodes.courseCards.innerHTML = state.courses.map((course) => {
    const assignedCount = state.assignments.filter((assignment) => {
      return coursesForAssignment(assignment).some((assignedCourse) => assignedCourse.id === course.id);
    }).length;
    return courseCard(course, `
      <div class="meta-row">
        <span class="badge">${course.grade ?? "Unclassified"}</span>
        <span class="badge">${assignedCount} assignments</span>
      </div>
      <div class="mock-actions">
        <button class="ghost-button" type="button">Update</button>
        <button class="ghost-button" type="button">Archive</button>
      </div>
    `);
  }).join("");
}

function renderBooks() {
  if (!nodes.bookCards) return;
  nodes.bookCards.innerHTML = state.pdfBooks.map((book) => `
    <article class="course-card">
      <div class="course-card-body">
        <div>
          <h3>${book.title}</h3>
          <div class="meta-row">${book.publisher} - ${book.pages} pages - ${book.fileSize}</div>
        </div>
        <div class="meta-row">
          <span class="badge">${book.grade}</span>
          <span class="badge">${book.category}</span>
        </div>
        <div class="mock-actions">
          <button class="ghost-button" type="button">Update</button>
          <button class="ghost-button" type="button">Archive</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderClients() {
  if (!nodes.clientCards) return;
  nodes.clientCards.innerHTML = state.clients.map((client) => {
    const activeCount = state.assignments.filter((assignment) => {
      return assignment.clientId === client.id && assignmentStatus(assignment) === "active";
    }).length;
    return `
      <article class="client-card">
        <div class="panel-heading">
          <h3>${client.name}</h3>
          <span class="badge">${activeCount} active</span>
        </div>
        <div class="meta-row">${client.industry} - ${client.users.toLocaleString("id-ID")} users</div>
      </article>
    `;
  }).join("");
}

function renderClientManagement() {
  if (!nodes.clientManagementCards) return;
  nodes.clientRecordCount.textContent = `${state.clients.length} clients`;
  nodes.clientManagementCards.innerHTML = state.clients.map((client) => {
    const activeCount = state.assignments.filter((assignment) => assignment.clientId === client.id && assignmentStatus(assignment) === "active").length;
    const subClients = (client.subClients || []).map((sub) => `${sub.role}: ${sub.count}`).join(" / ");
    return `
      <article class="client-card">
        <div class="panel-heading">
          <h3>${client.name}</h3>
          <span class="badge">${activeCount} licenses</span>
        </div>
        <div class="meta-row">${client.industry} - ${(client.users || 0).toLocaleString("id-ID")} users</div>
        <div class="meta-row">Master admin: ${client.admin}</div>
        <div class="meta-row">${subClients}</div>
        <div class="mock-actions">
          <button class="ghost-button" type="button">Update</button>
          <button class="ghost-button" type="button">Manage sub-client</button>
          <button class="ghost-button danger-button" data-delete-client="${client.id}" type="button">Delete</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderAnalytics() {
  if (!nodes.analyticsGrid) return;
  const activeLicenses = state.assignments.filter((assignment) => assignmentStatus(assignment) === "active").length;
  const totalSeats = state.assignments.reduce((sum, assignment) => sum + Number(assignment.seats || 0), 0);
  const subAccounts = state.clients.reduce((sum, client) => {
    return sum + (client.subClients || []).reduce((subSum, sub) => subSum + Number(sub.count || 0), 0);
  }, 0);
  const metrics = [
    ["Clients", state.clients.length, "Master client accounts"],
    ["Materi", state.courses.length, "SCORM content"],
    ["PDF Books", state.pdfBooks.length, "Perpustakaan content"],
    ["Active licenses", activeLicenses, "Current access windows"],
    ["Licensed seats", totalSeats.toLocaleString("id-ID"), "Total assigned seats"],
    ["Sub-client accounts", subAccounts.toLocaleString("id-ID"), "Teacher and student accounts"]
  ];
  nodes.analyticsGrid.innerHTML = metrics.map(([label, value, helper]) => `
    <article class="analytics-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${helper}</small>
    </article>
  `).join("");

  nodes.subscriptionHealth.innerHTML = state.clients.map((client) => {
    const activeCount = state.assignments.filter((assignment) => assignment.clientId === client.id && assignmentStatus(assignment) === "active").length;
    return `<article><strong>${client.name}</strong><span>${activeCount} active licenses - ${client.users} users</span></article>`;
  }).join("");

  nodes.recentLogs.innerHTML = state.logs.slice(0, 4).map((log) => `
    <article><strong>${log.action}</strong><span>${log.time} - ${log.actor} - ${log.target}</span></article>
  `).join("");
}

function renderTaxonomy() {
  if (nodes.gradeList) {
    nodes.gradeList.innerHTML = state.grades.map((grade) => `<span class="taxonomy-pill">${grade}</span>`).join("");
  }
  if (nodes.categoryList) {
    nodes.categoryList.innerHTML = state.categories.map((category) => `<span class="taxonomy-pill">${category}</span>`).join("");
  }
}

function renderLogs() {
  if (!nodes.logRows) return;
  nodes.logRows.innerHTML = state.logs.map((log) => `
    <tr>
      <td>${log.time}</td>
      <td>${log.actor}</td>
      <td>${log.action}</td>
      <td>${log.target}</td>
      <td><span class="status active">${log.status}</span></td>
    </tr>
  `).join("");
}

function renderLearner() {
  if (!nodes.activeLearner) return;
  const clientId = nodes.activeLearner.value || state.clients[0].id;
  const client = byId(state.clients, clientId);
  const activeAssignments = state.assignments.filter((assignment) => {
    return assignment.clientId === clientId && assignmentStatus(assignment) === "active";
  });
  const courseMap = new Map();
  activeAssignments.forEach((assignment) => {
    coursesForAssignment(assignment).forEach((course) => courseMap.set(course.id, { course, assignment }));
  });
  const courses = [...courseMap.values()].filter(({ assignment }) => assignment.type !== "book");
  const books = schoolBooksForClient(clientId);

  if (nodes.learnerTitle) nodes.learnerTitle.textContent = `${client.name} Learning`;
  if (nodes.learnerSummary) {
    nodes.learnerSummary.innerHTML = `
      <span class="badge">${courses.length} Materi</span>
      <span class="badge">${books.length} PDF books</span>
      <span class="badge">${activeAssignments.length} active subscriptions</span>
    `;
  }

  renderLearnerHome(client, courses, books, activeAssignments);
  renderLearnerFilters(courses, books);
  renderLearnerMateri(courses);
  renderLearnerBooks(books);
}

function selectedFilterValue(select) {
  return select?.value || "all";
}

function renderLearnerFilters(courses, books) {
  fillFilter(nodes.materiGradeFilter, ["all", ...new Set(courses.map(({ course }) => course.grade).filter(Boolean))], "Semua jenjang");
  fillFilter(nodes.materiCategoryFilter, ["all", ...new Set(courses.map(({ course }) => course.category).filter(Boolean))], "Semua kategori");
  fillFilter(nodes.bookGradeFilter, ["all", ...new Set(books.map(({ book }) => book.grade).filter(Boolean))], "Semua jenjang");
  fillFilter(nodes.bookCategoryFilter, ["all", ...new Set(books.map(({ book }) => book.category).filter(Boolean))], "Semua kategori");
}

function fillFilter(select, values, allLabel) {
  if (!select) return;
  const previous = select.value || "all";
  select.innerHTML = values.map((value) => `<option value="${value}">${value === "all" ? allLabel : value}</option>`).join("");
  select.value = values.includes(previous) ? previous : "all";
}

function renderLearnerHome(client, courses, books, activeAssignments) {
  if (!nodes.userAnalyticsGrid) return;
  const completed = Object.entries(state.progress).filter(([key, value]) => key.startsWith(`${client.id}:`) && value >= 100).length;
  const totalSeats = Math.max(...activeAssignments.map((assignment) => Number(assignment.seats || 0)), client.users || 0);
  nodes.userAnalyticsGrid.innerHTML = [
    ["Materi", courses.length, "Licensed SCORM content"],
    ["Books", books.length, "Licensed PDF content"],
    ["Progress", `${completed}/${courses.length}`, "Completed Materi"],
    ["Active licenses", activeAssignments.length, "Current subscriptions"],
    ["Seat access", totalSeats.toLocaleString("id-ID"), "School license seats"],
    ["Last login", "Today", "Gmail / school account"]
  ].map(([label, value, helper]) => `
    <article class="analytics-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${helper}</small>
    </article>
  `).join("");

  const lastCourse = courses[0]?.course;
  const lastBook = books[0]?.book;
  nodes.lastOpenedList.innerHTML = [
    lastCourse ? ["Last Materi opened", `${lastCourse.title} - ${state.progress[progressKey(client.id, lastCourse.id)] ?? 0}% complete`] : null,
    lastBook ? ["Last Book opened", `${lastBook.title} - PDF library`] : null
  ].filter(Boolean).map(([title, detail]) => `<article><strong>${title}</strong><span>${detail}</span></article>`).join("") || emptyPanel("No recent activity yet.");

  nodes.userActivityList.innerHTML = [
    ["Materi sessions", `${Math.max(courses.length, 1) * 3} launches this week`],
    ["Book reads", `${Math.max(books.length, 1) * 2} PDF opens this week`],
    ["Recommended next", courses[1]?.course.title ?? books[0]?.book.title ?? "No recommendation yet"]
  ].map(([title, detail]) => `<article><strong>${title}</strong><span>${detail}</span></article>`).join("");
}

function renderLearnerMateri(courses) {
  if (!nodes.learnerCatalog) return;
  const grade = selectedFilterValue(nodes.materiGradeFilter);
  const category = selectedFilterValue(nodes.materiCategoryFilter);
  const filtered = courses.filter(({ course }) => {
    return (grade === "all" || course.grade === grade) && (category === "all" || course.category === category);
  });

  if (!filtered.length) {
    nodes.learnerCatalog.innerHTML = nodes.emptyStateTemplate.innerHTML;
    nodes.scormPlayer?.classList.add("hidden");
    return;
  }

  const clientId = nodes.activeLearner.value || state.clients[0].id;
  nodes.learnerCatalog.innerHTML = filtered.map(({ course, assignment }) => {
    const source = assignment.type === "package" ? byId(state.packages, assignment.packageId)?.name : "Direct assignment";
    const progress = state.progress[progressKey(clientId, course.id)] ?? 0;
    return courseCard(course, `
      <div class="meta-row">
        <span class="badge">${source}</span>
        <span class="badge">${course.grade ?? "Jenjang"}</span>
        <span>Until ${formatDate(assignment.endDate)}</span>
        <span>${progress}% complete</span>
      </div>
      <button class="ghost-button" data-launch-course="${course.id}" type="button">Launch SCORM</button>
    `);
  }).join("");
}

function renderLearnerBooks(books) {
  if (!nodes.learnerBookCatalog) return;
  const grade = selectedFilterValue(nodes.bookGradeFilter);
  const category = selectedFilterValue(nodes.bookCategoryFilter);
  const filtered = books.filter(({ book }) => {
    return (grade === "all" || book.grade === grade) && (category === "all" || book.category === category);
  });

  if (!filtered.length) {
    nodes.learnerBookCatalog.innerHTML = nodes.emptyStateTemplate.innerHTML;
    return;
  }

  nodes.learnerBookCatalog.innerHTML = filtered.map(({ book, assignment }) => courseCard(book, `
    <div class="meta-row">
      <span class="badge">${book.grade}</span>
      <span class="badge">${book.category}</span>
      <span>Until ${formatDate(assignment.endDate)}</span>
    </div>
    <button class="ghost-button" type="button">Open PDF</button>
  `)).join("");
}

function activeSchoolClient() {
  const clientId = nodes.activeLearner?.value || state.clients[0].id;
  return byId(state.clients, clientId) || state.clients[0];
}

function activeAssignmentsForClient(clientId) {
  return state.assignments.filter((assignment) => {
    return assignment.clientId === clientId && assignmentStatus(assignment) === "active";
  });
}

function schoolMateriForClient(clientId) {
  const courseMap = new Map();
  activeAssignmentsForClient(clientId).forEach((assignment) => {
    if (assignment.type === "book") return;
    coursesForAssignment(assignment).forEach((course) => courseMap.set(course.id, { course, assignment }));
  });
  return [...courseMap.values()];
}

function schoolBooksForClient(clientId) {
  const bookMap = new Map();
  activeAssignmentsForClient(clientId).forEach((assignment) => {
    if (assignment.type !== "book") return;
    coursesForAssignment(assignment).forEach((book) => bookMap.set(book.id, { book, assignment }));
  });
  return [...bookMap.values()];
}

function renderSchoolAdmin() {
  if (!nodes.schoolAnalyticsGrid || !nodes.activeLearner) return;
  const client = activeSchoolClient();
  const assignments = activeAssignmentsForClient(client.id);
  const materi = schoolMateriForClient(client.id);
  const books = schoolBooksForClient(client.id);
  const packages = assignments.filter((assignment) => assignment.type === "package").length;
  const seats = Math.max(...assignments.map((assignment) => Number(assignment.seats || 0)), client.users || 0);
  const teachers = client.subClients?.find((sub) => sub.role === "Teacher")?.count ?? 0;
  const students = client.subClients?.find((sub) => sub.role === "Student")?.count ?? 0;

  if (nodes.schoolHomeTitle) nodes.schoolHomeTitle.textContent = `${client.name} administration overview`;
  if (nodes.schoolSettingName) nodes.schoolSettingName.value = client.name;
  if (nodes.schoolSettingEmail) nodes.schoolSettingEmail.value = client.admin;

  nodes.schoolAnalyticsGrid.innerHTML = [
    ["Users", (teachers + students).toLocaleString("id-ID"), "Teacher and student accounts"],
    ["Materi", materi.length, "Subscribed SCORM modules"],
    ["PDF Books", books.length, "Subscribed Perpustakaan items"],
    ["Package", packages, "Active package licenses"],
    ["License seats", seats.toLocaleString("id-ID"), "Maximum seats licensed"],
    ["Used seats", (client.users || 0).toLocaleString("id-ID"), "Assigned accounts"]
  ].map(([label, value, helper]) => `
    <article class="analytics-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${helper}</small>
    </article>
  `).join("");

  nodes.schoolActivityList.innerHTML = [
    ["Active users today", `${Math.round((client.users || 0) * 0.42)} users opened GEN LMS`],
    ["Materi launches", `${materi.length * 37} SCORM sessions this week`],
    ["PDF reads", `${Math.max(books.length, 1) * 24} book opens this week`],
    ["Admin action", `${client.admin} updated class access yesterday`]
  ].map(([title, detail]) => `<article><strong>${title}</strong><span>${detail}</span></article>`).join("");

  nodes.schoolLicenseList.innerHTML = assignments.map((assignment) => {
    const items = coursesForAssignment(assignment);
    const label = assignment.type === "book" ? "PDF book" : assignment.type === "package" ? "Package" : "Materi";
    return `<article><strong>${label}: ${items.map((item) => item.title).join(", ")}</strong><span>${formatDate(assignment.startDate)} - ${formatDate(assignment.endDate)} / ${assignment.seats} seats</span></article>`;
  }).join("");

  nodes.schoolMateriCards.innerHTML = materi.length ? materi.map(({ course, assignment }) => courseCard(course, `
    <div class="meta-row">
      <span class="badge">${course.grade ?? "Jenjang"}</span>
      <span>Licensed until ${formatDate(assignment.endDate)}</span>
    </div>
  `)).join("") : emptyPanel("No Materi license is active for this school.");

  nodes.schoolBookCards.innerHTML = books.length ? books.map(({ book, assignment }) => courseCard(book, `
    <div class="meta-row">
      <span class="badge">${book.grade}</span>
      <span>Licensed until ${formatDate(assignment.endDate)}</span>
    </div>
  `)).join("") : emptyPanel("No PDF book license is active for this school.");

  const userRows = [
    [`${client.name} Admin`, "School Admin", "Administration", materi.length, books.length, "active"],
    ["Bu Rani Wulandari", "Teacher", "SMP1-A", materi.length, books.length, "active"],
    ["Pak Dimas Pratama", "Teacher", "SMP1-B", Math.max(materi.length - 1, 0), books.length, "active"],
    ["Alya Putri", "Student", "SMP1-A", Math.max(materi.length - 1, 0), Math.max(books.length - 1, 0), "active"],
    ["Raka Mahendra", "Student", "SMP1-B", materi.length, books.length, "active"]
  ];
  nodes.schoolUserRows.innerHTML = userRows.map(([name, role, klass, materiCount, bookCount, status]) => `
    <tr>
      <td><strong>${name}</strong></td>
      <td>${role}</td>
      <td>${klass}</td>
      <td>${materiCount} Materi</td>
      <td>${bookCount} books</td>
      <td><span class="status active">${status}</span></td>
    </tr>
  `).join("");
}

function emptyPanel(message) {
  return `<div class="empty-state"><strong>No active content</strong><span>${message}</span></div>`;
}

function renderPlayer(courseId) {
  const clientId = nodes.activeLearner.value || state.clients[0].id;
  const course = byId(state.courses, courseId);
  if (!course) return;
  activeCourseId = courseId;
  const progress = state.progress[progressKey(clientId, courseId)] ?? 0;
  const status = progress >= 100 ? "completed" : progress > 0 ? "in progress" : "not started";
  nodes.playerTitle.textContent = course.title;
  nodes.playerMeta.textContent = `${course.version} runtime - ${course.duration} - ${status}`;
  nodes.playerProgressText.textContent = `${progress}%`;
  nodes.playerProgressBar.style.width = `${progress}%`;
  nodes.scormPlayer.classList.remove("hidden");
  nodes.scormPlayer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderAdmin() {
  renderAdminSelects();
  renderMetrics();
  renderAssignments();
  renderPackages();
  renderCourses();
  renderBooks();
  renderClients();
  renderClientManagement();
  renderAnalytics();
  renderTaxonomy();
  renderLogs();
}

function renderUser() {
  renderLearnerSelect();
  renderLearner();
  renderSchoolAdmin();
}

function renderAll() {
  renderAdmin();
  renderUser();
}

function setDefaultDates() {
  if (!nodes.startDate || !nodes.endDate) return;
  nodes.startDate.value = "2026-06-04";
  nodes.endDate.value = "2027-06-03";
}

nodes.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    nodes.tabs.forEach((item) => item.classList.toggle("active", item === tab));
    nodes.tabPanels.forEach((panel) => panel.classList.toggle("hidden", panel.dataset.tabPanel !== tab.dataset.tab));
  });
});

nodes.adminMenuItems.forEach((item) => {
  item.addEventListener("click", () => {
    nodes.adminMenuItems.forEach((menuItem) => menuItem.classList.toggle("active", menuItem === item));
    nodes.adminPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.adminPanel === item.dataset.adminView));
    const titles = {
      home: "Admin Home",
      clients: "Client",
      scorm: "SCORM Library",
      library: "Perpustakaan Library",
      taxonomy: "Manage Grade & Category",
      logs: "Log"
    };
    if (nodes.adminPageTitle) nodes.adminPageTitle.textContent = titles[item.dataset.adminView];
  });
});

nodes.schoolMenuItems.forEach((item) => {
  item.addEventListener("click", () => {
    nodes.schoolMenuItems.forEach((menuItem) => menuItem.classList.toggle("active", menuItem === item));
    nodes.schoolPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.schoolPanel === item.dataset.schoolView));
    const titles = {
      home: "Home",
      materi: "Materi",
      book: "Book",
      users: "Users",
      settings: "User Settings"
    };
    if (nodes.schoolPageTitle) nodes.schoolPageTitle.textContent = titles[item.dataset.schoolView];
  });
});

nodes.userMenuItems.forEach((item) => {
  item.addEventListener("click", () => {
    nodes.userMenuItems.forEach((menuItem) => menuItem.classList.toggle("active", menuItem === item));
    nodes.userPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.userPanel === item.dataset.userView));
    const titles = {
      home: "Home",
      materi: "Materi",
      book: "Book",
      settings: "User Settings"
    };
    if (nodes.userPageTitle) nodes.userPageTitle.textContent = titles[item.dataset.userView];
  });
});

document.querySelectorAll("[data-open-panel='assignment']").forEach((button) => {
  button.addEventListener("click", () => {
    nodes.assignmentPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

nodes.grantType?.addEventListener("change", () => {
  const grantType = nodes.grantType.value;
  nodes.packageField?.classList.toggle("hidden", grantType !== "package");
  nodes.courseField?.classList.toggle("hidden", grantType !== "course");
  nodes.bookField?.classList.toggle("hidden", grantType !== "book");
});

nodes.clientForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nodes.newClientName.value.trim();
  if (!name) return;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `client-${Date.now()}`;
  const users = Number(nodes.newClientUsers.value || 1);
  const teacherCount = Math.max(1, Math.round(users * 0.1));
  state.clients.unshift({
    id: `${id}-${Date.now()}`,
    name,
    users,
    industry: nodes.newClientIndustry.value.trim() || "School",
    admin: `admin@${id}.sch.id`,
    subClients: [
      { role: "Teacher", count: teacherCount },
      { role: "Student", count: Math.max(0, users - teacherCount) }
    ]
  });
  state.logs.unshift({
    time: "2026-06-04 10:18",
    actor: "Super Admin",
    action: "Registered client",
    target: name,
    status: "success"
  });
  saveState();
  renderAdmin();
});

nodes.clientManagementCards?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-client]");
  if (!button) return;
  const client = byId(state.clients, button.dataset.deleteClient);
  state.clients = state.clients.filter((item) => item.id !== button.dataset.deleteClient);
  state.assignments = state.assignments.filter((assignment) => assignment.clientId !== button.dataset.deleteClient);
  state.logs.unshift({
    time: "2026-06-04 10:24",
    actor: "Super Admin",
    action: "Deleted client",
    target: client?.name ?? "Unknown client",
    status: "success"
  });
  saveState();
  renderAdmin();
});

nodes.activeLearner?.addEventListener("change", () => {
  renderLearner();
  renderSchoolAdmin();
});

[
  nodes.materiGradeFilter,
  nodes.materiCategoryFilter,
  nodes.bookGradeFilter,
  nodes.bookCategoryFilter
].forEach((filter) => {
  filter?.addEventListener("change", renderLearner);
});

nodes.learnerCatalog?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-launch-course]");
  if (!button) return;
  renderPlayer(button.dataset.launchCourse);
});

nodes.completeLesson?.addEventListener("click", () => {
  if (!activeCourseId) return;
  const clientId = nodes.activeLearner.value || state.clients[0].id;
  state.progress[progressKey(clientId, activeCourseId)] = 100;
  saveState();
  renderPlayer(activeCourseId);
  renderLearner();
});

nodes.closePlayer?.addEventListener("click", () => {
  activeCourseId = null;
  nodes.scormPlayer.classList.add("hidden");
});

nodes.assignmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const isPackage = nodes.grantType.value === "package";
  const isBook = nodes.grantType.value === "book";
  state.assignments.unshift({
    id: `a-${Date.now()}`,
    clientId: nodes.clientSelect.value,
    type: nodes.grantType.value,
    packageId: isPackage ? nodes.packageSelect.value : undefined,
    courseId: !isPackage && !isBook ? nodes.courseSelect.value : undefined,
    bookId: isBook ? nodes.bookSelect.value : undefined,
    startDate: nodes.startDate.value,
    endDate: nodes.endDate.value,
    seats: Number(nodes.seatCount.value)
  });
  state.logs.unshift({
    time: "2026-06-04 10:32",
    actor: "Super Admin",
    action: "Assigned license",
    target: byId(state.clients, nodes.clientSelect.value)?.name ?? "Client",
    status: "success"
  });
  saveState();
  renderAdmin();
});

nodes.resetData?.addEventListener("click", () => {
  state = structuredClone(initialState);
  saveState();
  setDefaultDates();
  renderAll();
});

setDefaultDates();
renderAll();
