const navItems = [
  { key: "dashboard", label: "Dashboard", href: "index.html", icon: "bi-grid-1x2" },
  { key: "wristbands", label: "Wristbands", href: "wristbands.html", icon: "bi-smartwatch" },
  { key: "distributors", label: "Distributors", href: "distributors.html", icon: "bi-diagram-3" },
  { key: "customers", label: "Customer", href: "customers.html", icon: "bi-people" },
  { key: "invoices", label: "Invoice", href: "invoices.html", icon: "bi-receipt" },
  { key: "subscriptions", label: "Subscription Customer", href: "subscriptions.html", icon: "bi-person-check" },
  { key: "sim", label: "SIM", href: "sim.html", icon: "bi-sim" },
  { key: "monitoring", label: "Monitoring", href: "monitoring.html", icon: "bi-broadcast-pin" },
  { key: "stripeProducts", label: "Stripe Products", href: "stripe-products.html", icon: "bi-credit-card" },
  { key: "settings", label: "Settings", href: "settings.html", icon: "bi-gear" },
  { key: "history", label: "Wristbands History", href: "wristbands-history.html", icon: "bi-clock-history", section: "System" },
  { key: "logs", label: "Logs", href: "logs.html", icon: "bi-journal-text" },
  { key: "data", label: "Data Import Export", href: "data-import-export.html", icon: "bi-cloud-arrow-up" }
];

const baseRows = {
  wristbands: [
    ["WB-25100349", "Olivia Parker", "Apex Health", "ICCID 8944500", "Online", "May 01, 2026"],
    ["WB-25100350", "James Wilson", "CareBridge", "ICCID 8944501", "Warning", "Apr 30, 2026"],
    ["WB-25100351", "Mia Chen", "Northstar", "ICCID 8944502", "Offline", "Apr 29, 2026"],
    ["WB-25100352", "Ethan Brooks", "Lifeline", "ICCID 8944503", "Online", "Apr 29, 2026"]
  ],
  distributors: [
    ["Apex Health Ltd", "Liam Scott", "liam@apexhealth.com", "London", "United Kingdom", "Active"],
    ["CareBridge Partners", "Nora Blake", "nora@carebridge.ai", "Boston", "United States", "Active"],
    ["Northstar Medical", "Aarav Mehta", "aarav@northstar.io", "Mumbai", "India", "Pending"],
    ["Lifeline Global", "Ella Wood", "ella@lifeline.com", "Toronto", "Canada", "Active"]
  ],
  customers: [
    ["Laura Smith", "laura@smithcare.com", "Apex Health", "6 Devices", "Active", "Premium"],
    ["James Wilson", "james@carebridge.ai", "CareBridge", "2 Devices", "Warning", "Standard"],
    ["Priya Nair", "priya@northstar.io", "Northstar", "4 Devices", "Active", "Premium"],
    ["Daniel Reed", "daniel@lifeline.com", "Lifeline", "1 Device", "Inactive", "Trial"]
  ],
  invoices: [
    ["Laura Smith", "INV-2039", "$2,480.00", "May 01, 2026", "Paid", "Stripe"],
    ["CareBridge Partners", "INV-2038", "$1,120.00", "Apr 30, 2026", "Pending", "Manual"],
    ["Northstar Medical", "INV-2037", "$4,850.00", "Apr 29, 2026", "Paid", "Stripe"],
    ["Lifeline Global", "INV-2036", "$920.00", "Apr 28, 2026", "Failed", "Stripe"]
  ],
  subscriptions: [
    ["Laura Smith", "Premium Annual", "$199 / mo", "Renews Jun 01", "Active", "Stripe"],
    ["James Wilson", "Standard", "$79 / mo", "Renews May 18", "Warning", "Card expiring"],
    ["Priya Nair", "Enterprise", "$499 / mo", "Renews Jul 12", "Active", "Stripe"],
    ["Daniel Reed", "Trial", "$0", "Ends May 08", "Pending", "Onboarding"]
  ],
  sim: [
    ["894450010000341", "WB-25100349", "+1 555 0142", "Vodafone", "Active", "1.8 GB"],
    ["894450010000342", "WB-25100350", "+1 555 0143", "AT&T", "Warning", "4.9 GB"],
    ["894450010000343", "WB-25100351", "+44 7700 900", "O2", "Inactive", "0.1 GB"],
    ["894450010000344", "WB-25100352", "+91 98765 43210", "Airtel", "Active", "2.4 GB"]
  ],
  monitoring: [
    ["01", "North Response Centre", "Amelia Hart", "amelia@northresponse.ai", "London", "UK"],
    ["02", "CareBridge Boston", "Nora Blake", "nora@carebridge.ai", "Boston", "USA"],
    ["03", "Mumbai Health Desk", "Aarav Mehta", "aarav@northstar.io", "Mumbai", "India"],
    ["04", "Toronto Lifeline", "Ella Wood", "ella@lifeline.com", "Toronto", "Canada"]
  ],
  stripeProducts: [
    ["Premium Monitoring", "prod_MN7821", "$199.00", "Monthly", "Active", "36 Customers"],
    ["Standard Monitoring", "prod_MN7822", "$79.00", "Monthly", "Active", "128 Customers"],
    ["Enterprise Care", "prod_MN7823", "$499.00", "Monthly", "Active", "18 Customers"],
    ["Trial Access", "prod_MN7824", "$0.00", "14 Days", "Pending", "42 Customers"]
  ],
  history: [
    ["WB-229901", "WB-25100349", "Laura Smith", "laura@smithcare.com", "Battery upgrade", "May 01, 2026"],
    ["WB-229902", "WB-25100350", "James Wilson", "james@carebridge.ai", "Lost device", "Apr 29, 2026"],
    ["WB-229903", "WB-25100351", "Priya Nair", "priya@northstar.io", "Hardware issue", "Apr 27, 2026"],
    ["WB-229904", "WB-25100352", "Daniel Reed", "daniel@lifeline.com", "Plan migration", "Apr 24, 2026"]
  ],
  logs: [
    ["25100349", "ICCID 8944500", "Success", "May 01, 2026 14:30", "Device heartbeat processed"],
    ["25100350", "ICCID 8944501", "Warning", "May 01, 2026 13:45", "Threshold alert queued"],
    ["25100351", "ICCID 8944502", "Error", "May 01, 2026 12:20", "SIM handshake failed"],
    ["25100352", "ICCID 8944503", "Success", "Apr 30, 2026 18:04", "Location packet stored"]
  ]
};

