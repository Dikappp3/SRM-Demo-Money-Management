(() => {
  "use strict";
  const LOCAL_ART = {"assets/wrs-logo.png": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIj48cmVjdCB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgcng9IjI4IiBmaWxsPSIjMTAyODNhIi8+PHBhdGggZD0iTTI2IDY5IDU1IDM5IDExNiAzOSAxNTEgNjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZlZTBjYyIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjcgNjdoMTI2IiBzdHJva2U9IiM2ZWUwY2MiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHRleHQgeD0iOTAiIHk9IjExMiIgZm9udC1zaXplPSI1NyIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TUk08L3RleHQ+PHRleHQgeD0iOTAiIHk9IjEzNyIgZm9udC1zaXplPSIxMiIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjYTdlNmQ5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+UkVOVCBDQVIgTUVEQU48L3RleHQ+PC9zdmc+","assets/medan-logo.png":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIj48cmVjdCB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgcng9IjI4IiBmaWxsPSIjMTAyODNhIi8+PHBhdGggZD0iTTI2IDY5IDU1IDM5IDExNiAzOSAxNTEgNjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZlZTBjYyIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjcgNjdoMTI2IiBzdHJva2U9IiM2ZWUwY2MiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHRleHQgeD0iOTAiIHk9IjExMiIgZm9udC1zaXplPSI1NyIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TUk08L3RleHQ+PHRleHQgeD0iOTAiIHk9IjEzNyIgZm9udC1zaXplPSIxMiIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjYTdlNmQ5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+UkVOVCBDQVIgTUVEQU48L3RleHQ+PC9zdmc+","assets/semarang-logo.png":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIj48cmVjdCB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgcng9IjI4IiBmaWxsPSIjMTAyODNhIi8+PHBhdGggZD0iTTI2IDY5IDU1IDM5IDExNiAzOSAxNTEgNjkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZlZTBjYyIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMjcgNjdoMTI2IiBzdHJva2U9IiM2ZWUwY2MiIHN0cm9rZS13aWR0aD0iNiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHRleHQgeD0iOTAiIHk9IjExMiIgZm9udC1zaXplPSI1NyIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TUk08L3RleHQ+PHRleHQgeD0iOTAiIHk9IjEzNyIgZm9udC1zaXplPSIxMiIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjYTdlNmQ5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+UkVOVCBDQVIgTUVEQU48L3RleHQ+PC9zdmc+"};
  const localArt = value => LOCAL_ART[String(value||"").replace(/^\/+/, "")] || value;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { financeDate: "", tripMonth: "current", financeMonth: "current", page: "dashboard", data: { trips: [], invoices: [], cash: [], capital: [], settings: {} }, username: "Admin", modal: null, tripQuery: "", tripStatus: "all", invoiceQuery: "", cashQuery: "" };
  const pageMeta = {
    rtr: ["BILLING / VENDOR RECONCILIATION", "Invoice RTR", "Rekap tagihan vendor per daerah dan bulan berdasarkan tanggal mulai sewa."],
    fleet: ["FLEET / BILLING CONTROL", "Armada & Cicilan", "Kelola armada milik sendiri, tagihan dan pengingat jatuh tempo."],
    dashboard: ["DASHBOARD OPERASIONAL", "Dashboard", "Pantau semua aktivitas rental mobil dalam satu sistem."],
    trips: ["FLEET / TRIP TRACKING", "Mobil Jalan", "Pantau dan kelola kendaraan yang sedang beroperasi."],
    finish: ["FLEET / COMPLETED TRIPS", "Mobil Finish", "Lihat perjalanan yang telah selesai."],
    invoices: ["BILLING / CUSTOMER ADMINISTRATION", "Invoice", "Buat, perbarui, dan cetak invoice dengan nomor otomatis."],
    cashIn: ["FINANCE / CASH IN", "Kas Masuk", "Pantau seluruh transaksi kas masuk."],
    cashOut: ["FINANCE / CASH OUT", "Kas Keluar", "Pantau seluruh transaksi kas keluar."],
    cash: ["FINANCE / CASH FLOW CONTROL", "Kas Masuk / Keluar", "Semua pergerakan kas tercatat jelas dan mudah ditelusuri."],
    finance: ["FINANCE / EQUITY & DAILY PROFIT", "Keuangan & Modal", "Pantau modal perusahaan, laba harian dan biaya usaha tanpa menghitung transaksi dua kali."],
    reports: ["REPORTS / BUSINESS OVERVIEW", "Laporan", "Ringkasan operasional, tagihan, dan arus kas."],
    master: ["MASTER DATA / FLEET DIRECTORY", "Master Data", "Ringkasan pelanggan, kendaraan, driver, dan kota dari data perjalanan."],
    settings: ["WORKSPACE / PREFERENCES", "Pengaturan", "Kelola identitas usaha, detail invoice, dan keamanan akun."]
  };
  const rupiah = value => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(value) || 0);
  const formatMoney = value => {
    const digits = String(value ?? "").replace(/\D/g, "");
    return digits ? Number(digits).toLocaleString("id-ID") : "";
  };
  const parseMoney = value => {
    const digits = String(value ?? "").replace(/\D/g, "");
    return Number(digits) || 0;
  };
  function formatMoneyInput(input) {
    const previousValue = input.value;
    const previousCaret = input.selectionStart ?? previousValue.length;
    const digitsBeforeCaret = previousValue.slice(0, previousCaret).replace(/\D/g, "").length;
    const digits = previousValue.replace(/\D/g, "");
    const formatted = digits ? Number(digits).toLocaleString("id-ID") : "";
    input.value = formatted;

    let nextCaret = 0;
    let digitCount = 0;
    while (nextCaret < formatted.length && digitCount < digitsBeforeCaret) {
      if (/\d/.test(formatted[nextCaret])) digitCount += 1;
      nextCaret += 1;
    }
    if (digitsBeforeCaret === 0) nextCaret = 0;
    try { input.setSelectionRange(nextCaret, nextCaret); } catch {}
  }
  const shortRp = value => {
    const n = Number(value) || 0;
    if (Math.abs(n) >= 1e9) return "Rp" + (n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " M";
    if (Math.abs(n) >= 1e6) return "Rp" + (n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
    return rupiah(n);
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const formatDate = value => {
    if (!value) return "—";
    const d = new Date(String(value).length === 10 ? value + "T12:00:00" : value);
    return Number.isNaN(d.getTime()) ? esc(value) : new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(d);
  };
  const formatDateTime = value => {
    if (!value) return "—";
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? "—" : new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(d);
  };
  const byId = (list, id) => list.find(item => item.id === id);
  const calcTripFinance = trip => WRFinance.trip(trip);
  const businessReport = (date = today()) => WRFinance.report(state.data, date);
  const monthKey = (offset = 0) => {
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  };
  const selectedMonthKey = value => monthKey(value === "previous" ? -1 : 0);
  const monthLabel = key => {
    const [year, month] = key.split("-").map(Number);
    return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
  };
  const monthTrips = () => state.data.trips.filter(t => (t.date || "").slice(0, 7) === monthKey());
  const sum = (items, key) => items.reduce((total, item) => total + (Number(item[key]) || 0), 0);
  const statusClass = value => ({ "Jalan": "status-jalan", "Finish": "status-finish", "Lunas": "status-lunas", "DP": "status-dp", "Belum Bayar": "status-belum-bayar" }[value] || "status-jalan");
  const statusPill = value => `<span class="status-pill ${statusClass(value)}">${esc(value || "—")}</span>`;
  const api = (url, options={}) => window.SRMDB.api(url, options);
  const post = (url, data) => api(url, { method: "POST", body: JSON.stringify(data) });
  const put = (url, data) => api(url, { method: "PUT", body: JSON.stringify(data) });
  const del = url => api(url, { method: "DELETE" });

  function showLogin(message = "") {
    setMobileMenu(false);
    $("#appShell").classList.add("hidden");
    $("#loginScreen").classList.remove("hidden");
    $("#loginError").textContent = message;
    $("#loginForm").reset();
    state.modal = null;
    $("#modalRoot").innerHTML = "";
    setTimeout(() => $('[name="username"]', $("#loginForm"))?.focus(), 80);
  }
  function showApp(username) {
    state.username = username || "Admin";
    $("#sidebarUsername").textContent = state.username;
    $("#loginScreen").classList.add("hidden");
    $("#appShell").classList.remove("hidden");
    $("#todayLabel").textContent = new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "2-digit", month: "short" }).format(new Date());
    render();
  }
  async function loadData() {
    state.data = await api("/api/data");
    state.data.rtrManual ||= []; state.data.fleet ||= []; state.data.bills ||= []; state.data.trips ||= []; state.data.invoices ||= []; state.data.cash ||= []; state.data.capital ||= []; state.data.settings ||= {};
  }
  function toast(title, message = "", type = "success") {
    const root = $("#toastRoot");
    const item = document.createElement("div");
    item.className = `toast ${type === "error" ? "error" : ""}`;
    item.innerHTML = `<span class="toast-mark">${type === "error" ? "!" : "✓"}</span><div><strong>${esc(title)}</strong><small>${esc(message)}</small></div><button class="toast-close" aria-label="Tutup">×</button>`;
    root.append(item);
    $(".toast-close", item).addEventListener("click", () => item.remove());
    setTimeout(() => item.remove(), 4500);
  }
  function modal({ title, subtitle = "SRM OPERATIONS", body, submitText = "", onSubmit = null, wide = false, footerNote = "" }) {
    state.modal = { onSubmit };
    const isForm = typeof onSubmit === "function";
    $("#modalRoot").innerHTML = `<div class="modal-backdrop" data-close-modal="backdrop"><section class="modal-card ${wide ? "modal-wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><div><div class="eyebrow">${esc(subtitle)}</div><h2>${esc(title)}</h2></div><button class="modal-close" type="button" data-close-modal="yes" aria-label="Tutup">×</button></div>
      ${isForm ? `<form id="modalForm"><div class="modal-body">${body}</div><div class="modal-footer"><small>${esc(footerNote || "Pastikan data yang dimasukkan sudah benar.")}</small><div class="modal-footer-actions"><button type="button" class="btn btn-soft" data-close-modal="yes">Batal</button><button type="submit" class="btn btn-primary">${esc(submitText || "Simpan perubahan")} <span>↗</span></button></div></div></form>` : `<div class="modal-body">${body}</div><div class="modal-footer no-print"><small>${esc(footerNote)}</small><div class="modal-footer-actions"><button type="button" class="btn btn-soft" data-close-modal="yes">Tutup</button></div></div>`}
    </section></div>`;
    $("#modalRoot").querySelector(".modal-backdrop").addEventListener("click", event => {
      if (event.target.dataset.closeModal === "backdrop") closeModal();
    });
    $$("[data-close-modal='yes']", $("#modalRoot")).forEach(button => button.addEventListener("click", closeModal));
    if (isForm) {
      $("#modalForm").addEventListener("input", event => {
        const input = event.target.closest("[data-money-input]");
        if (input) formatMoneyInput(input);
      });
      $("#modalForm").addEventListener("submit", async event => {
        event.preventDefault();
        const submit = $('button[type="submit"]', event.currentTarget);
        submit.disabled = true;
        try { await onSubmit(event.currentTarget); }
        catch (error) { toast("Belum berhasil disimpan", error.message, "error"); submit.disabled = false; }
      });
    }
    $("#modalRoot").querySelector(".modal-close")?.focus();
  }
  function closeModal() { $("#modalRoot").innerHTML = ""; state.modal = null; }
  function actionButtons(page) {
    if (page === "rtr") return `<button class="btn btn-primary" data-action="rtr-new">＋ Tambah invoice RTR</button>`;
    if (page === "fleet") return `<button class="btn btn-soft" data-action="fleet-new">＋ Armada</button><button class="btn btn-primary" data-action="bill-new">＋ Tagihan</button>`;
    if (page === "dashboard") return "";
    if (page === "trips" || page === "finish") return `<button class="btn btn-soft" data-action="export-trips">↓ PDF perjalanan</button><button class="btn btn-primary" data-action="new-trip">＋ Catat mobil jalan</button>`;
    if (page === "invoices") return `<button class="btn btn-soft" data-action="export-invoices">↓ PDF invoice</button><button class="btn btn-primary" data-action="new-invoice">＋ Buat invoice</button>`;
    if (["cash", "cashIn", "cashOut"].includes(page)) return `<button class="btn btn-soft" data-action="export-cash">↓ PDF kas</button><button class="btn btn-primary" data-action="new-cash" data-type="${page === "cashOut" ? "expense" : "income"}">＋ Catat kas</button>`;
    if (page === "finance") return `<button class="btn btn-soft" data-action="export-finance">↓ PDF keuangan</button><button class="btn btn-soft" data-action="new-capital" data-type="contribution">＋ Setor modal</button><button class="btn btn-primary" data-action="new-cash" data-type="expense">＋ Pengeluaran</button>`;
    if (page === "reports") return `<button class="btn btn-primary" data-action="export-all">↓ PDF laporan bulan ini</button>`;
    return "";
  }
  function navigate(page) {
    state.page = page;
    if (page === "trips") state.tripStatus = "Jalan";
    if (page === "finish") state.tripStatus = "Finish";
    render();
  }
  function render() {
    const meta = pageMeta[state.page] || pageMeta.dashboard;
    const breadcrumbCurrent = $("#breadcrumbCurrent");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = meta[1];
    $("#pageEyebrow").textContent = meta[0];
    $("#pageTitle").textContent = meta[1];
    $("#pageSubtitle").textContent = meta[2];
    $("#topActions").innerHTML = actionButtons(state.page);
    $(".page-heading").classList.toggle("hidden", state.page === "dashboard");
    $(".page-footer").classList.toggle("hidden", state.page === "dashboard");
    $$(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === state.page));
    const renderers = {
      dashboard: renderDashboard,
      fleet: renderFleet,
      rtr: renderRTR,
      trips: renderTrips,
      finish: renderTrips,
      invoices: renderInvoices,
      cashIn: () => renderCash("income"),
      cashOut: () => renderCash("expense"),
      cash: () => renderCash(),
      finance: renderFinance,
      reports: renderReports,
      master: renderMaster,
      settings: renderSettings
    };
    let pageHtml = "";
    try {
      pageHtml = (renderers[state.page] || renderDashboard)();
    } catch (error) {
      console.error(`Gagal merender halaman ${state.page}:`, error);
      pageHtml = `<section class="panel" role="alert" style="padding:24px;border:1px solid #f0caca;background:#fff8f8;color:#8b2f2f;border-radius:14px"><strong>Halaman belum berhasil dimuat.</strong><p style="margin:8px 0 0">${esc(error?.message || "Terjadi kesalahan saat menampilkan halaman.")}</p><small>Buka Console browser untuk melihat detail, lalu kirimkan pesannya jika masalah berlanjut.</small></section>`;
    }
    $("#pageContent").innerHTML = pageHtml;
    setMobileMenu(false);
  }
  function statCard(label, value, icon, foot, tint, accent) {
    return `<article class="stat-card" style="--tint:${tint};--accent:${accent}"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
  }
  function renderDashboard() {
    const trips = state.data.trips;
    const month = monthTrips();
    const active = trips.filter(t => t.status !== "Finish");
    const finished = month.filter(t => t.status === "Finish");
    const customerIncome = sum(month, "customerCost");
    const rentCost = sum(month, "rentCost");
    const profit = customerIncome - rentCost;
    const depositsHeld = month.reduce((total, t) => total + calcTripFinance(t).securityDeposit, 0);
    const customerOutstanding = month.reduce((total, t) => total + calcTripFinance(t).rentBalance, 0);
    const received = month.reduce((total, t) => total + calcTripFinance(t).totalCashReceived, 0);
    const todayKey = today();
    const todayCash = state.data.cash.filter(c => c.date === todayKey);
    const incomeToday = sum(todayCash.filter(c => c.type === "income"), "amount");
    const expenseToday = sum(todayCash.filter(c => c.type === "expense"), "amount");
    const allIncome = sum(state.data.cash.filter(c => c.type === "income"), "amount");
    const allExpense = sum(state.data.cash.filter(c => c.type === "expense"), "amount");
    const balance = businessReport().cashBalance;
    const financeToday = businessReport();
    const finishedRows = [...trips].filter(t => t.status === "Finish").sort((a,b) => String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date))).slice(0, 3);
    const activeRows = [...active].sort((a,b) => String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date))).slice(0, 5);
    const monthInvoices = state.data.invoices.filter(i => String(i.date || "").slice(0,7) === todayKey.slice(0,7));
    const paidInvoices = monthInvoices.filter(i => i.status === "Lunas" || Number(i.paid) >= Number(i.total));
    const unpaidInvoices = monthInvoices.filter(i => i.status !== "Lunas" && Number(i.paid) < Number(i.total));
    const totalInvoiceValue = sum(monthInvoices, "total");
    const dateLabel = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }).format(new Date());
    const timeLabel = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
    const percentPaid = monthInvoices.length ? Math.round(paidInvoices.length / monthInvoices.length * 100) : 0;
    return `<div class="dashboard-page">
      <div class="dashboard-welcome-row">
        <div class="dashboard-welcome-copy"><div class="eyebrow">DASHBOARD OPERASIONAL</div><h1>Selamat datang, ${esc(state.username)} 👋</h1><p>Pantau semua aktivitas rental mobil dalam satu sistem.</p></div>
        <div class="dashboard-date-card"><span class="dashboard-calendar">▦</span><div class="dashboard-date-copy"><strong>${esc(dateLabel)}</strong><small>${esc(timeLabel)}</small></div><span class="dashboard-live"><i></i> Demo lokal</span></div>
      </div>
      <div class="target-stat-grid">
        <article class="target-stat-card stat-green"><div class="target-stat-icon">🚘</div><div class="target-stat-copy"><small>Mobil Jalan</small><strong>${active.length}</strong><span>Sedang beroperasi</span></div><div class="target-spark spark-green"><svg viewBox="0 0 100 35" aria-hidden="true"><path d="M2 29 C16 29 17 14 30 19 S47 31 60 22 S76 2 98 10"/></svg></div></article>
        <article class="target-stat-card stat-blue"><div class="target-stat-icon">✓</div><div class="target-stat-copy"><small>Mobil Finish</small><strong>${finished.length}</strong><span>Selesai bulan ini</span></div><div class="target-spark spark-blue"><svg viewBox="0 0 100 35" aria-hidden="true"><path d="M2 28 C17 31 19 9 32 18 S49 29 62 20 S78 0 98 8"/></svg></div></article>
        <article class="target-stat-card stat-orange"><div class="target-stat-icon">♟</div><div class="target-stat-copy"><small>Pendapatan Customer</small><strong>${rupiah(customerIncome)}</strong><span>Total bulan ini</span></div><div class="target-spark spark-orange"><svg viewBox="0 0 100 35" aria-hidden="true"><path d="M2 29 C16 29 17 14 30 19 S47 31 60 22 S76 2 98 10"/></svg></div></article>
        <article class="target-stat-card stat-purple"><div class="target-stat-icon">▥</div><div class="target-stat-copy"><small>Keuntungan Rekap</small><strong>${rupiah(profit)}</strong><span>Margin sebelum biaya lain · Jaminan ${rupiah(depositsHeld)} · Sisa ${rupiah(customerOutstanding)} · Diterima ${rupiah(received)}</span></div><div class="target-spark spark-purple"><svg viewBox="0 0 100 35" aria-hidden="true"><path d="M2 29 C16 29 17 14 30 19 S47 31 60 22 S76 2 98 10"/></svg></div></article>
      </div>
      <section class="finance-dashboard-strip">
        <div><small>Keuntungan estimasi hari ini</small><strong class="${financeToday.dailyProfit < 0 ? 'negative-money' : 'positive-money'}">${rupiah(financeToday.dailyProfit)}</strong><span>Margin perjalanan − biaya operasional</span></div>
        <div><small>Pengeluaran harian (kas)</small><strong>${rupiah(financeToday.dailyCashOut)}</strong><span>Semua uang yang keluar hari ini</span></div>
        <div><small>Modal bersih perusahaan</small><strong>${rupiah(financeToday.capitalNet)}</strong><span>Setoran modal dikurangi penarikan</span></div>
        <button class="btn btn-primary" data-page-link="finance">Buka Keuangan & Modal ↗</button>
      </section>
      <div class="dashboard-main-grid">
        <section class="target-panel target-trip-panel"><header class="target-panel-head"><div class="target-panel-heading"><span class="target-panel-icon">🚘</span><div><strong>Mobil Jalan</strong><small>Daftar mobil yang sedang beroperasi</small></div></div><button class="target-button target-button-teal" data-action="new-trip">＋ <span>Catat Mobil Jalan</span></button></header>
          <div class="target-table-wrap"><table class="target-table"><thead><tr><th>No</th><th>Tanggal</th><th>Pelanggan</th><th>Plat Nomor</th><th>Kota</th><th>Layanan</th><th>Driver</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${activeRows.length ? activeRows.map((t,i) => `<tr><td>${i+1}</td><td>${formatDate(t.date)}</td><td>${esc(t.customer)}</td><td>${esc(t.plate || "—")}</td><td>${esc(t.city || "—")}</td><td>${esc(t.service || "—")}</td><td>${esc(t.driver || "—")}</td><td>${statusPill(t.status)}</td><td><button class="target-row-action" title="Edit perjalanan" data-action="edit-trip" data-id="${esc(t.id)}">···</button></td></tr>`).join("") : `<tr><td colspan="9" class="target-empty">Belum ada mobil yang sedang jalan. Klik “Catat Mobil Jalan” untuk menambahkan perjalanan.</td></tr>`}</tbody></table></div>
          <div class="target-panel-bottom"><button class="target-text-link" data-page-link="trips">Lihat semua mobil jalan →</button></div>
        </section>
        <section class="target-quick-actions"><header><span>⚡</span><strong>Aksi Cepat</strong></header><button class="quick-action quick-teal" data-action="new-trip"><span>＋</span> Catat Mobil Jalan <b>→</b></button><button class="quick-action quick-blue" data-page-link="trips"><span>✓</span> Tandai Mobil Finish <b>→</b></button><button class="quick-action quick-orange" data-action="new-invoice"><span>▤</span> Buat Invoice <b>→</b></button><button class="quick-action quick-purple" data-action="new-cash" data-type="income"><span>▣</span> Catat Kas <b>→</b></button></section>
      </div>
      <div class="dashboard-lower-grid">
        <section class="target-panel"><header class="target-panel-head"><div class="target-panel-heading"><span class="target-panel-icon">✓</span><div><strong>Mobil Finish</strong><small>Perjalanan yang sudah selesai</small></div></div><button class="target-text-link target-light-link" data-page-link="finish">Lihat Semua →</button></header><div class="target-table-wrap"><table class="target-table"><thead><tr><th>Tanggal</th><th>Pelanggan</th><th>Plat Nomor</th><th>Status</th></tr></thead><tbody>${finishedRows.length ? finishedRows.map(t => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.customer)}</td><td>${esc(t.plate || "—")}</td><td>${statusPill(t.status)}</td></tr>`).join("") : `<tr><td colspan="4" class="target-empty">Belum ada perjalanan finish.</td></tr>`}</tbody></table></div></section>
        <section class="target-panel"><header class="target-panel-head"><div class="target-panel-heading"><span class="target-panel-icon">▣</span><div><strong>Kas Hari Ini</strong><small>Ringkasan transaksi kas</small></div></div><button class="target-text-link target-light-link" data-page-link="cashIn">Lihat Detail →</button></header><div class="target-cash-content"><div class="target-cash-box cash-income"><span>↓</span><div><small>Kas Masuk</small><strong>${rupiah(incomeToday)}</strong><em>${todayCash.filter(c => c.type === "income").length} transaksi</em></div></div><div class="target-cash-box cash-expense"><span>↑</span><div><small>Kas Keluar</small><strong>${rupiah(expenseToday)}</strong><em>${todayCash.filter(c => c.type === "expense").length} transaksi</em></div></div><div class="target-balance-box"><span>▣</span><div><small>Saldo Kas Saat Ini</small><strong>${rupiah(balance)}</strong></div><b>${balance >= 0 ? "↗" : "↘"}</b></div></div></section>
        <section class="target-panel"><header class="target-panel-head"><div class="target-panel-heading"><span class="target-panel-icon">▤</span><div><strong>Invoice</strong><small>Tagihan dan pembayaran</small></div></div><button class="target-text-link target-light-link" data-page-link="invoices">Lihat Semua →</button></header><div class="target-invoice-grid"><div class="target-invoice-box inv-blue"><small>Total Invoice</small><strong>${monthInvoices.length}</strong><em>Bulan ini</em></div><div class="target-invoice-box inv-green"><small>Sudah Dibayar</small><strong>${paidInvoices.length}</strong><em>${percentPaid}%</em></div><div class="target-invoice-box inv-red"><small>Belum Dibayar</small><strong>${unpaidInvoices.length}</strong><em>${monthInvoices.length ? Math.round(unpaidInvoices.length/monthInvoices.length*100) : 0}%</em></div><div class="target-invoice-box inv-blue"><small>Nilai Invoice</small><strong>${rupiah(totalInvoiceValue)}</strong><em>Total bulan ini</em></div></div></section>
      </div>
    </div>`;
  }
  function emptyMini(message) { return `<div class="empty-state"><div class="empty-illustration">↗</div><strong>Belum ada data</strong><p>${esc(message)}</p><button class="btn btn-primary btn-sm" data-action="new-trip">＋ Catat perjalanan</button></div>`; }
  function renderTrips() {
    const period = selectedMonthKey(state.tripMonth);
    const monthData = state.data.trips.filter(t => String(t.date || "").slice(0, 7) === period);
    const effectiveStatus = state.page === "finish" ? "Finish" : state.tripStatus;
    const trips = [...monthData].filter(t => {
      const query = state.tripQuery.toLowerCase();
      const matches = !query || [t.customer, t.city, t.vehicle, t.plate, t.driver, t.phone, t.rtrVendor, t.rtrRegion].join(" ").toLowerCase().includes(query);
      return matches && (effectiveStatus === "all" || t.status === effectiveStatus);
    }).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const all = monthData;
    return `<div class="page-stat-strip"><div class="strip-card"><small>Total perjalanan · ${esc(monthLabel(period))}</small><strong>${all.length}</strong></div><div class="strip-card"><small>Mobil sedang jalan</small><strong>${all.filter(t => t.status === "Jalan").length}</strong></div><div class="strip-card"><small>Sudah finish</small><strong>${all.filter(t => t.status === "Finish").length}</strong></div></div>
      <div class="toolbar"><div class="search-box"><span>⌕</span><input id="tripSearch" value="${esc(state.tripQuery)}" placeholder="Cari pelanggan, plat, kota, driver…"></div><select id="tripMonthFilter" class="filter-control"><option value="current" ${state.tripMonth === "current" ? "selected" : ""}>Bulan ini · ${esc(monthLabel(monthKey()))}</option><option value="previous" ${state.tripMonth === "previous" ? "selected" : ""}>Bulan lalu · ${esc(monthLabel(monthKey(-1)))}</option></select>${state.page === "finish" ? `<span class="filter-control" style="display:flex;align-items:center">Status: Finish</span>` : `<select id="tripStatusFilter" class="filter-control"><option value="all" ${state.tripStatus === "all" ? "selected" : ""}>Semua status</option><option value="Jalan" ${state.tripStatus === "Jalan" ? "selected" : ""}>Mobil jalan</option><option value="Finish" ${state.tripStatus === "Finish" ? "selected" : ""}>Finish</option></select>`}</div>
      <div class="table-panel"><div class="table-scroll"><table><thead><tr><th>Pelanggan / tanggal</th><th>Kendaraan</th><th>Kota / layanan</th><th>Status</th><th>Biaya customer</th><th>Aksi</th></tr></thead><tbody>${trips.length ? trips.map(t => `<tr><td><span class="cell-primary">${esc(t.customer)}</span><span class="cell-secondary">${formatDate(t.date)} – ${formatDate(t.endDate || t.date)}${t.calendarSyncedAt ? " · 📅 Tersinkron" : ""}${t.phone ? " · " + esc(t.phone) : ""}</span></td><td><span class="cell-primary">${esc(t.vehicle)}</span><span class="cell-secondary">${esc(t.plate)}${t.driver ? " · " + esc(t.driver) : ""}</span></td><td><span class="cell-primary">${esc(t.city)}</span><span class="cell-secondary">${esc(t.service || "—")}</span></td><td>${statusPill(t.status)}</td><td><span class="money">${rupiah(t.customerCost)}</span><span class="cell-secondary">RTR ${rupiah(t.rentCost)} · Margin ${rupiah(calcTripFinance(t).margin)}</span>${Number(t.rentCost)>0?`<span class="cell-secondary">Vendor: ${esc(t.rtrVendor||"Belum diisi")} · ${esc(t.rtrRegion||t.city||"—")}</span>`:""}<span class="cell-secondary">DP sewa ${rupiah(calcTripFinance(t).downPayment)} · Jaminan ${rupiah(calcTripFinance(t).securityDeposit)} · Sisa sewa ${rupiah(calcTripFinance(t).rentBalance)}</span></td><td><div class="row-actions"><button class="icon-btn" title="Edit" data-action="edit-trip" data-id="${esc(t.id)}">✎</button>${t.status !== "Finish" ? `<button class="icon-btn" title="Tandai finish" data-action="finish-trip" data-id="${esc(t.id)}">✓</button>` : ""}<button class="icon-btn" title="Buka Google Calendar" data-action="calendar-trip" data-id="${esc(t.id)}">▦</button><button class="icon-btn" title="Buat invoice" data-action="invoice-from-trip" data-id="${esc(t.id)}">▤</button><button class="icon-btn danger" title="Hapus" data-action="delete-trip" data-id="${esc(t.id)}">×</button></div></td></tr>`).join("") : `<tr><td colspan="6">${emptyTable("Tidak ada perjalanan yang cocok.", "Ubah pencarian atau catat perjalanan baru.")}</td></tr>`}</tbody></table></div></div>`;
  }
  const rtrNorm = v => String(v || "").trim().replace(/\s+/g," ").toLocaleLowerCase("id-ID");
  const rtrRegion = t => String(t.rtrRegion || t.city || "Belum diisi").trim();
  const rtrVendor = t => String(t.rtrVendor || "").trim();
  const rtrPaid = t => Math.min(Number(t.rentCost)||0,Math.max(0,Number(t.rtrPaid)||0));
  function rtrGroups() {
    const month = state.rtrMonth || monthKey();
    const rows = [...state.data.trips, ...(state.data.rtrManual||[]).map(t=>({...t,manual:true,status:"Manual"}))].filter(t => Number(t.rentCost)>0 && String(t.date||"").slice(0,7)===month);
    const groups = new Map();
    for(const t of rows) {
      const vendor=rtrVendor(t), region=rtrRegion(t);
      const key=JSON.stringify([rtrNorm(vendor),rtrNorm(region)]);
      if(!groups.has(key)) groups.set(key,{key,vendor,region,rows:[]});
      groups.get(key).rows.push(t);
    }
    return [...groups.values()].sort((a,b)=>a.vendor.localeCompare(b.vendor)||a.region.localeCompare(b.region));
  }
  function rtrTotals(rows){const total=sum(rows,"rentCost"), paid=rows.reduce((n,t)=>n+rtrPaid(t),0);return {total,paid,balance:total-paid};}
  function rtrVisible(){return rtrGroups().filter(g=>(!state.rtrVendorFilter||rtrNorm(g.vendor)===state.rtrVendorFilter)&&(!state.rtrRegionFilter||rtrNorm(g.region)===state.rtrRegionFilter));}
  function renderRTR(){
    const groups=rtrGroups(), visible=rtrVisible(), rows=visible.flatMap(g=>g.rows), totals=rtrTotals(rows);
    const options=(values,selected)=>[...new Map(values.filter(Boolean).map(v=>[rtrNorm(v),v])).entries()].sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>`<option value="${esc(k)}" ${selected===k?"selected":""}>${esc(v)}</option>`).join("");
    return `<div class="page-stat-strip"><div class="strip-card"><small>Total biaya RTR</small><strong>${rupiah(totals.total)}</strong></div><div class="strip-card"><small>Sudah dibayar</small><strong>${rupiah(totals.paid)}</strong></div><div class="strip-card"><small>Sisa tagihan vendor</small><strong>${rupiah(totals.balance)}</strong></div></div>
    <div class="toolbar"><input class="filter-control" type="month" id="rtrMonth" aria-label="Periode RTR" value="${esc(state.rtrMonth||monthKey())}"><select class="filter-control" id="rtrRegionFilter" aria-label="Daerah vendor"><option value="">Semua daerah</option>${options(groups.map(g=>g.region),state.rtrRegionFilter)}</select><select class="filter-control" id="rtrVendorFilter" aria-label="Vendor RTR"><option value="">Semua vendor</option>${options(groups.map(g=>g.vendor),state.rtrVendorFilter)}</select><button class="btn btn-soft" data-action="rtr-export">↓ PDF rekap</button></div>
    <p class="rtr-note">Periode memakai tanggal mulai sewa, termasuk perjalanan Jalan dan Finish. Invoice manual hanya untuk tagihan yang belum tercatat pada perjalanan. Tidak mengubah kas, profit, atau kalender. Jangan masukkan tagihan yang sudah tercatat.</p>
    ${visible.length?visible.map(g=>{const f=rtrTotals(g.rows);return `<section class="panel rtr-panel"><div class="panel-head"><div><div class="panel-title">${esc(g.vendor||"Vendor belum diisi")}</div><div class="panel-subtitle">${esc(g.region)} · ${g.rows.length} item · Sisa ${rupiah(f.balance)}</div></div><button class="btn btn-primary" data-action="rtr-preview" data-id="${esc(g.key)}" ${g.vendor?"":"disabled"}>Invoice RTR / PDF</button></div><div class="table-scroll"><table><thead><tr><th>Periode sewa</th><th>Kendaraan</th><th>Status</th><th>Biaya RTR</th><th>Dibayar</th><th>Sisa</th><th>Aksi</th></tr></thead><tbody>${g.rows.map(t=>`<tr><td>${formatDate(t.date)} – ${formatDate(t.endDate||t.date)}</td><td>${esc(t.vehicle)}<span class="cell-secondary">${esc(t.plate)}</span></td><td>${statusPill(t.status)}</td><td>${rupiah(t.rentCost)}</td><td>${rupiah(rtrPaid(t))}<span class="cell-secondary">${esc(t.rtrReference||"")}</span></td><td>${rupiah(Number(t.rentCost)-rtrPaid(t))}</td><td><button class="btn btn-soft" data-action="${t.manual?"rtr-edit":"edit-trip"}" data-id="${esc(t.id)}">Edit</button>${t.manual?`<button class="btn btn-soft" data-action="rtr-delete" data-id="${esc(t.id)}">Hapus</button>`:""}</td></tr>`).join("")}</tbody></table></div></section>`;}).join(""):`<section class="panel"><p class="rtr-note">Tidak ada biaya RTR pada periode/filter ini.</p></section>`}`;
  }
  function manualRTR(rec=null){
    const r=rec||{}, date=r.date||(state.rtrMonth||monthKey())+'-01';
    modal({title:rec?'Edit invoice RTR manual':'Tambah invoice RTR manual',subtitle:'VENDOR / TAGIHAN HISTORIS',wide:true,submitText:'Simpan invoice',body:`<div class="form-grid">
      ${field('rtrVendor','Nama vendor *',r.rtrVendor||'','text',{required:true,attrs:'maxlength="120"'})}
      ${field('rtrRegion','Daerah vendor *',r.rtrRegion||'','text',{required:true,attrs:'maxlength="120"'})}
      ${field('date','Tanggal mulai / periode *',date,'date',{required:true})}
      ${field('endDate','Tanggal selesai *',r.endDate||date,'date',{required:true})}
      ${field('vehicle','Kendaraan / uraian tagihan *',r.vehicle||'','text',{required:true,attrs:'maxlength="150"'})}
      ${field('plate','Nomor polisi',r.plate||'','text',{attrs:'maxlength="30"'})}
      ${field('rentCost','Total tagihan RTR (Rp) *',r.rentCost||'','text',{required:true,currency:true})}
      ${field('rtrPaid','Sudah dibayar (Rp)',r.rtrPaid||0,'text',{currency:true})}
      ${field('rtrReference','Nomor invoice / bukti vendor *',r.rtrReference||'','text',{required:true,full:true,attrs:'maxlength="150"'})}
      <div class="field full"><small>Hanya untuk tagihan yang belum ada di perjalanan. Tidak membuat transaksi kas, margin atau jadwal kalender. Jika tagihan sudah tercatat, edit perjalanan tersebut.</small></div>
      </div>`,onSubmit:async form=>{const d=Object.fromEntries(new FormData(form));d.rentCost=parseMoney(d.rentCost);d.rtrPaid=parseMoney(d.rtrPaid);if(!d.rentCost||d.rtrPaid>d.rentCost||d.endDate<d.date)throw Error('Periksa nominal dan tanggal tagihan.');if(rec)await put(`/api/rtrManual/${rec.id}`,d);else await post('/api/rtrManual',d);state.rtrMonth=d.date.slice(0,7);state.rtrVendorFilter='';state.rtrRegionFilter='';closeModal();await loadData();render();toast('Invoice RTR manual tersimpan');}});
  }
  function rtrDocument(g){
    const f=rtrTotals(g.rows), period=state.rtrMonth||monthKey();
    const ref=`RTR / ${period} / ${g.vendor} / ${g.region}`;
    const html=`<article class="invoice-document rtr-document"><header><img src="${localArt("assets/wrs-logo.png")}" alt="SRM" width="64" height="64"><h2>INVOICE RTR / REKAP TAGIHAN MITRA</h2><p>SRM Operations</p></header><p><b>Referensi:</b> ${esc(ref)}<br><b>Vendor:</b> ${esc(g.vendor)}<br><b>Daerah:</b> ${esc(g.region)}<br><b>Periode mulai sewa:</b> ${esc(monthLabel(period))}<br><b>Tanggal dibuat:</b> ${formatDate(today())}</p><table class="invoice-document-table"><thead><tr><th>No.</th><th>Periode sewa</th><th>Kendaraan / plat</th><th>Status</th><th>Biaya RTR</th><th>Dibayar</th><th>Sisa</th></tr></thead><tbody>${g.rows.map((t,i)=>`<tr><td>${i+1}</td><td>${formatDate(t.date)} – ${formatDate(t.endDate||t.date)}</td><td>${esc(t.vehicle)}<br>${esc(t.plate)}<br>${esc(t.rtrReference||"")}</td><td>${esc(t.status)}</td><td>${rupiah(t.rentCost)}</td><td>${rupiah(rtrPaid(t))}</td><td>${rupiah(Number(t.rentCost)-rtrPaid(t))}</td></tr>`).join("")}</tbody></table><div class="rtr-document-total"><p>Total tagihan: <b>${rupiah(f.total)}</b></p><p>Sudah dibayar: <b>${rupiah(f.paid)}</b></p><p>Sisa tagihan: <b>${rupiah(f.balance)}</b></p></div><p>Rekap internal untuk pencocokan tagihan vendor. Bukan bukti transfer atau faktur pajak. Cocokkan dengan invoice vendor dan bukti pembayaran.</p><div class="rtr-signatures"><div>Disiapkan oleh WR<br><br><br>________________</div><div>Dikonfirmasi vendor<br><br><br>________________</div></div></article>`;
    return {ref,html};
  }
  function previewRTR(g){if(!g?.vendor)return;const {ref,html}=rtrDocument(g);modal({title:"Invoice RTR",subtitle:"REKAP TAGIHAN VENDOR",body:html,wide:true,footerNote:"Rekap mengikuti data perjalanan dan tagihan manual terkini. Simpan PDF untuk arsip tetap."});const foot=$("#modalRoot .modal-footer-actions");foot.insertAdjacentHTML("afterbegin",'<button class="btn btn-primary" id="printRTR" type="button">Cetak / PDF</button>');$("#printRTR").addEventListener("click",()=>printInvoiceDocument({number:ref},html));}
  function renderInvoices() {
    const query = state.invoiceQuery.toLowerCase();
    const invoices = [...state.data.invoices].filter(i => !query || [i.number, i.customer, i.phone, i.status].join(" ").toLowerCase().includes(query)).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const total = sum(state.data.invoices, "total"), paid = sum(state.data.invoices, "paid");
    return `<div class="page-stat-strip"><div class="strip-card"><small>Total invoice</small><strong>${state.data.invoices.length}</strong></div><div class="strip-card"><small>Total tagihan</small><strong>${shortRp(total)}</strong></div><div class="strip-card"><small>Sisa pembayaran</small><strong>${shortRp(total - paid)}</strong></div></div>
      <div class="toolbar"><div class="search-box"><span>⌕</span><input id="invoiceSearch" value="${esc(state.invoiceQuery)}" placeholder="Cari nomor invoice atau pelanggan…"></div><button class="btn btn-soft" data-action="new-invoice">＋ Buat invoice manual</button></div>
      <div class="table-panel"><div class="table-scroll"><table><thead><tr><th>Nomor / tanggal</th><th>Pelanggan</th><th>Total invoice</th><th>Terbayar</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${invoices.length ? invoices.map(i => `<tr><td><span class="cell-primary">${esc(i.number)}</span><span class="cell-secondary">${formatDate(i.date)}</span></td><td><span class="cell-primary">${esc(i.customer)}</span><span class="cell-secondary">${esc(i.phone || "Tanpa nomor")}</span></td><td><span class="money">${rupiah(i.total)}</span><span class="cell-secondary">Sisa ${rupiah(i.total - i.paid)}</span></td><td><span class="money">${rupiah(i.paid)}</span></td><td>${statusPill(i.status)}</td><td><div class="row-actions"><button class="icon-btn" title="Lihat / cetak" data-action="view-invoice" data-id="${esc(i.id)}">↗</button><button class="icon-btn" title="Edit" data-action="edit-invoice" data-id="${esc(i.id)}">✎</button><button class="icon-btn danger" title="Hapus" data-action="delete-invoice" data-id="${esc(i.id)}">×</button></div></td></tr>`).join("") : `<tr><td colspan="6">${emptyTable("Belum ada invoice.", "Buat invoice manual atau mulai dari data perjalanan.")}</td></tr>`}</tbody></table></div></div>`;
  }
  function bankOf(c){return ['Mandiri','BCA','Tunai'].includes(c.bankAccount)?c.bankAccount:'Belum ditentukan';}
  function suggestedBank(category){const c=String(category||'').toLowerCase();return /rtr|deposit|jaminan|pelunasan customer|pembayaran rental/.test(c)?'BCA':/fee|google ads|pribadi|keluarga|hosting/.test(c)?'Mandiri':'';}
  function bankMatch(c){return !state.bankFilter||state.bankFilter==='all'||bankOf(c)===state.bankFilter;}
  function bankControls(){return `<div class="toolbar"><label>Rekening <select id="bankFilter" class="filter-control">${['all','Mandiri','BCA','Tunai','Belum ditentukan'].map(b=>`<option value="${b}" ${(state.bankFilter||'all')===b?'selected':''}>${b==='all'?'Semua rekening':b}</option>`).join('')}</select></label><label>Periode <input class="filter-control" type="month" id="bankMonth" value="${esc(state.bankMonth||monthKey())}"></label><button class="btn btn-soft" data-action="export-bank">↓ PDF rekening</button></div>`;}
  function bankSummary(p){return `<div class="finance-kpi-grid">${['Mandiri','BCA','Tunai','Belum ditentukan'].filter(b=>!state.bankFilter||state.bankFilter==='all'||state.bankFilter===b).map(b=>{const rows=state.data.cash.filter(c=>bankOf(c)===b&&String(c.date).slice(0,7)===p),i=sum(rows.filter(c=>c.type==='income'),'amount'),o=sum(rows.filter(c=>c.type==='expense'),'amount');return statCard(b+' · mutasi bersih',rupiah(i-o),'▣','Masuk '+rupiah(i)+' · Keluar '+rupiah(o),'#e4f4f1','#16856e');}).join('')}</div><p class="field-note">Mutasi tercatat, bukan saldo bank aktual. Fee, RTR dan deposit dicatat ketika uang benar-benar diterima/dibayar.</p>`;}
  function renderCash(typeFilter = null) {
    const query = state.cashQuery.toLowerCase();
    const entries = [...state.data.cash].filter(c => (!typeFilter || c.type === typeFilter) && bankMatch(c) && String(c.date).slice(0,7)===(state.bankMonth||monthKey()) && (!query || [c.category, c.description, c.reference, c.method].join(" ").toLowerCase().includes(query))).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const income = sum(entries.filter(c => c.type === "income"), "amount");
    const expense = sum(entries.filter(c => c.type === "expense"), "amount");
    return `${bankControls()}${bankSummary(state.bankMonth||monthKey())}<div class="page-stat-strip"><div class="strip-card"><small>Total kas masuk</small><strong style="color:#16856e">${shortRp(income)}</strong></div><div class="strip-card"><small>Total kas keluar</small><strong style="color:#c65c5c">${shortRp(expense)}</strong></div><div class="strip-card"><small>Mutasi bersih hasil filter</small><strong>${shortRp(income-expense)}</strong></div></div>
      <div class="toolbar"><div class="search-box"><span>⌕</span><input id="cashSearch" value="${esc(state.cashQuery)}" placeholder="Cari kategori, keterangan, referensi…"></div><button class="btn btn-soft" data-action="new-cash" data-type="income">＋ Kas masuk</button><button class="btn btn-soft" data-action="new-cash" data-type="expense">－ Kas keluar</button></div>
      <div class="table-panel"><div class="table-scroll"><table><thead><tr><th>Tanggal</th><th>Jenis</th><th>Kategori / keterangan</th><th>Metode / referensi</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody>${entries.length ? entries.map(c => `<tr><td><span class="cell-primary">${formatDate(c.date)}</span></td><td><span class="cash-type ${c.type}">${c.type === "income" ? "＋ Masuk" : "− Keluar"}</span></td><td><span class="cell-primary">${esc(c.category)}</span><span class="cell-secondary">${esc(c.description)}</span></td><td><span class="cell-primary">${esc(bankOf(c))} · ${esc(c.method || "—")}</span><span class="cell-secondary">${esc(c.reference || "Tanpa referensi")}</span></td><td><span class="money" style="color:${c.type === "income" ? "#16856e" : "#c65c5c"}">${c.type === "income" ? "+" : "−"} ${rupiah(c.amount)}</span></td><td><div class="row-actions"><button class="icon-btn" title="Edit" data-action="edit-cash" data-id="${esc(c.id)}">✎</button><button class="icon-btn danger" title="Hapus" data-action="delete-cash" data-id="${esc(c.id)}">×</button></div></td></tr>`).join("") : `<tr><td colspan="6">${emptyTable("Belum ada transaksi kas.", "Catat uang masuk dan keluar agar saldo terpantau.")}</td></tr>`}</tbody></table></div></div>`;
  }
  function renderReports() {
    const trips = state.data.trips;
    const month = monthTrips();
    const income = sum(state.data.cash.filter(c => c.type === "income"), "amount");
    const expense = sum(state.data.cash.filter(c => c.type === "expense"), "amount");
    const invoiceTotal = sum(state.data.invoices, "total");
    const invoicePaid = sum(state.data.invoices, "paid");
    const monthlyProfit = month.reduce((a,t) => a + calcTripFinance(t).margin, 0);
    const monthlyCollateral = month.reduce((a,t) => a + calcTripFinance(t).securityDeposit, 0);
    const monthlyRentalBalance = month.reduce((a,t) => a + calcTripFinance(t).rentBalance, 0);
    const monthlyCustomerReceived = month.reduce((a,t) => a + calcTripFinance(t).totalCashReceived, 0);
    const accounts = businessReport();
    return `<div class="report-grid">
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Ringkasan operasional</div><div class="panel-subtitle">Data perjalanan bulan ini</div></div><button class="btn btn-soft btn-sm" data-action="export-trips">↓ PDF Perjalanan</button></div><div class="panel-body"><div class="report-metric-grid"><div class="strip-card"><small>Total perjalanan</small><strong>${month.length}</strong></div><div class="strip-card"><small>Mobil jalan</small><strong>${trips.filter(t=>t.status !== "Finish").length}</strong></div><div class="strip-card"><small>Mobil finish</small><strong>${month.filter(t=>t.status === "Finish").length}</strong></div></div></div></section>
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Laporan keuangan</div><div class="panel-subtitle">Kas dan invoice yang tercatat</div></div><button class="btn btn-primary btn-sm" data-action="export-all">↓ PDF laporan bulan ini</button></div><div class="panel-body"><div class="report-metric-grid"><div class="strip-card"><small>Modal bersih</small><strong>${rupiah(accounts.capitalNet)}</strong></div><div class="strip-card"><small>Saldo kas tercatat</small><strong>${rupiah(accounts.cashBalance)}</strong></div><div class="strip-card"><small>Laba estimasi bulan ini</small><strong>${rupiah(accounts.monthlyProfit)}</strong></div><div class="strip-card"><small>Kas masuk</small><strong>${rupiah(income)}</strong></div><div class="strip-card"><small>Kas keluar</small><strong>${rupiah(expense)}</strong></div><div class="strip-card"><small>Sisa invoice</small><strong>${rupiah(invoiceTotal-invoicePaid)}</strong></div><div class="strip-card"><small>Margin perjalanan bulan ini</small><strong>${rupiah(monthlyProfit)}</strong></div><div class="strip-card"><small>Deposit jaminan dititipkan bulan ini</small><strong>${rupiah(monthlyCollateral)}</strong></div><div class="strip-card"><small>Sisa sewa perjalanan bulan ini</small><strong>${rupiah(monthlyRentalBalance)}</strong></div><div class="strip-card"><small>Uang customer diterima (data perjalanan)</small><strong>${rupiah(monthlyCustomerReceived)}</strong></div></div></div></section>
    </div><div class="notice-banner" style="margin-top:18px"><div class="notice-icon">ⓘ</div><div><strong>Laporan berdasarkan data tersimpan</strong><span>Angka laporan dihitung dari perjalanan, invoice, dan transaksi kas di database aplikasi.</span></div></div>`;
  }
  function renderFinance() {
    const period = selectedMonthKey(state.financeMonth);
    const date = state.financeDate || today();
    const r = businessReport(date);
    const capital = [...state.data.capital].filter(c=>String(c.date||"").slice(0,7)===period).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    const cash = [...state.data.cash].filter(c=>String(c.date||"").slice(0,7)===period).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    const monthTripsData = state.data.trips.filter(t=>String(t.date||"").slice(0,7)===period);
    const monthCashIn = sum(cash.filter(c=>c.type==='income'),'amount');
    const monthCashOut = sum(cash.filter(c=>c.type==='expense'),'amount');
    const monthCapitalIn = sum(capital.filter(c=>c.type==='contribution'),'amount');
    const monthCapitalOut = sum(capital.filter(c=>c.type==='withdrawal'),'amount');
    const monthReport = WRFinance.report(state.data, period + '-01');
    const uniqueDates = new Set();
    monthTripsData.forEach(t=>{if(t.date)uniqueDates.add(t.date);});
    cash.forEach(c=>{if(c.date)uniqueDates.add(c.date);});
    const dailyRows = [...uniqueDates].sort().reverse().slice(0,30).map(d=>{
      const q=businessReport(d);
      return `<tr><td><strong>${formatDate(d)}</strong></td><td>${rupiah(q.dailyMargin)}</td><td>${rupiah(q.dailyExpense)}</td><td class="${q.dailyProfit<0?'negative-money':'positive-money'}">${rupiah(q.dailyProfit)}</td><td>${rupiah(q.dailyCashIn)}</td><td>${rupiah(q.dailyCashOut)}</td></tr>`;
    }).join('');
    return `<div class="finance-page">${bankControls()}${bankSummary(state.bankMonth||monthKey())}
      <div class="finance-intro panel"><div><div class="eyebrow">PEMBUKUAN USAHA</div><h2>Keuangan perusahaan</h2><p>Pisahkan modal pemilik, penerimaan kas, pengeluaran, dan laba usaha. Ringkasan serta riwayat transaksi ditampilkan per bulan agar periode tidak tercampur.</p></div><div class="finance-date"><label for="financeMonthFilter">Periode pembukuan</label><select id="financeMonthFilter" class="filter-control"><option value="current" ${state.financeMonth==='current'?'selected':''}>Bulan ini · ${esc(monthLabel(monthKey()))}</option><option value="previous" ${state.financeMonth==='previous'?'selected':''}>Bulan lalu · ${esc(monthLabel(monthKey(-1)))}</option></select><label for="financeDate" style="margin-top:10px">Rincian tanggal</label><input id="financeDate" class="filter-control" type="date" value="${esc(date)}"></div></div>
      <div class="finance-kpi-grid">
        ${statCard('Laba estimasi · '+monthLabel(period),rupiah(monthReport.monthlyProfit),'↗','Margin '+rupiah(monthReport.monthlyMargin)+' − biaya operasional '+rupiah(monthReport.monthlyExpense),'#e8f4ef','#16856e')}
        ${statCard('Kas masuk bulan ini',rupiah(monthCashIn),'↓',cash.filter(c=>c.type==='income').length+' transaksi penerimaan','#e4f4f1','#16856e')}
        ${statCard('Kas keluar bulan ini',rupiah(monthCashOut),'↑',cash.filter(c=>c.type==='expense').length+' transaksi pengeluaran','#ffedeb','#c45252')}
        ${statCard('Perubahan modal bulan ini',rupiah(monthCapitalIn-monthCapitalOut),'▣','Setor '+rupiah(monthCapitalIn)+' · Tarik '+rupiah(monthCapitalOut),'#e7edf8','#3569b7')}
        ${statCard('Modal bersih',rupiah(r.capitalNet),'▣','Setoran '+rupiah(r.capitalIn)+' · Diambil '+rupiah(r.capitalOut),'#e4f4f1','#16856e')}
        ${statCard('Saldo kas tercatat',rupiah(r.cashBalance),'◈','Modal + kas masuk − kas keluar (tidak termasuk saldo rekening di luar catatan)','#e7edf8','#3569b7')}
        ${statCard('Margin sewa hari terpilih',rupiah(r.dailyMargin),'↗',`${r.dailyTrips} perjalanan; belum dikurangi biaya umum`,'#fff1de','#cb8418')}
        ${statCard('Laba usaha hari terpilih',rupiah(r.dailyProfit),'✓','Margin − biaya operasional yang memengaruhi laba','#e8f4ef','#16856e')}
        ${statCard('Biaya operasional harian',rupiah(r.dailyExpense),'↑','Tidak menghitung ulang setoran RTR yang sudah ada di biaya perjalanan','#ffedeb','#c45252')}
        ${statCard('Pengeluaran kas harian',rupiah(r.dailyCashOut),'−','Seluruh kas keluar, termasuk RTR / pengembalian deposit','#ffedeb','#bf6156')}
      </div>
      <div class="finance-actions"><button class="btn btn-primary" data-action="new-capital" data-type="contribution">＋ Tambah modal perusahaan</button><button class="btn btn-soft" data-action="new-capital" data-type="withdrawal">− Penarikan modal</button><button class="btn btn-soft" data-action="new-cash" data-type="income">＋ Catat penerimaan</button><button class="btn btn-soft" data-action="new-cash" data-type="expense">− Catat pengeluaran</button></div>
      <div class="finance-two-col">
       <section class="panel"><div class="panel-head"><div><div class="panel-title">Riwayat modal perusahaan</div><div class="panel-subtitle">Modal bukan pendapatan sewa; penarikan modal bukan beban usaha</div></div></div><div class="table-scroll"><table><thead><tr><th>Tanggal</th><th>Perubahan modal</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody>${capital.length?capital.map(c=>`<tr><td>${formatDate(c.date)}</td><td>${c.type==='contribution'?'Setoran modal':'Penarikan pemilik'}</td><td><b>${esc(c.description)}</b><span class="cell-secondary">${esc(c.method||'')}</span></td><td class="money">${c.type==='contribution'?'+':'−'} ${rupiah(c.amount)}</td><td><div class="row-actions"><button class="icon-btn" title="Edit modal" data-action="edit-capital" data-id="${esc(c.id)}">✎</button><button class="icon-btn danger" title="Hapus modal" data-action="delete-capital" data-id="${esc(c.id)}">×</button></div></td></tr>`).join(''):`<tr><td colspan="5">${emptyTable('Belum ada modal dicatat','Klik Tambah modal perusahaan untuk mencatat modal awal.')}</td></tr>`}</tbody></table></div></section>
       <section class="panel"><div class="panel-head"><div><div class="panel-title">Riwayat kas · ${esc(monthLabel(period))}</div><div class="panel-subtitle">Penerimaan ${rupiah(monthCashIn)} · Pengeluaran ${rupiah(monthCashOut)}</div></div></div><div class="table-scroll"><table><thead><tr><th>Jenis</th><th>Kategori</th><th>Keterangan</th><th>Nominal</th></tr></thead><tbody>${cash.length?cash.map(c=>`<tr><td>${c.type==='income'?'Masuk':'Keluar'}</td><td>${esc(c.category)}</td><td>${esc(c.description)}</td><td class="money">${rupiah(c.amount)}</td></tr>`).join(''):`<tr><td colspan="4">${emptyTable('Belum ada kas pada tanggal ini','Tambahkan transaksi melalui tombol Catat Penerimaan / Pengeluaran.')}</td></tr>`}</tbody></table></div></section>
      </div>
      <section class="panel"><div class="panel-head"><div><div class="panel-title">Riwayat keuntungan harian</div><div class="panel-subtitle">30 tanggal terbaru yang memiliki perjalanan atau transaksi kas</div></div><button class="btn btn-soft btn-sm" data-action="export-finance">↓ Unduh PDF</button></div><div class="table-scroll"><table><thead><tr><th>Tanggal</th><th>Margin sewa</th><th>Biaya operasional</th><th>Laba estimasi</th><th>Kas masuk</th><th>Kas keluar</th></tr></thead><tbody>${dailyRows}</tbody></table></div></section>
      <div class="notice-banner"><div class="notice-icon">ⓘ</div><div><strong>Alur pencatatan agar profit dan kas tidak tertukar</strong><span>1) Profit usaha terbentuk dari margin perjalanan (sewa customer − biaya RTR) dikurangi biaya operasional yang memengaruhi laba. 2) Kas Masuk hanya mencatat uang yang benar-benar diterima; jangan memasukkan lagi nilai sewa sebagai profit kedua jika sudah ada di perjalanan. 3) Kas Keluar mencatat uang yang benar-benar dibayar. Pilih “Tidak” untuk setoran RTR yang sudah tercatat di perjalanan dan pengembalian deposit. 4) Setoran/penarikan pemilik dicatat di Modal, bukan pendapatan/beban. 5) Deposit jaminan adalah titipan dan bukan profit.</span></div></div>
    </div>`;
  }
  function openCapitalModal(entry=null,type='contribution') {
    const capital=entry||{};
    modal({title:entry?'Edit transaksi modal':'Catat modal perusahaan',subtitle:'KEUANGAN / MODAL PEMILIK',submitText:entry?'Simpan perubahan':'Simpan modal',body:`<div class="form-grid">
       ${field('type','Jenis modal',capital.type||type,'select',{options:[{value:'contribution',label:'Setoran modal / tambahan modal'},{value:'withdrawal',label:'Penarikan modal oleh pemilik'}]})}
       ${field('date','Tanggal',capital.date||today(),'date',{required:true})}
       ${field('amount','Nominal modal (Rp)',capital.amount??'','text',{required:true,currency:true,placeholder:'Contoh 10.000.000'})}
       ${field('method','Metode',capital.method||'Transfer','select',{options:[{value:'Transfer',label:'Transfer'},{value:'Tunai',label:'Tunai'},{value:'QRIS',label:'QRIS'},{value:'Lainnya',label:'Lainnya'}]})}
       ${field('description','Keterangan modal *',capital.description||'','text',{required:true,full:true,placeholder:'Modal awal pemilik / tambahan modal...'})}
       ${field('reference','Referensi / bukti transfer',capital.reference||'','text',{full:true})}
       <div class="field full"><small class="field-note">Setoran modal menambah saldo kas dan ekuitas usaha, tetapi tidak menambah laba. Penarikan modal mengurangi kas dan ekuitas, tetapi tidak menambah biaya operasional.</small></div>
      </div>`,onSubmit:async form=>{
       const data=Object.fromEntries(new FormData(form).entries());data.amount=parseMoney(data.amount);
       if(data.amount<=0)throw new Error('Nominal modal harus lebih dari nol.');
       await (entry?put(`/api/capital/${entry.id}`,data):post('/api/capital',data));
       closeModal();await loadData();render();toast('Transaksi modal tersimpan',`${data.type==='contribution'?'Modal masuk':'Modal ditarik'} · ${rupiah(data.amount)}`);
      }});
  }

  const fleetToday = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).filter(x=>['year','month','day'].includes(x.type)).reduce((a,x)=>(a[x.type]=x.value,a),{});
  function fleetDay(){const d=fleetToday();return `${d.year}-${d.month}-${d.day}`;}
  function billDays(b){return Math.round((Date.parse(b.dueDate+'T00:00:00Z')-Date.parse(fleetDay()+'T00:00:00Z'))/86400000);}
  function billStatus(b){return b.paidDate?'Lunas':billDays(b)<0?'Terlambat':billDays(b)===0?'Hari ini':billDays(b)===1?'Besok':'Belum bayar';}
  function renderFleet(){
    const fleet=state.data.fleet, bills=state.data.bills, unpaid=bills.filter(b=>!b.paidDate), upcoming=unpaid.filter(b=>billDays(b)>=0&&billDays(b)<=7), late=unpaid.filter(b=>billDays(b)<0);
    const month=state.billMonth||fleetDay().slice(0,7), visible=bills.filter(b=>(month==='all'||b.dueDate.slice(0,7)===month)&&(!state.billFleet||b.fleetId===state.billFleet)&&(!state.billStatus||billStatus(b)===state.billStatus)).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
    const opts=fleet.map(f=>`<option value="${esc(f.id)}" ${state.billFleet===f.id?'selected':''}>${esc(f.plate)} — ${esc(f.name)}</option>`).join('');
    return `<div class="fleet-summary">${[['Armada terdaftar',fleet.length,'Unit armada terdaftar'],['Tagihan belum lunas',rupiah(sum(unpaid,'amount')),unpaid.length+' tagihan semua periode'],['Jatuh tempo 7 hari',rupiah(sum(upcoming,'amount')),upcoming.length+' tagihan'],['Terlambat',rupiah(sum(late,'amount')),late.length+' tagihan']].map(x=>`<div class="fleet-kpi"><small>${x[0]}</small><strong>${x[1]}</strong><small>${x[2]}</small></div>`).join('')}</div>
    <section class="panel fleet-section"><div class="panel-head"><div><div class="panel-title">Daftar armada sendiri</div><div class="panel-subtitle">Kelola armada sendiri. Armada tidak diambil dari mobil RTR.</div></div></div><div class="fleet-cards">${fleet.length?fleet.map(f=>{const pending=unpaid.filter(b=>b.fleetId===f.id).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));return `<article class="fleet-unit"><div class="fleet-unit-head"><span class="fleet-plate">${esc(f.plate)}</span><button class="btn btn-soft" data-action="fleet-edit" data-id="${esc(f.id)}">Edit</button></div><h3>${esc(f.name)}</h3><small>${esc(f.year||'—')} · ${esc(f.lender||'—')}</small><p>Belum lunas <strong>${rupiah(sum(pending,'amount'))}</strong></p><small>Jatuh tempo terdekat: ${pending.length?formatDate(pending[0].dueDate):'—'}</small><div class="fleet-unit-actions"><button class="btn btn-soft" data-action="fleet-filter" data-id="${esc(f.id)}">Lihat tagihan</button><button class="btn btn-soft" data-action="bill-for-fleet" data-id="${esc(f.id)}">＋ Tagihan</button></div></article>`;}).join(''):'<p class="fleet-empty">Belum ada armada. Klik ＋ Armada untuk mengisi kendaraan pertama.</p>'}</div></section>
    <section class="panel fleet-section"><div class="panel-head"><div><div class="panel-title">Tagihan & riwayat pembayaran</div><div class="panel-subtitle">Periode berdasarkan tanggal jatuh tempo. Pengingat otomatis memerlukan backend.</div></div></div><div class="toolbar fleet-toolbar"><input class="filter-control" type="month" id="billMonth" value="${esc(state.billMonth==='all'?'':month)}" aria-label="Bulan jatuh tempo"><button class="btn btn-soft" data-action="bill-all">Semua bulan</button><button class="btn btn-soft" data-action="fleet-export">↓ PDF tagihan</button><select class="filter-control" id="billFleet"><option value="">Semua armada</option>${opts}</select><select class="filter-control" id="billStatus"><option value="">Semua status</option>${['Lunas','Terlambat','Hari ini','Besok','Belum bayar'].map(v=>`<option ${state.billStatus===v?'selected':''}>${v}</option>`).join('')}</select></div><p class="fleet-totals">${state.billMonth==='all'?'Semua bulan':esc(monthLabel(month))} · Total ${rupiah(sum(visible,'amount'))} · Lunas ${rupiah(sum(visible.filter(b=>b.paidDate),'amount'))} · Belum lunas ${rupiah(sum(visible.filter(b=>!b.paidDate),'amount'))}</p>
    <div class="table-scroll"><table><thead><tr><th>Armada / tagihan</th><th>Jatuh tempo</th><th>Nominal</th><th>Status</th><th>Google Calendar</th><th>Aksi</th></tr></thead><tbody>${visible.length?visible.map(b=>{const f=byId(fleet,b.fleetId)||{};const status=billStatus(b);return `<tr><td><span class="cell-primary">${esc(f.plate||'—')} · ${esc(f.name||'')}</span><span class="cell-secondary">${esc(b.category)} · ${esc(b.description||'')}</span></td><td>${formatDate(b.dueDate)}</td><td class="money">${rupiah(b.amount)}</td><td><span class="fleet-status ${b.paidDate?'paid':billDays(b)<=1?'urgent':''}">${status}</span>${b.paidDate?`<span class="cell-secondary">${formatDate(b.paidDate)}</span>`:''}</td><td>${b.calendarStatus==='ok'?(b.paidDate?'Pengingat dihapus':'Tersinkron'):b.calendarStatus==='error'?'Gagal — coba ulang':'Belum sinkron'}</td><td><div class="fleet-unit-actions"><button class="btn btn-soft" data-action="bill-edit" data-id="${esc(b.id)}">Edit</button>${!b.paidDate?`<button class="btn btn-soft" data-action="bill-pay" data-id="${esc(b.id)}">Bayar</button>`:''}<button class="btn btn-soft" data-action="bill-sync" data-id="${esc(b.id)}">↻ Kalender</button><button class="btn btn-soft" data-action="bill-next" data-id="${esc(b.id)}">Bulan berikutnya</button></div></td></tr>`;}).join(''):'<tr><td colspan="6">Tidak ada tagihan pada filter ini.</td></tr>'}</tbody></table></div><p class="fleet-totals">Pembayaran di sini hanya mencatat status tagihan; transaksi kas aktual dicatat terpisah di Kas Keluar agar tidak terhitung dua kali. ${state.data.settings.calendarConfigured?'Integrasi kalender dikonfigurasi.':'Google Calendar belum dikonfigurasi pada server.'}</p></section>`;
  }
  function fleetForm(f={}){modal({title:f.id?'Edit armada':'Tambah armada',body:`<div class="form-grid">${field('name','Merek / model',f.name||'','text',{required:true})}${field('plate','Plat nomor',f.plate||'','text',{required:true})}${field('year','Tahun',f.year||'')}${field('lender','Leasing / bank',f.lender||'')}${field('notes','Catatan',f.notes||'','textarea',{full:true})}</div>`,onSubmit:async form=>{const d=Object.fromEntries(new FormData(form));await (f.id?put('/api/fleet/'+f.id,d):post('/api/fleet',d));closeModal();await loadData();render();toast('Armada tersimpan');}});}
  function nextBillDate(s){const [y,m,d]=s.split('-').map(Number), n=new Date(Date.UTC(y,m,1)), last=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+1,0)).getUTCDate();return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),Math.min(d,last))).toISOString().slice(0,10);}
  function billForm(b={},fleetId=''){
    if(!state.data.fleet.length)return toast('Daftarkan armada terlebih dahulu','','error');
    modal({title:b.id?'Edit tagihan':'Tambah tagihan',body:`<div class="form-grid">${field('fleetId','Armada',b.fleetId||fleetId||state.data.fleet[0].id,'select',{required:true,options:state.data.fleet.map(f=>({value:f.id,label:f.plate+' — '+f.name}))})}${field('category','Jenis tagihan',b.category||'Cicilan','select',{options:['Cicilan','Pajak','Asuransi','Servis','Lainnya'].map(v=>({value:v,label:v}))})}${field('description','Keterangan / nomor angsuran',b.description||'')}${field('dueDate','Jatuh tempo',b.dueDate||fleetDay(),'date',{required:true})}${field('amount','Nominal (Rp)',b.amount||'','text',{currency:true,required:true})}${field('paidDate','Tanggal bayar (kosong jika belum lunas)',b.paidDate||'','date')}${field('notes','Catatan',b.notes||'','textarea',{full:true})}</div>`,onSubmit:async form=>{const d=Object.fromEntries(new FormData(form));d.amount=parseMoney(d.amount);if(!d.amount)throw Error('Nominal wajib lebih dari nol');const saved=await(b.id?put('/api/bills/'+b.id,d):post('/api/bills',d));closeModal();state.billMonth=d.dueDate.slice(0,7);await loadData();render();toast('Tagihan tersimpan',saved.calendarStatus==='ok'?'Google Calendar diperbarui':saved.calendarStatus==='error'?'Kalender gagal; gunakan tombol Kalender':'Kalender belum aktif',saved.calendarStatus==='error'?'error':'success');}});
  }

  function renderMaster() {
    const unique = (key) => [...new Set(state.data.trips.map(t => String(t[key] || "").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"id"));
    const vehicles = [...new Set(state.data.trips.map(t => [t.vehicle, t.plate].filter(Boolean).join(" · ")).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"id"));
    const customers = unique("customer");
    const drivers = unique("driver");
    const cities = unique("city");
    const list = (title, items, icon) => `<section class="panel"><div class="panel-head"><div><div class="panel-title">${title}</div><div class="panel-subtitle">Diambil dari data perjalanan tersimpan</div></div><span class="master-count">${items.length}</span></div><div class="panel-body"><div class="master-list">${items.length ? items.map(item=>`<div class="master-list-item"><span>${icon}</span><strong>${esc(item)}</strong></div>`).join("") : `<div class="empty-state"><strong>Belum ada data</strong><p>Data akan muncul setelah perjalanan dicatat.</p></div>`}</div></div></section>`;
    return `<div class="master-grid">${list("Pelanggan",customers,"♟")}${list("Kendaraan / Plat Nomor",vehicles,"🚘")}${list("Driver / PIC",drivers,"◉")}${list("Kota Operasional",cities,"⌖")}</div>`;
  }
  function emptyTable(title, message) { return `<div class="empty-state"><div class="empty-illustration">◷</div><strong>${esc(title)}</strong><p>${esc(message)}</p></div>`; }
  function renderSettings(){
    const s=state.data.settings||{};
    return `<div class="settings-grid">
    <section class="panel"><div class="panel-head"><div><div class="panel-title">Identitas usaha</div><div class="panel-subtitle">Informasi untuk invoice SRM</div></div></div>
    <form id="settingsForm" class="settings-form"><div class="form-grid">
    ${field('companyName','Nama usaha',s.companyName||'Siahaan Rent Car Medan','text',{required:true,full:true})}
    ${field('address','Alamat / wilayah',s.address||'Medan','text',{full:true})}
    ${field('phone','Kontak usaha',s.phone||'')}
    ${field('email','Email',s.email||'','email')}
    ${field('bank','Nama bank',s.bank||'')}
    ${field('account','Rekening / nama pemilik',s.account||'','text')}
    ${field('invoiceFooter','Catatan kaki invoice',s.invoiceFooter||'','textarea',{full:true})}
    </div><div class="form-actions"><button class="btn btn-primary" type="submit">Simpan identitas ↗</button></div></form></section>
    <section class="panel"><div class="panel-head"><div><div class="panel-title">Data &amp; penyimpanan demo</div><div class="panel-subtitle">Disimpan hanya pada browser dan alamat Live Server ini.</div></div></div><div class="panel-body">
      <div class="notice-banner"><div class="notice-icon">ⓘ</div><div><strong>Mode lokal, bukan sistem produksi</strong><span>Tidak ada autentikasi server atau sinkronisasi antarperangkat. Data dapat dihapus oleh browser. Jangan gunakan untuk menyimpan data sensitif pelanggan.</span></div></div>
      <div class="form-actions"><button class="btn btn-primary" data-action="backup-local" type="button">↓ Unduh backup JSON</button><button class="btn btn-soft" data-action="restore-local" type="button">↑ Impor backup JSON</button></div>
      <input type="file" id="restoreFile" accept=".json,application/json" hidden>
      <div class="form-actions"><button class="btn btn-danger" data-action="reset-local" type="button">Pulihkan data contoh</button><button class="btn btn-soft" data-action="empty-local" type="button">Mulai dari data kosong</button></div>
      <div class="notice-banner"><div class="notice-icon">◷</div><div><strong>Google Calendar</strong><span>Sinkronisasi otomatis tidak tersedia dalam Live Server. Gunakan link kalender manual dari perjalanan (memerlukan akun Google).</span></div></div>
    </div></section></div>`;
  }
  function field(name, label, value = "", type = "text", options = {}) {
    const required = options.required ? "required" : "";
    const placeholder = options.placeholder ? `placeholder="${esc(options.placeholder)}"` : "";
    const attrs = options.attrs || "";
    if (type === "select") return `<div class="field ${options.full ? "full" : ""}"><label>${esc(label)}</label><select name="${esc(name)}" ${required} ${attrs}>${options.options.map(option => `<option value="${esc(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>${esc(option.label)}</option>`).join("")}</select></div>`;
    if (type === "textarea") return `<div class="field ${options.full ? "full" : ""}"><label>${esc(label)}</label><textarea name="${esc(name)}" ${required} ${placeholder} ${attrs}>${esc(value)}</textarea></div>`;
    if (options.currency) {
      return `<div class="field ${options.full ? "full" : ""}"><label>${esc(label)}</label><input name="${esc(name)}" type="text" class="money-input" data-money-input="true" inputmode="numeric" autocomplete="off" value="${esc(formatMoney(value))}" ${required} ${placeholder}></div>`;
    }
    return `<div class="field ${options.full ? "full" : ""}"><label>${esc(label)}</label><input name="${esc(name)}" type="${type}" value="${esc(value)}" ${required} ${placeholder} ${attrs}></div>`;
  }
  function tripForm(trip = {}) {
    return `<div class="form-grid">
      <div class="modal-section-title">01 / Informasi perjalanan</div>
      ${field("customer", "Nama pelanggan *", trip.customer || "", "text", { required: true, placeholder: "Nama sesuai pemesanan" })}
      ${field("phone", "Nomor telepon / WhatsApp", trip.phone || "", "tel", { placeholder: "08xxxxxxxxxx" })}
      ${field("date", "Tanggal mulai *", trip.date || today(), "date", { required: true })}
      ${field("endDate", "Tanggal selesai sewa / pengembalian *", trip.endDate || trip.finishAt?.slice(0,10) || trip.date || today(), "date", { required: true })}
      ${field("status", "Status kendaraan", trip.status || "Jalan", "select", { options: [{ value: "Jalan", label: "Mobil jalan" }, { value: "Finish", label: "Finish / selesai" }] })}
      <div class="modal-section-title">02 / Kendaraan & rute</div>
      ${field("city", "Kota operasional *", trip.city || "Medan", "text", { required: true, placeholder: "Medan / Semarang / luar kota" })}
      ${field("service", "Jenis layanan", trip.service || "Lepas kunci", "select", { options: [{ value: "Lepas kunci", label: "Lepas kunci" }, { value: "Dengan driver", label: "Dengan driver" }, { value: "Antar jemput", label: "Antar jemput" }, { value: "Drop off", label: "Drop off" }, { value: "Rent to rent", label: "Rent to rent" }, { value: "Lainnya", label: "Lainnya" }] })}
      ${field("vehicle", "Nama kendaraan *", trip.vehicle || "", "text", { required: true, placeholder: "Toyota Avanza / Innova / ..." })}
      ${field("plate", "Nomor polisi *", trip.plate || "", "text", { required: true, placeholder: "BK 1234 XX" })}
      ${field("driver", "Nama driver / PIC", trip.driver || "", "text", { placeholder: "Nama penanggung jawab" })}
      ${field("startAt", "Waktu serah kendaraan", trip.startAt || "", "datetime-local")}
      ${field("finishAt", "Waktu pengembalian (opsional)", trip.finishAt || "", "datetime-local")}
      ${field("pickup", "Lokasi jemput", trip.pickup || "", "text", { full: true, placeholder: "Bandara / alamat penjemputan" })}
      ${field("destination", "Tujuan / rute", trip.destination || "", "text", { full: true, placeholder: "Tujuan atau rute perjalanan" })}
      <div class="modal-section-title">03 / Rekap biaya</div>
      ${field("customerCost", "Biaya customer (Rp)", trip.customerCost ?? 0, "number", { currency: true, placeholder: "0" })}
      ${field("rentCost", "Biaya rent to rent (Rp)", trip.rentCost ?? 0, "number", { currency: true, placeholder: "0" })}
      ${field("rtrVendor", "Nama vendor / mitra RTR", trip.rtrVendor || "", "text", { placeholder:"Nama perusahaan / pemilik mobil" })}
      ${field("rtrRegion", "Daerah vendor RTR", trip.rtrRegion || "", "text", { placeholder:"Kosong = kota operasional" })}
      ${field("rtrPaid", "RTR sudah dibayar (Rp)", trip.rtrPaid ?? 0, "text", {currency:true})}
      ${field("rtrReference", "Referensi transfer / invoice vendor", trip.rtrReference || "", "text", {placeholder:"Nomor bukti pembayaran"})}
      ${field("paidAmount", "Pembayaran sewa diterima di luar deposit (Rp)", trip.paidAmount ?? 0, "text", { currency: true, placeholder: "0" })}
      ${field("deposit", "Deposit / DP customer (Rp)", trip.deposit ?? 0, "text", { currency: true, placeholder: "0" })}
      ${field("depositReturned", "Jaminan sudah dikembalikan (Rp)", trip.depositReturned ?? 0, "text", { currency:true, placeholder:"0" })}
      ${field("depositType", "Jenis deposit", trip.depositType || "security", "select", { options: [{value:"security",label:"Jaminan titipan (tidak masuk keuntungan/DP)"},{value:"payment",label:"DP sewa (mengurangi sisa tagihan)"}] })}
      <div class="field full"><div class="trip-live-finance" id="tripLiveTotals" aria-live="polite"></div></div>
      ${field("notes", "Catatan operasional", trip.notes || "", "textarea", { full: true, placeholder: "Kondisi kendaraan, pembayaran, kebutuhan khusus…" })}
      </div>`;
  }
  function openTripModal(trip = null) {
    modal({ title: trip ? "Edit perjalanan" : "Catat mobil jalan", subtitle: "FLEET / TRIP RECORD", body: tripForm(trip || {}), submitText: trip ? "Simpan perubahan" : "Simpan perjalanan", wide: true, onSubmit: async form => {
      const data = Object.fromEntries(new FormData(form).entries());
      for (const key of ["customerCost", "rentCost", "deposit", "depositReturned", "paidAmount"]) data[key] = parseMoney(data[key]);
      data.rtrPaid = parseMoney(data.rtrPaid);
      if (data.rtrPaid > data.rentCost) throw new Error("Pembayaran RTR tidak boleh melebihi biaya RTR.");
      if (data.endDate < data.date) throw new Error("Tanggal pengembalian tidak boleh sebelum tanggal mulai.");
      if (data.depositReturned > data.deposit || (data.depositType === "payment" && data.depositReturned > 0)) throw new Error("Jaminan yang dikembalikan harus ≤ deposit dan hanya untuk deposit jaminan.");
      const saved = trip ? await put(`/api/trips/${trip.id}`, data) : await post("/api/trips", data);
      closeModal(); await loadData(); render();
      toast(trip ? "Perjalanan diperbarui" : "Perjalanan tersimpan", `${data.plate} · ${data.customer}`);
      if (saved.calendarSync && saved.calendarSync.status === "error") toast("Sinkronisasi kalender gagal", saved.calendarSync.message || "Gunakan tombol kalender atau periksa konfigurasi.", "error");
      else if (saved.calendarSync && saved.calendarSync.status === "ok") toast("Google Calendar diperbarui", "Jadwal sewa dan pengingat pengembalian sudah dikirim.");
    }});
    const form = $("#modalForm");
    const updateFinance = () => {
      const draft = Object.fromEntries(new FormData(form).entries());
      for (const key of ["customerCost", "rentCost", "deposit", "depositReturned", "paidAmount"]) draft[key] = parseMoney(draft[key]);
      const f = calcTripFinance(draft);
      const end = $('[name="endDate"]', form);
      const start = $('[name="date"]', form);
      if (start && end && end.value && end.value < start.value) end.setCustomValidity("Tanggal akhir harus pada atau setelah tanggal mulai.");
      else end?.setCustomValidity("");
      $("#tripLiveTotals").innerHTML = `<div><span>Keuntungan awal (sewa − RTR)</span><strong>${rupiah(f.margin)}</strong></div><div><span>DP sewa diperhitungkan</span><strong>${rupiah(f.downPayment)}</strong></div><div><span>Sisa pembayaran sewa</span><strong>${rupiah(f.rentBalance)}</strong></div><div><span>Sisa jaminan titipan</span><strong>${rupiah(f.securityDepositOutstanding)}</strong></div><div><span>Uang customer sudah diterima</span><strong>${rupiah(f.totalCashReceived)}</strong></div><small>Margin adalah estimasi sebelum BBM, driver, komisi dan biaya lainnya. Kas masuk nyata tetap dicatat terpisah di menu Kas.</small>`;
    };
    form.addEventListener("input", updateFinance);
    form.addEventListener("change", updateFinance);
    updateFinance();
  }
  const INVOICE_COLUMN_PRESETS = {
    semarang: [
      { key: "vehicle", label: "Jenis Mobil" },
      { key: "plate", label: "Nopol" },
      { key: "date", label: "Tanggal" },
      { key: "route", label: "Rute" },
      { key: "service", label: "Tipe Layanan" },
      { key: "days", label: "Hari" }
    ],
    medan: [
      { key: "vehicle", label: "Jenis Mobil" },
      { key: "plate", label: "Nopol" },
      { key: "date", label: "Tanggal" },
      { key: "route", label: "Rute" },
      { key: "service", label: "Tipe Layanan" },
      { key: "notes", label: "Keterangan" }
    ]
  };
  const INVOICE_BRANCH_PROFILES = {
    medan:{name:"Siahaan Rent Car Medan",address:"Medan, Indonesia",phone:"",email:"",signatureName:"Admin SRM",signatureRole:"Admin",logo:"logo.svg",stamp:"",signatureImage:"",stampSignatureImage:"",defaultNote:""},
    semarang:{name:"Siahaan Rent Car Medan",address:"Medan, Indonesia",phone:"",email:"",signatureName:"Admin SRM",signatureRole:"Admin",logo:"logo.svg",stamp:"",signatureImage:"",stampSignatureImage:"",defaultNote:""}
  };
  function invoiceBranchFrom(value) {
    return /semarang/i.test(String(value || "")) ? "semarang" : /medan|sumatra utara|deli serdang/i.test(String(value || "")) ? "medan" : "";
  }
  function defaultInvoiceColumns(branch = "medan") {
    return (INVOICE_COLUMN_PRESETS[branch] || INVOICE_COLUMN_PRESETS.medan).map(column => ({ ...column }));
  }
  function invoiceColumnsFor(invoice, branch) {
    if (Array.isArray(invoice.columns) && invoice.columns.length) {
      const seen = new Set();
      const columns = invoice.columns.slice(0, 10).map((column, index) => {
        const key = String(column.key || `custom_${index + 1}`).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48);
        const label = String(column.label || `Kolom ${index + 1}`).slice(0, 40);
        if (seen.has(key)) return null;
        seen.add(key);
        return { key, label };
      }).filter(Boolean);
      if (columns.length) return columns;
    }
    return defaultInvoiceColumns(branch);
  }
  function defaultInvoiceItemValues(linkedTrip, invoiceDate) {
    return {
      vehicle: linkedTrip?.vehicle || "",
      plate: linkedTrip?.plate || "",
      date: linkedTrip?.date || invoiceDate || today(),
      route: [linkedTrip?.pickup, linkedTrip?.destination || linkedTrip?.city].filter(Boolean).join(" - "),
      service: linkedTrip?.service || "",
      days: "1 Hari",
      notes: linkedTrip?.notes || ""
    };
  }
  function invoiceValuesForItem(item = {}, linkedTrip = null, invoiceDate = today()) {
    const legacy = {
      vehicle: item.vehicle || item.description || linkedTrip?.vehicle || "",
      plate: item.plate || linkedTrip?.plate || "",
      date: item.date || linkedTrip?.date || invoiceDate || today(),
      route: item.route || [linkedTrip?.pickup, linkedTrip?.destination || linkedTrip?.city].filter(Boolean).join(" - "),
      service: item.service || linkedTrip?.service || "",
      days: item.days || "1 Hari",
      notes: item.notes || ""
    };
    return { ...defaultInvoiceItemValues(linkedTrip, invoiceDate), ...legacy, ...(item.values && typeof item.values === "object" ? item.values : {}) };
  }
  function invoiceColumnEditor(columns) {
    return columns.map(column => `<div class="invoice-column-config" data-invoice-column>
      <input type="hidden" name="columnKey" value="${esc(column.key)}">
      <input type="text" name="columnLabel" data-column-label data-column-key="${esc(column.key)}" maxlength="40" value="${esc(column.label)}" aria-label="Nama kolom ${esc(column.label)}">
      <button type="button" class="icon-btn danger remove-invoice-column" data-key="${esc(column.key)}" title="Hapus kolom ${esc(column.label)}" aria-label="Hapus kolom">×</button>
    </div>`).join("");
  }
  function invoiceLine(item = {}, columns = [], linkedTrip = null, invoiceDate = today()) {
    const values = invoiceValuesForItem(item, linkedTrip, invoiceDate);
    const amount = item.amount !== undefined ? item.amount : (Number(item.qty) || 1) * (Number(item.unitPrice) || 0);
    return `<div class="invoice-line invoice-line-grid" style="--invoice-column-count:${Math.max(1, columns.length)}">
      ${columns.map(column => `<input type="text" data-col-key="${esc(column.key)}" aria-label="${esc(column.label)}" title="${esc(column.label)}" value="${esc(values[column.key] || "")}" placeholder="${esc(column.label)}">`).join("")}
      <input type="text" name="itemAmount" class="money-input" data-money-input="true" inputmode="numeric" autocomplete="off" aria-label="Total item rupiah" placeholder="Total (Rp)" value="${esc(formatMoney(amount))}" required>
      <button type="button" class="icon-btn danger remove-invoice-line" aria-label="Hapus baris invoice" title="Hapus baris">×</button>
    </div>`;
  }
  function collectInvoiceColumns(form = $("#modalForm")) {
    if (!form) return [];
    return $$("[data-invoice-column]", form).map((row, index) => ({
      key: String($('[name="columnKey"]', row)?.value || `custom_${index + 1}`),
      label: String($('[name="columnLabel"]', row)?.value || "").trim().slice(0, 40)
    })).filter(column => column.label).slice(0, 10);
  }
  function collectInvoiceDraftRows(form = $("#modalForm")) {
    if (!form) return [];
    return $$(".invoice-line", form).map(row => {
      const values = {};
      $$('[data-col-key]', row).forEach(input => { values[input.dataset.colKey] = input.value.trim(); });
      return { values, amount: parseMoney($('[name="itemAmount"]', row)?.value || 0) };
    });
  }
  function renderInvoiceLineHead(columns) {
    const head = $("#invoiceLineHead");
    if (!head) return;
    head.style.setProperty("--invoice-column-count", Math.max(1, columns.length));
    head.innerHTML = `${columns.map(column => `<span data-header-key="${esc(column.key)}">${esc(column.label)}</span>`).join("")}<span>Total (Rp)</span><span></span>`;
  }
  function renderInvoiceBuilderRows(items, columns, linkedTrip = null, invoiceDate = today()) {
    const lines = $("#invoiceLines");
    if (!lines) return;
    const safeItems = items.length ? items : [{ values: {}, amount: 0 }];
    lines.innerHTML = safeItems.map(item => invoiceLine(item, columns, linkedTrip, invoiceDate)).join("");
  }
  function invoiceForm(invoice = {}, trip = null) {
    const linkedTrip = trip || byId(state.data.trips, invoice.tripId);
    const settings = state.data.settings || {};
    const branch = invoice.branch || invoiceBranchFrom(linkedTrip?.city) || invoiceBranchFrom(settings.companyName) || "medan";
    const columns = invoiceColumnsFor(invoice, branch);
    const items = invoice.items?.length ? invoice.items : [{
      description: linkedTrip ? `Sewa kendaraan ${linkedTrip.vehicle} - ${linkedTrip.plate}` : "",
      qty: 1,
      unitPrice: linkedTrip?.customerCost || 0,
      values: defaultInvoiceItemValues(linkedTrip, invoice.date || today())
    }];
    const profile = INVOICE_BRANCH_PROFILES[branch];
    return `<div class="form-grid">
      <div class="modal-section-title">01 / Identitas invoice</div>
      ${field("branch", "Cabang invoice *", branch, "select", { required: true, options: [{ value: "medan", label: "Siahaan Rent Car Medan" }] })}
      ${field("customer", "Nama pelanggan / perusahaan *", invoice.customer || linkedTrip?.customer || "", "text", { required: true, placeholder: "Nama sesuai pemesanan" })}
      ${field("phone", "Nomor telepon", invoice.phone || linkedTrip?.phone || "", "tel", { placeholder: "Nomor WhatsApp" })}
      ${field("date", "Tanggal invoice", invoice.date || today(), "date", { required: true })}
      ${field("address", "Alamat pelanggan", invoice.address || "", "text", { full: true, placeholder: "Alamat pelanggan (opsional)" })}
      <input type="hidden" name="tripId" value="${esc(invoice.tripId || linkedTrip?.id || "")}">
      <div class="field full invoice-sign-option"><label><input name="includeStampSignature" type="checkbox" value="1" ${invoice.includeStampSignature ?? !!invoice.id ? "checked" : ""}> Sertakan kolom tanda tangan pada invoice</label><small>Aktifkan hanya jika invoice memerlukan TTD/cap. Untuk cap basah asli, tetap stempel dokumen hasil cetak secara fisik.</small></div>
      <div class="modal-section-title">02 / Kolom tabel invoice</div>
      <div class="field full"><label>Atur nama kolom tabel</label><div class="invoice-column-editor" id="invoiceColumns">${invoiceColumnEditor(columns)}</div><div class="invoice-column-add"><input type="text" id="newInvoiceColumnLabel" maxlength="40" placeholder="Nama kolom baru, contoh: Jam / Biaya antar"><button type="button" class="btn btn-soft btn-sm" id="addInvoiceColumn">＋ Tambah kolom</button></div><small class="invoice-help">Kolom “No.” dan “Total” dibuat otomatis. Nama kolom bisa diubah dan kolom tambahan akan tersimpan pada invoice.</small></div>
      <div class="modal-section-title">03 / Rincian tagihan</div>
      <div class="field full"><label>Isi tabel invoice</label><div class="invoice-builder-scroll"><div class="invoice-line-head" id="invoiceLineHead" style="--invoice-column-count:${Math.max(1, columns.length)}">${columns.map(column => `<span data-header-key="${esc(column.key)}">${esc(column.label)}</span>`).join("")}<span>Total (Rp)</span><span></span></div><div class="line-items" id="invoiceLines">${items.map(item => invoiceLine(item, columns, linkedTrip, invoice.date || today())).join("")}</div></div><button class="text-link" type="button" id="addInvoiceLine" style="margin-top:10px">＋ Tambah baris kendaraan / biaya</button></div>
      ${field("discount", "Diskon (Rp)", invoice.discount ?? 0, "text", { currency: true, placeholder: "0" })}
      ${field("taxRate", "Pajak (%)", invoice.taxRate ?? 0, "number", { attrs: 'min="0" max="20" step="0.5"' })}
      ${field("paid", "Pembayaran diterima (Rp)", invoice.paid ?? (linkedTrip ? calcTripFinance(linkedTrip).rentPaid : 0), "text", { currency: true, placeholder: "0" })}
      ${field("notes", "Keterangan invoice", invoice.notes ?? profile.defaultNote, "textarea", { full: true, placeholder: "Keterangan tambahan yang dicetak di invoice" })}
      </div><div class="invoice-totals" id="invoiceLiveTotals"></div>`;
  }
  function bindInvoiceForm(linkedTrip = null, invoiceDate = today()) {
    const form = $("#modalForm");
    const updateTotals = () => {
      const rows = collectInvoiceDraftRows(form);
      const subtotal = rows.reduce((total, row) => total + row.amount, 0);
      const discount = Math.min(subtotal, parseMoney($('[name="discount"]', form)?.value || 0));
      const taxRate = Math.min(20, Math.max(0, Number($('[name="taxRate"]', form)?.value) || 0));
      const tax = Math.round((subtotal - discount) * taxRate / 100);
      const total = subtotal - discount + tax;
      const paid = Math.min(total, parseMoney($('[name="paid"]', form)?.value || 0));
      $("#invoiceLiveTotals").innerHTML = `<div class="invoice-total-row"><span>Subtotal</span><strong>${rupiah(subtotal)}</strong></div><div class="invoice-total-row"><span>Diskon</span><strong>− ${rupiah(discount)}</strong></div><div class="invoice-total-row"><span>Pajak (${taxRate}%)</span><strong>${rupiah(tax)}</strong></div><div class="invoice-total-row grand"><span>Grand Total</span><strong>${rupiah(total)}</strong></div><div class="invoice-total-row"><span>Sisa tagihan</span><strong>${rupiah(total - paid)}</strong></div>`;
    };
    const redraw = (columns, rows) => {
      $("#invoiceColumns").innerHTML = invoiceColumnEditor(columns);
      renderInvoiceLineHead(columns);
      renderInvoiceBuilderRows(rows, columns, linkedTrip, invoiceDate);
      updateTotals();
    };
    form.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.id === "addInvoiceColumn") {
        const labelInput = $("#newInvoiceColumnLabel", form);
        const label = String(labelInput?.value || "").trim().slice(0, 40);
        if (!label) return toast("Nama kolom belum diisi", "Tulis nama kolom terlebih dahulu.", "error");
        const columns = collectInvoiceColumns(form);
        if (columns.length >= 10) return toast("Batas kolom tercapai", "Maksimal 10 kolom tambahan/utama di tabel invoice.", "error");
        const rows = collectInvoiceDraftRows(form);
        const key = `custom_${Date.now().toString(36)}`;
        columns.push({ key, label });
        rows.forEach(row => { row.values[key] = ""; });
        redraw(columns, rows);
        if (labelInput) labelInput.value = "";
      }
      if (button.classList.contains("remove-invoice-column")) {
        const columns = collectInvoiceColumns(form);
        if (columns.length <= 1) return toast("Minimal satu kolom", "Invoice harus memiliki setidaknya satu kolom rincian.", "error");
        const rows = collectInvoiceDraftRows(form);
        const key = button.dataset.key;
        redraw(columns.filter(column => column.key !== key), rows.map(row => { delete row.values[key]; return row; }));
      }
      if (button.id === "addInvoiceLine") {
        const columns = collectInvoiceColumns(form);
        const rows = collectInvoiceDraftRows(form);
        rows.push({ values: { date: invoiceDate || today() }, amount: 0 });
        renderInvoiceBuilderRows(rows, columns, linkedTrip, invoiceDate);
        updateTotals();
      }
      if (button.classList.contains("remove-invoice-line")) {
        const rows = collectInvoiceDraftRows(form);
        if (rows.length <= 1) return toast("Minimal satu baris", "Invoice harus memiliki setidaknya satu baris rincian.", "error");
        rows.splice($$(".invoice-line", form).indexOf(button.closest(".invoice-line")), 1);
        renderInvoiceBuilderRows(rows, collectInvoiceColumns(form), linkedTrip, invoiceDate);
        updateTotals();
      }
    });
    form.addEventListener("input", event => {
      if (event.target.matches("[name='columnLabel']")) {
        const header = $(`[data-header-key="${CSS.escape(event.target.dataset.columnKey || "")}"]`, form);
        if (header) header.textContent = event.target.value || "Kolom";
      }
      if (event.target.closest("#invoiceLines") || ["discount", "taxRate", "paid"].includes(event.target.name)) updateTotals();
    });
    form.addEventListener("change", event => {
      if (event.target.name !== "branch") return;
      const rows = collectInvoiceDraftRows(form);
      const branch = event.target.value === "semarang" ? "semarang" : "medan";
      const columns = defaultInvoiceColumns(branch);
      const notes = $('[name="notes"]', form);
      if (notes && (!notes.value.trim() || Object.values(INVOICE_BRANCH_PROFILES).some(profile => notes.value === profile.defaultNote))) notes.value = INVOICE_BRANCH_PROFILES[branch].defaultNote;
      redraw(columns, rows);
    });
    updateTotals();
  }
  function openInvoiceModal(invoice = null, trip = null) {
    const linkedTrip = trip || byId(state.data.trips, invoice?.tripId);
    const invoiceDate = invoice?.date || today();
    modal({ title: invoice ? "Edit invoice" : "Buat invoice", subtitle: "BILLING / INVOICE BUILDER", body: invoiceForm(invoice || {}, linkedTrip), submitText: invoice ? "Simpan invoice" : "Buat invoice", wide: true, footerNote: "Format tabel bisa disesuaikan. Nomor invoice dibuat otomatis setelah disimpan.", onSubmit: async form => {
      const data = Object.fromEntries(new FormData(form).entries());
      const columns = collectInvoiceColumns(form);
      const draftRows = collectInvoiceDraftRows(form);
      data.branch = data.branch === "semarang" ? "semarang" : "medan";
      data.columns = columns;
      data.items = draftRows.filter(row => row.amount > 0 || Object.values(row.values).some(value => String(value || "").trim())).map(row => {
        const description = row.values.vehicle || row.values.notes || row.values.route || Object.values(row.values).find(value => String(value || "").trim()) || "Item invoice";
        return { description, qty: 1, unitPrice: row.amount, values: row.values };
      });
      data.discount = parseMoney(data.discount);
      data.taxRate = Number(data.taxRate) || 0;
      data.paid = parseMoney(data.paid);
      data.includeStampSignature = !!$('[name="includeStampSignature"]', form)?.checked;
      const saved = invoice ? await put(`/api/invoices/${invoice.id}`, data) : await post("/api/invoices", data);
      closeModal(); await loadData(); render(); toast(invoice ? "Invoice diperbarui" : "Invoice berhasil dibuat", `${saved.number} · ${rupiah(saved.total)}`);
    }});
    bindInvoiceForm(linkedTrip, invoiceDate);
  }
  function openCashModal(entry = null, defaultType = "income") {
    const cash = entry || {};
    const body = `<div class="form-grid">
      ${field("type", "Jenis transaksi", cash.type || defaultType, "select", { options: [{ value: "income", label: "Kas masuk" }, { value: "expense", label: "Kas keluar" }] })}
      ${field("date", "Tanggal", cash.date || today(), "date", { required: true })}
      ${field("bankAccount", "Rekening transaksi", cash.bankAccount || suggestedBank(cash.category), "select", {options:[{value:"",label:"Belum ditentukan"},... ["Mandiri","BCA","Tunai"].map(v=>({value:v,label:v}))]})}
      ${field("category", "Kategori *", cash.category || "", "text", { required: true, placeholder: "Fee bulanan, Google Ads, deposit, pembayaran RTR…" })}
      ${field("amount", "Nominal (Rp) *", cash.amount ?? "", "number", { required: true, currency: true, placeholder: "0" })}
      ${field("method", "Metode pembayaran", cash.method || "Transfer", "select", { options: [{ value: "Tunai", label: "Tunai" }, { value: "Transfer", label: "Transfer" }, { value: "QRIS", label: "QRIS" }, { value: "Debit", label: "Debit" }, { value: "Lainnya", label: "Lainnya" }] })}
      ${field("reference", "Referensi / nomor bukti", cash.reference || "", "text", { placeholder: "Nomor kuitansi / transfer" })}
      ${field("tripId", "Tautkan perjalanan (opsional)", cash.tripId || "", "select", { options: [{ value: "", label: "Tidak ditautkan" }, ...state.data.trips.map(t => ({ value: t.id, label: `${t.plate} · ${t.customer}` }))] })}
      ${field("profitAffecting", "Untuk Kas Keluar: apakah ini biaya tambahan yang mengurangi laba?", String(cash.profitAffecting ?? (WRFinance.isProfitExpense({ ...cash, type: cash.type || defaultType }) ? true : false)), "select", {full:true, options:[{value:'true',label:'Ya — biaya operasional, mengurangi laba'},{value:'false',label:'Tidak — setoran RTR sudah terhitung / pengembalian deposit / perpindahan kas'}]})}
      <div class="field full"><small class="field-note">Kas Masuk memengaruhi saldo kas, tetapi laba tetap dihitung dari perjalanan agar tidak dihitung dua kali. Untuk setoran RTR yang sudah masuk biaya perjalanan, pilih Tidak.</small></div>
      ${field("description", "Keterangan *", cash.description || "", "text", { required: true, full: true, placeholder: "Keterangan transaksi kas" })}
      ${field("notes", "Catatan tambahan", cash.notes || "", "textarea", { full: true, placeholder: "Catatan internal" })}
      </div>`;
    modal({ title: entry ? "Edit transaksi kas" : "Catat kas masuk / keluar", subtitle: "FINANCE / CASHBOOK", body, submitText: entry ? "Simpan perubahan" : "Simpan transaksi", onSubmit: async form => {
      const data = Object.fromEntries(new FormData(form).entries()); data.amount = parseMoney(data.amount); data.profitAffecting = data.profitAffecting === "true"; if(!data.bankAccount) throw Error("Pilih rekening transaksi terlebih dahulu."); if(/pribadi|keluarga|deposit|jaminan/i.test(data.category)) data.profitAffecting=false;
      await (entry ? put(`/api/cash/${entry.id}`, data) : post("/api/cash", data));
      closeModal(); await loadData(); render(); toast(entry ? "Transaksi diperbarui" : "Transaksi kas tersimpan", `${data.type === "income" ? "Kas masuk" : "Kas keluar"} · ${rupiah(data.amount)}`);
    }});
    // Saran otomatis: kategori RTR/pengembalian jaminan tidak mengurangi laba lagi.
    const cashForm = $("#modalForm");
    let classificationEdited = !!entry;
    const bankSelect=$('[name="bankAccount"]',cashForm);let bankEdited=!!entry?.bankAccount;bankSelect.addEventListener('change',()=>bankEdited=true);$('[name="category"]',cashForm).addEventListener('input',()=>{if(!bankEdited)bankSelect.value=suggestedBank($('[name="category"]',cashForm).value);});
    $('[name="profitAffecting"]',cashForm).addEventListener("change", () => { classificationEdited = true; });
    const suggestClassification = () => {
      if (classificationEdited) return;
      const type = $('[name="type"]',cashForm)?.value || 'income';
      const category = $('[name="category"]',cashForm)?.value || '';
      $('[name="profitAffecting"]',cashForm).value = (type==='expense' && WRFinance.isProfitExpense({type,category})) ? 'true' : 'false';
    };
    $('[name="category"]',cashForm).addEventListener("input",suggestClassification);
    $('[name="type"]',cashForm).addEventListener("change",suggestClassification);
    suggestClassification();
  }
  function invoicePreview(invoice) {
    const settings = state.data.settings || {};
    const trip = byId(state.data.trips, invoice.tripId);
    const branch = invoice.branch || invoiceBranchFrom(trip?.city) || invoiceBranchFrom(settings.companyName) || "medan";
    const baseProfile = INVOICE_BRANCH_PROFILES[branch] || INVOICE_BRANCH_PROFILES.medan;
    const profile = {...baseProfile,name:settings.companyName || baseProfile.name,address:settings.address || baseProfile.address,phone:settings.phone || '',email:settings.email || '',signatureName:"Admin SRM",signatureRole:"Admin",signatureImage:"",stamp:"",stampSignatureImage:"",logo:"logo.svg"};
    const columns = invoiceColumnsFor(invoice, branch);
    const items = Array.isArray(invoice.items) ? invoice.items : [];
    const longDate = value => {
      if (!value) return "—";
      const date = new Date(String(value).length === 10 ? `${value}T12:00:00` : value);
      return Number.isNaN(date.getTime()) ? esc(value) : new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric" }).format(date);
    };
    const itemValue = (item, key) => {
      const values = invoiceValuesForItem(item, trip, invoice.date || today());
      return values[key] || "";
    };
    const rows = items.map((item, index) => {
      const cells = columns.map(column => `<td>${esc(itemValue(item, column.key) || "")}</td>`).join("");
      const lineTotal = (Number(item.qty) || 1) * (Number(item.unitPrice) || 0);
      return `<tr><td class="invoice-no">${index + 1}</td>${cells}<td class="invoice-cell-total">${rupiah(lineTotal)}</td></tr>`;
    }).join("");
    const emptyCount = 0; // A4: render only actual items
    const blankRows = Array.from({ length: emptyCount }, () => `<tr class="invoice-empty-row"><td>&nbsp;</td>${columns.map(() => "<td>&nbsp;</td>").join("")}<td>&nbsp;</td></tr>`).join("");
    const subtotal = Number(invoice.subtotal) || items.reduce((sum, item) => sum + (Number(item.qty) || 1) * (Number(item.unitPrice) || 0), 0);
    const discount = Number(invoice.discount) || 0;
    const tax = Number(invoice.tax) || 0;
    const total = Number(invoice.total) || Math.max(0, subtotal - discount + tax);
    const paid = Number(invoice.paid) || 0;
    const hasPaymentBreakdown = discount > 0 || tax > 0 || paid > 0;
    const bankHtml = settings.bank || settings.account ? `<div class="invoice-bank-account"><strong>${esc(settings.bank || "")}</strong><span>${esc(settings.account || "")}</span></div>` : '<div class="invoice-bank-account"><span>Informasi rekening belum diisi.</span></div>';
    const invoiceAssetUrl = value => {
      const raw = String(value || "").trim();
      if (!raw) return "";
      if (LOCAL_ART[raw.replace(/^\/+/, "")]) return LOCAL_ART[raw.replace(/^\/+/, "")];
      if (/^(?:data:|blob:|https?:\/\/|\/\/)/i.test(raw)) return raw;
      // Gunakan path relatif terhadap lokasi aplikasi agar aset tetap tampil
      // jika website dipasang di subfolder hosting, bukan hanya di domain root.
      return new URL(raw.replace(/^\/+/, ""), document.baseURI).href;
    };
    const logoSrc = invoiceAssetUrl(profile.logo || "assets/wrs-logo.png");
    const stampHtml = profile.stamp ? `<img class="invoice-stamp" src="${esc(invoiceAssetUrl(profile.stamp))}" alt="Stempel ${esc(profile.name)}">` : "";
    const signatureVisual = profile.signatureImage ? `<img class="invoice-signature-image" src="${esc(invoiceAssetUrl(profile.signatureImage))}" alt="Tanda tangan ${esc(profile.signatureName)}">` : `<div class="invoice-signature-space"></div>`;
    const combinedStampSignatureHtml = profile.stampSignatureImage
      ? `<img class="invoice-stamp-signature" src="${esc(invoiceAssetUrl(profile.stampSignatureImage))}" alt="Cap dan tanda tangan ${esc(profile.name)}">`
      : "";
    const signatureArtClass = profile.stampSignatureImage ? "has-combined-signature" : (profile.stamp ? "has-stamp" : "");
    const signatureArtContent = profile.stampSignatureImage ? combinedStampSignatureHtml : `${stampHtml}${signatureVisual}`;
    const showStampSignature = invoice.includeStampSignature !== false;
    const grandTotalRow = `<tr class="invoice-grand-total"><td colspan="${columns.length + 1}" class="invoice-grand-label">Grand Total :</td><td class="invoice-grand-amount">${rupiah(total)}</td></tr>`;
    return `<div class="invoice-paper invoice-document ${items.length <= 3 ? "invoice-short" : ""} ${columns.length > 7 ? "invoice-many-columns" : ""}">
      <div class="invoice-document-top">
        <div class="invoice-document-logo"><img src="${esc(logoSrc)}" alt="Logo ${esc(profile.name)}"></div>
        <div class="invoice-company-details"><h1>${esc(profile.name)}</h1><p>${esc(profile.address)}<br>Telp/WA: ${esc(profile.phone)}<br>Email: ${esc(profile.email)}</p></div>
        <div class="invoice-document-badge"><strong>INVOICE</strong><span>No: ${esc(invoice.number || "—")}</span></div>
      </div>
      <div class="invoice-document-recipient"><div><span>Yth.</span><strong>${esc(invoice.customer || "—")}</strong>${invoice.address ? `<p>${esc(invoice.address)}</p>` : ""}${invoice.phone ? `<p>Telp/WA: ${esc(invoice.phone)}</p>` : ""}</div><div class="invoice-document-date"><strong>${"Medan"}, ${longDate(invoice.date)}</strong></div></div>
      <div class="invoice-document-table-wrap"><table class="invoice-document-table"><thead><tr><th class="invoice-no">No</th>${columns.map(column => `<th>${esc(column.label)}</th>`).join("")}<th class="invoice-table-total-head">Total</th></tr></thead><tbody>${rows}${blankRows}${grandTotalRow}</tbody></table></div>
      ${invoice.notes ? `<div class="invoice-document-note"><strong>Keterangan:</strong> ${esc(invoice.notes)}</div>` : ""}
      ${hasPaymentBreakdown ? `<div class="invoice-print-summary"><div><span>Subtotal</span><strong>${rupiah(subtotal)}</strong></div>${discount ? `<div><span>Diskon</span><strong>− ${rupiah(discount)}</strong></div>` : ""}${tax ? `<div><span>Pajak</span><strong>${rupiah(tax)}</strong></div>` : ""}<div><span>Sudah dibayar</span><strong>${rupiah(paid)}</strong></div><div class="invoice-print-balance"><span>Sisa tagihan</span><strong>${rupiah(Math.max(0, total - paid))}</strong></div></div>` : ""}
      <div class="invoice-document-bottom"><section class="invoice-bank-panel"><h3>BANK TRANSFER</h3>${bankHtml}</section><div class="invoice-thanks">${esc(settings.invoiceFooter && settings.invoiceFooter !== "Terima kasih telah mempercayakan perjalanan Anda kepada kami." ? settings.invoiceFooter : "Terima Kasih!")}</div><section class="invoice-signature"><span>Hormat Kami</span><strong>${esc(profile.name)}</strong><div class="invoice-signature-art ${showStampSignature ? signatureArtClass : ""}">${showStampSignature ? signatureArtContent : `<div class="invoice-signature-space"></div>`}</div><strong>${esc(profile.signatureName)}</strong><span>${esc(profile.signatureRole)}</span></section></div>
    </div>`;
  }
  async function downloadIndividualInvoice(invoice, customHtml=null, previewWindow=null) {
    const wrapper=document.createElement('div');wrapper.innerHTML=customHtml??invoicePreview(invoice);
    const doc=wrapper.firstElementChild, W=1190,H=1684,M=60,TW=W-2*M;let canvas,ctx,y;const pages=[];
    const lines=(value,width,size=23,bold=false)=>{ctx.font=`${bold?'bold ':''}${size}px Arial`;const out=[];for(const para of String(value||'').split(/\n/)){let line='';for(const word of para.split(/\s+/)){if(line&&ctx.measureText(line+' '+word).width>width){out.push(line);line='';}let part=word;while(ctx.measureText(part).width>width&&part.length>1){let n=1;while(n<part.length&&ctx.measureText(part.slice(0,n+1)).width<=width)n++;out.push(part.slice(0,n));part=part.slice(n);}line+=(line?' ':'')+part;}out.push(line);}return out;};
    const text=(v,x,top,size=23,bold=false,color='#172b43')=>{ctx.font=`${bold?'bold ':''}${size}px Arial`;ctx.fillStyle=color;ctx.fillText(v,x,top+size);};
    const block=(v,x,width,size=23,bold=false)=>{const ls=lines(v,width,size,bold);ls.forEach((l,i)=>text(l,x,y+i*(size+7),size,bold));y+=ls.length*(size+7)+12;};
    const content=e=>e?Array.from(e.childNodes).map(n=>n.nodeName==='BR'?'\n':n.nodeType===3?n.textContent:content(n)).join(' ').trim():'';
    const save=()=>{if(!canvas)return;pages.push(canvas.toDataURL('image/jpeg',.91).split(',')[1]);};
    const start=()=>{save();canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#087f8c';ctx.fillRect(M,M,TW,7);y=M+25;};
    const image=async(el,x,top,w,h)=>{if(!el)return;const im=new Image();im.src=el.src;await im.decode();const f=Math.min(w/im.width,h/im.height);ctx.save();if(el.classList.contains("invoice-signature-image"))ctx.globalCompositeOperation="multiply";ctx.drawImage(im,x+(w-im.width*f)/2,top+(h-im.height*f)/2,im.width*f,im.height*f);ctx.restore();};
    start();const logo=doc.querySelector('.invoice-document-logo img,header img');if(logo)await image(logo,M,y,140,140);const head=doc.querySelector('.invoice-company-details,header');const title=head?.querySelector('h1,h2')?.textContent||'SIAHAAN RENT CAR';const topY=y;y+=5;block(title,M+160,TW-160,32,true);block(content(head?.querySelector('p')),M+160,TW-160,19);y=Math.max(y,topY+140);block(invoice.number||'INVOICE',M,TW,27,true);const recip=doc.querySelector('.invoice-document-recipient')||doc.querySelector('header + p');if(recip){const left=recip.firstElementChild,right=recip.lastElementChild;const ry=y;block(content(left),M,TW*.56,21);const ly=y;y=ry;block(content(right),M+TW*.60,TW*.40,21);y=Math.max(y,ly)+8;}
    const table=doc.querySelector('table');const headers=Array.from(table.querySelectorAll('thead th')).map(e=>e.textContent.trim());const cols=headers.length;const weights=headers.map((h,i)=>i===0?.45:/^total$/i.test(h)?1.18:/rute|keterangan/i.test(h)?1.35:/tanggal/i.test(h)?1.05:1);const weightSum=weights.reduce((a,b)=>a+b,0);const widths=weights.map(w=>TW*w/weightSum);const rowLines=vals=>vals.map((v,i)=>lines(v,widths[i]-14,19));
    const draw=(ls,header=false)=>{const hh=Math.max(...ls.map(a=>a.length))*25+16;let x=M;ls.forEach((a,i)=>{ctx.fillStyle=header?'#e6eff2':'#fff';ctx.fillRect(x,y,widths[i],hh);ctx.strokeStyle='#9aaab2';ctx.strokeRect(x,y,widths[i],hh);a.forEach((l,j)=>text(l,x+7,y+6+j*25,19,header));x+=widths[i];});y+=hh;};
    const header=()=>draw(rowLines(headers),true);header();for(const tr of table.querySelectorAll('tbody tr')){if(tr.classList.contains('invoice-empty-row')||tr.classList.contains('invoice-grand-total'))continue;const ls=rowLines(Array.from(tr.cells).map(e=>content(e)));let offset=0;const max=Math.max(...ls.map(a=>a.length));while(offset<max){let cap=Math.floor((H-M-100-y-16)/25);if(cap<1){start();block(invoice.number||'INVOICE',M,TW,25,true);header();cap=Math.floor((H-M-100-y-16)/25);}const count=Math.min(cap,max-offset);draw(ls.map(a=>a.slice(offset,offset+count)));offset+=count;}}
    const summaryRows=Array.from(doc.querySelectorAll('.invoice-print-summary > div')).map(e=>[e.querySelector('span')?.textContent||'',e.querySelector('strong')?.textContent||'']);
    const grand=doc.querySelector('.invoice-grand-amount')?.textContent;
    const note=content(doc.querySelector('.invoice-document-note'));
    const bank=doc.querySelector('.invoice-bank-panel'),sig=doc.querySelector('.invoice-signature');
    const accounts=bank?Array.from(bank.querySelectorAll('.invoice-bank-account')):[];
    const footerHeight=430, summaryHeight=(summaryRows.length+(grand?1:0))*42+(note?lines(note,TW,19).length*26+16:0)+35;
    if(y+summaryHeight+footerHeight>H-M){start();block(invoice.number||'INVOICE',M,TW,25,true);}
    y+=15;
    const moneyRow=(label,value,highlight=false)=>{const x=M+TW*.53,w=TW*.47;ctx.fillStyle=highlight?'#e6eff2':'#fff';ctx.fillRect(x,y,w,40);ctx.strokeStyle='#cbd5e1';ctx.beginPath();ctx.moveTo(x,y+40);ctx.lineTo(x+w,y+40);ctx.stroke();text(label,x+12,y+5,20,highlight);ctx.font=`${highlight?'bold ':''}20px Arial`;text(value,x+w-12-ctx.measureText(value).width,y+5,20,highlight);y+=42;};
    if(grand)moneyRow('Grand Total',grand,true);
    for(const [label,value] of summaryRows)moneyRow(label,value,label==='Sisa tagihan');
    if(note){y+=10;block(note,M,TW,19);}
    y=Math.max(y+24,H-M-footerHeight);const footerY=y;
    if(bank){const bw=TW*.49;ctx.fillStyle='#e6eff2';ctx.fillRect(M,y,bw,36);text('BANK TRANSFER',M+12,y+4,20,true);y+=42;for(const account of accounts){text(account.querySelector('strong')?.textContent||'',M+12,y,19,true);y+=25;for(const span of account.querySelectorAll('span')){const ls=lines(span.textContent,bw-24,18);ls.forEach((l,i)=>text(l,M+12,y+i*22,18));y+=ls.length*22;}y+=9;}}
    const bankEnd=y;
    if(sig){y=footerY;const sx=M+TW*.58,sw=TW*.42;const center=(v,size,bold=false)=>{const ls=lines(v,sw,size,bold);ctx.font=`${bold?'bold ':''}${size}px Arial`;for(const l of ls){text(l,sx+(sw-ctx.measureText(l).width)/2,y,size,bold);y+=size+7;}y+=8;};center('Hormat Kami',21);center(sig.querySelector('strong')?.textContent,21,true);const art=sig.querySelector('.invoice-signature-art');if(art){const combined=art.querySelector('.invoice-stamp-signature'),stamp=art.querySelector('.invoice-stamp'),signature=art.querySelector('.invoice-signature-image');if(combined)await image(combined,sx,y,sw,180);else{if(stamp)await image(stamp,sx,y,sw,180);if(signature)await image(signature,sx+sw*.18,y+35,sw*.64,128);}y+=190;}const strong=sig.querySelectorAll('strong');center(strong[strong.length-1]?.textContent,23,true);ctx.strokeStyle='#334155';ctx.beginPath();ctx.moveTo(sx+sw*.35,y-3);ctx.lineTo(sx+sw*.65,y-3);ctx.stroke();center(sig.lastElementChild?.textContent,18);}
    y=Math.max(y,bankEnd)+12;const thanks=doc.querySelector('.invoice-thanks')?.textContent;if(thanks){ctx.font='20px Arial';text(thanks,M+(TW-ctx.measureText(thanks).width)/2,y,20);}
    save();const objects=['','<< /Type /Catalog /Pages 2 0 R >>',''];const kids=[];for(const page of pages){const id=objects.length,k=id+1,c=id+2;const hex=Array.from(atob(page),ch=>ch.charCodeAt(0).toString(16).padStart(2,'0')).join('')+'>';kids.push(`${id} 0 R`);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.2756 841.8898] /Resources << /XObject << /Im ${k} 0 R >> >> /Contents ${c} 0 R >>`,`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length ${hex.length} >>\nstream\n${hex}\nendstream`,'<< /Length 35 >>\nstream\nq 595.2756 0 0 841.8898 0 0 cm /Im Do Q\nendstream');objects[c]=`<< /Length ${'q 595.2756 0 0 841.8898 0 0 cm /Im Do Q'.length} >>\nstream\nq 595.2756 0 0 841.8898 0 0 cm /Im Do Q\nendstream`; }objects[2]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;let pdf='%PDF-1.4\n',offsets=[];for(let i=1;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i} 0 obj\n${objects[i]}\nendobj\n`;}const xref=pdf.length;pdf+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`+offsets.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;const url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download=String(invoice.number||'Invoice').replace(/[^a-zA-Z0-9_-]+/g,'-')+'.pdf';if(previewWindow && !previewWindow.closed){previewWindow.location.replace(url);setTimeout(()=>URL.revokeObjectURL(url),300000);}else{document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  }
  function closeInvoicePrintPreview() {
    const root = document.getElementById("wrm-print-root");
    if (root) root.remove();
    document.body.classList.remove("wrm-invoice-print-preview");
  }
  function printInvoiceDocument(invoice, customHtml = null) {
    // Jangan memakai window.open()/document.write(): iOS Safari kadang mengirim
    // halaman popup kosong ke AirPrint. Cetak DOM yang sedang aktif agar isi
    // invoice pasti berada pada dokumen yang sama dengan tombol Cetak.
    closeInvoicePrintPreview();
    const root = document.createElement("section");
    root.id = "wrm-print-root";
    root.className = "wrm-print-root";
    root.setAttribute("aria-label", "Pratinjau cetak invoice");
    root.innerHTML = `<div class="print-toolbar"><strong>${esc(invoice.number || "Invoice WR")}</strong><div class="print-toolbar-actions"><button id="wrmPrintNow" type="button">Cetak / Simpan PDF</button><button id="wrmClosePrint" type="button" class="print-back-button">Kembali ke invoice</button></div><small>Di Chrome: buka Setelan lainnya dan nonaktifkan Header dan footer jika masih muncul. Di iPhone: tekan Cetak / Simpan PDF. Pada pratinjau iOS, lebarkan halaman dengan dua jari lalu gunakan Bagikan → Simpan ke File.</small></div><main id="print-document">${customHtml ?? invoicePreview(invoice)}</main>`;
    document.body.append(root);
    document.body.classList.add("wrm-invoice-print-preview");
    root.querySelector("#wrmPrintNow").addEventListener("click", () => {
      // Panggil langsung dari interaksi pengguna; ini lebih konsisten di Safari iOS.
      window.print();
    });
    root.querySelector("#wrmClosePrint").addEventListener("click", closeInvoicePrintPreview);
    root.querySelectorAll("img").forEach(image => { image.loading = "eager"; });
    root.scrollTop = 0;
  }
  function viewInvoice(invoice) {
    if (!invoice) return;
    let showSeal = invoice.includeStampSignature !== false;
    const draft = () => ({ ...invoice, includeStampSignature: showSeal });
    modal({ title: invoice.number, subtitle: "INVOICE PREVIEW / CETAK PDF", body: invoicePreview(draft()), wide: true, footerNote: "Cetak membuka PDF A4. Gunakan ikon cetak pada penampil PDF; jika tab diblokir, PDF diunduh." });
    const foot = $("#modalRoot .modal-footer-actions");
    foot.insertAdjacentHTML("afterbegin", `<button class="btn btn-soft" id="editPreviewInvoice">✎ Edit</button><button class="btn btn-soft" id="toggleInvoiceSeal" type="button"></button><button class="btn btn-primary" id="printInvoice" type="button">Cetak ↗</button><button class="btn btn-primary" id="downloadInvoice" type="button">↓ Unduh PDF</button>`);
    const updateToggle = () => { $("#toggleInvoiceSeal").textContent = showSeal ? "✓ TTD + cap: tampil" : "＋ Tambah TTD + cap"; };
    updateToggle();
    $("#toggleInvoiceSeal").addEventListener("click", () => {
      showSeal = !showSeal;
      $("#modalRoot .modal-body").innerHTML = invoicePreview(draft());
      updateToggle();
    });
    $("#printInvoice").addEventListener("click", () => {
      const tab=window.open("about:blank","_blank");
      if(tab){tab.document.title="Invoice A4";tab.document.body.textContent="Menyiapkan invoice A4…";}
      downloadIndividualInvoice(draft(),null,tab).catch(e=>{if(tab&&!tab.closed)tab.close();toast("Gagal membuat PDF",e.message,"error");});
    });
    $("#downloadInvoice").addEventListener("click", () => downloadIndividualInvoice(draft()).catch(e=>toast("Gagal membuat PDF",e.message,"error")));
    $("#editPreviewInvoice").addEventListener("click", () => { closeModal(); openInvoiceModal(invoice); });
  }
  function googleCalendarUrl(trip) {
    const start = (trip.startAt || `${trip.date}T09:00`).replace(/[-:]/g, "").slice(0, 13) + "00";
    const endDate = trip.endDate || trip.finishAt?.slice(0,10) || trip.date;
    const end = (trip.finishAt && trip.finishAt.startsWith(endDate) ? trip.finishAt : `${endDate}T17:00`).replace(/[-:]/g, "").slice(0, 13) + "00";
    const params = new URLSearchParams({ action:"TEMPLATE", text:`Sewa ${trip.plate} — ${trip.customer}`, dates:`${start}/${end}`, ctz:"Asia/Jakarta",
      details:`Mobil: ${trip.vehicle} (${trip.plate})\nCustomer: ${trip.customer}\nTelepon: ${trip.phone || "-"}\nMulai: ${trip.date}\nSelesai: ${endDate}\nRute: ${trip.pickup || ""} - ${trip.destination || ""}`, location:trip.pickup || trip.city || "" });
    return `https://calendar.google.com/calendar/render?${params}`;
  }

  // PDF lokal, tanpa layanan eksternal. A4 landscape, header tabel berulang.
  function buildReportPdf(title, period, sections) {
    const W=842,H=595,M=32, TW=W-M*2, pages=[];
    let ops=[], y=0;
    const clean=v=>String(v??"").normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2013\u2014]/g,'-').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[^\x20-\x7e\n]/g,'?');
    const pdfstr=v=>clean(v).replace(/([\\()])/g,'\\$1').replace(/\n/g,' ');
    const text=(x,top,v,size=9,bold=false,color='0.12 0.20 0.25')=>ops.push(`${color} rg BT /${bold?'F2':'F1'} ${size} Tf 1 0 0 1 ${x} ${H-top} Tm (${pdfstr(v)}) Tj ET`);
    const rect=(x,top,w,h,color)=>ops.push(`${color} rg ${x} ${H-top-h} ${w} ${h} re f`);
    const glyphWidths=[278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 1015, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584];
    const measure=(v,size)=>[...v].reduce((n,c)=>n+(glyphWidths[c.charCodeAt(0)-32]||1000)*size/1000,0);
    const wrap=(v,w,size)=>clean(v).split('\n').flatMap(line=>{const out=[];let cur='';for(let word of line.split(/\s+/)){if(cur&&measure(cur+' '+word,size)>w-12){out.push(cur);cur='';}while(measure(word,size)>w-12){let n=1;while(n<word.length&&measure(word.slice(0,n+1),size)<=w-12)n++;out.push(word.slice(0,n));word=word.slice(n);}cur+=(cur?' ':'')+word;}out.push(cur);return out;});
    const finish=()=>{if(!ops.length)return;text(M,H-19,'SRM Operations | Dokumen internal',8);text(W-110,H-19,`Halaman ${pages.length+1}`,8);pages.push(ops.join('\n'));ops=[];};
    const start=()=>{finish();rect(M,29,TW,5,'0.03 0.47 0.51');text(M,53,'SIAHAAN RENT CAR | SRM OPERATIONS',13,true);text(M,76,title,17,true);text(M,94,period,10);y=112;};
    start();
    for(const sec of sections){
      const cols=sec.headers, weights=sec.widths||cols.map(()=>1), total=weights.reduce((a,b)=>a+b,0), widths=weights.map(v=>v/total*TW);
      const size=9, line=12;
      const cells=row=>cols.map((_,i)=>wrap(row[i],widths[i],size));
      const headerCells=cells(cols), hh=Math.max(...headerCells.map(c=>c.length))*line+12;
      const draw=(lines,h,header=false,alternate=false)=>{if(header||alternate)rect(M,y,TW,h,header?'0.08 0.24 0.31':'0.94 0.97 0.97');let x=M;lines.forEach((ls,i)=>{ls.forEach((v,j)=>text(x+6,y+11+j*line,v,size,header,header?'1 1 1':undefined));x+=widths[i];});y+=h;};
      const headingLines=wrap(sec.title,TW,11), headingHeight=headingLines.length*14+7;const heading=()=>{headingLines.forEach((v,i)=>text(M,y+12+i*14,v,11,true));y+=headingHeight;draw(headerCells,hh,true);};
      if(y+hh+headingHeight+25>H-38)start();heading();
      const rows=sec.rows.length?sec.rows:[['Tidak ada data']];
      rows.forEach((row,i)=>{const ls=cells(row);const maxLines=Math.max(...ls.map(c=>c.length));let offset=0;if(y+maxLines*line+12>H-38 && maxLines*line+12<=H-38-112-headingHeight-hh){start();heading();}while(offset<maxLines){let capacity=Math.floor((H-38-y-12)/line);if(capacity<1){start();heading();capacity=Math.floor((H-38-y-12)/line);}const count=Math.min(capacity,maxLines-offset);draw(ls.map(c=>c.slice(offset,offset+count)),count*line+12,false,i%2===0);offset+=count;}});y+=15;
    }
    finish();
    const objects=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
    const kids=[];pages.forEach(content=>{const id=objects.length;kids.push(`${id} 0 R`);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id+1} 0 R >>`);objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);});objects[2]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
    let pdf='%PDF-1.4\n', offsets=[0];for(let i=1;i<objects.length;i++){offsets[i]=pdf.length;pdf+=`${i} 0 obj\n${objects[i]}\nendobj\n`;}const xref=pdf.length;pdf+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;return pdf;
  }
  function downloadReport(filename,title,period,sections){
    const blob=new Blob([buildReportPdf(title,period,sections)],{type:'application/pdf'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=filename+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('PDF siap',filename+'.pdf');
  }
  const reportMoney=n=>`Rp ${Math.round(Number(n)||0).toLocaleString('id-ID')}`;
  const reportPeriod=p=>`Periode: ${monthLabel(p)} | Tanggal dibuat: ${today()}`;
  const inPeriod=(rows,p)=>rows.filter(x=>String(x.date||'').slice(0,7)===p);
  const section=(title,headers,rows,widths)=>({title,headers,rows,widths});
  const totalsSection=(rows)=>section('Ringkasan',['Keterangan','Nominal / jumlah'],rows,[2,1]);
  function tripSections(rows){return [totalsSection([['Jumlah perjalanan',rows.length],['Biaya customer',reportMoney(sum(rows,'customerCost'))],['Biaya RTR',reportMoney(sum(rows,'rentCost'))],['Margin awal',reportMoney(rows.reduce((n,t)=>n+calcTripFinance(t).margin,0))]]),section('Rincian perjalanan',['Mulai / selesai','Pelanggan','Kendaraan / plat','Kota / layanan','Status','Biaya customer','RTR','Margin','Sisa sewa'],rows.map(t=>[`${t.date}\n${t.endDate||t.date}`,t.customer,`${t.vehicle||''}\n${t.plate||''}`,`${t.city||''}\n${t.service||''}`,t.status,reportMoney(t.customerCost),reportMoney(t.rentCost),reportMoney(calcTripFinance(t).margin),reportMoney(calcTripFinance(t).rentBalance)]),[1,1.5,1.5,1.2,.7,1.2,1.2,1.2,1.2])];}
  function exportTrips(){const p=state.page==='reports'?monthKey():selectedMonthKey(state.tripMonth),status=state.page==='finish'?'Finish':state.page==='reports'?'all':state.tripStatus,q=state.page==='reports'?'':state.tripQuery.toLowerCase();const rows=inPeriod(state.data.trips,p).filter(t=>(status==='all'||t.status===status)&&(!q||[t.customer,t.city,t.vehicle,t.plate,t.driver,t.phone,t.rtrVendor,t.rtrRegion].join(' ').toLowerCase().includes(q))).sort((a,b)=>String(b.date).localeCompare(String(a.date)));downloadReport(`perjalanan-${status}-${p}`,state.page==='finish'?'Laporan Mobil Finish':'Laporan Perjalanan',reportPeriod(p),tripSections(rows));}
  function invoiceSections(rows){return [totalsSection([['Total tagihan',reportMoney(sum(rows,'total'))],['Terbayar',reportMoney(sum(rows,'paid'))],['Sisa',reportMoney(sum(rows,'total')-sum(rows,'paid'))]]),section('Daftar invoice',['Nomor','Tanggal','Pelanggan','Total','Dibayar','Sisa','Status'],rows.map(i=>[i.number,i.date,i.customer,reportMoney(i.total),reportMoney(i.paid),reportMoney(Number(i.total)-Number(i.paid)),i.status]),[1.4,1,2,1.2,1.2,1.2,1])];}
  function exportInvoices(){const q=state.invoiceQuery.toLowerCase(),rows=state.data.invoices.filter(i=>!q||[i.number,i.customer,i.phone,i.status].join(' ').toLowerCase().includes(q));downloadReport(`invoice-${today()}`,'Daftar Invoice Customer','Semua periode | Sesuai pencarian halaman',invoiceSections(rows));}
  function cashSections(rows){return [totalsSection([['Kas masuk',reportMoney(sum(rows.filter(c=>c.type==='income'),'amount'))],['Kas keluar',reportMoney(sum(rows.filter(c=>c.type==='expense'),'amount'))]]),section('Transaksi kas',['Tanggal','Jenis','Kategori','Keterangan','Metode / referensi','Nominal'],rows.map(c=>[c.date,c.type==='income'?'Masuk':'Keluar',c.category,c.description,`${bankOf(c)} / ${c.method||''}\n${c.reference||''}`,reportMoney(c.amount)]),[1,0.8,1.4,2.4,1.6,1.3])];}
  function exportCash(){const type=state.page==='cashIn'?'income':state.page==='cashOut'?'expense':null,q=state.cashQuery.toLowerCase(),rows=state.data.cash.filter(c=>bankMatch(c)&&String(c.date).slice(0,7)===(state.bankMonth||monthKey())&&(!type||c.type===type)&&(!q||[c.category,c.description,c.reference,c.method].join(' ').toLowerCase().includes(q)));downloadReport(`kas-${type||'semua'}-${today()}`,type==='income'?'Laporan Kas Masuk':type==='expense'?'Laporan Kas Keluar':'Laporan Kas',(state.bankMonth||monthKey())+' | '+(state.bankFilter||'Semua rekening'),cashSections(rows));}
  function financeSections(p){const cash=inPeriod(state.data.cash,p),capital=inPeriod(state.data.capital,p),trips=inPeriod(state.data.trips,p),r=WRFinance.report(state.data,p+'-01'),dates=[...new Set([...trips,...cash].map(x=>x.date).filter(Boolean))].sort();return [totalsSection([['Margin sewa',reportMoney(r.monthlyMargin)],['Biaya operasional',reportMoney(r.monthlyExpense)],['Laba estimasi',reportMoney(r.monthlyProfit)],['Setoran modal',reportMoney(sum(capital.filter(c=>c.type==='contribution'),'amount'))],['Penarikan modal',reportMoney(sum(capital.filter(c=>c.type==='withdrawal'),'amount'))]]),section('Laba harian',['Tanggal','Margin','Biaya operasional','Laba estimasi','Kas masuk','Kas keluar'],dates.map(d=>{const q=businessReport(d);return [d,...[q.dailyMargin,q.dailyExpense,q.dailyProfit,q.dailyCashIn,q.dailyCashOut].map(reportMoney)];})),section('Transaksi modal',['Tanggal','Jenis','Keterangan','Metode','Referensi','Nominal'],capital.map(c=>[c.date,c.type==='contribution'?'Setoran':'Penarikan',c.description,c.method,c.reference,reportMoney(c.amount)])),...cashSections(cash)];}
  function exportFinance(){const p=selectedMonthKey(state.financeMonth);downloadReport(`keuangan-${p}`,'Laporan Keuangan & Modal',reportPeriod(p),financeSections(p));}
  function exportAll(){const p=monthKey();downloadReport(`laporan-SRM-${p}`,'Laporan Bulanan SRM Operations',reportPeriod(p),[...tripSections(inPeriod(state.data.trips,p)),...invoiceSections(inPeriod(state.data.invoices,p)),...financeSections(p)]);}
  function exportRTR(){const p=state.rtrMonth||monthKey(),groups=rtrVisible(),tot=rtrTotals(groups.flatMap(g=>g.rows));downloadReport(`rekap-RTR-${p}`,'Rekap Tagihan Vendor RTR',reportPeriod(p)+' | Berdasarkan tanggal mulai sewa',[totalsSection([['Total RTR',reportMoney(tot.total)],['Sudah dibayar',reportMoney(tot.paid)],['Sisa tagihan',reportMoney(tot.balance)]]),...groups.map(g=>{const t=rtrTotals(g.rows);return section(`${g.vendor||'Vendor belum diisi'} / ${g.region}`,['Mulai / selesai','Kendaraan / plat','Status','Biaya RTR','Dibayar','Sisa','Referensi'],[...g.rows.map(x=>[`${x.date}\n${x.endDate||x.date}`,`${x.vehicle||''}\n${x.plate||''}`,x.status,reportMoney(x.rentCost),reportMoney(rtrPaid(x)),reportMoney(Number(x.rentCost)-rtrPaid(x)),x.rtrReference]),['TOTAL','','',reportMoney(t.total),reportMoney(t.paid),reportMoney(t.balance),'']],[1.2,1.5,.8,1.1,1.1,1.1,1.3]);})]);}
  function exportFleet(){const p=state.billMonth||fleetDay().slice(0,7),rows=state.data.bills.filter(b=>(p==='all'||b.dueDate.slice(0,7)===p)&&(!state.billFleet||b.fleetId===state.billFleet)&&(!state.billStatus||billStatus(b)===state.billStatus));downloadReport(`armada-cicilan-${p}`,'Laporan Armada & Cicilan',p==='all'?'Semua periode':reportPeriod(p),[totalsSection([['Total tagihan',reportMoney(sum(rows,'amount'))],['Lunas',reportMoney(sum(rows.filter(b=>b.paidDate),'amount'))],['Belum lunas',reportMoney(sum(rows.filter(b=>!b.paidDate),'amount'))]]),section('Tagihan armada',['Armada / plat','Jenis tagihan','Jatuh tempo','Nominal','Status','Tanggal bayar'],rows.map(b=>{const f=byId(state.data.fleet,b.fleetId)||{};return [`${f.name||''}\n${f.plate||''}`,`${b.category||''}\n${b.description||''}`,b.dueDate,reportMoney(b.amount),billStatus(b),b.paidDate||'-'];}),[1.6,2,1,1.2,1,1])]);}
  async function deleteConfirm(kind, id, label) {
    if (!window.confirm(`Hapus ${label} ini? Tindakan ini tidak dapat dibatalkan.`)) return;
    const endpoint = { trip: "trips", invoice: "invoices", cash: "cash", capital: "capital" }[kind];
    await del(`/api/${endpoint}/${id}`); await loadData(); render(); toast(`${label} dihapus`, "Data telah diperbarui.");
  }
  function showCalendarGuide(){modal({title:"Google Calendar",subtitle:"MODE LIVE SERVER",body:"<p>Sinkronisasi otomatis belum tersedia dalam versi lokal. Buka tautan kalender pada perjalanan untuk menambahkan jadwal secara manual. Backend produksi memerlukan konfigurasi tersendiri.</p>"});}
  async function handleAction(button) {
    const action = button.dataset.action;
    const id = button.dataset.id;
    if(action==="backup-local"){const blob=new Blob([JSON.stringify(window.SRMDB.backup(),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="SRM-backup-"+today()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);return toast("Backup dibuat","Simpan file JSON di tempat aman.");}
    if(action==="restore-local"){ $("#restoreFile")?.click();return;}
    if(action==="reset-local" || action==="empty-local"){if(!confirm("Ganti seluruh data lokal? Unduh backup terlebih dahulu jika diperlukan."))return;window.SRMDB.reset(action==="empty-local");await loadData();render();return toast("Data lokal diperbarui");}
    if(action==="sync-calendar-all" || action==="bill-sync"){return showCalendarGuide();}

    if(action==='rtr-new')return manualRTR();
    if(action==='rtr-edit')return manualRTR(byId(state.data.rtrManual,id));
    if(action==='rtr-delete'){if(!confirm("Hapus tagihan manual ini?"))return;await del(`/api/rtrManual/${id}`);await loadData();render();toast("Tagihan manual dihapus");return;}
    if(action==='rtr-preview')return previewRTR(rtrVisible().find(g=>g.key===id));
    if(action==='rtr-export')return exportRTR();
    if(action==='fleet-export')return exportFleet();
    if(action==='fleet-new')return fleetForm();
    if(action==='fleet-edit')return fleetForm(byId(state.data.fleet,id));
    if(action==='bill-new')return billForm();
    if(action==='bill-for-fleet')return billForm({},id);
    if(action==='fleet-filter'){state.billFleet=id;state.billMonth='all';render();return;}
    if(action==='bill-all'){state.billMonth='all';render();return;}
    if(action==='bill-edit')return billForm(byId(state.data.bills,id));
    if(action==='bill-next'){const b=byId(state.data.bills,id);return billForm({...b,id:null,dueDate:nextBillDate(b.dueDate),paidDate:'',description:''});}
    if(action==='bill-sync'){const b=byId(state.data.bills,id);const saved=await put('/api/bills/'+id,b);await loadData();render();return toast(saved.calendarStatus==='ok'?'Kalender diperbarui':'Kalender belum berhasil',saved.calendarStatus==='off'?'Konfigurasi integrasi terlebih dahulu':'',saved.calendarStatus==='ok'?'success':'error');}
    if(action==='bill-pay'){const b=byId(state.data.bills,id);return modal({title:'Catat pembayaran',body:`<div class="form-grid">${field('paidDate','Tanggal pembayaran',fleetDay(),'date',{required:true})}<p class="field full">Nominal ${rupiah(b.amount)}. Catat arus kas aktual di Kas Keluar secara terpisah.</p></div>`,onSubmit:async form=>{const saved=await put('/api/bills/'+id,{...b,paidDate:new FormData(form).get('paidDate')});closeModal();await loadData();render();toast('Pembayaran tercatat',saved.calendarStatus==='error'?'Pengingat gagal dihapus; ulangi sinkronisasi.':'',saved.calendarStatus==='error'?'error':'success');}});}
    if (action === "new-trip") return openTripModal();
    if (action === "edit-trip") return openTripModal(byId(state.data.trips, id));
    if (action === "finish-trip") {
      const trip = byId(state.data.trips, id);
      if (!trip) return;
      await put(`/api/trips/${id}`, { ...trip, status: "Finish" });
      await loadData(); render(); toast("Mobil ditandai finish", `${trip.plate} · ${trip.customer}`);
      return;
    }
    if (action === "delete-trip") return deleteConfirm("trip", id, "perjalanan");
    if (action === "calendar-trip") {
      const trip = byId(state.data.trips, id); if (trip) window.open(googleCalendarUrl(trip), "_blank", "noopener,noreferrer");
      return;
    }
    if (action === "calendar-guide") return showCalendarGuide();
    if (action === "sync-calendar-all") {
      if (!window.confirm("Sinkronkan seluruh perjalanan yang memiliki tanggal ke Google Calendar?")) return;
      const result = await post("/api/calendar/sync-all", {});
      await loadData(); render(); toast("Sinkronisasi kalender", `${result.succeeded} berhasil, ${result.failed} gagal.` , result.failed ? "error" : "success");
      return;
    }
    if (action === "invoice-from-trip") return openInvoiceModal(null, byId(state.data.trips, id));
    if (action === "new-invoice") return openInvoiceModal();
    if (action === "edit-invoice") return openInvoiceModal(byId(state.data.invoices, id));
    if (action === "view-invoice") return viewInvoice(byId(state.data.invoices, id));
    if (action === "delete-invoice") return deleteConfirm("invoice", id, "invoice");
    if (action === "new-capital") return openCapitalModal(null, button.dataset.type || 'contribution');
    if (action === "edit-capital") return openCapitalModal(byId(state.data.capital,id));
    if (action === "delete-capital") return deleteConfirm('capital',id,'modal');
    if (action === "export-finance") return exportFinance();
    if (action === "new-cash") return openCashModal(null, button.dataset.type || "income");
    if (action === "edit-cash") return openCashModal(byId(state.data.cash, id));
    if (action === "delete-cash") return deleteConfirm("cash", id, "transaksi kas");
    if (action === "export-trips") return exportTrips();
    if (action === "export-invoices") return exportInvoices();
    if (action === "export-bank") return exportCash();
    if (action === "export-cash") return exportCash();
    if (action === "export-all") return exportAll();
  }

  $("#loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = $('button[type="submit"]', form);
    const data = Object.fromEntries(new FormData(form).entries());
    button.disabled = true; $("#loginError").textContent = "";
    try {
      const result = await post("/api/login", data);
      await loadData(); showApp(result.username); toast("Login berhasil", "Selamat datang di SRM Operations.");
    } catch (error) { $("#loginError").textContent = error.message; }
    finally { button.disabled = false; }
  });
  $(".password-toggle").addEventListener("click", () => {
    const input = $('[name="password"]', $("#loginForm"));
    input.type = input.type === "password" ? "text" : "password";
  });
  $("#logoutBtn").addEventListener("click", async () => {
    try { await post("/api/logout", {}); } catch {}
    showLogin("Anda telah keluar dari sesi.");
  });
  function setMobileMenu(open) {
    $("#sidebar").classList.toggle("mobile-open", open);
    $("#mobileMenuBtn").setAttribute("aria-expanded", String(open));
    $("#sidebarBackdrop").classList.toggle("hidden", !open);
    document.body.classList.toggle("mobile-nav-open", open);
  }
  $("#mobileMenuBtn").addEventListener("click", () => setMobileMenu(!$("#sidebar").classList.contains("mobile-open")));
  $("#sidebarClose").addEventListener("click", () => {setMobileMenu(false);$("#mobileMenuBtn").focus();});
  $("#sidebarBackdrop").addEventListener("click", () => setMobileMenu(false));
  document.addEventListener("keydown", e => {if(e.key === "Escape" && $("#sidebar").classList.contains("mobile-open")) setMobileMenu(false);});
  window.matchMedia("(max-width:900px)").addEventListener("change", () => setMobileMenu(false));
  $$(".nav-link").forEach(button => button.addEventListener("click", () => navigate(button.dataset.page)));
  $("#globalSearch")?.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    const query = event.currentTarget.value.trim();
    if (!query) return;
    const invoiceMatch = state.data.invoices.some(i => [i.number, i.customer, i.phone].join(" ").toLowerCase().includes(query.toLowerCase()));
    if (invoiceMatch) { state.invoiceQuery = query; state.page = "invoices"; render(); }
    else { state.tripQuery = query; state.tripStatus = "all"; state.page = "trips"; render(); }
  });
  $("#notificationBtn")?.addEventListener("click", () => toast("Notifikasi", "Belum ada notifikasi baru."));
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key === "/") { event.preventDefault(); $("#globalSearch")?.focus(); }
  });
  $("#topActions").addEventListener("click", async event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    try { await handleAction(button); } catch (error) { toast("Aksi gagal", error.message, "error"); }
  });
  $("#pageContent").addEventListener("click", async event => {
    const nav = event.target.closest("[data-page-link]");
    if (nav) { navigate(nav.dataset.pageLink); return; }
    const button = event.target.closest("[data-action]");
    if (button) { try { await handleAction(button); } catch (error) { toast("Aksi gagal", error.message, "error"); } }
  });
  $("#pageContent").addEventListener("input", event => {
    if (event.target.id === "tripSearch") { state.tripQuery = event.target.value; const pos = event.target.selectionStart; render(); const input = $("#tripSearch"); input.focus(); input.setSelectionRange(pos, pos); }
    if (event.target.id === "invoiceSearch") { state.invoiceQuery = event.target.value; const pos = event.target.selectionStart; render(); const input = $("#invoiceSearch"); input.focus(); input.setSelectionRange(pos, pos); }
    if (event.target.id === "cashSearch") { state.cashQuery = event.target.value; const pos = event.target.selectionStart; render(); const input = $("#cashSearch"); input.focus(); input.setSelectionRange(pos, pos); }
  });
  $("#pageContent").addEventListener("change", async event => {
    if(event.target.id==="restoreFile"){const file=event.target.files?.[0];if(!file)return;try{if(file.size>10000000)throw Error("File terlalu besar (maksimal 10 MB).");if(!confirm("Impor akan menimpa data lokal. Lanjutkan?"))return;window.SRMDB.restore(JSON.parse(await file.text()));await loadData();render();toast("Backup berhasil diimpor");}catch(error){toast("Impor gagal",error.message,"error");}finally{event.target.value="";}return;}

    if(event.target.id==="bankFilter"){state.bankFilter=event.target.value;render();} if(event.target.id==="bankMonth"){state.bankMonth=event.target.value||monthKey();render();}
    if(event.target.id==="rtrMonth"){state.rtrMonth=event.target.value||monthKey();state.rtrVendorFilter="";state.rtrRegionFilter="";render();}
    if(event.target.id==="rtrVendorFilter"){state.rtrVendorFilter=event.target.value;render();}
    if(event.target.id==="rtrRegionFilter"){state.rtrRegionFilter=event.target.value;render();}
    if(event.target.id==="billMonth"){state.billMonth=event.target.value||"all";render();}
    if(event.target.id==="billFleet"){state.billFleet=event.target.value;render();}
    if(event.target.id==="billStatus"){state.billStatus=event.target.value;render();}
    if (event.target.id === "financeDate") { state.financeDate = event.target.value || today(); render(); }
    if (event.target.id === "financeMonthFilter") { state.financeMonth = event.target.value; state.financeDate = selectedMonthKey(state.financeMonth) + "-01"; render(); }
    if (event.target.id === "tripMonthFilter") { state.tripMonth = event.target.value; render(); }
    if (event.target.id === "tripStatusFilter") { state.tripStatus = event.target.value; if (state.page === "finish" && state.tripStatus !== "Finish") state.page = "trips"; render(); }
  });
  $("#pageContent").addEventListener("submit", async event => {
    if (event.target.id === "settingsForm") {
      event.preventDefault();
      const button = $('button[type="submit"]', event.target); button.disabled = true;
      try {
        const payload = Object.fromEntries(new FormData(event.target).entries());
        state.data.settings = await put("/api/settings", payload);
        render(); toast("Pengaturan tersimpan", "Identitas usaha akan digunakan pada invoice.");
      } catch (error) { toast("Gagal menyimpan pengaturan", error.message, "error"); }
      finally { button.disabled = false; }
    }
    if (event.target.id === "passwordForm") {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.target).entries());
      if (data.newPassword !== data.confirmPassword) return toast("Password tidak sama", "Ulangi password baru dengan benar.", "error");
      const button = $('button[type="submit"]', event.target); button.disabled = true;
      try {
        await post("/api/change-password", { currentPassword: data.currentPassword, newPassword: data.newPassword });
        event.target.reset(); toast("Password diperbarui", "Gunakan password baru pada login berikutnya.");
      } catch (error) { toast("Gagal memperbarui password", error.message, "error"); }
      finally { button.disabled = false; }
    }
  });

  (async function demoInit() {
    try { const session=await api("/api/session"); await loadData(); showApp(session.username); navigate(new URLSearchParams(location.search).get("page") || "dashboard"); }
    catch(error){showLogin(error.message || "Mulai sesi demo.");}
  })();
})();


document.addEventListener("pointermove", (event) => {
  const avatar = event.target.closest(".admin-avatar");

  if (!avatar) return;

  const rect = avatar.getBoundingClientRect();

  if (!rect.width || !rect.height) return;

  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;

  const rotateY = (x - 0.5) * 10;
  const rotateX = (0.5 - y) * 10;

  avatar.style.transform =
    `perspective(500px) ` +
    `rotateX(${rotateX}deg) ` +
    `rotateY(${rotateY}deg) ` +
    `scale(1.04)`;
});

document.addEventListener("pointerout", (event) => {
  const avatar = event.target.closest?.(".admin-avatar");

  if (!avatar) return;

  if (!avatar.contains(event.relatedTarget)) {
    avatar.style.transform =
      "perspective(500px) rotateX(0deg) " +
      "rotateY(0deg) scale(1)";
  }
});
