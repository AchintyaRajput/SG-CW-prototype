/* ========================================================================
   AXIS SG/CW Prototype — Main Application
   Student-side SPA with hash-based routing
   Updated for CR-01, CR-02, CR-03 (Amendment v1.1)
   ======================================================================== */

import './style.css';

// ── Mock Data ─────────────────────────────────────────────────────────────
const MOCK_USER = {
  name: 'Achintya Sharma',
  rollNumber: '2023001',
  initials: 'AS',
  email: 'achintya23001@iiitd.ac.in',
};

const MOCK_PROGRESS = {
  sgCreditsEarned: 1,
  cwCreditsEarned: 0,
  sgRequirementMet: false,
  cwRequirementMet: false,
  graduationRequirementMet: false,
};

const MOCK_PROJECTS = [
  {
    _id: 'proj_001',
    title: 'Table Tennis SG',
    type: 'SG',
    targetCredits: 2,
    semester: 'Winter 2026',
    status: 'Completed',
    createdAt: '2025-08-01T10:00:00.000Z',
    organisation: {
      verifiedOrgId: null,
      name: 'Table Tennis Team of IIITD',
      description: 'Table Tennis Team of IIITD',
      supervisorName: 'Abhishek Meena',
      supervisorEmail: 'abhishek@iiitd.ac.in',
      supervisorPhone: '+91 80056 10994',
    },
    roadmap: {
      goals: `Technical Proficiency: Master racquet grips, body mechanics, and a variety of strokes including forehand, backhand, and net play.\n\nStrategic Thinking: Enhance pre-judgement and reaction against aggressive play while learning to adapt strategies for singles and doubles.\n\nPhysical Conditioning: Improve muscular endurance, agility, and flexibility specifically for table covering and high-speed rallies.\n\nInjury Prevention: Develop techniques to avoid common sports injuries related to the back, knees, and wrists.`,
      weeklySchedule: `Bi-weekly Matches: 3-hour sessions dedicated to competitive singles and doubles play
to track development.

Singles & Doubles Strategy: Learning service techniques and coordination for
team-based play.

Growth Games: A final tournament at the end of the semester featuring singles/doubles
matches and trials against team players.

Skill Improvement: Recognition for the most improved player over the 12-week period.
(+5 hrs at the end)

Match Performance: Bonus hours for top performers in bi-weekly matches and final
tournaments.(+2 bonus hours/match)

Exceptional Journaling: Outstanding reflections and detailed tracking in the Table
Tennis Journal. (+2 bonus hours/month)

Team Contribution: Dedication shown during team trials and mixed group play. (+2
bonus hours/month)`,
      startDate: '2025-08-15',
    },
    deliverables: {
      proposal: { fileUrl: '/files/proposal.pdf', uploadedAt: '2025-08-01T10:00:00.000Z', fileName: 'SG_Proposal_AchintyaS.pdf' },
      finalReport: { fileUrl: '/files/report.pdf', uploadedAt: '2025-12-10T14:30:00.000Z', fileName: 'SG_Final_Report.pdf' },
      worklog: { fileUrl: '/files/worklog.xlsx', uploadedAt: '2025-12-10T14:35:00.000Z', fileName: 'SG_Worklog.xlsx' },
      poster: { fileUrl: '/files/poster.pdf', uploadedAt: '2025-12-10T14:40:00.000Z', fileName: 'SG_Poster.pdf' },
    },
    creditsAwarded: 2,
  },
  {
    _id: 'proj_002',
    title: 'Teaching Coding to Underprivileged Children',
    type: 'CW',
    targetCredits: 2,
    semester: 'Summer 2026',
    status: 'Ongoing',
    createdAt: '2026-01-15T08:00:00.000Z',
    organisation: {
      verifiedOrgId: 'org_001',
      name: 'Bachpan Bachao Foundation',
      description: 'Bachpan Bachao Foundation is a dedicated non-profit organization operating in Budh Vihar, Badarpur, New Delhi (bachpanbachaofoundation123@gmail.com). The foundation focuses on uplifting underprivileged children by providing them with accessible education, safe learning environments, and essential community support.',
      supervisorName: 'Jitesh Kumar',
      supervisorEmail: 'ravi.kumar@pratham.org',
      supervisorPhone: '9718902974',
    },
    roadmap: {
      goals: `1)Teach children in fun and creative ways to help them understand and enjoy learning.
2)Spend time with local, underprivileged groups to understand their needs and support them better.
3)Learn new skills, work with others, and try to make a real difference in people's lives.`,
      weeklySchedule: `Week 1: Training & Orientation Phase
We will participate in orientation and icebreaking sessions, get an overview of the tasks ahead, and attend workshops focused on relevant social issues.
(Expected to work 2-3 hours a day)

Week 2: Preparatory Phase
We will focus on researching and understanding the specific educational needs of the local underprivileged children and begin preparing our teaching materials and lesson plans.
(Expected to work 2 hours a day)

Week 3: Execution Phase I (Local Teaching)
We will begin our core fieldwork, conducting regular teaching and interactive learning sessions for the underprivileged kids in our immediate local area.
(Expected to work 3-4 hours a day)

Week 4: Execution Phase II (Intensive Local Camp/Workshops)
Instead of regular classes, we will organize and host an intensive educational camp or specialized extracurricular workshops (such as arts, crafts, basic science experiments, or sports) for the children in the local community to foster creative learning.
(Expected to work 4-5 hours a day)

Week 5: Wrap-up & Reporting Phase
We will conclude our fieldwork, gather feedback from the kids and the foundation, write our final reports, prepare the project presentation, and participate in final reflection sessions.
(Expected to work 1-2 hours a day)`,
      startDate: '2026-01-20',
    },
    deliverables: {
      proposal: { fileUrl: '/files/cw_proposal.pdf', uploadedAt: '2026-01-15T08:00:00.000Z', fileName: 'CW_Proposal_AchintyaS.pdf' },
      finalReport: { fileUrl: null, uploadedAt: null, fileName: null },
      worklog: { fileUrl: '/files/cw_worklog.xlsx', uploadedAt: '2026-03-01T10:00:00.000Z', fileName: 'CW_Worklog_Partial.xlsx' },
      poster: { fileUrl: null, uploadedAt: null, fileName: null },
    },
    creditsAwarded: null,
  },
  {
    _id: 'proj_003',
    title: 'Advanced Machine Learning Study Group',
    type: 'SG',
    targetCredits: 1,
    semester: 'Winter 2026',
    status: 'Proposed',
    createdAt: '2026-05-20T12:00:00.000Z',
    organisation: {
      verifiedOrgId: null,
      name: 'IIIT-Delhi ML Lab',
      description: 'Self-organized study group under ML department.',
      supervisorName: 'Prof. Saket Anand',
      supervisorEmail: 'saket@iiitd.ac.in',
      supervisorPhone: null,
    },
    roadmap: {
      goals: 'Complete advanced coursework in deep learning theory. Implement 3 research papers from scratch. Present findings in a weekly seminar format.',
      weeklySchedule: 'Wed 4pm-6pm seminar, Fri 3pm-5pm implementation sessions.',
      startDate: '2026-06-15',
    },
    deliverables: {
      proposal: { fileUrl: '/files/sg2_proposal.pdf', uploadedAt: '2026-05-20T12:00:00.000Z', fileName: 'SG_ML_Proposal.pdf' },
      finalReport: { fileUrl: null, uploadedAt: null, fileName: null },
      worklog: { fileUrl: null, uploadedAt: null, fileName: null },
      poster: { fileUrl: null, uploadedAt: null, fileName: null },
    },
    creditsAwarded: null,
  },
];

