"use strict";

const STORAGE_KEY = "asms_avtoservis_state_v1";

const ORDER_STATUSES = [
  { key: "Yangi buyurtma", cls: "st-new" },
  { key: "Diagnostika", cls: "st-diag" },
  { key: "Mijoz tasdig‘ini kutmoqda", cls: "st-wait" },
  { key: "Ta'mirlash jarayonida", cls: "st-work" },
  { key: "Sifat nazorati", cls: "st-qa" },
  { key: "Tayyor", cls: "st-ready" },
  { key: "Mijozga topshirildi", cls: "st-done" },
  { key: "Bekor qilindi", cls: "st-cancel" }
];

const DEMO_USERS = [
  { id: 1, name: "Dildora Ergashova", email: "admin@asms.uz", password: "123456", role: "Super Admin", tabs: ["dashboard", "orders", "customers", "vehicles", "services", "warehouse", "employees", "finance", "reports", "settings"] },
  { id: 2, name: "Azizbek Karimov", email: "direktor@asms.uz", password: "123456", role: "Direktor", tabs: ["dashboard", "orders", "employees", "finance", "reports"] },
  { id: 3, name: "Madina Tursunova", email: "manager@asms.uz", password: "123456", role: "Menejer", tabs: ["dashboard", "orders", "customers", "vehicles", "services"] },
  { id: 4, name: "Sardor Alimov", email: "usta@asms.uz", password: "123456", role: "Usta", tabs: ["dashboard", "orders", "vehicles", "services"] },
  { id: 5, name: "Javohir Rustamov", email: "ombor@asms.uz", password: "123456", role: "Omborchi", tabs: ["dashboard", "warehouse", "reports"] },
  { id: 6, name: "Dilnoza Qodirova", email: "kassir@asms.uz", password: "123456", role: "Kassir", tabs: ["dashboard", "orders", "finance", "reports"] },
  { id: 7, name: "Bekzod Nurmatov", email: "buxgalter@asms.uz", password: "123456", role: "Buxgalter", tabs: ["dashboard", "finance", "reports"] },
  { id: 8, name: "Nigora Sobirova", email: "admin2@asms.uz", password: "123456", role: "Administrator", tabs: ["dashboard", "orders", "customers", "vehicles", "services", "warehouse"] }
];

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", sub: "Umumiy ko‘rsatkichlar va statistika" },
  { id: "orders", label: "Buyurtmalar", sub: "Ta'mirlash buyurtmalari (Service Orders)" },
  { id: "customers", label: "Mijozlar (CRM)", sub: "Mijozlar bazasi va qarzdorlik" },
  { id: "vehicles", label: "Avtomobillar", sub: "Avtomobillar va xizmat tarixi" },
  { id: "services", label: "Xizmatlar", sub: "Avtoservis xizmat turlari katalogi" },
  { id: "warehouse", label: "Ombor", sub: "Ehtiyot qismlar va minimal qoldiq nazorati" },
  { id: "employees", label: "Xodimlar va ustalar", sub: "Ustalar samaradorligi va ish haqi" },
  { id: "finance", label: "Moliya va kassa", sub: "To‘lovlar, xarajatlar va foyda hisobi" },
  { id: "reports", label: "Hisobotlar", sub: "Eksport, tahlil va zaxira nusxa" },
  { id: "settings", label: "Sozlamalar va Audit", sub: "Tizim jurnali va demo ma’lumotlar" }
];

