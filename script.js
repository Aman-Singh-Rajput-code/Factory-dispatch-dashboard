/**
 * ═══════════════════════════════════════════════════════════════
 *  DISPATCH OPS DASHBOARD — script.js
 *  Vanilla JS · Chart.js · No backend · Static mock data
 * ═══════════════════════════════════════════════════════════════
 */

/* ═══════════════════════════════════════════════
   1. MOCK DATA (static JSON objects)
   ═══════════════════════════════════════════════ */

/** Top-level KPI summary */
const kpiData = {
  totalDispatches:   1250,
  delayedDispatches: 182,
  avgDelayDays:      2.4,
  onTimeRate:        85,
  pendingDispatches: 47,
};

/** Per-category breakdown */
const categoryData = [
  { id: 'steel',       name: 'Steel',       total: 310, delayed: 38, avgDelayDays: 2.1, color: '#5b9cf6' },
  { id: 'cement',      name: 'Cement',      total: 275, delayed: 52, avgDelayDays: 3.2, color: '#c8a96e' },
  { id: 'electronics', name: 'Electronics', total: 240, delayed: 29, avgDelayDays: 1.8, color: '#bd7aff' },
  { id: 'machinery',   name: 'Machinery',   total: 195, delayed: 41, avgDelayDays: 2.9, color: '#f5a623' },
  { id: 'chemicals',   name: 'Chemicals',   total: 230, delayed: 22, avgDelayDays: 1.5, color: '#38d4c8' },
];

/** Monthly dispatch trend — Jan through Dec */
const monthlyTrend = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  total:   [92,  88,  105,  98,  112,  120,  108,  115,  130,  118,  102,  62],
  delayed: [14,  11,   18,  15,   19,   22,   16,   20,   24,   21,   14,   8],
};

/** On-time vs delayed (for doughnut) */
const dispatchSplit = {
  onTime:  1068,
  delayed: 182,
};

/** Recent delayed orders */
const recentDelays = [
  { orderId: 'ORD-10482', category: 'Machinery',   destination: 'Pune Industrial Zone',    delayDays: 6, status: 'Critical' },
  { orderId: 'ORD-10391', category: 'Cement',      destination: 'Ahmedabad Depot',          delayDays: 4, status: 'Moderate' },
  { orderId: 'ORD-10357', category: 'Steel',        destination: 'Chennai Port Authority',  delayDays: 3, status: 'Moderate' },
  { orderId: 'ORD-10290', category: 'Chemicals',   destination: 'Navi Mumbai Storage',      delayDays: 2, status: 'Minor'    },
  { orderId: 'ORD-10278', category: 'Electronics', destination: 'Bengaluru Tech Corridor',  delayDays: 5, status: 'Critical' },
  { orderId: 'ORD-10241', category: 'Machinery',   destination: 'Kolkata Logistics Hub',   delayDays: 7, status: 'Critical' },
  { orderId: 'ORD-10210', category: 'Steel',        destination: 'Delhi NCR Warehouse',     delayDays: 1, status: 'Minor'    },
  { orderId: 'ORD-10188', category: 'Cement',      destination: 'Jaipur Distribution Ctr', delayDays: 3, status: 'Moderate' },
  { orderId: 'ORD-10175', category: 'Chemicals',   destination: 'Surat Processing Plant',  delayDays: 2, status: 'Minor'    },
  { orderId: 'ORD-10142', category: 'Electronics', destination: 'Hyderabad Tech Park',     delayDays: 4, status: 'Moderate' },
  { orderId: 'ORD-10130', category: 'Steel',        destination: 'Nagpur Central Depot',   delayDays: 6, status: 'Critical' },
  { orderId: 'ORD-10098', category: 'Machinery',   destination: 'Coimbatore Factory Belt', delayDays: 3, status: 'Moderate' },
  { orderId: 'ORD-10076', category: 'Cement',      destination: 'Lucknow Infra Zone',      delayDays: 1, status: 'Resolved' },
  { orderId: 'ORD-10063', category: 'Chemicals',   destination: 'Vadodara Chemical Hub',   delayDays: 5, status: 'Critical' },
  { orderId: 'ORD-10045', category: 'Electronics', destination: 'Mysore Assembly Plant',   delayDays: 2, status: 'Minor'    },
];