const MOCK_ORGANISATIONS = [
  { _id: 'org_001', name: 'Pratham Education Foundation', type: 'NGO', shortDescription: 'India\'s largest NGO working to improve quality of education for underprivileged children across the country.', focusAreas: ['Education', 'Child Welfare', 'Literacy'], location: { city: 'New Delhi', state: 'Delhi', country: 'India' }, website: 'https://pratham.org', isActive: true },
  { _id: 'org_002', name: 'Goonj', type: 'NGO', shortDescription: 'An award-winning NGO that works on urban-rural divide channeling urban surplus materials for rural development.', focusAreas: ['Rural Development', 'Disaster Relief', 'Environment'], location: { city: 'New Delhi', state: 'Delhi', country: 'India' }, website: 'https://goonj.org', isActive: true },
  { _id: 'org_003', name: 'iVolunteer', type: 'Social Enterprise', shortDescription: 'Platform connecting volunteers with NGOs across India. Enables skilled and unskilled volunteering.', focusAreas: ['Volunteering', 'Social Impact', 'Skill Development'], location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' }, website: 'https://ivolunteer.in', isActive: true },
  { _id: 'org_004', name: 'Teach for India', type: 'NGO', shortDescription: 'Building a movement of leaders to eliminate educational inequity through a two-year fellowship program.', focusAreas: ['Education', 'Leadership', 'Equity'], location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' }, website: 'https://teachforindia.org', isActive: true },
  { _id: 'org_005', name: 'National Service Scheme (NSS)', type: 'Government', shortDescription: 'Government-sponsored public service program conducted by the Ministry of Youth Affairs.', focusAreas: ['Community Service', 'Social Welfare', 'Health'], location: { city: 'New Delhi', state: 'Delhi', country: 'India' }, website: 'https://nss.gov.in', isActive: true },
  { _id: 'org_006', name: 'CRY - Child Rights and You', type: 'NGO', shortDescription: 'Ensuring happier childhoods for India\'s underprivileged children through policy change and community action.', focusAreas: ['Child Rights', 'Education', 'Health'], location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' }, website: 'https://cry.org', isActive: true },
];

const MOCK_TEMPLATES = [
  { _id: 't1', name: 'SG Project Proposal Template', description: 'The official template for submitting a Self Growth project proposal.', fileFormat: 'DOCX', category: 'Proposal' },
  { _id: 't2', name: 'CW Project Proposal Template', description: 'The official template for submitting a Community Work project proposal.', fileFormat: 'DOCX', category: 'Proposal' },
  { _id: 't3', name: 'Worklog Template', description: 'Standard worklog format for recording weekly hours and activities.', fileFormat: 'XLSX', category: 'Worklog' },
  { _id: 't4', name: 'Poster Guidelines', description: 'Formatting guidelines and dimensions for the final poster presentation.', fileFormat: 'PDF', category: 'Poster' },
  { _id: 't5', name: 'SG/CW Programme Guidelines 2025-26', description: 'Comprehensive guidelines for the SG/CW programme including credit requirements and evaluation criteria.', fileFormat: 'PDF', category: 'Guidelines' },
];


// ── Utility Helpers ───────────────────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusPillClass(status) {
  const map = {
    'Proposed': 'proposed',
    'Ongoing': 'ongoing',
    'Submitted for Evaluation': 'review',
    'Presented': 'presented',
    'Completed': 'completed',
    'Deleted': 'deleted',
  };
  return map[status] || 'proposed';
}

function getStatusLabel(status) {
  if (status === 'Submitted for Evaluation') return 'Under Review';
  return status;
}

function circularProgressSVG(value, max, color) {
  const pct = Math.min(value / max, 1);
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return `
    <div class="circular-progress">
      <svg viewBox="0 0 44 44">
        <circle class="circular-progress__track" cx="22" cy="22" r="${r}"/>
        <circle class="circular-progress__fill" cx="22" cy="22" r="${r}"
          stroke="${color}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" />
      </svg>
      <div class="circular-progress__text">${Math.round(pct * 100)}%</div>
    </div>
  `;
}

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success' ? '<path d="M20 6L9 17l-5-5"/>' : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
    </svg>
    ${message}
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── SVG Icons (Inline) ────────────────────────────────────────────────────
const ICONS = {
  chevronDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14H7L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>',
  upload: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  file: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  mapPin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  verified: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3.09 6.26L22 8.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 13.14l-5-4.87 6.91-1.01L12 1z"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
};


// ══════════════════════════════════════════════════════════════════════════
// SIDEBAR BEHAVIOUR (CR-01)
// ══════════════════════════════════════════════════════════════════════════
function initSidebar() {
  const trigger = document.getElementById('sgcw-trigger');
  const children = document.getElementById('sgcw-children');
  if (!trigger || !children) return;

  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', !expanded);
    children.classList.toggle('collapsed', expanded);
  });
}