function createDefaultState() {
  return {
    customers: [
      { id: 1, name: "Akmaljon Rahimov", phone: "+998 90 123 45 67", extraPhone: "+998 91 555 12 34", address: "Toshkent sh., Chilonzor", note: "Doimiy mijoz", createdAt: "2026-11-10" },
      { id: 2, name: "Sherzod Toshmatov", phone: "+998 93 456 78 90", extraPhone: "", address: "Toshkent sh., Yunusobod", note: "Korporativ mijoz", createdAt: "2026-11-15" },
      { id: 3, name: "Umida Karimova", phone: "+998 97 700 22 11", extraPhone: "", address: "Toshkent sh., Mirzo Ulug‘bek", note: "", createdAt: "2026-11-22" },
      { id: 4, name: "Bobur Mirzayev", phone: "+998 99 811 33 44", extraPhone: "", address: "Toshkent vil., Qibray", note: "Kafolatli xizmat", createdAt: "2026-11-28" }
    ],
    vehicles: [
      { id: 1, customerId: 1, plate: "01 A 777 AA", brand: "Chevrolet", model: "Cobalt", year: 2023, color: "Oq", vin: "XWB5V31A1PA012345", mileage: 48500, nextService: "2027-02-15" },
      { id: 2, customerId: 2, plate: "01 K 452 BA", brand: "Chevrolet", model: "Gentra", year: 2022, color: "Qora", vin: "XWB5L32B2NA054321", mileage: 72300, nextService: "2027-01-20" },
      { id: 3, customerId: 3, plate: "01 M 908 CA", brand: "Kia", model: "K5", year: 2024, color: "Kulrang", vin: "KNAG641ABRA198765", mileage: 19400, nextService: "2027-03-01" },
      { id: 4, customerId: 4, plate: "10 T 321 DA", brand: "Chevrolet", model: "Tracker 2", year: 2023, color: "Ko‘k", vin: "KL1CJ2SB5PB112233", mileage: 35800, nextService: "2027-01-10" }
    ],
    services: [
      { id: 1, name: "Moy almashtirish", category: "Texnik xizmat", price: 120000, duration: "30 daq", mechanic: "Sardor Alimov" },
      { id: 2, name: "Kompyuter diagnostikasi", category: "Diagnostika", price: 150000, duration: "40 daq", mechanic: "Otabek Xolmatov" },
      { id: 3, name: "Dvigatel ta'mirlash", category: "Dvigatel", price: 1800000, duration: "2 kun", mechanic: "Sardor Alimov" },
      { id: 4, name: "Hodovoy ta'mirlash", category: "Shassi", price: 450000, duration: "3 soat", mechanic: "Jasur Qurbanov" },
      { id: 5, name: "Tormoz tizimi ta'miri", category: "Xavfsizlik", price: 250000, duration: "1.5 soat", mechanic: "Jasur Qurbanov" },
      { id: 6, name: "Elektr tizimi ta'miri", category: "Elektrika", price: 320000, duration: "2 soat", mechanic: "Otabek Xolmatov" },
      { id: 7, name: "Konditsioner xizmati (freon)", category: "Iqlim", price: 280000, duration: "1 soat", mechanic: "Otabek Xolmatov" },
      { id: 8, name: "Shina montaj va balans", category: "Shina", price: 140000, duration: "45 daq", mechanic: "Jasur Qurbanov" }
    ],
    warehouse: [
      { id: 1, sku: "OIL-5W30", name: "Motor moyi Shell Helix 5W-30 (4L)", category: "Moylar", brand: "Shell", buyPrice: 320000, sellPrice: 420000, qty: 18, minQty: 5, supplier: "AutoOil Tashkent" },
      { id: 2, sku: "FLT-OIL01", name: "Moy filtri GM Original", category: "Filtrlar", brand: "GM", buyPrice: 45000, sellPrice: 75000, qty: 24, minQty: 8, supplier: "UzAuto Parts" },
      { id: 3, sku: "BRK-PAD02", name: "Old tormoz kolodkasi (Cobalt/Gentra)", category: "Tormoz", brand: "Hi-Q", buyPrice: 180000, sellPrice: 260000, qty: 4, minQty: 6, supplier: "Koreya Avto" },
      { id: 4, sku: "SPK-NGK04", name: "Sham (Svecha) NGK komplekt (4 dona)", category: "Elektrika", brand: "NGK", buyPrice: 140000, sellPrice: 210000, qty: 12, minQty: 5, supplier: "Koreya Avto" },
      { id: 5, sku: "FLT-AIR03", name: "Havo filtri (Kia K5)", category: "Filtrlar", brand: "Mobis", buyPrice: 95000, sellPrice: 145000, qty: 3, minQty: 5, supplier: "Koreya Avto" },
      { id: 6, sku: "SHK-FR01", name: "Old amortizator (Cobalt)", category: "Hodovoy", brand: "KYB", buyPrice: 410000, sellPrice: 540000, qty: 8, minQty: 4, supplier: "UzAuto Parts" }
    ],
    employees: [
      { id: 1, name: "Sardor Alimov", role: "Usta (Motorist)", phone: "+998 90 311 22 01", salaryRate: 0.35, baseSalary: 3000000, schedule: "Du-Sha 09:00-18:00" },
      { id: 2, name: "Otabek Xolmatov", role: "Usta (Elektrik-diagnost)", phone: "+998 90 311 22 02", salaryRate: 0.35, baseSalary: 2800000, schedule: "Du-Sha 09:00-18:00" },
      { id: 3, name: "Jasur Qurbanov", role: "Usta (Hodovoy)", phone: "+998 90 311 22 03", salaryRate: 0.30, baseSalary: 2600000, schedule: "Du-Sha 09:00-18:00" },
      { id: 4, name: "Madina Tursunova", role: "Menejer", phone: "+998 90 311 22 04", salaryRate: 0, baseSalary: 4000000, schedule: "Du-Sha 09:00-18:00" },
      { id: 5, name: "Javohir Rustamov", role: "Omborchi", phone: "+998 90 311 22 05", salaryRate: 0, baseSalary: 3500000, schedule: "Du-Sha 09:00-18:00" }
    ],
    orders: [
      {
        id: 1001,
        customerId: 1,
        vehicleId: 1,
        mechanicId: 1,
        reason: "Rejali moy va filtr almashtirish, dvigatel shovqini",
        diagnosis: "Moy eskirgan, tormoz kolodkasi yemirilgan",
        status: "Mijozga topshirildi",
        serviceIds: [1, 2],
        parts: [{ partId: 1, qty: 1, price: 420000 }, { partId: 2, qty: 1, price: 75000 }],
        discount: 0,
        paid: 765000,
        createdAt: "2026-11-29",
        eta: "2026-11-29"
      },
      {
        id: 1002,
        customerId: 2,
        vehicleId: 2,
        mechanicId: 3,
        reason: "Old g‘ildirakda taqillash va tormozda tovush",
        diagnosis: "Old tormoz kolodkasi va amortizator almashtirish zarur",
        status: "Ta'mirlash jarayonida",
        serviceIds: [4, 5],
        parts: [{ partId: 3, qty: 1, price: 260000 }, { partId: 6, qty: 2, price: 540000 }],
        discount: 40000,
        paid: 1000000,
        createdAt: "2026-12-01",
        eta: "2026-12-01"
      },
      {
        id: 1003,
        customerId: 3,
        vehicleId: 3,
        mechanicId: 2,
        reason: "Check Engine yongan, konditsioner sovutmayapti",
        diagnosis: "Shamlar tekshirilmoqda, freon bosimi past",
        status: "Diagnostika",
        serviceIds: [2, 7],
        parts: [{ partId: 5, qty: 1, price: 145000 }],
        discount: 0,
        paid: 0,
        createdAt: "2026-12-01",
        eta: "2026-12-02"
      }
    ],
    payments: [
      { id: 1, orderId: 1001, amount: 765000, method: "Plastik karta", date: "2026-11-29", note: "To‘liq to‘lov" },
      { id: 2, orderId: 1002, amount: 1000000, method: "Naqd pul", date: "2026-12-01", note: "Avans to‘lov" }
    ],
    expenses: [
      { id: 1, category: "Ehtiyot qismlar xaridi", amount: 1200000, date: "2026-11-28", note: "Koreya Avto yetkazib beruvchi" },
      { id: 2, category: "Kommunal to‘lovlar", amount: 450000, date: "2026-11-30", note: "Elektr energiyasi" }
    ],
    notifications: [
      { id: 1, text: "Omborda 'Old tormoz kolodkasi' kam qoldi (4 dona).", time: "01.12.2026 09:30", read: false },
      { id: 2, text: "Omborda 'Havo filtri (Kia K5)' kam qoldi (3 dona).", time: "01.12.2026 10:15", read: false },
      { id: 3, text: "Buyurtma #1002 ta'mirlash jarayonida.", time: "01.12.2026 11:00", read: false }
    ],
    auditLogs: [
      { id: 1, user: "Dildora Ergashova", action: "Tizim demo ma'lumotlar bilan ishga tushirildi", time: "01.12.2026 09:00" }
    ]
  };
}

let state = loadState();
let currentUser = null;
let activeTab = "dashboard";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  const def = createDefaultState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
  return def;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatMoney(n) {
  return Number(n || 0).toLocaleString("uz-UZ") + " so‘m";
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function nowDisplay() {
  const d = new Date();
  return d.toLocaleDateString("uz-UZ") + " " + d.toTimeString().slice(0, 5);
}

function addAudit(action) {
  state.auditLogs.unshift({
    id: Date.now(),
    user: currentUser ? currentUser.name : "Tizim",
    action,
    time: nowDisplay()
  });
  if (state.auditLogs.length > 50) state.auditLogs.pop();
  saveState();
}

function addNotification(text) {
  state.notifications.unshift({
    id: Date.now(),
    text,
    time: nowDisplay(),
    read: false
  });
  updateNotifBadge();
  saveState();
}

function showToast(msg) {
  const box = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function calcOrderTotals(order) {
  const servicesSum = (order.serviceIds || []).reduce((acc, sid) => {
    const s = state.services.find(x => x.id === sid);
    return acc + (s ? s.price : 0);
  }, 0);
  const partsSum = (order.parts || []).reduce((acc, p) => acc + (p.price * p.qty), 0);
  const total = Math.max(0, servicesSum + partsSum - (order.discount || 0));
  const debt = Math.max(0, total - (order.paid || 0));
  return { servicesSum, partsSum, total, debt };
}

function statusClass(status) {
  const found = ORDER_STATUSES.find(s => s.key === status);
  return found ? found.cls : "st-new";
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1;
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* --- LOGIN --- */
function initLogin() {
  const grid = document.getElementById("demo-roles-grid");
  grid.innerHTML = DEMO_USERS.map(u => `
    <button type="button" class="demo-role-btn" data-email="${esc(u.email)}">
      <strong>${esc(u.role)}</strong>
      <span>${esc(u.email)}</span>
    </button>
  `).join("");

  grid.querySelectorAll(".demo-role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("login-email").value = btn.dataset.email;
      document.getElementById("login-password").value = "123456";
      doLogin(btn.dataset.email, "123456");
    });
  });

  const togglePassBtn = document.getElementById("toggle-password-btn");
  const passInput = document.getElementById("login-password");
  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener("click", () => {
      const isHidden = passInput.type === "password";
      passInput.type = isHidden ? "text" : "password";
      togglePassBtn.textContent = isHidden ? "Yashirish" : "Ko‘rsatish";
      togglePassBtn.setAttribute("aria-label", isHidden ? "Parolni yashirish" : "Parolni ko‘rsatish");
    });
  }

  document.getElementById("login-form").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-password").value;
    doLogin(email, pass);
  });
}