const pages = {
  dashboard: {
    title: "System Overview",
    navTitle: "Dashboard",
    subtitle: "",
    active: "dashboard",
    actions: [],
    metrics: [
      ["Wristband Serial", "12,849", "+12% this month", "bi-upc-scan", "up"],
      ["Wristbands Connected", "8,420", "+8% online", "bi-wifi", "up"],
      ["Wristbands Not Connected", "642", "-3% from yesterday", "bi-wifi-off", "down"],
      ["Wristbands Unregistered", "318", "42 added today", "bi-box-seam", "up"],
      ["Wristbands Today Register", "126", "+18 new", "bi-calendar2-check", "up"],
      ["Total Wristbands Register", "14,982", "+1,204 monthly", "bi-graph-up-arrow", "up"]
    ],
    type: "dashboard"
  },
  wristbands: {
    title: "Wristbands Management",
    navTitle: "Wristbands",
    subtitle: "Track device inventory, connection state, owners, SIM status, and health at a glance.",
    active: "wristbands",
    actions: [{ text: "Import", icon: "bi-upload", style: "light", href: "data-import-export.html" }, { text: "Export", icon: "bi-download", style: "light" }],
    metrics: [["Total Wristbands", "14,982", "+8.2% monthly", "bi-smartwatch", "up"], ["Connected", "8,420", "56% online", "bi-wifi", "up"], ["Warnings", "92", "Needs review", "bi-exclamation-triangle", "down"], ["Unassigned", "318", "Ready to ship", "bi-inbox", "up"]],
    table: { title: "Wristband List", search: "Search wristbands...", filters: ["All Status", "Distributor"], headers: ["Serial Number", "Customer", "Distributor", "SIM", "Status", "Last Sync"], rows: baseRows.wristbands }
  },
  addWristband: {
    title: "Add New Wristband",
    navTitle: "Add Wristband",
    subtitle: "Register device specifications, network identity, and the assigned service profile.",
    active: "wristbands",
    type: "form",
    formTitle: "Device Specification",
    fields: [
      ["Serial Number", "WB-2026-XXXX", "text"], ["Distributor", "Select Distributor", "select"],
      ["Username", "Device account ID", "text"], ["Password", "Password", "password"],
      ["Firmware Version", "v2.4.1-stable", "text"], ["Hardware Version", "HW-Rev-C", "text"],
      ["IMEI", "15-digit unique ID", "text"], ["ICCID", "SIM identification number", "text"],
      ["Telephone", "+1 (555) 000-0000", "tel"], ["Service", "Standard Monitoring", "select"]
    ]
  },
  distributors: {
    title: "Distributors Management",
    navTitle: "Distributors",
    subtitle: "Manage distributor partners, contact ownership, country coverage, and current status.",
    active: "distributors",
    actions: [{ text: "Export", icon: "bi-download", style: "light" }, { text: "Add Distributor", icon: "bi-plus-lg", style: "primary", href: "add-distributor.html" }],
    metrics: [["Total Distributors", "86", "+5 this quarter", "bi-diagram-3", "up"], ["Active", "74", "86% available", "bi-check2-circle", "up"], ["Pending", "8", "Awaiting docs", "bi-hourglass-split", "down"], ["Countries", "21", "Global coverage", "bi-globe2", "up"]],
    table: { title: "Distributor List", search: "Search distributors...", filters: ["All Countries", "All Status"], headers: ["Distributor", "Name", "Email", "Town / Region", "Country", "Status"], rows: baseRows.distributors }
  },
  addDistributor: {
    title: "Add New Distributor",
    navTitle: "Add Distributor",
    subtitle: "Create a distributor profile with business details, address, and operational contacts.",
    active: "distributors",
    type: "form",
    formTitle: "Distributor Profile",
    fields: [
      ["Distributor Company", "Apex Health Ltd", "text"], ["Primary Contact", "Liam Scott", "text"],
      ["Email Address", "name@company.com", "email"], ["Phone Number", "+44 020 0000 0000", "tel"],
      ["Town / Region", "London", "text"], ["Country", "United Kingdom", "select"],
      ["Address", "Business address", "textarea", "full"], ["Service Notes", "Internal notes", "textarea", "full"]
    ]
  },
  customers: {
    title: "Customer Management",
    navTitle: "Customer Management",
    subtitle: "Review end customers, assigned distributors, device allocation, and service plans.",
    active: "customers",
    actions: [{ text: "Export", icon: "bi-download", style: "light" }, { text: "Add Customer", icon: "bi-plus-lg", style: "primary" }],
    metrics: [["Total Customers", "2,846", "+13% monthly", "bi-people", "up"], ["Active", "2,402", "Healthy", "bi-person-check", "up"], ["At Risk", "64", "Needs contact", "bi-heart-pulse", "down"], ["New Customers", "89", "This week", "bi-stars", "up"]],
    table: { title: "Customer List", search: "Search by name, email, or company...", filters: ["All Plans", "All Status"], headers: ["Customer Name", "Email", "Distributor", "Devices", "Status", "Plan"], rows: baseRows.customers }
  },
  invoices: {
    title: "Invoices",
    navTitle: "Invoices",
    subtitle: "Unified invoice management for billing events, payment statuses, and Stripe sync health.",
    active: "invoices",
    actions: [{ text: "Sync Invoice", icon: "bi-arrow-repeat", style: "primary" }],
    metrics: [["Total Revenue", "$128,430", "+21% monthly", "bi-currency-dollar", "up"], ["Pending Approval", "18", "Invoices", "bi-hourglass", "down"], ["Paid This Month", "186", "Stripe settled", "bi-check-circle", "up"]],
    table: { title: "Invoice List", search: "Search invoices...", filters: ["All Status", "All Methods"], headers: ["Customer Name", "Invoice ID", "Amount", "Date", "Status", "Method"], rows: baseRows.invoices }
  },
  subscriptions: {
    title: "Subscription Customers",
    navTitle: "Subscription Customer",
    subtitle: "Track recurring plans, renewal windows, Stripe state, and customer subscription risks.",
    active: "subscriptions",
    actions: [{ text: "Sync Stripe", icon: "bi-arrow-repeat", style: "light" }, { text: "Add Subscription", icon: "bi-plus-lg", style: "primary" }],
    metrics: [["Subscriptions", "1,284", "+12%", "bi-person-check", "up"], ["MRR", "$82,940", "+9.4%", "bi-graph-up", "up"], ["Card Issues", "24", "Action needed", "bi-credit-card-2-front", "down"], ["Trial Users", "42", "Converting", "bi-clock", "up"]],
    table: { title: "Subscription Customers", search: "Search subscriptions...", filters: ["All Plans", "All Status"], headers: ["Customer", "Plan", "Price", "Renewal", "Status", "Billing"], rows: baseRows.subscriptions }
  },
  sim: {
    title: "SIM Management",
    navTitle: "SIM Management",
    subtitle: "Monitor SIM inventory, carriers, phone numbers, usage, and linked wristband status.",
    active: "sim",
    actions: [{ text: "Import SIMs", icon: "bi-upload", style: "light" }, { text: "Assign SIM", icon: "bi-plus-lg", style: "primary" }],
    metrics: [["SIM Cards", "12,440", "In inventory", "bi-sim", "up"], ["Active SIMs", "9,820", "Connected", "bi-broadcast", "up"], ["High Usage", "72", "This cycle", "bi-speedometer2", "down"], ["Carriers", "14", "Global", "bi-globe", "up"]],
    table: { title: "SIM Inventory", search: "Search ICCID or phone...", filters: ["All Carriers", "All Status"], headers: ["ICCID", "Wristband", "Phone", "Carrier", "Status", "Data Usage"], rows: baseRows.sim }
  },
  monitoring: {
    title: "Monitoring Centres",
    navTitle: "Monitoring Centres",
    subtitle: "Coordinate centre availability, region mapping, operators, and response health.",
    active: "monitoring",
    actions: [{ text: "Export", icon: "bi-download", style: "light" }, { text: "Add Monitoring Centre", icon: "bi-plus-lg", style: "primary" }],
    metrics: [["Centres", "12", "Global", "bi-building", "up"], ["Online", "10", "Operational", "bi-check-circle", "up"], ["Maintenance", "2", "Scheduled", "bi-tools", "down"], ["Avg Latency", "42ms", "Excellent", "bi-lightning", "up"]],
    table: { title: "Centre List", search: "Search resources...", filters: ["All Countries", "All Regions"], headers: ["#", "Monitoring Centre Name", "Name", "Email", "Town / Region", "Country"], rows: baseRows.monitoring },
    insight: "Integration Recommendations: connect dispatch, SMS, and CRM tools to reduce manual response coordination."
  },
  stripeProducts: {
    title: "Stripe Products",
    navTitle: "Stripe Products",
    subtitle: "Simplified product and price catalogue view for plans synced from Stripe.",
    active: "stripeProducts",
    actions: [{ text: "Sync Products", icon: "bi-arrow-repeat", style: "light" }, { text: "New Product", icon: "bi-plus-lg", style: "primary" }],
    metrics: [["Products", "8", "Stripe synced", "bi-credit-card", "up"], ["Active Prices", "12", "Live", "bi-tags", "up"], ["Subscribers", "224", "+18 monthly", "bi-people", "up"], ["Drafts", "3", "Review", "bi-pencil-square", "down"]],
    table: { title: "Product Catalogue", search: "Search products...", filters: ["All Status", "All Billing"], headers: ["Product", "Product ID", "Price", "Billing", "Status", "Customers"], rows: baseRows.stripeProducts }
  },
  settings: {
    title: "Stripe Configuration",
    navTitle: "Settings",
    subtitle: "Configure API keys, webhook status, and payment automation for the management console.",
    active: "settings",
    type: "settings"
  },
  history: {
    title: "Wristbands History",
    navTitle: "Wristbands History",
    subtitle: "Audit wristband replacements, customer changes, ownership transitions, and lifecycle events.",
    active: "history",
    actions: [{ text: "Filter", icon: "bi-funnel", style: "light" }, { text: "Export CSV", icon: "bi-download", style: "light" }],
    metrics: [["Total Events", "1,284", "+12%", "bi-clock-history", "up"], ["Replacements", "24", "This month", "bi-arrow-left-right", "down"], ["New Customers", "89", "This week", "bi-person-plus", "up"], ["Service Changes", "12", "Plan updates", "bi-sliders", "up"]],
    table: { title: "History Log", search: "Filter table...", filters: ["Sort by Customer", "All Reasons"], headers: ["Old Wristband", "New Wristband", "Customer Name", "Customer Email", "Reason", "Date"], rows: baseRows.history },
    insight: "AI Intelligence Insight: replacement activity is 12% higher in premium plans. Review shipping batch WB-2299 for repeat hardware signals."
  },
  logs: {
    title: "System Logs",
    navTitle: "System Logs",
    subtitle: "Operational event stream for device syncs, SIM updates, errors, and security activity.",
    active: "logs",
    tabs: ["All Logs", "Errors Only", "Security"],
    metrics: [["Success Rate", "99.4%", "Last 24h", "bi-shield-check", "up"], ["Active Errors", "7", "Open", "bi-bug", "down"], ["AI Audit", "128", "Events scored", "bi-stars", "up"]],
    table: { title: "Logs", search: "Search logs...", filters: ["All Types", "Today"], headers: ["Serial Number", "ICCID", "Status", "Created Date", "Description"], rows: baseRows.logs }
  },
  data: {
    title: "Data Import Export",
    navTitle: "Data Import Export",
    subtitle: "Import wristbands, SIMs, customers, and distributor data or export operational datasets.",
    active: "data",
    type: "data",
    metrics: [["Last Import", "2h ago", "4,820 records", "bi-cloud-upload", "up"], ["Exports", "18", "This month", "bi-cloud-download", "up"], ["Validation Errors", "12", "Needs review", "bi-exclamation-octagon", "down"], ["Templates", "6", "Ready", "bi-file-earmark-spreadsheet", "up"]]
  }
};