function updateSidebarState(route) {
  const isSgcwRoute = route === '#/' || route === '#/dashboard' ||
    route === '#/propose' || route.startsWith('#/project/') ||
    route === '#/organisations' || route === '#/templates';

  const sgcwGroup = document.getElementById('sgcw-group');
  const trigger = document.getElementById('sgcw-trigger');
  const children = document.getElementById('sgcw-children');

  if (sgcwGroup && trigger && children) {
    // Auto-expand when on SG/CW routes, auto-collapse otherwise
    if (isSgcwRoute) {
      trigger.setAttribute('aria-expanded', 'true');
      children.classList.remove('collapsed');
      sgcwGroup.classList.add('active-parent');
    } else {
      trigger.setAttribute('aria-expanded', 'false');
      children.classList.add('collapsed');
      sgcwGroup.classList.remove('active-parent');
    }
  }

  // Update active child link
  document.querySelectorAll('.sidebar__child-link').forEach(link => {
    link.classList.remove('active');
    const r = link.getAttribute('data-route');
    if (
      (r === 'dashboard' && (route === '#/' || route === '#/dashboard' || route.startsWith('#/project/'))) ||
      (r === 'propose' && route === '#/propose') ||
      (r === 'organisations' && route === '#/organisations') ||
      (r === 'templates' && route === '#/templates')
    ) {
      link.classList.add('active');
    }
  });

  // Update top-level links
  document.querySelectorAll('.sidebar__link--top').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-route') === 'home' && !isSgcwRoute) {
      link.classList.add('active');
    }
  });
}


// ── Router ────────────────────────────────────────────────────────────────
const mainEl = document.getElementById('main-content');

function navigateTo(hash) {
  window.location.hash = hash;
}

function getRoute() {
  return window.location.hash || '#/';
}

function router() {
  const route = getRoute();
  updateSidebarState(route);

  if (route === '#/' || route === '#/dashboard') {
    renderDashboard();
  } else if (route === '#/propose') {
    renderProposalForm();
  } else if (route.startsWith('#/project/')) {
    const id = route.replace('#/project/', '');
    renderProjectWorkspace(id);
  } else if (route === '#/organisations') {
    renderOrganisations();
  } else if (route === '#/templates') {
    renderTemplates();
  } else {
    renderDashboard();
  }
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  router();
});


