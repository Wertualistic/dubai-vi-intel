/* Dubai VI Intel — application logic */

/* ------------ THEME TOGGLE ------------ */
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'dark');
  root.setAttribute('data-theme', theme);

  const sunIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const moonIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function paint() {
    if (!toggle) return;
    toggle.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Ёруғ режимга ўтиш' : 'Қоронғи режимга ўтиш');
  }
  paint();

  if (toggle) {
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      paint();
      // Re-render charts so colors match new theme
      renderAllCharts();
    });
  }
})();

/* ------------ TABLE ------------ */
const tbody = document.getElementById('tableBody');
let currentFilter = 'all';
let currentSort = { key: 'followers', dir: 'desc' };

function fmtNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 1 : 1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

function erClass(er) {
  if (er >= 3) return 'high';
  if (er >= 1) return 'mid';
  return 'low';
}

function renderTable() {
  let rows = INFLUENCERS.slice();
  // filter
  if (currentFilter === 'leader') rows = rows.filter(r => r.followers >= 20000);
  if (currentFilter === 'emerging') rows = rows.filter(r => r.year >= 2023 && r.followers >= 3000 && r.followers < 50000);
  if (currentFilter === 'niche') rows = rows.filter(r => r.tier === 'niche');

  // search
  const q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
  if (q) {
    rows = rows.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.handle.toLowerCase().includes(q) ||
      r.content.join(' ').toLowerCase().includes(q) ||
      r.brands.join(' ').toLowerCase().includes(q) ||
      r.agency.toLowerCase().includes(q)
    );
  }

  // sort
  const k = currentSort.key, dir = currentSort.dir === 'asc' ? 1 : -1;
  rows.sort((a, b) => {
    let av, bv;
    switch (k) {
      case 'name': av = a.name; bv = b.name; break;
      case 'handle': av = a.handle; bv = b.handle; break;
      case 'agency': av = a.agency; bv = b.agency; break;
      case 'year': av = a.year; bv = b.year; break;
      case 'followers': av = a.followers; bv = b.followers; break;
      case 'er': av = a.er; bv = b.er; break;
      case 'content': av = a.content.join(' '); bv = b.content.join(' '); break;
      case 'brands': av = a.brands.join(' '); bv = b.brands.join(' '); break;
      case 'market': av = a.share; bv = b.share; break;
      default: av = a.followers; bv = b.followers;
    }
    if (typeof av === 'string') return av.localeCompare(bv) * dir;
    return (av - bv) * dir;
  });

  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; padding: 3rem; color: var(--color-text-muted);">Натижа топилмади</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td>
        <div class="cell-name">
          <span class="avatar">${r.initials}</span>
          <div>
            <div class="cell-name-text">${r.name}</div>
            <div class="cell-name-sub">${r.language}</div>
          </div>
        </div>
      </td>
      <td><a href="https://instagram.com/${r.handle.replace('@','')}" target="_blank" rel="noopener" class="handle">${r.handle}</a></td>
      <td><span style="font-size:var(--text-xs); color:var(--color-text-muted);">${r.agency}</span></td>
      <td class="num">${r.year}</td>
      <td class="num">${r.followersLabel}</td>
      <td class="num"><span class="er-pill ${erClass(r.er)}">${r.erLabel}</span></td>
      <td>
        <div class="tag-list">
          ${r.content.slice(0, 3).map(c => `<span class="tag">${c}</span>`).join('')}
          ${r.content.length > 3 ? `<span class="tag">+${r.content.length - 3}</span>` : ''}
        </div>
      </td>
      <td>
        <div class="tag-list">
          ${r.brands.map(b => `<span class="tag brand">${b}</span>`).join('')}
        </div>
      </td>
      <td class="num">
        <div class="market-bar">
          <span class="market-bar-val">${r.share.toFixed(1)}%</span>
          <span class="market-bar-track"><span class="market-bar-fill" style="width:${r.share}%"></span></span>
        </div>
      </td>
    </tr>
  `).join('');
}

document.querySelectorAll('.data-table th[data-sort]').forEach(th => {
  th.addEventListener('click', () => {
    const k = th.getAttribute('data-sort');
    if (currentSort.key === k) {
      currentSort.dir = currentSort.dir === 'asc' ? 'desc' : 'asc';
    } else {
      currentSort.key = k;
      currentSort.dir = ['name','handle','agency','content','brands'].includes(k) ? 'asc' : 'desc';
    }
    renderTable();
  });
});

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.getAttribute('data-filter');
    renderTable();
  });
});

document.getElementById('searchInput').addEventListener('input', renderTable);

renderTable();

/* ------------ SWOT ------------ */
const swotGrid = document.getElementById('swotGrid');
swotGrid.innerHTML = INFLUENCERS.map(r => `
  <article class="swot-card">
    <div class="swot-head">
      <span class="avatar">${r.initials}</span>
      <div>
        <div class="swot-name">${r.name}</div>
        <div class="swot-handle">${r.handle} · ${r.followersLabel}</div>
      </div>
    </div>
    <div class="swot-2x2">
      <div class="swot-cell s">
        <h4>Strengths</h4>
        <ul>${r.swot.s.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="swot-cell w">
        <h4>Weaknesses</h4>
        <ul>${r.swot.w.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="swot-cell o">
        <h4>Opportunities</h4>
        <ul>${r.swot.o.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="swot-cell t">
        <h4>Threats</h4>
        <ul>${r.swot.t.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
    </div>
  </article>
`).join('');

/* ------------ CHARTS ------------ */
let charts = {};

function getThemeColors() {
  const css = getComputedStyle(document.documentElement);
  return {
    text: css.getPropertyValue('--color-text').trim(),
    muted: css.getPropertyValue('--color-text-muted').trim(),
    border: css.getPropertyValue('--color-border').trim(),
    primary: css.getPropertyValue('--color-primary').trim(),
    gold: css.getPropertyValue('--color-gold').trim(),
    copper: css.getPropertyValue('--color-copper').trim(),
    success: css.getPropertyValue('--color-success').trim(),
    error: css.getPropertyValue('--color-error').trim(),
    surface: css.getPropertyValue('--color-surface').trim()
  };
}

function destroyCharts() {
  Object.values(charts).forEach(c => c && c.destroy());
  charts = {};
}

function renderAllCharts() {
  destroyCharts();
  const c = getThemeColors();

  const palette = [c.primary, c.gold, c.copper, c.error, '#7a9fb8'];

  // Common options
  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
  Chart.defaults.color = c.muted;
  Chart.defaults.borderColor = c.border;

  // 1) Followers bar
  const sorted = [...INFLUENCERS].sort((a,b) => b.followers - a.followers);
  charts.followers = new Chart(document.getElementById('followersChart'), {
    type: 'bar',
    data: {
      labels: sorted.map(r => r.name),
      datasets: [{
        data: sorted.map(r => r.followers / 1000),
        backgroundColor: sorted.map((_, i) => palette[i]),
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: { label: (ctx) => ctx.parsed.y.toFixed(1) + 'K followers' }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + 'K' } }
      }
    }
  });

  // 2) Engagement rate horizontal
  const sortedER = [...INFLUENCERS].sort((a,b) => b.er - a.er);
  charts.er = new Chart(document.getElementById('erChart'), {
    type: 'bar',
    data: {
      labels: sortedER.map(r => r.name),
      datasets: [{
        data: sortedER.map(r => r.er),
        backgroundColor: sortedER.map(r => r.er >= 3 ? c.success : (r.er >= 1 ? c.gold : c.error)),
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: { label: (ctx) => ctx.parsed.x + '% ER' }
        }
      },
      scales: {
        x: { grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + '%' } },
        y: { grid: { display: false }, ticks: { color: c.muted } }
      }
    }
  });

  // 3) Market share doughnut
  charts.share = new Chart(document.getElementById('shareChart'), {
    type: 'doughnut',
    data: {
      labels: sorted.map(r => r.name),
      datasets: [{
        data: sorted.map(r => r.share),
        backgroundColor: sorted.map((_, i) => palette[i]),
        borderColor: c.surface,
        borderWidth: 3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, padding: 12, font: { size: 11 }, usePointStyle: true, pointStyle: 'circle' }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: { label: (ctx) => ctx.label + ': ' + ctx.parsed.toFixed(1) + '%' }
        }
      }
    }
  });

  // 4) Growth line
  const years = [2022, 2023, 2024, 2025, 2026];
  charts.growth = new Chart(document.getElementById('growthChart'), {
    type: 'line',
    data: {
      labels: years,
      datasets: INFLUENCERS.map((r, i) => ({
        label: r.name,
        data: years.map(y => (r.growth[y] || 0) / 1000 || null),
        borderColor: palette[i],
        backgroundColor: palette[i] + '22',
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: palette[i],
        pointBorderColor: c.surface,
        pointBorderWidth: 2,
        spanGaps: true
      }))
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, padding: 12, font: { size: 11 }, usePointStyle: true, pointStyle: 'circle' }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: { label: (ctx) => ctx.dataset.label + ': ' + ctx.parsed.y.toFixed(1) + 'K' }
        }
      },
      scales: {
        x: { grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted } },
        y: { grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + 'K' } }
      }
    }
  });

  // 5) Content type stacked bar
  const contentCategories = ['fashion', 'lifestyle', 'travel', 'tech', 'culture', 'metaverse', 'web3', 'art', 'automotive', 'other'];
  const contentColors = {
    fashion: c.error, lifestyle: c.primary, travel: c.gold, tech: c.copper,
    culture: '#9b6dd8', metaverse: '#5d8db8', web3: '#5d8db8', art: '#b88dc4', automotive: c.copper, other: c.muted
  };
  // collect actual categories used
  const usedCats = [];
  INFLUENCERS.forEach(r => {
    Object.keys(r.contentTypes).forEach(k => { if (!usedCats.includes(k)) usedCats.push(k); });
  });
  charts.content = new Chart(document.getElementById('contentChart'), {
    type: 'bar',
    data: {
      labels: INFLUENCERS.map(r => r.name),
      datasets: usedCats.map(cat => ({
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        data: INFLUENCERS.map(r => r.contentTypes[cat] || 0),
        backgroundColor: contentColors[cat] || c.muted,
        borderRadius: 4,
        borderSkipped: false
      }))
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, padding: 8, font: { size: 10 }, usePointStyle: true, pointStyle: 'circle', boxWidth: 8 }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: { label: (ctx) => ctx.dataset.label + ': ' + ctx.parsed.y + '%' }
        }
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } },
        y: { stacked: true, max: 100, grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + '%' } }
      }
    }
  });

  // 6) Bubble — followers vs ER, bubble = market share
  charts.bubble = new Chart(document.getElementById('bubbleChart'), {
    type: 'bubble',
    data: {
      datasets: INFLUENCERS.map((r, i) => ({
        label: r.name,
        data: [{ x: r.followers / 1000, y: r.er, r: Math.max(6, r.share / 2) }],
        backgroundColor: palette[i] + 'aa',
        borderColor: palette[i],
        borderWidth: 2
      }))
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, padding: 8, font: { size: 10 }, usePointStyle: true, pointStyle: 'circle' }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text, bodyColor: c.text,
          borderColor: c.border, borderWidth: 1,
          callbacks: {
            label: (ctx) => ctx.dataset.label + ': ' + ctx.parsed.x.toFixed(1) + 'K, ER ' + ctx.parsed.y + '%'
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Followers (K)', color: c.muted, font: { size: 11 } },
          grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + 'K' }
        },
        y: {
          title: { display: true, text: 'Engagement Rate (%)', color: c.muted, font: { size: 11 } },
          grid: { color: c.border, drawBorder: false }, ticks: { color: c.muted, callback: v => v + '%' },
          beginAtZero: true
        }
      }
    }
  });
}

renderAllCharts();