function renderApp(page) {
  const current = pages[page] || pages.dashboard;
  $("#app").html(`
    <div class="mobile-backdrop"></div>
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-mark"><i class="bi bi-cpu"></i></div>
        <div class="brand-copy">
          <h1 class="brand-name">call4.AI</h1>
          <p class="brand-subtitle">Console</p>
        </div>
        <button class="icon-btn sidebar-toggle" type="button" aria-label="Toggle sidebar"><i class="bi bi-layout-sidebar-inset"></i></button>
      </div>
      <nav class="sidebar-nav">${renderNav(current.active)}</nav>
      <div class="sidebar-footer">
        <a class="btn btn-primary w-100" href="add-wristband.html"><i class="bi bi-plus-lg"></i><span>New Request</span></a>
      </div>
    </aside>
    <main class="main">
      ${renderTopbar(current)}
      <section class="page-content">
        ${renderHero(current)}
        ${renderPageBody(current)}
      </section>
    </main>
    ${renderModal()}
  `);
}

function renderNav(active) {
  let lastSection = "";
  return navItems.map((item) => {
    const section = item.section && item.section !== lastSection ? `<div class="nav-section">${item.section}</div>` : "";
    if (item.section) lastSection = item.section;
    return `${section}<a class="side-link ${item.key === active ? "active" : ""}" href="${item.href}">
      <i class="bi ${item.icon}"></i><span class="sidebar-text">${item.label}</span>
    </a>`;
  }).join("");
}