// ══════════════════════════════════════════════════════════════════════════
// VIEW: DASHBOARD (CR-01: removed "+ Propose" button from toolbar)
// ══════════════════════════════════════════════════════════════════════════
function renderDashboard() {
  const activeCount = MOCK_PROJECTS.filter(p => !['Completed', 'Deleted'].includes(p.status)).length;

  mainEl.innerHTML = `
    <!-- Page Header — no "Propose" button per CR-01 -->
    <div class="page-header">
      <div class="page-header__left">
        <span class="page-header__greeting">Welcome back,</span>
        <h1 class="page-header__title" id="dashboard-heading">Self Growth & Community Work</h1>
      </div>
    </div>

    <!-- Metric Cards (CR-04: 3 cards, no Total Credits) -->
    <div class="metrics-grid">
      <div class="metric-card metric-card--sg animate-in" id="metric-sg">
        <div class="metric-card__header">
          <span class="metric-card__label">SG Credits</span>
          ${circularProgressSVG(MOCK_PROGRESS.sgCreditsEarned, 2, '#049196')}
        </div>
        <div class="metric-card__value">${MOCK_PROGRESS.sgCreditsEarned} <span>/ 2</span></div>
        <div class="metric-card__progress">
          <div class="metric-card__progress-fill metric-card__progress-fill--sg" style="width: ${(MOCK_PROGRESS.sgCreditsEarned / 2) * 100}%"></div>
        </div>
      </div>

      <div class="metric-card metric-card--cw animate-in" id="metric-cw">
        <div class="metric-card__header">
          <span class="metric-card__label">CW Credits</span>
          ${circularProgressSVG(MOCK_PROGRESS.cwCreditsEarned, 2, '#06b4ba')}
        </div>
        <div class="metric-card__value">${MOCK_PROGRESS.cwCreditsEarned} <span>/ 2</span></div>
        <div class="metric-card__progress">
          <div class="metric-card__progress-fill metric-card__progress-fill--cw" style="width: ${(MOCK_PROGRESS.cwCreditsEarned / 2) * 100}%"></div>
        </div>
      </div>

      <div class="metric-card metric-card--active animate-in" id="metric-active">
        <div class="metric-card__header">
          <span class="metric-card__label">Active Projects</span>
        </div>
        <div class="metric-card__value">${activeCount} <span>Active</span></div>
      </div>
    </div>

    <!-- CR-05: Add Project CTA (dashed card) -->
    <a class="add-project-card" href="#/propose" id="add-project-cta">
      <span class="add-icon">${ICONS.plus}</span>
      <div class="add-project-text">
        <span class="add-title">Start a New SG / CW Project</span>
        <span class="add-subtitle">Propose a project to earn your co-curricular credits</span>
      </div>
    </a>

    <!-- Projects Table -->
    <div class="table-section animate-in">
      <div class="table-header">
        <span class="table-header__title">My Projects</span>
        <div class="table-filters" id="table-filters">
          <button class="filter-btn active" data-filter="all">All</button>
          <button class="filter-btn" data-filter="SG">SG</button>
          <button class="filter-btn" data-filter="CW">CW</button>
        </div>
      </div>
      <table class="data-table" id="projects-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Type</th>
            <th>Credits</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="projects-tbody">
          ${renderProjectRows(MOCK_PROJECTS)}
        </tbody>
      </table>
      <div class="table-pagination">
        <span>Showing ${MOCK_PROJECTS.length} of ${MOCK_PROJECTS.length} projects</span>
        <div class="pagination-btns">
          <button class="pagination-btn active">1</button>
        </div>
      </div>
    </div>
  `;

  // Filter event
  document.getElementById('table-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('#table-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    const filtered = filter === 'all' ? MOCK_PROJECTS : MOCK_PROJECTS.filter(p => p.type === filter);
    document.getElementById('projects-tbody').innerHTML = renderProjectRows(filtered);
    attachTableEvents();
  });

  attachTableEvents();
}

function renderProjectRows(projects) {
  if (projects.length === 0) {
    // CR-01: CTA kept in empty state only
    return `<tr><td colspan="6">
      <div class="empty-state">
        <div class="empty-state__icon">${ICONS.file}</div>
        <div class="empty-state__title">No projects yet</div>
        <div class="empty-state__desc">Start by proposing your first SG or CW project.</div>
        <a href="#/propose" class="btn btn-primary btn-sm">${ICONS.plus} Propose Your First Project</a>
      </div>
    </td></tr>`;
  }
  return projects.map(p => `
    <tr>
      <td><a class="table-title-link" href="#/project/${p._id}">${p.title}</a></td>
      <td><span class="pill pill--${p.type.toLowerCase()}">${p.type}</span></td>
      <td>${p.targetCredits} Credit${p.targetCredits > 1 ? 's' : ''}</td>
      <td>${p.semester}</td>
      <td><span class="pill pill--${getStatusPillClass(p.status)}">${getStatusLabel(p.status)}</span></td>
      <td>
        <div class="table-actions">
          <button class="table-action-btn" data-action="view" data-id="${p._id}" title="View Project">${ICONS.eye}</button>
          ${p.status === 'Proposed' ? `<button class="table-action-btn table-action-btn--danger" data-action="delete" data-id="${p._id}" title="Delete Project">${ICONS.trash}</button>` : ''}
        </div>
      </td>
    </tr>
  `).join('');
}

function attachTableEvents() {
  document.querySelectorAll('.table-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');
      if (action === 'view') navigateTo(`#/project/${id}`);
      if (action === 'delete') {
        showToast('Project proposal deleted successfully.', 'success');
      }
    });
  });
}