function validateLoginInput(email, pass) {
  if (!email) {
    return "Email manzilini kiriting!";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Email formati noto‘g‘ri (masalan: admin@asms.uz)!";
  }
  if (!pass) {
    return "Parolni kiriting!";
  }
  if (pass.length < 6) {
    return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak!";
  }
  return "";
}

function doLogin(email, pass) {
  const err = document.getElementById("login-error");
  const validationError = validateLoginInput(email, pass);
  if (validationError) {
    err.textContent = validationError;
    err.classList.remove("hidden");
    return;
  }
  const user = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
  if (!user) {
    err.textContent = "Login yoki parol noto‘g‘ri!";
    err.classList.remove("hidden");
    return;
  }
  err.classList.add("hidden");
  currentUser = user;
  activeTab = user.tabs[0] || "dashboard";
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  document.getElementById("user-name").textContent = user.name;
  document.getElementById("user-role").textContent = user.role;
  document.getElementById("user-avatar").textContent = user.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();

  addAudit(`${user.name} (${user.role}) tizimga kirdi`);
  renderNav();
  updateNotifBadge();
  renderCurrentTab();
}

function updateNotifBadge() {
  const unread = state.notifications.filter(n => !n.read).length;
  document.getElementById("notif-count").textContent = unread;
}

function renderNav() {
  const nav = document.getElementById("sidebar-nav");
  const lowCount = state.warehouse.filter(w => w.qty <= w.minQty).length;
  const activeOrdersCount = state.orders.filter(o => o.status !== "Mijozga topshirildi" && o.status !== "Bekor qilindi").length;

  nav.innerHTML = NAV_ITEMS.filter(item => currentUser.tabs.includes(item.id)).map(item => {
    let pill = "";
    if (item.id === "orders" && activeOrdersCount > 0) pill = `<span class="nav-pill">${activeOrdersCount}</span>`;
    if (item.id === "warehouse" && lowCount > 0) pill = `<span class="nav-pill">${lowCount} kam</span>`;
    return `
      <button class="nav-item ${item.id === activeTab ? "active" : ""}" data-tab="${item.id}">
        <span>${esc(item.label)}</span>
        ${pill}
      </button>
    `;
  }).join("");

  nav.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      document.getElementById("sidebar").classList.remove("open");
      renderNav();
      renderCurrentTab();
    });
  });
}

function renderCurrentTab() {
  const meta = NAV_ITEMS.find(n => n.id === activeTab) || NAV_ITEMS[0];
  document.getElementById("page-title").textContent = meta.label;
  document.getElementById("page-subtitle").textContent = meta.sub;

  const canCreateOrder = ["Super Admin", "Administrator", "Menejer"].includes(currentUser.role);
  document.getElementById("quick-order-btn").classList.toggle("hidden", !canCreateOrder);

  const area = document.getElementById("content-area");
  if (activeTab === "dashboard") renderDashboard(area);
  else if (activeTab === "orders") renderOrders(area);
  else if (activeTab === "customers") renderCustomers(area);
  else if (activeTab === "vehicles") renderVehicles(area);
  else if (activeTab === "services") renderServices(area);
  else if (activeTab === "warehouse") renderWarehouse(area);
  else if (activeTab === "employees") renderEmployees(area);
  else if (activeTab === "finance") renderFinance(area);
  else if (activeTab === "reports") renderReports(area);
  else if (activeTab === "settings") renderSettings(area);
}