/* ═══════════════════════════════════════════════
   2. UTILITY HELPERS
   ═══════════════════════════════════════════════ */

/**
 * Animates a numeric counter from 0 → target value
 * @param {HTMLElement} el   - Target DOM element
 * @param {number}      end  - Final value
 * @param {number}      dur  - Duration in ms
 * @param {boolean}     dec  - Show decimal (1dp)
 * @param {string}      suf  - Suffix string (e.g. '%' or ' Days')
 */
function animateCounter(el, end, dur = 1400, dec = false, suf = '') {
  let start = null;
  const startVal = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / dur, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // ease-out quartic
    const current = startVal + (end - startVal) * eased;
    el.textContent = (dec ? current.toFixed(1) : Math.floor(current)) + suf;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Returns the Chart.js default font/color config for the current theme */
function getChartDefaults() {
  const dark = document.documentElement.getAttribute('data-theme') !== 'light';
  return {
    color:     dark ? '#8892a4' : '#4a5068',
    gridColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
    tickColor: dark ? '#4f5669' : '#8892a4',
  };
}

/** Maps a category name → CSS class suffix */
function getCatClass(cat) {
  return 'cat-' + cat.toLowerCase().replace(/\s+/g, '-');
}

/** Maps delay days → CSS class and label */
function getDelayClass(days) {
  if (days <= 2)  return { cls: 'delay-low',  label: days + 'd' };
  if (days <= 4)  return { cls: 'delay-mid',  label: days + 'd' };
  return                  { cls: 'delay-high', label: days + 'd' };
}

/** Maps status string → CSS class */
function getStatusClass(status) {
  const map = {
    'Critical': 'status-critical',
    'Moderate': 'status-moderate',
    'Minor':    'status-minor',
    'Resolved': 'status-resolved',
  };
  return map[status] || 'status-minor';
}

/* ═══════════════════════════════════════════════
   3. DATE DISPLAY
   ═══════════════════════════════════════════════ */
function renderDate() {
  const el = document.getElementById('currentDate');
  const now = new Date();
  const opts = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' };
  el.textContent = now.toLocaleDateString('en-IN', opts);
}

/* ═══════════════════════════════════════════════
   4. KPI METRIC CARDS — animated counters
   ═══════════════════════════════════════════════ */
function renderKPICards() {
  animateCounter(document.getElementById('totalDispatches'),   kpiData.totalDispatches,   1600, false, '');
  animateCounter(document.getElementById('delayedDispatches'), kpiData.delayedDispatches, 1400, false, '');
  animateCounter(document.getElementById('avgDelay'),          kpiData.avgDelayDays,      1200, true,  ' Days');
  animateCounter(document.getElementById('onTimeRate'),        kpiData.onTimeRate,        1500, false, '%');
  animateCounter(document.getElementById('pendingDispatches'), kpiData.pendingDispatches, 1300, false, '');
}

/* ═══════════════════════════════════════════════
   5. CHARTS
   ═══════════════════════════════════════════════ */

let barChartInst = null;
let lineChartInst = null;
let doughnutChartInst = null;

/**
 * Chart 1 — Bar Chart: Delay by Product Category
 * Shows total vs delayed bars side-by-side for each category.
 */
function renderBarChart() {
  const { color, gridColor } = getChartDefaults();
  const ctx = document.getElementById('barChart').getContext('2d');

  if (barChartInst) barChartInst.destroy();

  barChartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: categoryData.map(c => c.name),
      datasets: [
        {
          label: 'Total Dispatches',
          data:  categoryData.map(c => c.total),
          backgroundColor: 'rgba(91,156,246,0.22)',
          borderColor:     '#5b9cf6',
          borderWidth: 1.5,
          borderRadius: 5,
          borderSkipped: false,
        },
        {
          label: 'Delayed Dispatches',
          data:  categoryData.map(c => c.delayed),
          backgroundColor: 'rgba(240,96,96,0.22)',
          borderColor:     '#f06060',
          borderWidth: 1.5,
          borderRadius: 5,
          borderSkipped: false,
        },
        {
          label: 'Avg Delay Days',
          data:  categoryData.map(c => c.avgDelayDays),
          backgroundColor: 'rgba(245,166,35,0.22)',
          borderColor:     '#f5a623',
          borderWidth: 1.5,
          borderRadius: 5,
          borderSkipped: false,
          yAxisID: 'y2',
        },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            color,
            font: { family: 'Outfit', size: 11 },
            boxWidth: 10,
            boxHeight: 10,
            useBorderRadius: true,
            borderRadius: 3,
            padding: 14,
          }
        },
        tooltip: {
          backgroundColor: 'rgba(13,15,20,0.95)',
          titleColor: '#e8eaf0',
          bodyColor: '#8892a4',
          borderColor: '#252a38',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          titleFont: { family: 'Barlow Condensed', size: 13, weight: '700' },
          bodyFont:  { family: 'Outfit', size: 12 },
        }
      },
      scales: {
        x: {
          grid: { color: gridColor, drawBorder: false },
          ticks: { color, font: { family: 'Outfit', size: 11 } },
        },
        y: {
          grid: { color: gridColor, drawBorder: false },
          ticks: { color, font: { family: 'DM Mono', size: 10 } },
          title: { display: true, text: 'Dispatches', color, font: { family: 'Outfit', size: 11 } },
        },
        y2: {
          position: 'right',
          grid: { display: false },
          ticks: { color: '#f5a623', font: { family: 'DM Mono', size: 10 } },
          title: { display: true, text: 'Avg Delay (days)', color: '#f5a623', font: { family: 'Outfit', size: 11 } },
          min: 0, max: 6,
        }
      }
    }
  });
}