// ══════════════════════════════════════════════════════════════════════════
// VIEW: PROPOSAL FORM (CR-02 — replaces stepper with single-page form)
// ══════════════════════════════════════════════════════════════════════════
function renderProposalForm() {
  mainEl.innerHTML = `
    <div class="propose-page">
      <h1 class="propose-page-title" id="proposal-heading">Add New Project</h1>

      <!-- Single-page form card -->
      <div class="proposal-card">
      <!-- Error banner for 409 Conflict (CR-02) -->
      <div class="form-error-banner" id="form-error-banner">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        <span id="form-error-banner-text"></span>
      </div>

      <!-- Field 1: Project Type -->
      <div class="form-group">
        <label class="form-label">Project Type <span class="required">*</span></label>
        <div class="radio-group" id="type-group">
          <label class="radio-option" data-value="SG">
            <input type="radio" name="type" value="SG" />
            Self Growth (SG)
          </label>
          <label class="radio-option" data-value="CW">
            <input type="radio" name="type" value="CW" />
            Community Work (CW)
          </label>
        </div>
      </div>

      <!-- Field 2: Project Title -->
      <div class="form-group">
        <label class="form-label" for="project-title">Project Title <span class="required">*</span></label>
        <input class="form-input" id="project-title" type="text" maxlength="150" />
        <span class="form-hint">Min 10, Max 150 characters</span>
        <span class="form-error" id="err-title">Title must be at least 10 characters.</span>
      </div>

      <!-- Fields 3 & 9: Target Credits + Academic Semester (same row) -->
      <div class="form-row form-row--2">
        <div class="form-group">
          <label class="form-label" for="target-credits">Target Credits <span class="required">*</span></label>
          <select class="form-select" id="target-credits">
            <option value="" disabled selected>Select target credits</option>
            <option value="1">1 Credit (40+ hours)</option>
            <option value="2">2 Credits (80+ hours)</option>
          </select>
          <span class="form-error" id="err-credits">Please select target credits.</span>
        </div>
        <div class="form-group">
          <label class="form-label" for="semester">Academic Semester <span class="required">*</span></label>
          <select class="form-select" id="semester">
            <option value="" disabled selected>Select semester</option>
            <option value="Monsoon 2026">Monsoon 2026</option>
            <option value="Winter 2026">Winter 2026</option>
            <option value="Winter 2027">Winter 2027</option>
          </select>
          <span class="form-error" id="err-semester">Please select a semester.</span>
        </div>
      </div>

      <!-- ── Organisation Section Divider ── -->
      <div class="form-section-divider">Organisation</div>

      <!-- Field 4: Organisation Name -->
      <div class="form-group" style="position: relative;">
        <label class="form-label" for="org-name">Organisation Name</label>
        <div style="display:flex; align-items:center; gap:8px;">
          <input class="form-input" id="org-name" type="text" maxlength="200" autocomplete="off" />
          <span id="org-verified-badge" class="verified-badge" style="display:none; white-space:nowrap;">${ICONS.verified} Verified</span>
        </div>
        <span class="form-hint">Start typing to search verified organisations</span>
        <div class="org-autosuggest" id="org-autosuggest-dropdown"></div>
      </div>

      <!-- Field 5: Organisation Details -->
      <div class="form-group">
        <label class="form-label" for="org-desc">Organisation Details</label>
        <textarea class="form-textarea" id="org-desc" maxlength="500" style="min-height: 70px;"></textarea>
      </div>

      <!-- Field 6: Supervisor Contact (grouped sub-section) -->
      <div class="form-subsection">
        <div class="form-group">
          <label class="form-label" for="supervisor-name">Supervisor Name <span class="required">*</span></label>
          <input class="form-input" id="supervisor-name" type="text" maxlength="100" />
          <span class="form-error" id="err-supervisor-name">Supervisor name is required.</span>
        </div>
        <div class="form-row form-row--60-40">
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="supervisor-email">Supervisor Email <span class="required">*</span></label>
            <input class="form-input" id="supervisor-email" type="email" />
            <span class="form-error" id="err-supervisor-email">Please enter a valid email address.</span>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="supervisor-phone">Supervisor Phone</label>
            <input class="form-input" id="supervisor-phone" type="tel" />
          </div>
        </div>
      </div>

      <!-- ── Project Roadmap Section Divider ── -->
      <div class="form-section-divider">Project Roadmap</div>

      <!-- Field 7: Project Goals -->
      <div class="form-group">
        <label class="form-label" for="goals">Project Goals <span class="required">*</span></label>
        <textarea class="form-textarea" id="goals" style="min-height: 120px;"></textarea>
        <span class="form-hint">Minimum 50 characters</span>
        <span class="form-error" id="err-goals">Goals must be at least 50 characters.</span>
      </div>

      <!-- Field 8: Weekly Schedule -->
      <div class="form-group">
        <label class="form-label" for="weekly-schedule">Weekly Schedule <span class="required">*</span></label>
        <textarea class="form-textarea" id="weekly-schedule" style="min-height: 80px;"></textarea>
        <span class="form-hint">Minimum 30 characters</span>
        <span class="form-error" id="err-schedule">Schedule must be at least 30 characters.</span>
      </div>

      <!-- Field 10: Start Date -->
      <div class="form-group">
        <label class="form-label" for="start-date">Proposed Start Date <span class="required">*</span></label>
        <input class="form-input" id="start-date" type="date" />
        <span class="form-error" id="err-date">Please select a valid future start date.</span>
      </div>

      <!-- Actions -->
      <div class="form-actions">
        <a href="#/" class="btn btn-ghost">Cancel</a>
        <button class="btn btn-primary" id="btn-submit-proposal">${ICONS.send} Submit Proposal</button>
      </div>
    </div>
  </div>
  `;

  // ── Radio toggle ──
  document.querySelectorAll('.radio-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.radio-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });

  // ── Auto-suggest for Organisation ──
  const orgInput = document.getElementById('org-name');
  const orgDesc = document.getElementById('org-desc');
  const orgDropdown = document.getElementById('org-autosuggest-dropdown');
  const orgBadge = document.getElementById('org-verified-badge');
  let orgTimeout;
  
  if (orgInput) {
    orgInput.addEventListener('input', (e) => {
      clearTimeout(orgTimeout);
      const query = e.target.value.trim().toLowerCase();
      
      // Clear verified state if user edits
      orgBadge.style.display = 'none';

      if (query.length < 2) {
        orgDropdown.classList.remove('show');
        return;
      }

      orgTimeout = setTimeout(() => {
        // Mock API call filter
        const matches = MOCK_ORGANISATIONS.filter(o => o.name.toLowerCase().includes(query)).slice(0, 5);
        
        if (matches.length > 0) {
          orgDropdown.innerHTML = matches.map(m => `
            <div class="org-autosuggest__item" data-id="${m._id}">
              <div class="org-autosuggest__name">${m.name}</div>
              <div class="org-autosuggest__type">${m.type}</div>
            </div>
          `).join('');
          orgDropdown.classList.add('show');
          
          // Add click handlers
          orgDropdown.querySelectorAll('.org-autosuggest__item').forEach(item => {
            item.addEventListener('click', () => {
              const selectedId = item.getAttribute('data-id');
              const selectedOrg = MOCK_ORGANISATIONS.find(o => o._id === selectedId);
              if (selectedOrg) {
                orgInput.value = selectedOrg.name;
                orgDesc.value = selectedOrg.shortDescription;
                orgBadge.style.display = 'inline-flex';
                orgDropdown.classList.remove('show');
              }
            });
          });
        } else {
          orgDropdown.innerHTML = '<div class="org-autosuggest__empty">No verified organisations found</div>';
          orgDropdown.classList.add('show');
        }
      }, 300); // 300ms debounce
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!orgInput.contains(e.target) && !orgDropdown.contains(e.target)) {
        orgDropdown.classList.remove('show');
      }
    });
  }

  // ── Blur validation ──
  const validations = {
    'project-title': (el) => el.value.length >= 10,
    'target-credits': (el) => el.value !== '',
    'semester': (el) => el.value !== '',
    'supervisor-name': (el) => el.value.trim().length > 0,
    'supervisor-email': (el) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value),
    'goals': (el) => el.value.length >= 50,
    'weekly-schedule': (el) => el.value.length >= 30,
    'start-date': (el) => el.value && new Date(el.value) >= new Date(new Date().toDateString()),
  };

  const errorMap = {
    'project-title': 'err-title',
    'target-credits': 'err-credits',
    'semester': 'err-semester',
    'supervisor-name': 'err-supervisor-name',
    'supervisor-email': 'err-supervisor-email',
    'goals': 'err-goals',
    'weekly-schedule': 'err-schedule',
    'start-date': 'err-date',
  };

  Object.keys(validations).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('blur', () => {
        const valid = validations[id](el);
        const errEl = document.getElementById(errorMap[id]);
        if (errEl) {
          errEl.classList.toggle('visible', !valid && el.value.length > 0);
        }
        el.classList.toggle('error', !valid && el.value.length > 0);
      });
    }
  });

  // ── Submit ──
  document.getElementById('btn-submit-proposal').addEventListener('click', () => {
    // Check type selected
    const typeSelected = document.querySelector('.radio-option.active');
    if (!typeSelected) {
      showToast('Please select a project type (SG or CW).', 'error');
      return;
    }

    // Run all validations
    let firstError = null;
    Object.keys(validations).forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const valid = validations[id](el);
      const errEl = document.getElementById(errorMap[id]);
      if (errEl) errEl.classList.toggle('visible', !valid);
      el.classList.toggle('error', !valid);
      if (!valid && !firstError) firstError = el;
    });

    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please fix the highlighted errors before submitting.', 'error');
      return;
    }

    // Hide any previous conflict banner
    const banner = document.getElementById('form-error-banner');
    if (banner) banner.classList.remove('visible');

    // Mock 409 Conflict trigger (CR-02)
    const titleEl = document.getElementById('project-title');
    if (titleEl && titleEl.value.toLowerCase().includes('conflict')) {
      const bannerText = document.getElementById('form-error-banner-text');
      if (banner && bannerText) {
         bannerText.textContent = "A project with this title already exists in your proposals.";
         banner.classList.add('visible');
         banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
         return;
      }
    }

    // Success
    showToast('Project proposed successfully!', 'success');
    setTimeout(() => navigateTo('#/project/proj_002'), 600);
  });
}