function renderTopbar(page) {
  return `<header class="topbar">
    <div class="d-flex align-items-center gap-2">
      <button class="icon-btn mobile-menu d-lg-none" type="button" aria-label="Open menu"><i class="bi bi-list"></i></button>
      <span class="page-label"><i class="bi bi-command"></i>${page.navTitle}</span>
    </div>
    <div class="d-flex align-items-center gap-2">
      <div class="dropdown">
        <button class="icon-btn notification-toggle" data-bs-toggle="dropdown" aria-expanded="false" type="button">
          <i class="bi bi-bell"></i>
        </button>
        <div class="dropdown-menu dropdown-menu-end notification-menu">
          <div class="px-3 py-3 fw-bold border-bottom">Notifications</div>
          ${["High heart rate alert for WB-9902", "Stripe sync completed", "SIM usage threshold reached"].map((n) => `<div class="notification-item"><span class="status warning"></span><div><div class="fw-bold">${n}</div><small class="text-secondary">Just now</small></div></div>`).join("")}
        </div>
      </div>
      <div class="dropdown">
        <button class="profile-btn" data-bs-toggle="dropdown" aria-expanded="false" type="button">
          <span class="avatar">AU</span><span class="profile-copy text-start"><span class="d-block fw-bold">Admin User</span><small class="text-secondary">Super Admin</small></span>
        </button>
        <div class="dropdown-menu dropdown-menu-end profile-menu">
          <a class="dropdown-item py-2" href="#"><i class="bi bi-person me-2"></i>Profile</a>
          <a class="dropdown-item py-2" href="settings.html"><i class="bi bi-gear me-2"></i>Settings</a>
          <hr class="dropdown-divider">
          <a class="dropdown-item py-2 text-danger" href="#"><i class="bi bi-box-arrow-right me-2"></i>Sign out</a>
        </div>
      </div>
    </div>
  </header>`;
}