/**
 * Chart 2 — Line Chart: Monthly Dispatch Trend
 * Shows total and delayed lines with fills over 12 months.
 */
function renderLineChart() {
  const { color, gridColor } = getChartDefaults();
  const ctx = document.getElementById('lineChart').getContext('2d');

  if (lineChartInst) lineChartInst.destroy();

  // Gradient fill for total line
  const gradTotal = ctx.createLinearGradient(0, 0, 0, 280);
  gradTotal.addColorStop(0, 'rgba(91,156,246,0.35)');
  gradTotal.addColorStop(1, 'rgba(91,156,246,0)');

  // Gradient fill for delayed line
  const gradDelayed = ctx.createLinearGradient(0, 0, 0, 280);
  gradDelayed.addColorStop(0, 'rgba(240,96,96,0.3)');
  gradDelayed.addColorStop(1, 'rgba(240,96,96,0)');

  lineChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: monthlyTrend.labels,
      datasets: [
        {
          label: 'Total Dispatches',
          data:  monthlyTrend.total,
          borderColor: '#5b9cf6',
          backgroundColor: gradTotal,
          borderWidth: 2.5,
          pointBackgroundColor: '#5b9cf6',
          pointRadius: 4,
          pointHoverRadius: 7,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Delayed Dispatches',
          data:  monthlyTrend.delayed,
          borderColor: '#f06060',
          backgroundColor: gradDelayed,
          borderWidth: 2,
          pointBackgroundColor: '#f06060',
          pointRadius: 4,
          pointHoverRadius: 7,
          tension: 0.4,
          fill: true,
          borderDash: [0],
        },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 3.5,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(13,15,20,0.95)',
          titleColor: '#e8eaf0',
          bodyColor: '#8892a4',
          borderColor: '#252a38',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          titleFont: { family: 'Barlow Condensed', size: 13, weight: '700' },
          bodyFont:  { family: 'Outfit', size: 12 },
        }
      },
      scales: {
        x: {
          grid: { color: gridColor, drawBorder: false },
          ticks: { color, font: { family: 'Outfit', size: 11 } },
        },
        y: {
          grid: { color: gridColor, drawBorder: false },
          ticks: { color, font: { family: 'DM Mono', size: 10 } },
          beginAtZero: true,
        }
      }
    }
  });
}

/**
 * Chart 3 — Doughnut Chart: On-Time vs Delayed
 * Simple split view of dispatch outcomes.
 */