// ══════════════════════════════════════════════════════════════════════════
// VIEW: PROJECT WORKSPACE (unchanged from base)
// ══════════════════════════════════════════════════════════════════════════
function renderProjectWorkspace(projectId) {
  const project = MOCK_PROJECTS.find(p => p._id === projectId);
  if (!project) {
    mainEl.innerHTML = `<div class="empty-state"><div class="empty-state__title">Project not found</div><a href="#/" class="btn btn-primary btn-sm">Back to Dashboard</a></div>`;
    return;
  }

  const statuses = ['Proposed', 'Ongoing', 'Submitted for Evaluation', 'Presented', 'Completed'];
  const currentIndex = statuses.indexOf(project.status);
  const allDeliverablesUploaded = project.deliverables.finalReport.fileUrl && project.deliverables.worklog.fileUrl && project.deliverables.poster.fileUrl;

  mainEl.innerHTML = `
    <nav class="breadcrumb">
      <a href="#/">SG/CW</a>
      <span class="breadcrumb__sep">›</span>
      <a href="#/">Dashboard</a>
      <span class="breadcrumb__sep">›</span>
      <span class="breadcrumb__current">${project.title}</span>
    </nav>

    <div class="page-header" style="margin-bottom:20px; display:flex; align-items:center; gap:16px;">
      <h1 class="page-header__title" id="workspace-heading" style="margin:0;">${project.title}</h1>
      <div style="display:flex;gap:8px;align-items:center;">
        <span class="pill pill--${project.type.toLowerCase()}">${project.type === 'SG' ? 'Self Growth' : 'Community Work'}</span>
        <span class="pill pill--${getStatusPillClass(project.status)}">${getStatusLabel(project.status)}</span>
      </div>
    </div>

    <div class="workspace">
      <!-- Left Column -->
      <div class="workspace__left">
        <div class="card">
          <div class="section-title">${ICONS.file} Project Details</div>
          <div class="metadata-grid">
            <div class="metadata-item">
              <span class="metadata-item__label">Project Type</span>
              <span class="metadata-item__value"><span class="pill pill--${project.type.toLowerCase()}">${project.type}</span></span>
            </div>
            <div class="metadata-item">
              <span class="metadata-item__label">Target Credits</span>
              <span class="metadata-item__value">${project.targetCredits} Credit${project.targetCredits > 1 ? 's' : ''}</span>
            </div>
            <div class="metadata-item">
              <span class="metadata-item__label">Semester</span>
              <span class="metadata-item__value">${project.semester}</span>
            </div>
            <div class="metadata-item">
              <span class="metadata-item__label">Start Date</span>
              <span class="metadata-item__value">${formatDate(project.roadmap.startDate)}</span>
            </div>
            <div class="metadata-item">
              <span class="metadata-item__label">Organisation</span>
              <span class="metadata-item__value">
                ${project.organisation.name}
                ${project.organisation.verifiedOrgId ? `<span class="org-badge gradient-badge">Verified</span>` : `<span class="org-badge unverified-badge">Unverified</span>`}
              </span>
            </div>
            <div class="metadata-item">
              <span class="metadata-item__label">Supervisor</span>
              <span class="metadata-item__value">${project.organisation.supervisorName}</span>
            </div>
          </div>
        </div>

        <div class="accordion">
          <div class="accordion__item">
            <button class="accordion__trigger" aria-expanded="true" id="acc-goals">
              Project Goals
              ${ICONS.chevronDown}
            </button>
            <div class="accordion__body open" id="acc-goals-body">
              <p>${project.roadmap.goals}</p>
            </div>
          </div>
          <div class="accordion__item">
            <button class="accordion__trigger" aria-expanded="false" id="acc-schedule">
              Weekly Schedule
              ${ICONS.chevronDown}
            </button>
            <div class="accordion__body" id="acc-schedule-body">
              <p>${project.roadmap.weeklySchedule}</p>
            </div>
          </div>
        </div>

        <div>
          <div class="section-title">${ICONS.file} Document Hub</div>
          <div class="doc-hub">
            ${renderDocCard('Proposal Document', project.deliverables.proposal, 'pdf', false)}
            ${renderDocCard('Final Report', project.deliverables.finalReport, 'pdf', project.status === 'Ongoing')}
            ${renderDocCard('Worklog', project.deliverables.worklog, 'xls', project.status === 'Ongoing')}
            ${renderDocCard('Poster', project.deliverables.poster, 'img', project.status === 'Ongoing')}
          </div>
        </div>
      </div>

      <!-- Right Column (Sticky) -->
      <div class="workspace__right">
        <div class="card">
          <div class="section-title" style="margin-bottom:20px;">Project Lifecycle</div>
          <div class="lifecycle-stepper">
            ${statuses.map((s, i) => `
              <div class="lifecycle-step ${i < currentIndex ? 'completed' : ''} ${i === currentIndex ? 'active' : ''}">
                <div class="lifecycle-step__indicator">
                  <div class="lifecycle-step__dot">
                    ${i < currentIndex ? ICONS.check : (i === currentIndex ? '<span style="width:8px;height:8px;border-radius:50%;background:currentColor;display:block"></span>' : `${i + 1}`)}
                  </div>
                  ${i < statuses.length - 1 ? `<div class="lifecycle-step__connector"></div>` : ''}
                </div>
                <div class="lifecycle-step__content">
                  <div class="lifecycle-step__label">${getStatusLabel(s)}</div>
                  ${s === 'Proposed' ? `
                    <div class="step-meta">
                      <span class="step-date">Submitted on ${formatDate(project.createdAt)}</span>
                      <span class="step-status-pill ${project.status === 'Proposed' ? 'status-pending' : 'status-accepted'}">
                        ${project.status === 'Proposed' ? 'Yet to be Accepted' : '✓ Accepted'}
                      </span>
                    </div>
                  ` : ''}
                  ${s === 'Completed' && ['Presented', 'Completed'].includes(project.status) ? `
                    <div class="step-meta">
                      <span class="step-status-pill ${project.status === 'Presented' ? 'status-pending' : 'status-approved'}">
                        ${project.status === 'Presented' ? 'Yet to be Finally Approved' : '✓ Finally Approved'}
                      </span>
                    </div>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="section-title" style="margin-bottom:4px;">Actions</div>
          ${project.status === 'Proposed' ? `
            <button class="btn btn-outline btn-sm" style="width:100%;justify-content:center;">Edit Project</button>
            <button class="btn btn-danger btn-sm" style="width:100%;justify-content:center;" id="btn-delete-project">${ICONS.trash} Delete Project</button>
          ` : ''}
          ${project.status === 'Ongoing' ? `
            <button class="btn btn-outline btn-sm" style="width:100%;justify-content:center;">Edit Project</button>
            <button class="btn btn-primary btn-sm" style="width:100%;justify-content:center;" id="btn-submit-eval" ${!allDeliverablesUploaded ? 'disabled title="Please upload all required deliverables before submitting"' : ''}>
              ${ICONS.send} Submit for Evaluation
            </button>
            ${!allDeliverablesUploaded ? `<p class="form-hint" style="text-align:center;">Upload all 3 deliverables to enable submission.</p>` : ''}
          ` : ''}
          ${['Submitted for Evaluation', 'Presented'].includes(project.status) ? `
            <p class="body-md" style="color:var(--on-surface-variant);text-align:center;padding:8px 0;">Awaiting faculty review. No student actions available.</p>
          ` : ''}
          ${project.status === 'Completed' ? `
            <div style="text-align:center;padding:8px 0;">
              <span class="pill pill--completed" style="font-size:14px;padding:6px 16px;">✓ Credits Awarded: ${project.creditsAwarded}</span>
            </div>
            <button class="btn btn-outline btn-sm" style="width:100%;justify-content:center;" disabled>Download Certificate (Coming Soon)</button>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  // Accordion toggling
  document.querySelectorAll('.accordion__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', !expanded);
      trigger.nextElementSibling.classList.toggle('open');
    });
  });

  // Upload actions
  document.querySelectorAll('.doc-card .btn-sm').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.textContent.trim();
      if (action.includes('Upload') || action.includes('Replace')) {
        showToast('File upload simulated — deliverable saved.', 'success');
      } else if (action.includes('Download')) {
        showToast('Download started (simulated).', 'info');
      }
    });
  });

  const submitBtn = document.getElementById('btn-submit-eval');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      showToast('Project submitted for evaluation!', 'success');
    });
  }

  const deleteBtn = document.getElementById('btn-delete-project');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      showToast('Project deleted successfully.', 'success');
      setTimeout(() => navigateTo('#/'), 500);
    });
  }
}