function renderHero(page) {
  const actions = (page.actions || []).map((action) => `<a href="${action.href || "#"}" class="btn btn-${action.style === "primary" ? "primary" : "light"}">
    <i class="bi ${action.icon}"></i>${action.text}
  </a>`).join("");
  const tabs = page.tabs ? `<div class="d-flex gap-2 mt-3">${page.tabs.map((t, i) => `<button class="btn ${i === 0 ? "btn-primary" : "btn-light"} btn-sm log-tab" type="button">${t}</button>`).join("")}</div>` : "";
  const subtitle = page.subtitle ? `<p class="page-subtitle">${page.subtitle}</p>` : "";
  return `<div class="page-hero">
    <div>
      <h2 class="page-title">${page.title}</h2>
      ${subtitle}
      ${tabs}
    </div>
    <div class="actions">${actions}</div>
  </div>`;
}

function renderPageBody(page) {
  if (page.type === "dashboard") return renderDashboard(page);
  if (page.type === "form") return renderForm(page);
  if (page.type === "settings") return renderSettings();
  if (page.type === "data") return renderData(page);
  return renderTable(page.table);
}

function renderMetrics(metrics = []) {
  return `<div class="row g-3 mb-4">${metrics.map((metric) => `<div class="col-12 col-sm-6 col-xl-3">
    <article class="cardx metric-card">
      <div class="metric-icon"><i class="bi ${metric[3]}"></i></div>
      <p class="metric-label">${metric[0]}</p>
      <p class="metric-value">${metric[1]}</p>
      <div class="metric-trend trend-${metric[4]}"><i class="bi ${metric[4] === "up" ? "bi-arrow-up-right" : "bi-arrow-down-right"}"></i> ${metric[2]}</div>
    </article>
  </div>`).join("")}</div>`;
}