function renderDoughnutChart() {
  const ctx = document.getElementById('doughnutChart').getContext('2d');

  if (doughnutChartInst) doughnutChartInst.destroy();

  const total = dispatchSplit.onTime + dispatchSplit.delayed;
  const onTimePct  = ((dispatchSplit.onTime  / total) * 100).toFixed(1);
  const delayedPct = ((dispatchSplit.delayed / total) * 100).toFixed(1);

  doughnutChartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['On-Time', 'Delayed'],
      datasets: [{
        data: [dispatchSplit.onTime, dispatchSplit.delayed],
        backgroundColor: ['rgba(46,212,122,0.85)', 'rgba(240,96,96,0.85)'],
        borderColor:     ['#2ed47a', '#f06060'],
        borderWidth: 2,
        hoverBackgroundColor: ['rgba(46,212,122,1)', 'rgba(240,96,96,1)'],
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(13,15,20,0.95)',
          titleColor: '#e8eaf0',
          bodyColor: '#8892a4',
          borderColor: '#252a38',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.parsed.toLocaleString()} (${((ctx.parsed/total)*100).toFixed(1)}%)`
          }
        }
      }
    }
  });

  // Custom legend
  const legendEl = document.getElementById('doughnutLegend');
  legendEl.innerHTML = `
    <div class="doughnut-legend-item">
      <div class="doughnut-legend-item__left">
        <div class="doughnut-legend-dot" style="background:#2ed47a"></div>
        <span>On-Time Dispatches</span>
      </div>
      <span class="doughnut-legend-value">${dispatchSplit.onTime.toLocaleString()} &nbsp;<small style="color:var(--text-muted)">(${onTimePct}%)</small></span>
    </div>
    <div class="doughnut-legend-item">
      <div class="doughnut-legend-item__left">
        <div class="doughnut-legend-dot" style="background:#f06060"></div>
        <span>Delayed Dispatches</span>
      </div>
      <span class="doughnut-legend-value">${dispatchSplit.delayed.toLocaleString()} &nbsp;<small style="color:var(--text-muted)">(${delayedPct}%)</small></span>
    </div>
  `;
}

/* ═══════════════════════════════════════════════
   6. TABLE — Recent Delayed Dispatches
   ═══════════════════════════════════════════════ */

let tableData = [...recentDelays];  // current (possibly filtered) data
let sortState = { key: null, dir: 'asc' };

/** Builds a single <tr> from an order object */
function buildTableRow(order) {
  const catKey      = order.category.toLowerCase().replace(/\s+/g, '-');
  const delayInfo   = getDelayClass(order.delayDays);
  const statusClass = getStatusClass(order.status);

  return `
    <tr>
      <td><span class="order-id">${order.orderId}</span></td>
      <td><span class="category-chip cat-${catKey}">${order.category}</span></td>
      <td>${order.destination}</td>
      <td><span class="delay-badge ${delayInfo.cls}">${delayInfo.label}</span></td>
      <td><span class="status-chip ${statusClass}">${order.status}</span></td>
    </tr>
  `;
}

/** Renders the whole table body from tableData */
function renderTable(data) {
  const tbody = document.getElementById('tableBody');
  const countEl = document.getElementById('tableCount');

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr class="no-results"><td colspan="5">No matching records found</td></tr>`;
    countEl.textContent = '0 records';
    return;
  }

  tbody.innerHTML = data.map(buildTableRow).join('');
  countEl.textContent = `Showing ${data.length} of ${recentDelays.length} records`;
}

/** Search filter on the table */
function initTableSearch() {
  document.getElementById('tableSearch').addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    tableData = q
      ? recentDelays.filter(o =>
          o.orderId.toLowerCase().includes(q)   ||
          o.category.toLowerCase().includes(q)  ||
          o.destination.toLowerCase().includes(q)||
          o.status.toLowerCase().includes(q)
        )
      : [...recentDelays];
    renderTable(tableData);
  });
}