function renderDocCard(label, deliverable, type, canUpload) {
  const hasFile = deliverable && deliverable.fileUrl;
  const iconClass = hasFile ? `doc-card__icon--${type}` : 'doc-card__icon--empty';

  return `
    <div class="doc-card">
      <div class="doc-card__icon ${iconClass}">${ICONS.file}</div>
      <div class="doc-card__title">${label}</div>
      <div class="doc-card__filename">${hasFile ? deliverable.fileName : 'No file uploaded'}</div>
      <div class="doc-card__date">${hasFile ? `Uploaded ${formatDate(deliverable.uploadedAt)}` : '&nbsp;'}</div>
      ${hasFile ? `
        <button class="btn btn-outline btn-sm">Download</button>
      ` : `
        ${canUpload ? `<button class="btn btn-primary btn-sm">Upload</button>` : '<button class="btn btn-outline btn-sm" disabled>Not Available</button>'}
      `}
    </div>
  `;
}


// ══════════════════════════════════════════════════════════════════════════
// VIEW: VERIFIED ORGANISATIONS (CR-01/CR-03 — standalone page)
// ══════════════════════════════════════════════════════════════════════════
function renderOrganisations() {
  let searchQuery = '';
  let orgTypeFilter = 'all';

  function render() {
    const filtered = MOCK_ORGANISATIONS.filter(org => {
      const matchesSearch = !searchQuery || org.name.toLowerCase().includes(searchQuery.toLowerCase()) || org.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = orgTypeFilter === 'all' || org.type === orgTypeFilter;
      return matchesSearch && matchesType;
    });

    mainEl.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1 class="page-header__title" id="orgs-heading">Verified Organisations</h1>
          <span class="page-header__greeting">Browse verified organisations for Community Work projects</span>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px;">
        <div class="search-bar">
          <span class="search-bar__icon">${ICONS.search}</span>
          <input class="search-bar__input" id="org-search" type="text" placeholder="Search organisations..." value="${searchQuery}" />
        </div>
        <div class="table-filters" id="org-filters">
          <button class="filter-btn ${orgTypeFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>
          <button class="filter-btn ${orgTypeFilter === 'NGO' ? 'active' : ''}" data-filter="NGO">NGO</button>
          <button class="filter-btn ${orgTypeFilter === 'Government' ? 'active' : ''}" data-filter="Government">Government</button>
          <button class="filter-btn ${orgTypeFilter === 'Social Enterprise' ? 'active' : ''}" data-filter="Social Enterprise">Social Enterprise</button>
        </div>
      </div>

      ${filtered.length > 0 ? `
        <div class="org-grid">
          ${filtered.map(org => `
            <div class="org-card animate-in" id="org-${org._id}">
              <div class="org-card__name">${org.name}</div>
              <div class="org-card__type">${org.type}</div>
              <div class="org-card__desc">${org.shortDescription}</div>
              <div class="org-card__tags">
                ${org.focusAreas.map(area => `<span class="org-tag">${area}</span>`).join('')}
              </div>
              <div class="org-card__location">${ICONS.mapPin} ${org.location.city}, ${org.location.state}</div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.search}</div>
          <div class="empty-state__title">No organisations found</div>
          <div class="empty-state__desc">Try adjusting your search or filter criteria.</div>
        </div>
      `}
    `;

    document.getElementById('org-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });

    document.getElementById('org-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      orgTypeFilter = btn.getAttribute('data-filter');
      render();
    });
  }

  render();
}