function renderDashboard(page) {
  return `${renderMetrics(page.metrics)}
    <div class="row g-4">
      <div class="col-12">
        <section class="cardx panel">
          <div class="panel-header">
            <h3 class="panel-title">Recent Alerts</h3>
            <button class="btn btn-light btn-sm open-demo-modal" type="button"><i class="bi bi-eye"></i>View All Notifications</button>
          </div>
          <div class="timeline">
            ${[
              ["bi-heart-pulse", "Heart Rate Threshold Exceeded", "Wristband #WB-9902 assigned to James Wilson reported abnormal values.", "2 min ago"],
              ["bi-wifi-off", "Device Connection Dropped", "SIM handshake interrupted for wristband #WB-25100351.", "18 min ago"],
              ["bi-credit-card", "Billing Sync Completed", "Stripe invoices synced successfully for 186 active customers.", "1 hour ago"]
            ].map((item) => `<div class="timeline-item">
              <div class="timeline-dot"><i class="bi ${item[0]}"></i></div>
              <div>
                <div class="d-flex justify-content-between gap-3">
                  <strong>${item[1]}</strong><small class="text-secondary">${item[3]}</small>
                </div>
                <p class="mb-0 text-secondary">${item[2]}</p>
              </div>
            </div>`).join("")}
          </div>
        </section>
      </div>
    </div>`;
}