/** Sortable column headers */
function initTableSort() {
  document.querySelectorAll('.data-table th[data-sort]').forEach(th => {
    th.addEventListener('click', function () {
      const key = this.dataset.sort;

      if (sortState.key === key) {
        sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
      } else {
        sortState.key = key;
        sortState.dir = 'asc';
      }

      // Remove all sort indicators
      document.querySelectorAll('.data-table th .sort-icon').forEach(el => el.textContent = '⇅');

      // Set new sort indicator
      const icon = this.querySelector('.sort-icon');
      icon.textContent = sortState.dir === 'asc' ? '↑' : '↓';

      tableData.sort((a, b) => {
        let valA = a[key], valB = b[key];
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();
        if (valA < valB) return sortState.dir === 'asc' ? -1 : 1;
        if (valA > valB) return sortState.dir === 'asc' ? 1  : -1;
        return 0;
      });

      renderTable(tableData);
    });
  });
}

/* ═══════════════════════════════════════════════
   7. CATEGORY BREAKDOWN CARDS
   ═══════════════════════════════════════════════ */
function renderBreakdownCards() {
  const grid = document.getElementById('breakdownGrid');
  grid.innerHTML = categoryData.map(cat => {
    const onTimeCount = cat.total - cat.delayed;
    const onTimePct   = ((onTimeCount / cat.total) * 100).toFixed(1);
    const delayRate   = ((cat.delayed / cat.total) * 100).toFixed(1);

    return `
      <div class="breakdown-card">
        <div class="breakdown-card__name" style="color:${cat.color}">${cat.name}</div>

        <div class="breakdown-stat">
          <span>Total Dispatches</span>
          <span class="breakdown-stat__val">${cat.total}</span>
        </div>
        <div class="breakdown-stat">
          <span>Delayed</span>
          <span class="breakdown-stat__val" style="color:var(--red)">${cat.delayed} <small style="color:var(--text-muted)">(${delayRate}%)</small></span>
        </div>
        <div class="breakdown-stat">
          <span>On-Time</span>
          <span class="breakdown-stat__val" style="color:var(--green)">${onTimeCount}</span>
        </div>
        <div class="breakdown-stat">
          <span>Avg Delay</span>
          <span class="breakdown-stat__val" style="color:var(--amber)">${cat.avgDelayDays}d</span>
        </div>

        <div class="breakdown-rate-bar">
          <div class="breakdown-rate-fill"
               style="width:${onTimePct}%; background:${cat.color};"
               title="On-time rate: ${onTimePct}%">
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ═══════════════════════════════════════════════
   8. DARK / LIGHT THEME TOGGLE
   ═══════════════════════════════════════════════ */
function initThemeToggle() {
  const btn      = document.getElementById('themeToggle');
  const iconEl   = document.getElementById('themeIcon');
  const html     = document.documentElement;

  btn.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    iconEl.textContent = isDark ? '☾' : '☀';

    // Rebuild charts with new theme colors
    renderBarChart();
    renderLineChart();
    renderDoughnutChart();
  });
}

/* ═══════════════════════════════════════════════
   9. EXPORT BUTTON (UI only — shows toast)
   ═══════════════════════════════════════════════ */
function initExportButton() {
  const btn   = document.getElementById('exportBtn');
  const toast = document.getElementById('toast');

  btn.addEventListener('click', () => {
    // In a real app, this would generate and download a CSV
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  });
}

/* ═══════════════════════════════════════════════
   10. CATEGORY FILTER DROPDOWN (UI only)
       Filters the breakdown cards and highlights table rows
   ═══════════════════════════════════════════════ */
function initCategoryFilter() {
  const sel = document.getElementById('categoryFilter');

  sel.addEventListener('change', function () {
    const val = this.value; // 'all' or category id

    if (val === 'all') {
      tableData = [...recentDelays];
    } else {
      tableData = recentDelays.filter(o => o.category.toLowerCase() === val);
    }

    renderTable(tableData);

    // Clear search input when filter changes
    document.getElementById('tableSearch').value = '';
  });
}

/* ═══════════════════════════════════════════════
   11. INIT — wire everything together
   ═══════════════════════════════════════════════ */
function init() {
  // Date in navbar
  renderDate();

  // Animated KPI counters
  renderKPICards();

  // Charts
  renderBarChart();
  renderLineChart();
  renderDoughnutChart();

  // Table
  renderTable(recentDelays);
  initTableSearch();
  initTableSort();

  // Category breakdown
  renderBreakdownCards();

  // UI interactions
  initThemeToggle();
  initExportButton();
  initCategoryFilter();
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', init);