// ══════════════════════════════════════════════════════════════════════════
// VIEW: TEMPLATES & GUIDELINES (CR-03 — standalone page)
// ══════════════════════════════════════════════════════════════════════════
function renderTemplates() {
  mainEl.innerHTML = `
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title" id="templates-heading">Templates & Guidelines</h1>
        <span class="page-header__greeting">Download official programme documents and templates</span>
      </div>
    </div>

    <div class="template-list">
      ${MOCK_TEMPLATES.map(t => `
        <div class="template-item animate-in">
          <div class="template-item__icon ${t.fileFormat === 'PDF' ? 'doc-card__icon--pdf' : (t.fileFormat === 'XLSX' ? 'doc-card__icon--xls' : 'doc-card__icon--doc')}">${ICONS.file}</div>
          <div class="template-item__info">
            <div class="template-item__name">${t.name}</div>
            <div class="template-item__desc">${t.description}</div>
          </div>
          <span class="template-item__format ${t.fileFormat === 'PDF' ? 'format--pdf' : (t.fileFormat === 'XLSX' ? 'format--xlsx' : 'format--docx')}">${t.fileFormat}</span>
          <button class="btn btn-outline btn-sm template-download-btn">${ICONS.download} Download</button>
        </div>
      `).join('')}
    </div>
  `;

  document.querySelectorAll('.template-download-btn').forEach(btn => {
    btn.addEventListener('click', () => showToast('Download started (simulated).', 'info'));
  });
}