/* --- DASHBOARD --- */
function renderDashboard(area) {
  const totalIncome = state.payments.reduce((s, p) => s + p.amount, 0);
  const totalExpense = state.expenses.reduce((s, e) => s + e.amount, 0);
  const profit = totalIncome - totalExpense;
  const activeCars = state.orders.filter(o => !["Mijozga topshirildi", "Bekor qilindi"].includes(o.status)).length;
  const doneOrders = state.orders.filter(o => o.status === "Mijozga topshirildi").length;
  const lowParts = state.warehouse.filter(w => w.qty <= w.minQty);

  const statusCounts = ORDER_STATUSES.map(st => ({
    label: st.key,
    count: state.orders.filter(o => o.status === st.key).length
  })).filter(x => x.count > 0);
  const maxStatus = Math.max(1, ...statusCounts.map(x => x.count));

  area.innerHTML = `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Jami buyurtmalar</div>
        <div class="kpi-value">${state.orders.length} ta</div>
        <div class="kpi-note">Jarayonda: ${activeCars} | Tugallangan: ${doneOrders}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Mijozlar va Avtomobillar</div>
        <div class="kpi-value">${state.customers.length} / ${state.vehicles.length}</div>
        <div class="kpi-note">Faol mijozlar va ro‘yxatdagi avto</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Umumiy tushum</div>
        <div class="kpi-value" style="color:var(--success)">${formatMoney(totalIncome)}</div>
        <div class="kpi-note">Xarajatlar: ${formatMoney(totalExpense)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Sof foyda</div>
        <div class="kpi-value" style="color:${profit >= 0 ? "var(--primary)" : "var(--danger)"}">${formatMoney(profit)}</div>
        <div class="kpi-note">Kam qoldiq: ${lowParts.length} ta pozitsiya</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>Buyurtmalar holati bo‘yicha taqsimot</h3></div>
        ${statusCounts.map(s => `
          <div class="bar-row">
            <div class="bar-row-head"><span>${esc(s.label)}</span><strong>${s.count} ta</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((s.count / maxStatus) * 100)}%"></div></div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <div class="card-header"><h3>Minimal qoldiq ogohlantirishlari</h3></div>
        ${lowParts.length === 0 ? `<p style="color:var(--text-muted)">Barcha ehtiyot qismlar yetarli miqdorda.</p>` : `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Artikul</th><th>Nomi</th><th>Qoldiq</th><th>Min</th></tr></thead>
              <tbody>
                ${lowParts.map(p => `
                  <tr>
                    <td><code>${esc(p.sku)}</code></td>
                    <td>${esc(p.name)}</td>
                    <td><span class="status-badge st-low">${p.qty} dona</span></td>
                    <td>${p.minQty}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>So‘nggi buyurtmalar</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>№</th><th>Mijoz</th><th>Avtomobil</th><th>Usta</th><th>Holati</th><th>Summa</th></tr></thead>
          <tbody>
            ${state.orders.slice(0, 6).map(o => {
              const cust = state.customers.find(c => c.id === o.customerId);
              const veh = state.vehicles.find(v => v.id === o.vehicleId);
              const mech = state.employees.find(e => e.id === o.mechanicId);
              const t = calcOrderTotals(o);
              return `
                <tr>
                  <td><strong>#${o.id}</strong></td>
                  <td>${esc(cust ? cust.name : "—")}</td>
                  <td>${esc(veh ? `${veh.brand} ${veh.model} (${veh.plate})` : "—")}</td>
                  <td>${esc(mech ? mech.name : "Tayinlanmagan")}</td>
                  <td><span class="status-badge ${statusClass(o.status)}">${esc(o.status)}</span></td>
                  <td>${formatMoney(t.total)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* --- ORDERS --- */
function renderOrders(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <div class="toolbar">
          <input type="text" id="order-search" placeholder="Buyurtma №, mijoz yoki davlat raqami..." />
          <select id="order-status-filter">
            <option value="">Barcha holatlar</option>
            ${ORDER_STATUSES.map(s => `<option value="${esc(s.key)}">${esc(s.key)}</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-primary btn-sm" id="add-order-btn">+ Yangi buyurtma</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>№ / Sana</th>
              <th>Mijoz va Avtomobil</th>
              <th>Usta</th>
              <th>Holatni o‘zgartirish</th>
              <th>Jami / Qarz</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody id="orders-tbody"></tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("add-order-btn").addEventListener("click", openOrderModal);
  document.getElementById("order-search").addEventListener("input", drawOrdersTable);
  document.getElementById("order-status-filter").addEventListener("change", drawOrdersTable);
  drawOrdersTable();
}

function drawOrdersTable() {
  const q = (document.getElementById("order-search")?.value || "").toLowerCase();
  const st = document.getElementById("order-status-filter")?.value || "";
  const tbody = document.getElementById("orders-tbody");

  const filtered = state.orders.filter(o => {
    const cust = state.customers.find(c => c.id === o.customerId);
    const veh = state.vehicles.find(v => v.id === o.vehicleId);
    const hay = `${o.id} ${cust?.name || ""} ${veh?.plate || ""} ${veh?.model || ""}`.toLowerCase();
    return (!q || hay.includes(q)) && (!st || o.status === st);
  });

  tbody.innerHTML = filtered.map(o => {
    const cust = state.customers.find(c => c.id === o.customerId);
    const veh = state.vehicles.find(v => v.id === o.vehicleId);
    const mech = state.employees.find(e => e.id === o.mechanicId);
    const t = calcOrderTotals(o);

    return `
      <tr>
        <td><strong>#${o.id}</strong><br><small style="color:var(--text-muted)">${esc(o.createdAt)}</small></td>
        <td>
          <strong>${esc(cust?.name || "—")}</strong><br>
          <small style="color:var(--text-muted)">${esc(veh ? `${veh.brand} ${veh.model} • ${veh.plate}` : "—")}</small>
        </td>
        <td>${esc(mech?.name || "—")}</td>
        <td>
          <select class="order-status-select" data-id="${o.id}" style="min-width:170px">
            ${ORDER_STATUSES.map(s => `<option value="${esc(s.key)}" ${s.key === o.status ? "selected" : ""}>${esc(s.key)}</option>`).join("")}
          </select>
        </td>
        <td>
          <strong>${formatMoney(t.total)}</strong><br>
          <small style="color:${t.debt > 0 ? "var(--danger)" : "var(--success)"}">
            ${t.debt > 0 ? "Qarz: " + formatMoney(t.debt) : "To‘langan"}
          </small>
        </td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn btn-outline btn-sm view-order-btn" data-id="${o.id}">Kvitansiya</button>
            ${t.debt > 0 && o.status !== "Bekor qilindi" ? `<button class="btn btn-success btn-sm pay-order-btn" data-id="${o.id}">To‘lov</button>` : ""}
          </div>
        </td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">Buyurtmalar topilmadi</td></tr>`;

  tbody.querySelectorAll(".order-status-select").forEach(sel => {
    sel.addEventListener("change", () => changeOrderStatus(Number(sel.dataset.id), sel.value));
  });
  tbody.querySelectorAll(".view-order-btn").forEach(btn => {
    btn.addEventListener("click", () => openReceiptModal(Number(btn.dataset.id)));
  });
  tbody.querySelectorAll(".pay-order-btn").forEach(btn => {
    btn.addEventListener("click", () => openPaymentModal(Number(btn.dataset.id)));
  });
}

function changeOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const oldStatus = order.status;
  if (oldStatus === newStatus) return;

  // Agar buyurtma bekor qilinsa, ehtiyot qismlar omborga qaytariladi
  if (newStatus === "Bekor qilindi" && oldStatus !== "Bekor qilindi") {
    (order.parts || []).forEach(p => {
      const w = state.warehouse.find(item => item.id === p.partId);
      if (w) w.qty += p.qty;
    });
    showToast(`Buyurtma #${orderId} bekor qilindi — ehtiyot qismlar omborga qaytarildi`);
  } else if (oldStatus === "Bekor qilindi" && newStatus !== "Bekor qilindi") {
    for (const p of (order.parts || [])) {
      const w = state.warehouse.find(item => item.id === p.partId);
      if (!w || w.qty < p.qty) {
        showToast(`Xatolik: omborda '${w ? w.name : "qism"}' yetarli emas!`);
        drawOrdersTable();
        return;
      }
    }
    (order.parts || []).forEach(p => {
      const w = state.warehouse.find(item => item.id === p.partId);
      if (w) w.qty -= p.qty;
    });
  }

  order.status = newStatus;
  saveState();
  addAudit(`Buyurtma #${orderId} holati '${oldStatus}' → '${newStatus}' ga o‘zgartirildi`);
  if (newStatus === "Tayyor") {
    addNotification(`Buyurtma #${orderId} tayyor! Mijozga xabar berish mumkin.`);
  }
  renderNav();
  drawOrdersTable();
}

function openOrderModal() {
  const mechanics = state.employees.filter(e => e.role.includes("Usta"));
  openModal("Yangi buyurtma yaratish", `
    <form id="new-order-form">
      <div class="form-row">
        <div class="form-group">
          <label>Mijoz</label>
          <select id="no-customer" required>
            ${state.customers.map(c => `<option value="${c.id}">${esc(c.name)} (${esc(c.phone)})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Avtomobil</label>
          <select id="no-vehicle" required></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Mas'ul usta</label>
          <select id="no-mechanic" required>
            ${mechanics.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Taxminiy tugash sanasi</label>
          <input type="date" id="no-eta" value="${todayStr()}" required />
        </div>
      </div>
      <div class="form-group">
        <label>Mijozning murojaat sababi / nosozlik</label>
        <input type="text" id="no-reason" placeholder="Masalan: Dvigatel shovqini, moy almashtirish" required />
      </div>
      <div class="form-group">
        <label>Xizmat turlarini tanlang</label>
        <div class="check-grid">
          ${state.services.map(s => `
            <label class="check-item">
              <input type="checkbox" name="no-srv" value="${s.id}" />
              <span>${esc(s.name)} (${formatMoney(s.price)})</span>
            </label>
          `).join("")}
        </div>
      </div>
      <div class="form-group">
        <label>Ehtiyot qismlar (ombordan avtomatik ayriladi)</label>
        <div class="check-grid">
          ${state.warehouse.map(w => `
            <label class="check-item">
              <input type="checkbox" name="no-part" value="${w.id}" ${w.qty <= 0 ? "disabled" : ""} />
              <span>${esc(w.name)} — ${formatMoney(w.sellPrice)} (${w.qty} dona)</span>
            </label>
          `).join("")}
        </div>
      </div>
      <div class="form-group">
        <label>Chegirma (so‘m)</label>
        <input type="number" id="no-discount" value="0" min="0" />
      </div>
      <button type="submit" class="btn btn-primary btn-block">Buyurtmani saqlash</button>
    </form>
  `);

  const custSel = document.getElementById("no-customer");
  const vehSel = document.getElementById("no-vehicle");
  function syncVehicles() {
    const cid = Number(custSel.value);
    const list = state.vehicles.filter(v => v.customerId === cid);
    vehSel.innerHTML = list.length
      ? list.map(v => `<option value="${v.id}">${esc(v.brand)} ${esc(v.model)} (${esc(v.plate)})</option>`).join("")
      : `<option value="">Ushbu mijozda avtomobil yo‘q</option>`;
  }
  custSel.addEventListener("change", syncVehicles);
  syncVehicles();

  document.getElementById("new-order-form").addEventListener("submit", e => {
    e.preventDefault();
    const vehicleId = Number(vehSel.value);
    if (!vehicleId) {
      showToast("Avval mijozga avtomobil biriktiring!");
      return;
    }
    const serviceIds = Array.from(document.querySelectorAll('input[name="no-srv"]:checked')).map(el => Number(el.value));
    const partIds = Array.from(document.querySelectorAll('input[name="no-part"]:checked')).map(el => Number(el.value));
    const parts = [];
    for (const pid of partIds) {
      const item = state.warehouse.find(w => w.id === pid);
      if (!item || item.qty < 1) {
        showToast("Tanlangan ehtiyot qism omborda qolmagan!");
        return;
      }
      item.qty -= 1;
      parts.push({ partId: pid, qty: 1, price: item.sellPrice });
      if (item.qty <= item.minQty) {
        addNotification(`Diqqat! Omborda '${item.name}' kam qoldi (${item.qty} dona).`);
      }
    }

    const newOrder = {
      id: nextId(state.orders),
      customerId: Number(custSel.value),
      vehicleId,
      mechanicId: Number(document.getElementById("no-mechanic").value),
      reason: document.getElementById("no-reason").value.trim(),
      diagnosis: "Dastlabki qabul",
      status: "Yangi buyurtma",
      serviceIds,
      parts,
      discount: Number(document.getElementById("no-discount").value || 0),
      paid: 0,
      createdAt: todayStr(),
      eta: document.getElementById("no-eta").value
    };
    state.orders.unshift(newOrder);
    saveState();
    addNotification(`Yangi buyurtma #${newOrder.id} ochildi.`);
    addAudit(`Buyurtma #${newOrder.id} yaratildi`);
    closeModal();
    renderNav();
    renderCurrentTab();
    showToast(`Buyurtma #${newOrder.id} muvaffaqiyatli yaratildi`);
  });
}

function openReceiptModal(orderId) {
  const o = state.orders.find(x => x.id === orderId);
  if (!o) return;
  const cust = state.customers.find(c => c.id === o.customerId);
  const veh = state.vehicles.find(v => v.id === o.vehicleId);
  const mech = state.employees.find(e => e.id === o.mechanicId);
  const t = calcOrderTotals(o);

  openModal(`Buyurtma kvitansiyasi #${o.id}`, `
    <div style="display:flex;flex-direction:column;gap:10px;font-size:13.5px">
      <div><strong>Mijoz:</strong> ${esc(cust?.name)} (${esc(cust?.phone)})</div>
      <div><strong>Avtomobil:</strong> ${esc(veh?.brand)} ${esc(veh?.model)} • ${esc(veh?.plate)}</div>
      <div><strong>Usta:</strong> ${esc(mech?.name || "—")} | <strong>Holat:</strong> ${esc(o.status)}</div>
      <div><strong>Murojaat sababi:</strong> ${esc(o.reason)}</div>
      <hr style="border:none;border-top:1px solid var(--border)">
      <div><strong>Xizmatlar:</strong>
        <ul style="margin-left:18px;margin-top:4px">
          ${(o.serviceIds || []).map(sid => {
            const s = state.services.find(x => x.id === sid);
            return `<li>${esc(s?.name)} — ${formatMoney(s?.price)}</li>`;
          }).join("") || "<li>Tanlanmagan</li>"}
        </ul>
      </div>
      <div><strong>Sarflangan ehtiyot qismlar:</strong>
        <ul style="margin-left:18px;margin-top:4px">
          ${(o.parts || []).map(p => {
            const w = state.warehouse.find(x => x.id === p.partId);
            return `<li>${esc(w?.name)} (${p.qty} dona) — ${formatMoney(p.price * p.qty)}</li>`;
          }).join("") || "<li>Tanlanmagan</li>"}
        </ul>
      </div>
      <hr style="border:none;border-top:1px solid var(--border)">
      <div><strong>Chegirma:</strong> ${formatMoney(o.discount)}</div>
      <div><strong>Umumiy summa:</strong> ${formatMoney(t.total)}</div>
      <div><strong>To‘langan:</strong> ${formatMoney(o.paid)} | <strong>Qarzdorlik:</strong> ${formatMoney(t.debt)}</div>
      <div style="margin-top:8px;display:flex;gap:8px">
        <button class="btn btn-primary" onclick="window.print()">Chop etish / PDF</button>
      </div>
    </div>
  `);
}

/* --- CUSTOMERS --- */
function renderCustomers(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <div class="toolbar">
          <input type="text" id="cust-search" placeholder="F.I.Sh. yoki telefon raqami..." />
        </div>
        <button class="btn btn-primary btn-sm" id="add-cust-btn">+ Yangi mijoz</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>F.I.Sh.</th><th>Telefon</th><th>Manzil</th><th>Avtomobillar</th><th>Qarzdorlik</th></tr></thead>
          <tbody id="cust-tbody"></tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("add-cust-btn").addEventListener("click", () => {
    openModal("Yangi mijoz qo‘shish", `
      <form id="cust-form">
        <div class="form-group"><label>F.I.Sh.</label><input type="text" id="cf-name" required /></div>
        <div class="form-row">
          <div class="form-group"><label>Telefon</label><input type="text" id="cf-phone" placeholder="+998 90 ..." required /></div>
          <div class="form-group"><label>Qo‘shimcha telefon</label><input type="text" id="cf-extra" /></div>
        </div>
        <div class="form-group"><label>Manzil</label><input type="text" id="cf-addr" /></div>
        <div class="form-group"><label>Izoh</label><input type="text" id="cf-note" /></div>
        <button type="submit" class="btn btn-primary btn-block">Saqlash</button>
      </form>
    `);
    document.getElementById("cust-form").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      state.customers.unshift({
        id: nextId(state.customers),
        name,
        phone: document.getElementById("cf-phone").value.trim(),
        extraPhone: document.getElementById("cf-extra").value.trim(),
        address: document.getElementById("cf-addr").value.trim(),
        note: document.getElementById("cf-note").value.trim(),
        createdAt: todayStr()
      });
      saveState();
      addAudit(`Yangi mijoz qo‘shildi: ${name}`);
      closeModal();
      renderCustomers(area);
      showToast("Mijoz qo‘shildi");
    });
  });

  function draw() {
    const q = (document.getElementById("cust-search")?.value || "").toLowerCase();
    const tbody = document.getElementById("cust-tbody");
    tbody.innerHTML = state.customers
      .filter(c => !q || `${c.name} ${c.phone}`.toLowerCase().includes(q))
      .map(c => {
        const cars = state.vehicles.filter(v => v.customerId === c.id);
        const debt = state.orders
          .filter(o => o.customerId === c.id && o.status !== "Bekor qilindi")
          .reduce((s, o) => s + calcOrderTotals(o).debt, 0);
        return `
          <tr>
            <td><strong>${esc(c.name)}</strong><br><small style="color:var(--text-muted)">${esc(c.note || "—")}</small></td>
            <td>${esc(c.phone)}</td>
            <td>${esc(c.address || "—")}</td>
            <td>${cars.length} ta (${cars.map(v => esc(v.plate)).join(", ") || "yo‘q"})</td>
            <td style="color:${debt > 0 ? "var(--danger)" : "var(--success)"};font-weight:600">${formatMoney(debt)}</td>
          </tr>
        `;
      }).join("");
  }
  document.getElementById("cust-search").addEventListener("input", draw);
  draw();
}

/* --- VEHICLES --- */
function renderVehicles(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Avtomobillar ro‘yxati</h3>
        <button class="btn btn-primary btn-sm" id="add-veh-btn">+ Yangi avtomobil</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Davlat raqami</th><th>Marka / Model</th><th>Yil / Rang</th><th>VIN</th><th>Yurgan masofa</th><th>Egasi</th></tr></thead>
          <tbody>
            ${state.vehicles.map(v => {
              const owner = state.customers.find(c => c.id === v.customerId);
              return `
                <tr>
                  <td><strong>${esc(v.plate)}</strong></td>
                  <td>${esc(v.brand)} ${esc(v.model)}</td>
                  <td>${v.year} / ${esc(v.color)}</td>
                  <td><code>${esc(v.vin)}</code></td>
                  <td>${Number(v.mileage).toLocaleString("uz-UZ")} km</td>
                  <td>${esc(owner?.name || "—")}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("add-veh-btn").addEventListener("click", () => {
    openModal("Yangi avtomobil qo‘shish", `
      <form id="veh-form">
        <div class="form-group">
          <label>Avtomobil egasi</label>
          <select id="vf-cust" required>${state.customers.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Davlat raqami</label><input type="text" id="vf-plate" placeholder="01 A 777 AA" required /></div>
          <div class="form-group"><label>Marka</label><input type="text" id="vf-brand" placeholder="Chevrolet" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Model</label><input type="text" id="vf-model" placeholder="Cobalt" required /></div>
          <div class="form-group"><label>Ishlab chiqarilgan yili</label><input type="number" id="vf-year" value="2023" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Rangi</label><input type="text" id="vf-color" value="Oq" /></div>
          <div class="form-group"><label>Yurgan masofasi (km)</label><input type="number" id="vf-mileage" value="15000" required /></div>
        </div>
        <div class="form-group"><label>VIN raqami</label><input type="text" id="vf-vin" placeholder="17 belgili VIN" required /></div>
        <button type="submit" class="btn btn-primary btn-block">Saqlash</button>
      </form>
    `);
    document.getElementById("veh-form").addEventListener("submit", e => {
      e.preventDefault();
      const plate = document.getElementById("vf-plate").value.trim();
      state.vehicles.unshift({
        id: nextId(state.vehicles),
        customerId: Number(document.getElementById("vf-cust").value),
        plate,
        brand: document.getElementById("vf-brand").value.trim(),
        model: document.getElementById("vf-model").value.trim(),
        year: Number(document.getElementById("vf-year").value),
        color: document.getElementById("vf-color").value.trim(),
        vin: document.getElementById("vf-vin").value.trim(),
        mileage: Number(document.getElementById("vf-mileage").value),
        nextService: ""
      });
      saveState();
      addAudit(`Yangi avtomobil qo‘shildi: ${plate}`);
      closeModal();
      renderVehicles(area);
      showToast("Avtomobil ro‘yxatga olindi");
    });
  });
}

/* --- SERVICES --- */
function renderServices(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Xizmat turlari</h3>
        <button class="btn btn-primary btn-sm" id="add-srv-btn">+ Yangi xizmat</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Xizmat nomi</th><th>Kategoriya</th><th>Standart narx</th><th>Taxminiy vaqt</th><th>Mas'ul usta</th></tr></thead>
          <tbody>
            ${state.services.map(s => `
              <tr>
                <td><strong>${esc(s.name)}</strong></td>
                <td>${esc(s.category)}</td>
                <td>${formatMoney(s.price)}</td>
                <td>${esc(s.duration)}</td>
                <td>${esc(s.mechanic)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("add-srv-btn").addEventListener("click", () => {
    openModal("Yangi xizmat qo‘shish", `
      <form id="srv-form">
        <div class="form-group"><label>Xizmat nomi</label><input type="text" id="sf-name" required /></div>
        <div class="form-row">
          <div class="form-group"><label>Kategoriya</label><input type="text" id="sf-cat" required /></div>
          <div class="form-group"><label>Standart narxi (so‘m)</label><input type="number" id="sf-price" required min="0" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Taxminiy vaqti</label><input type="text" id="sf-dur" placeholder="1 soat" required /></div>
          <div class="form-group"><label>Mas'ul usta</label><input type="text" id="sf-mech" value="Sardor Alimov" required /></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Saqlash</button>
      </form>
    `);
    document.getElementById("srv-form").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("sf-name").value.trim();
      state.services.push({
        id: nextId(state.services),
        name,
        category: document.getElementById("sf-cat").value.trim(),
        price: Number(document.getElementById("sf-price").value),
        duration: document.getElementById("sf-dur").value.trim(),
        mechanic: document.getElementById("sf-mech").value.trim()
      });
      saveState();
      addAudit(`Yangi xizmat qo‘shildi: ${name}`);
      closeModal();
      renderServices(area);
      showToast("Xizmat qo‘shildi");
    });
  });
}

/* --- WAREHOUSE --- */
function renderWarehouse(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Ehtiyot qismlar ombori</h3>
        <button class="btn btn-primary btn-sm" id="add-part-btn">+ Yangi mahsulot / Kirim</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Mahsulot nomi</th><th>Kategoriya</th><th>Sotish narxi</th><th>Qoldiq</th><th>Holat</th><th>Kirim</th></tr></thead>
          <tbody>
            ${state.warehouse.map(w => `
              <tr>
                <td><code>${esc(w.sku)}</code></td>
                <td><strong>${esc(w.name)}</strong><br><small style="color:var(--text-muted)">${esc(w.brand)} • ${esc(w.supplier)}</small></td>
                <td>${esc(w.category)}</td>
                <td>${formatMoney(w.sellPrice)}</td>
                <td><strong>${w.qty} dona</strong> (min: ${w.minQty})</td>
                <td><span class="status-badge ${w.qty <= w.minQty ? "st-low" : "st-ok"}">${w.qty <= w.minQty ? "Kam qoldiq" : "Yetarli"}</span></td>
                <td><button class="btn btn-outline btn-sm restock-btn" data-id="${w.id}">+ Kirim</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  area.querySelectorAll(".restock-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = state.warehouse.find(w => w.id === Number(btn.dataset.id));
      if (!item) return;
      item.qty += 5;
      saveState();
      addAudit(`Omborga kirim: ${item.name} (+5 dona)`);
      renderNav();
      renderWarehouse(area);
      showToast(`${item.name} (+5 dona) omborga kirim qilindi`);
    });
  });

  document.getElementById("add-part-btn").addEventListener("click", () => {
    openModal("Omborga yangi ehtiyot qism qo‘shish", `
      <form id="part-form">
        <div class="form-row">
          <div class="form-group"><label>Artikul (SKU)</label><input type="text" id="pf-sku" required /></div>
          <div class="form-group"><label>Mahsulot nomi</label><input type="text" id="pf-name" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Kategoriya</label><input type="text" id="pf-cat" required /></div>
          <div class="form-group"><label>Ishlab chiqaruvchi</label><input type="text" id="pf-brand" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Xarid narxi</label><input type="number" id="pf-buy" required /></div>
          <div class="form-group"><label>Sotish narxi</label><input type="number" id="pf-sell" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Miqdori</label><input type="number" id="pf-qty" value="10" required /></div>
          <div class="form-group"><label>Minimal qoldiq</label><input type="number" id="pf-min" value="5" required /></div>
        </div>
        <div class="form-group"><label>Yetkazib beruvchi</label><input type="text" id="pf-sup" value="UzAuto Parts" /></div>
        <button type="submit" class="btn btn-primary btn-block">Saqlash</button>
      </form>
    `);
    document.getElementById("part-form").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("pf-name").value.trim();
      state.warehouse.push({
        id: nextId(state.warehouse),
        sku: document.getElementById("pf-sku").value.trim(),
        name,
        category: document.getElementById("pf-cat").value.trim(),
        brand: document.getElementById("pf-brand").value.trim(),
        buyPrice: Number(document.getElementById("pf-buy").value),
        sellPrice: Number(document.getElementById("pf-sell").value),
        qty: Number(document.getElementById("pf-qty").value),
        minQty: Number(document.getElementById("pf-min").value),
        supplier: document.getElementById("pf-sup").value.trim()
      });
      saveState();
      addAudit(`Omborga yangi mahsulot qo‘shildi: ${name}`);
      closeModal();
      renderNav();
      renderWarehouse(area);
      showToast("Mahsulot omborga qo‘shildi");
    });
  });
}

/* --- EMPLOYEES --- */
function renderEmployees(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header"><h3>Xodimlar va ustalar samaradorligi</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>F.I.Sh.</th><th>Lavozim</th><th>Ish jadvali</th><th>Buyurtmalar</th><th>Xizmatlar summasi</th><th>Hisoblangan maosh</th></tr></thead>
          <tbody>
            ${state.employees.map(emp => {
              const myOrders = state.orders.filter(o => o.mechanicId === emp.id && o.status !== "Bekor qilindi");
              const srvTotal = myOrders.reduce((sum, o) => sum + calcOrderTotals(o).servicesSum, 0);
              const salary = emp.baseSalary + Math.round(srvTotal * emp.salaryRate);
              return `
                <tr>
                  <td><strong>${esc(emp.name)}</strong><br><small style="color:var(--text-muted)">${esc(emp.phone)}</small></td>
                  <td>${esc(emp.role)}</td>
                  <td>${esc(emp.schedule)}</td>
                  <td>${myOrders.length} ta</td>
                  <td>${formatMoney(srvTotal)}</td>
                  <td><strong>${formatMoney(salary)}</strong></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* --- FINANCE --- */
function renderFinance(area) {
  const totalIn = state.payments.reduce((s, p) => s + p.amount, 0);
  const totalOut = state.expenses.reduce((s, e) => s + e.amount, 0);

  area.innerHTML = `
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Kirim (To‘lovlar)</div><div class="kpi-value" style="color:var(--success)">${formatMoney(totalIn)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Chiqim (Xarajatlar)</div><div class="kpi-value" style="color:var(--danger)">${formatMoney(totalOut)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Sof foyda</div><div class="kpi-value" style="color:var(--primary)">${formatMoney(totalIn - totalOut)}</div></div>
      <div class="kpi-card"><div class="kpi-label">To‘lovlar soni</div><div class="kpi-value">${state.payments.length} ta</div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>To‘lovlar tarixi</h3></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Buyurtma</th><th>Summa</th><th>Usul</th><th>Sana</th></tr></thead>
            <tbody>
              ${state.payments.map(p => `
                <tr>
                  <td>#${p.orderId}</td>
                  <td><strong>${formatMoney(p.amount)}</strong></td>
                  <td>${esc(p.method)}</td>
                  <td>${esc(p.date)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Xarajatlar</h3>
          <button class="btn btn-outline btn-sm" id="add-exp-btn">+ Xarajat qo‘shish</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Turi</th><th>Summa</th><th>Sana</th><th>Izoh</th></tr></thead>
            <tbody>
              ${state.expenses.map(ex => `
                <tr>
                  <td>${esc(ex.category)}</td>
                  <td style="color:var(--danger)"><strong>${formatMoney(ex.amount)}</strong></td>
                  <td>${esc(ex.date)}</td>
                  <td>${esc(ex.note)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.getElementById("add-exp-btn").addEventListener("click", () => {
    openModal("Yangi xarajat kiritish", `
      <form id="exp-form">
        <div class="form-group">
          <label>Xarajat turi</label>
          <select id="ef-cat">
            <option>Ehtiyot qismlar xaridi</option>
            <option>Xodimlar ish haqi</option>
            <option>Ijara to‘lovlari</option>
            <option>Kommunal to‘lovlar</option>
            <option>Boshqa xarajatlar</option>
          </select>
        </div>
        <div class="form-group"><label>Summa (so‘m)</label><input type="number" id="ef-amount" required min="1" /></div>
        <div class="form-group"><label>Izoh</label><input type="text" id="ef-note" required /></div>
        <button type="submit" class="btn btn-primary btn-block">Saqlash</button>
      </form>
    `);
    document.getElementById("exp-form").addEventListener("submit", e => {
      e.preventDefault();
      const amount = Number(document.getElementById("ef-amount").value);
      const cat = document.getElementById("ef-cat").value;
      state.expenses.unshift({
        id: nextId(state.expenses),
        category: cat,
        amount,
        date: todayStr(),
        note: document.getElementById("ef-note").value.trim()
      });
      saveState();
      addAudit(`Xarajat qo‘shildi: ${cat} (${formatMoney(amount)})`);
      closeModal();
      renderFinance(area);
      showToast("Xarajat saqlandi");
    });
  });
}

function openPaymentModal(orderId) {
  const o = state.orders.find(x => x.id === orderId);
  if (!o) return;
  const t = calcOrderTotals(o);
  openModal(`To‘lov qabul qilish — Buyurtma #${orderId}`, `
    <form id="pay-form">
      <p style="margin-bottom:12px">Umumiy summa: <strong>${formatMoney(t.total)}</strong> | Qolgan qarz: <strong style="color:var(--danger)">${formatMoney(t.debt)}</strong></p>
      <div class="form-group"><label>To‘lov summasi (so‘m)</label><input type="number" id="pf-amt" value="${t.debt}" min="1" max="${t.debt}" required /></div>
      <div class="form-group">
        <label>To‘lov turi</label>
        <select id="pf-method">
          <option>Naqd pul</option>
          <option>Plastik karta</option>
          <option>Bank o‘tkazmasi</option>
        </select>
      </div>
      <button type="submit" class="btn btn-success btn-block">To‘lovni tasdiqlash</button>
    </form>
  `);
  document.getElementById("pay-form").addEventListener("submit", e => {
    e.preventDefault();
    const amt = Number(document.getElementById("pf-amt").value);
    const method = document.getElementById("pf-method").value;
    o.paid = (o.paid || 0) + amt;
    state.payments.unshift({
      id: nextId(state.payments),
      orderId: o.id,
      amount: amt,
      method,
      date: todayStr(),
      note: o.paid >= t.total ? "To‘liq to‘lov" : "Qisman to‘lov"
    });
    saveState();
    addNotification(`Buyurtma #${o.id} bo‘yicha ${formatMoney(amt)} to‘lov qabul qilindi.`);
    addAudit(`To‘lov qabul qilindi: #${o.id} — ${formatMoney(amt)} (${method})`);
    closeModal();
    renderCurrentTab();
    showToast("To‘lov muvaffaqiyatli qabul qilindi");
  });
}

/* --- REPORTS --- */
function renderReports(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Hisobotlar va eksport</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="export-csv-btn">Buyurtmalarni CSV (Excel) yuklash</button>
          <button class="btn btn-outline btn-sm" onclick="window.print()">PDF / Chop etish</button>
          <button class="btn btn-outline btn-sm" id="export-json-btn">Zaxira nusxa (JSON)</button>
        </div>
      </div>
      <p style="color:var(--text-muted);font-size:13.5px;margin-bottom:14px">
        Ushbu bo‘lim orqali buyurtmalar statistikasini Excel (CSV) formatida yuklab olishingiz, brauzer orqali PDF shaklida saqlashingiz hamda butun tizim ma’lumotlarining zaxira nusxasini olishingiz mumkin.
      </p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Buyurtma №</th><th>Sana</th><th>Mijoz</th><th>Holat</th><th>Jami summa</th><th>To‘langan</th><th>Qarz</th></tr></thead>
          <tbody>
            ${state.orders.map(o => {
              const cust = state.customers.find(c => c.id === o.customerId);
              const t = calcOrderTotals(o);
              return `
                <tr>
                  <td>#${o.id}</td>
                  <td>${esc(o.createdAt)}</td>
                  <td>${esc(cust?.name || "—")}</td>
                  <td>${esc(o.status)}</td>
                  <td>${formatMoney(t.total)}</td>
                  <td>${formatMoney(o.paid)}</td>
                  <td>${formatMoney(t.debt)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const header = "Buyurtma,Sana,Mijoz,Holat,Jami,Tolangan,Qarz\n";
    const rows = state.orders.map(o => {
      const cust = state.customers.find(c => c.id === o.customerId);
      const t = calcOrderTotals(o);
      return `${o.id},${o.createdAt},"${(cust?.name || "").replace(/"/g, '""')}","${o.status}",${t.total},${o.paid},${t.debt}`;
    }).join("\n");
    downloadFile("avtoservis-hisobot.csv", "\uFEFF" + header + rows, "text/csv;charset=utf-8");
    showToast("CSV hisobot yuklab olindi");
  });

  document.getElementById("export-json-btn").addEventListener("click", () => {
    downloadFile(`asms-backup-${todayStr()}.json`, JSON.stringify(state, null, 2), "application/json");
    showToast("Zaxira nusxa (JSON) yuklab olindi");
  });
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* --- SETTINGS & AUDIT --- */
function renderSettings(area) {
  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h3>Tizim sozlamalari va Audit jurnali</h3>
        <button class="btn btn-danger btn-sm" id="reset-demo-btn">Demo ma’lumotlarni tiklash</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Vaqt</th><th>Foydalanuvchi</th><th>Amal</th></tr></thead>
          <tbody>
            ${state.auditLogs.map(a => `
              <tr>
                <td>${esc(a.time)}</td>
                <td><strong>${esc(a.user)}</strong></td>
                <td>${esc(a.action)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state = createDefaultState();
    saveState();
    renderNav();
    updateNotifBadge();
    renderSettings(area);
    showToast("Demo ma’lumotlar boshlang‘ich holatga qaytarildi");
  });
}

/* --- MODAL & NOTIFS --- */
function openModal(title, html) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = html;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function openNotificationsModal() {
  openModal("Bildirishnomalar", `
    <div style="display:flex;flex-direction:column;gap:8px">
      ${state.notifications.map(n => `
        <div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:${n.read ? "#fff" : "#eff6ff"}">
          <div style="font-size:13.5px">${esc(n.text)}</div>
          <small style="color:var(--text-muted)">${esc(n.time)}</small>
        </div>
      `).join("") || "<p>Bildirishnomalar yo‘q.</p>"}
    </div>
  `);
  state.notifications.forEach(n => { n.read = true; });
  saveState();
  updateNotifBadge();
}

/* --- INIT --- */
document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", e => {
    if (e.target.id === "modal-backdrop") closeModal();
  });
  document.getElementById("notif-toggle-btn").addEventListener("click", openNotificationsModal);
  document.getElementById("quick-order-btn").addEventListener("click", openOrderModal);
  document.getElementById("logout-btn").addEventListener("click", () => {
    currentUser = null;
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
  });
  document.getElementById("open-sidebar-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
  });
  document.getElementById("close-sidebar-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("open");
  });
});