function renderTable(table) {
  if (!table) return "";
  return `<section class="cardx panel">
    <div class="panel-header">
      <h3 class="panel-title">${table.title}</h3>
      <div class="d-flex gap-2">
        <button class="icon-btn" type="button" title="Refresh"><i class="bi bi-arrow-clockwise"></i></button>
        <button class="icon-btn open-demo-modal" type="button" title="More"><i class="bi bi-three-dots"></i></button>
      </div>
    </div>
    <div class="filter-bar">
      <input class="form-control table-filter wide" type="search" placeholder="${table.search}">
      ${(table.filters || []).map((filter) => `<select class="form-select"><option>${filter}</option><option>Active</option><option>Pending</option><option>Inactive</option></select>`).join("")}
    </div>
    <div class="table-shell table-responsive">
      <table class="table data-table align-middle">
        <thead><tr>${table.headers.map((h) => `<th>${h}</th>`).join("")}<th class="text-end">Action</th></tr></thead>
        <tbody>
          ${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${formatCell(cell)}</td>`).join("")}<td>${renderActionDropdown()}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="pagination-lite">
      <button class="page-dot" type="button"><i class="bi bi-chevron-left"></i></button>
      <button class="page-dot active" type="button">1</button>
      <button class="page-dot" type="button">2</button>
      <button class="page-dot" type="button">3</button>
      <button class="page-dot" type="button"><i class="bi bi-chevron-right"></i></button>
    </div>
  </section>`;
}

function renderActionDropdown() {
  return `<div class="action-menu-wrap">
    <button class="icon-btn action-menu-toggle" type="button" aria-label="Open row actions"><i class="bi bi-three-dots-vertical"></i></button>
    <div class="row-action-menu">
      <button type="button" class="row-action-item open-demo-modal"><i class="bi bi-eye"></i>View</button>
      <button type="button" class="row-action-item"><i class="bi bi-pencil"></i>Edit</button>
      <button type="button" class="row-action-item text-danger"><i class="bi bi-trash"></i>Delete</button>
    </div>
  </div>`;
}

function formatCell(cell) {
  const key = String(cell).toLowerCase();
  if (["active", "paid", "online", "success"].includes(key)) return `<span class="status active">${cell}</span>`;
  if (["pending", "warning", "processing"].includes(key)) return `<span class="status warning">${cell}</span>`;
  if (["inactive", "failed", "error", "offline"].includes(key)) return `<span class="status error">${cell}</span>`;
  if (String(cell).includes("@")) return `<a class="text-primary fw-semibold" href="mailto:${cell}">${cell}</a>`;
  return cell;
}

function renderForm(page) {
  return `<section class="cardx form-panel">
    <div class="form-panel-head">
      <h3 class="panel-title">${page.formTitle}</h3>
      <p class="mb-0 text-secondary">Fields match the reference layout with generous spacing and focused input states.</p>
    </div>
    <form class="form-grid">
      ${page.fields.map((field) => renderField(field)).join("")}
      <div class="form-actions">
        <button class="btn btn-light" type="button">Cancel</button>
        <button class="btn btn-primary submit-demo" type="submit"><i class="bi bi-check2"></i>Save ${page.active === "wristbands" ? "Wristband" : "Distributor"}</button>
      </div>
    </form>
  </section>
  <div class="row g-4 mt-1">
    <div class="col-lg-4"><div class="insight h-100"><strong>Need assistance?</strong><p class="mb-0 mt-2 text-secondary">Use verified device IDs and service mappings to avoid provisioning delays.</p></div></div>
    <div class="col-lg-8"><div class="cardx panel"><h3 class="panel-title mb-3">Provisioning Steps</h3><div class="timeline">${["Device details", "Network identity", "Service assignment"].map((s, i) => `<div class="timeline-item"><div class="timeline-dot">${i + 1}</div><div><strong>${s}</strong><p class="mb-0 text-secondary">Validation runs automatically after saving.</p></div></div>`).join("")}</div></div></div>
  </div>`;
}

function renderField(field) {
  const [label, placeholder, type, width] = field;
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const wrapClass = width === "full" ? "full" : "";
  if (type === "select") {
    return `<div class="${wrapClass}"><label class="form-label" for="${id}">${label}</label><select id="${id}" class="form-select"><option>${placeholder}</option><option>Active</option><option>Standard Monitoring</option><option>Premium Monitoring</option></select></div>`;
  }
  if (type === "textarea") {
    return `<div class="${wrapClass}"><label class="form-label" for="${id}">${label}</label><textarea id="${id}" class="form-control" rows="4" placeholder="${placeholder}"></textarea></div>`;
  }
  const passwordButton = type === "password" ? `<button class="icon-btn reveal-password" type="button" aria-label="Show password"><i class="bi bi-eye"></i></button>` : "";
  return `<div class="${wrapClass}"><label class="form-label" for="${id}">${label}</label><div class="position-relative"><input id="${id}" class="form-control ${type === "password" ? "pe-5" : ""}" type="${type}" placeholder="${placeholder}">${passwordButton}</div></div>`;
}

function renderSettings() {
  return `<div class="row g-4">
    <div class="col-lg-8">
      <section class="cardx form-panel">
        <div class="form-panel-head"><h3 class="panel-title">Stripe Configuration</h3><p class="mb-0 text-secondary">Live key management, webhook status, and billing automation.</p></div>
        <form class="form-grid">
          <div class="full"><label class="form-label">Publishable Key</label><input class="form-control font-monospace" value="pk_live_51Nj9X7SJ8mK4Lp2vW3Q9R0T5Y1U4I7O2P8A3S6D5F9G1H2J3K4L5M6N7B8V9C0X"></div>
          <div class="full"><label class="form-label">Secret Key</label><div class="position-relative"><input class="form-control font-monospace pe-5" type="password" value="sk_live_51Nj9X7SJ8mK4Lp2vV5F8R9D2X1Z3Q7W4E6C8V0B1N2M3A4S5D6F7G8H9J0K"><button class="icon-btn reveal-password" type="button"><i class="bi bi-eye"></i></button></div></div>
          <div><label class="form-label">Webhook Status</label><select class="form-select"><option>Enabled</option><option>Disabled</option></select></div>
          <div><label class="form-label">Billing Mode</label><select class="form-select"><option>Live</option><option>Test</option></select></div>
          <div class="form-actions"><button class="btn btn-light" type="button">Cancel</button><button class="btn btn-primary submit-demo" type="submit"><i class="bi bi-check2"></i>Save Changes</button></div>
        </form>
      </section>
    </div>
    <div class="col-lg-4">
      <div class="d-grid gap-3">
        ${["Setup Guide", "Configure Webhooks", "View Logs"].map((title, i) => `<div class="cardx panel"><div class="metric-icon"><i class="bi ${["bi-book", "bi-link-45deg", "bi-journal-text"][i]}"></i></div><h3 class="panel-title fs-6">${title}</h3><p class="text-secondary mb-3">Keep payment automation healthy and auditable.</p><button class="btn btn-light btn-sm">Open</button></div>`).join("")}
      </div>
    </div>
  </div>`;
}

function renderData(page) {
  return `${renderMetrics(page.metrics)}
    <div class="row g-4">
      <div class="col-lg-7">
        <section class="cardx import-card">
          <h3 class="panel-title mb-3">Import Data</h3>
          <label class="upload-zone">
            <input class="d-none upload-input" type="file" accept=".csv,.xlsx,.json">
            <span><i class="bi bi-cloud-arrow-up d-block mb-2"></i><strong class="upload-label">Drop CSV/XLSX files here or browse</strong><span class="d-block text-secondary mt-2">Wristbands, SIM, customer, and distributor templates supported.</span></span>
          </label>
          <div class="d-flex flex-wrap gap-2 mt-4">
            <button class="btn btn-primary submit-demo" type="button"><i class="bi bi-upload"></i>Start Import</button>
            <button class="btn btn-light" type="button"><i class="bi bi-filetype-csv"></i>Download Template</button>
          </div>
        </section>
      </div>
      <div class="col-lg-5">
        <section class="cardx import-card h-100">
          <h3 class="panel-title mb-3">Export Data</h3>
          ${["Wristbands Inventory", "Customer Directory", "Invoices", "System Logs"].map((item) => `<div class="d-flex align-items-center justify-content-between py-3 border-bottom"><div><strong>${item}</strong><div class="text-secondary small">CSV, XLSX</div></div><button class="btn btn-light btn-sm"><i class="bi bi-download"></i>Export</button></div>`).join("")}
        </section>
      </div>
    </div>`;
}

function renderInsight(text) {
  return `<div class="insight mt-4"><strong>${text.split(":")[0]}:</strong>${text.includes(":") ? text.substring(text.indexOf(":") + 1) : text}</div>`;
}

function renderModal() {
  return `<div class="modal fade" id="demoModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content border-0 rounded-4">
        <div class="modal-header">
          <h5 class="modal-title fw-bold">call4.AI Detail</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body text-secondary">This interactive preview is wired for UI behaviour and can be connected to live backend data later.</div>
        <div class="modal-footer"><button type="button" class="btn btn-primary" data-bs-dismiss="modal">Done</button></div>
      </div>
    </div>
  </div>`;
}

$(function () {
  const page = $("body").data("page");
  renderApp(page);

  $(document).on("click", ".sidebar-toggle", function () {
    $("body").toggleClass("body-collapsed");
  });

  $(document).on("click", ".mobile-menu", function () {
    $(".sidebar").addClass("mobile-open");
    $(".mobile-backdrop").addClass("show");
  });

  $(document).on("click", ".mobile-backdrop", function () {
    $(".sidebar").removeClass("mobile-open");
    $(".mobile-backdrop").removeClass("show");
  });

  $(document).on("keyup", ".table-filter", function () {
    const value = $(this).val().toLowerCase();
    $(".data-table tbody tr").each(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });

  $(document).on("click", ".reveal-password", function () {
    const input = $(this).siblings("input");
    input.attr("type", input.attr("type") === "password" ? "text" : "password");
    $(this).find("i").toggleClass("bi-eye bi-eye-slash");
  });

  $(document).on("change", ".upload-input", function () {
    const fileName = this.files[0] ? this.files[0].name : "Drop CSV/XLSX files here or browse";
    $(".upload-label").text(fileName);
  });

  $(document).on("click", ".open-demo-modal", function () {
    new bootstrap.Modal("#demoModal").show();
  });

  $(document).on("click", ".action-menu-toggle", function (event) {
    event.stopPropagation();
    const rect = this.getBoundingClientRect();
    const menu = $(this).siblings(".row-action-menu");
    $(".row-action-menu").not(menu).removeClass("show");
    menu.css({
      top: `${rect.bottom + 6}px`,
      left: `${Math.max(12, rect.right - 150)}px`
    });
    menu.toggleClass("show");
  });

  $(document).on("click", ".row-action-menu", function (event) {
    event.stopPropagation();
  });

  $(document).on("click", ".row-action-item", function () {
    $(".row-action-menu").removeClass("show");
  });

  $(document).on("click", function () {
    $(".row-action-menu").removeClass("show");
  });

  $(document).on("submit", "form", function (event) {
    event.preventDefault();
    new bootstrap.Modal("#demoModal").show();
  });

  $(document).on("click", ".log-tab", function () {
    $(".log-tab").removeClass("btn-primary").addClass("btn-light");
    $(this).addClass("btn-primary").removeClass("btn-light");
  });
});
