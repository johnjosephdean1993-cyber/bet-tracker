(function () {
  'use strict';

  const STORAGE_KEY = 'ledger.bets.v1';
  const SPORTS = ['MLB', 'NFL', 'NBA', 'UFC', 'Boxing'];
  const MARKETS = ['Moneyline', 'Spread', 'Total', 'Parlay', 'Prop', 'Futures'];
  const BOOKS = ['DraftKings', 'FanDuel', 'BetMGM', 'Caesars', 'ESPN BET'];
  const POS = 'var(--color-accent-800)';
  const NEG = 'var(--color-neutral-600)';
  const NEU = 'var(--color-neutral-500)';
  const CORNERS = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';

  // ---------- sample data ----------

  function seedBets() {
    return [
      { id: 1, date: '2026-05-24', sport: 'MLB', event: 'Yankees @ Red Sox', market: 'Moneyline', selection: 'Yankees ML', odds: -150, stake: 40, sportsbook: 'DraftKings', result: 'win', tag: '', notes: '' },
      { id: 2, date: '2026-05-26', sport: 'MLB', event: 'Dodgers @ Giants', market: 'Spread', selection: 'Dodgers -1.5', odds: 105, stake: 25, sportsbook: 'FanDuel', result: 'loss', tag: '', notes: '' },
      { id: 3, date: '2026-05-28', sport: 'MLB', event: 'Red Sox @ Rays', market: 'Total', selection: 'Over 8.5', odds: -110, stake: 30, sportsbook: 'BetMGM', result: 'win', tag: '', notes: '' },
      { id: 4, date: '2026-05-30', sport: 'UFC', event: 'Silva vs. Okafor', market: 'Moneyline', selection: 'Silva ML', odds: -220, stake: 55, sportsbook: 'Caesars', result: 'win', tag: 'main card', notes: '' },
      { id: 5, date: '2026-05-30', sport: 'UFC', event: 'Silva vs. Okafor', market: 'Prop', selection: 'Fight goes distance', odds: 140, stake: 20, sportsbook: 'Caesars', result: 'loss', tag: 'main card', notes: '' },
      { id: 6, date: '2026-06-02', sport: 'Boxing', event: 'Reyes vs. Duval', market: 'Moneyline', selection: 'Duval ML', odds: 260, stake: 15, sportsbook: 'ESPN BET', result: 'win', tag: '', notes: '' },
      { id: 7, date: '2026-06-03', sport: 'NFL', event: 'AFC futures', market: 'Futures', selection: 'Chiefs to win AFC', odds: 450, stake: 25, sportsbook: 'DraftKings', result: 'pending', tag: 'futures', notes: '' },
      { id: 8, date: '2026-06-03', sport: 'NFL', event: 'MVP futures', market: 'Futures', selection: 'Josh Allen MVP', odds: 900, stake: 10, sportsbook: 'DraftKings', result: 'pending', tag: 'futures', notes: '' },
      { id: 9, date: '2026-06-05', sport: 'NBA', event: 'Summer League: Lakers vs. Kings', market: 'Spread', selection: 'Lakers -3.5', odds: -110, stake: 20, sportsbook: 'FanDuel', result: 'win', tag: '', notes: '' },
      { id: 10, date: '2026-06-07', sport: 'MLB', event: '3-leg parlay', market: 'Parlay', selection: 'Braves/Mets/Cubs MLs', odds: 380, stake: 20, sportsbook: 'BetMGM', result: 'loss', tag: '', notes: '' },
      { id: 11, date: '2026-06-09', sport: 'MLB', event: '2-leg parlay', market: 'Parlay', selection: 'Astros ML + Over 8.5', odds: 165, stake: 25, sportsbook: 'DraftKings', result: 'win', tag: '', notes: '' },
      { id: 12, date: '2026-06-11', sport: 'MLB', event: 'Braves @ Phillies', market: 'Prop', selection: 'Acuña Jr. over 1.5 hits', odds: -125, stake: 30, sportsbook: 'Caesars', result: 'win', tag: '', notes: '' },
      { id: 13, date: '2026-06-13', sport: 'MLB', event: 'Cubs @ Cardinals', market: 'Moneyline', selection: 'Cubs ML', odds: 130, stake: 20, sportsbook: 'ESPN BET', result: 'loss', tag: '', notes: '' },
      { id: 14, date: '2026-06-14', sport: 'UFC', event: 'Fight Night: Torres vs. Lima', market: 'Spread', selection: 'Total rounds under', odds: -110, stake: 25, sportsbook: 'FanDuel', result: 'win', tag: '', notes: '' },
      { id: 15, date: '2026-06-16', sport: 'MLB', event: 'Mets @ Marlins', market: 'Total', selection: 'Under 7.5', odds: -105, stake: 35, sportsbook: 'BetMGM', result: 'loss', tag: '', notes: '' },
      { id: 16, date: '2026-06-18', sport: 'Boxing', event: 'Vasquez vs. Iyer', market: 'Prop', selection: 'Win by KO', odds: 300, stake: 10, sportsbook: 'DraftKings', result: 'loss', tag: '', notes: '' },
      { id: 17, date: '2026-06-20', sport: 'MLB', event: 'Orioles @ Blue Jays', market: 'Moneyline', selection: 'Orioles ML', odds: -180, stake: 50, sportsbook: 'Caesars', result: 'win', tag: '', notes: '' },
      { id: 18, date: '2026-06-22', sport: 'NFL', event: 'Win total futures', market: 'Futures', selection: 'Bills over 9.5 wins', odds: -115, stake: 30, sportsbook: 'ESPN BET', result: 'pending', tag: 'futures', notes: '' },
      { id: 19, date: '2026-06-25', sport: 'MLB', event: 'Padres @ Rockies', market: 'Spread', selection: 'Padres -1.5', odds: 115, stake: 20, sportsbook: 'FanDuel', result: 'win', tag: '', notes: '' },
      { id: 20, date: '2026-06-27', sport: 'UFC', event: 'Nunes vs. Park', market: 'Moneyline', selection: 'Nunes ML', odds: 105, stake: 30, sportsbook: 'DraftKings', result: 'win', tag: '', notes: '' },
      { id: 21, date: '2026-06-29', sport: 'MLB', event: '4-leg parlay', market: 'Parlay', selection: 'Rays/Twins/Guardians/Tigers', odds: 820, stake: 15, sportsbook: 'BetMGM', result: 'loss', tag: '', notes: '' },
      { id: 22, date: '2026-07-02', sport: 'MLB', event: 'Rangers @ Angels', market: 'Prop', selection: 'Eovaldi over 6.5 Ks', odds: -140, stake: 40, sportsbook: 'Caesars', result: 'win', tag: '', notes: '' },
      { id: 23, date: '2026-07-06', sport: 'Boxing', event: 'Diaz vs. Marchetti', market: 'Moneyline', selection: 'Diaz ML', odds: -300, stake: 60, sportsbook: 'ESPN BET', result: 'win', tag: '', notes: '' },
      { id: 24, date: '2026-07-10', sport: 'MLB', event: 'Brewers @ Reds', market: 'Total', selection: 'Over 9', odds: 100, stake: 25, sportsbook: 'DraftKings', result: 'push', tag: '', notes: '' },
      { id: 25, date: '2026-07-14', sport: 'NBA', event: 'Summer League: Celtics vs. Heat', market: 'Moneyline', selection: 'Celtics ML', odds: -160, stake: 25, sportsbook: 'FanDuel', result: 'win', tag: '', notes: '' },
      { id: 26, date: '2026-07-17', sport: 'MLB', event: 'Astros @ Mariners', market: 'Spread', selection: 'Mariners +1.5', odds: -140, stake: 35, sportsbook: 'BetMGM', result: 'loss', tag: '', notes: '' }
    ];
  }

  // ---------- persistence ----------

  function loadBets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) { /* ignore corrupt storage, fall through to seed */ }
    const seeded = seedBets();
    saveBets(seeded);
    return seeded;
  }

  function saveBets(bets) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bets)); } catch (e) { /* storage unavailable */ }
  }

  // ---------- formatting / math helpers ----------

  function americanProfit(odds, stake) {
    const o = Number(odds), s = Number(stake);
    if (!o || !s) return 0;
    return o > 0 ? s * o / 100 : s * 100 / Math.abs(o);
  }

  function netForBet(bet) {
    const stake = Number(bet.stake) || 0;
    if (bet.result === 'win') return americanProfit(bet.odds, stake);
    if (bet.result === 'loss') return -stake;
    return 0;
  }

  function fmtMoney(n) {
    const sign = n < 0 ? '-' : (n > 0 ? '+' : '');
    return sign + '$' + Math.abs(n).toFixed(2).replace(/\.00$/, '');
  }

  function fmtOdds(o) {
    const n = Number(o);
    if (!n && n !== 0) return o;
    return n > 0 ? '+' + n : String(n);
  }

  function fmtDate(d) {
    const dt = new Date(d + 'T00:00:00');
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function emptyDraft() {
    return { date: new Date().toISOString().slice(0, 10), sport: 'MLB', event: '', market: 'Moneyline', selection: '', odds: '', stake: '', sportsbook: 'DraftKings', result: 'pending', tag: '', notes: '' };
  }

  // Shared by the "paste text" flow and the OCR flow: pulls whatever
  // fields it can recognize out of raw slip text.
  function extractFieldsFromText(text) {
    const patch = {};
    const oddsMatch = text.match(/[+-]\s?\d{2,4}/);
    if (oddsMatch) patch.odds = oddsMatch[0].replace(/\s/g, '');
    const stakeMatch = text.match(/\$\s?(\d+(\.\d+)?)/);
    if (stakeMatch) patch.stake = stakeMatch[1];
    const bookHit = BOOKS.find(b => text.toLowerCase().includes(b.toLowerCase()));
    if (bookHit) patch.sportsbook = bookHit;
    const lower = text.toLowerCase();
    if (lower.includes('parlay')) patch.market = 'Parlay';
    else if (lower.includes('spread') || /[+-]\d+(\.5)/.test(text)) patch.market = 'Spread';
    else if (lower.includes('over') || lower.includes('under') || lower.includes('total')) patch.market = 'Total';
    else if (lower.includes('prop')) patch.market = 'Prop';
    else if (lower.includes('futures') || lower.includes('to win') || lower.includes('mvp')) patch.market = 'Futures';
    else if (lower.includes('ml') || lower.includes('moneyline')) patch.market = 'Moneyline';
    if (lower.includes('mlb') || lower.includes('yankees') || lower.includes('dodgers')) patch.sport = 'MLB';
    else if (lower.includes('nfl')) patch.sport = 'NFL';
    else if (lower.includes('nba')) patch.sport = 'NBA';
    else if (lower.includes('ufc') || lower.includes('mma')) patch.sport = 'UFC';
    else if (lower.includes('boxing')) patch.sport = 'Boxing';
    const firstLine = text.split('\n').map(l => l.trim()).find(l => l.length > 0) || '';
    if (firstLine) {
      patch.event = firstLine.length > 60 ? firstLine.slice(0, 60) : firstLine;
      patch.selection = firstLine;
    }
    return patch;
  }

  // ---------- templates ----------

  function navTemplate(vm) {
    const tabs = [
      { key: 'dashboard', label: 'Dashboard' },
      { key: 'bets', label: 'Bets' },
      { key: 'add', label: 'Add bet' },
      { key: 'insights', label: 'Insights' }
    ];
    return `
      <div class="nav app-nav">
        <span class="nav-brand">Ledger</span>
        <span class="text-muted" style="font-size:12px; margin-right:auto;">bet tracking, plotted out</span>
        <div class="seg">
          ${tabs.map(t => `
            <label class="seg-opt">
              <input type="radio" name="tab" data-tab="${t.key}" ${vm.activeTab === t.key ? 'checked' : ''}>
              ${t.label}
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }

  function barRows(rows) {
    if (!rows.length) return `<div class="text-muted" style="font-size:12.5px;">No settled bets yet.</div>`;
    return rows.map(row => `
      <div class="bar-row">
        <div class="bar-label">${esc(row.name)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${row.barWidth}%; background:${row.barColor};"></div></div>
        <div class="bar-value" style="color:${row.textColor};">${esc(row.netDisplay)}</div>
      </div>
    `).join('');
  }

  function dashboardTemplate(vm) {
    return `
    <div style="display:flex; flex-direction:column; gap:var(--space-6);">
      <div>
        <h1 style="margin:0 0 4px;">Dashboard</h1>
        <p class="text-muted" style="margin:0; font-size:14.5px;">${esc(vm.pendingNote)}</p>
      </div>

      <div class="stat-grid">
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-kicker">Net gain / loss</div>
          <div class="card-title" style="font-size:30px; color:${vm.stats.netColor};">${esc(vm.stats.netDisplay)}</div>
        </div>
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-kicker">ROI</div>
          <div class="card-title" style="font-size:30px; color:${vm.stats.roiColor};">${esc(vm.stats.roiDisplay)}</div>
        </div>
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-kicker">Win rate</div>
          <div class="card-title" style="font-size:30px;">${esc(vm.stats.winRateDisplay)}</div>
          <div class="card-meta">${esc(vm.stats.record)}</div>
        </div>
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-kicker">Biggest win</div>
          <div class="card-title" style="font-size:22px; color:var(--color-accent-800);">${esc(vm.stats.biggestWinDisplay)}</div>
          <div class="card-meta">${esc(vm.stats.biggestWinLabel)}</div>
        </div>
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-kicker">Biggest loss</div>
          <div class="card-title" style="font-size:22px; color:var(--color-neutral-600);">${esc(vm.stats.biggestLossDisplay)}</div>
          <div class="card-meta">${esc(vm.stats.biggestLossLabel)}</div>
        </div>
      </div>

      <div class="card blueprint" style="margin:6px; padding:var(--space-4);">${CORNERS}
        <div style="display:flex; align-items:baseline; justify-content:space-between; margin-bottom:var(--space-3);">
          <h3 style="margin:0; font-size:16px;">Bankroll over time</h3>
          <span class="card-meta">starting from $500</span>
        </div>
        <svg viewBox="0 0 600 180" style="width:100%; height:180px; display:block;">
          <path d="${vm.chart.areaPath}" fill="var(--color-accent-100)"></path>
          <path d="${vm.chart.linePath}" fill="none" stroke="var(--color-accent-700)" stroke-width="2"></path>
          <line x1="0" y1="${vm.chart.zeroY}" x2="600" y2="${vm.chart.zeroY}" stroke="var(--color-divider)" stroke-width="1" stroke-dasharray="4 4"></line>
        </svg>
      </div>

      <div class="two-col">
        <div class="card blueprint" style="margin:6px; padding:var(--space-4);">${CORNERS}
          <h3 style="margin:0 0 var(--space-3); font-size:15px;">By bet type</h3>
          ${barRows(vm.byType)}
        </div>
        <div class="card blueprint" style="margin:6px; padding:var(--space-4);">${CORNERS}
          <h3 style="margin:0 0 var(--space-3); font-size:15px;">By sport</h3>
          ${barRows(vm.bySport)}
        </div>
      </div>
    </div>
    `;
  }

  function sortArrow(vm, key) {
    if (vm.sortKey !== key) return '';
    return vm.sortDesc ? ' ▼' : ' ▲';
  }

  function betsTemplate(vm) {
    const sportOpts = vm.sportOptions.map(o => `<option value="${esc(o)}" ${vm.filters.sport === o ? 'selected' : ''}>${esc(o)}</option>`).join('');
    const marketOpts = vm.marketOptions.map(o => `<option value="${esc(o)}" ${vm.filters.market === o ? 'selected' : ''}>${esc(o)}</option>`).join('');
    const rangeOpts = [['all', 'All time'], ['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days']]
      .map(([v, l]) => `<option value="${v}" ${vm.filters.range === v ? 'selected' : ''}>${l}</option>`).join('');
    const rows = vm.visibleBets.map(bet => `
      <tr>
        <td class="text-muted" style="white-space:nowrap;">${esc(bet.dateDisplay)}</td>
        <td style="font-weight:600;">${esc(bet.event)}<div class="text-muted" style="font-weight:400; font-size:12px;">${esc(bet.selection)}</div></td>
        <td>${esc(bet.sport)}</td>
        <td>${esc(bet.market)}</td>
        <td style="white-space:nowrap;">${esc(bet.oddsDisplay)}</td>
        <td style="text-align:right;">${esc(bet.stakeDisplay)}</td>
        <td class="text-muted">${esc(bet.sportsbook)}</td>
        <td style="text-align:center;"><span class="tag ${bet.resultTagClass}">${esc(bet.result)}</span></td>
        <td style="text-align:right; font-weight:700; color:${bet.netColor};">${esc(bet.netDisplay)}</td>
      </tr>
    `).join('') || `<tr><td colspan="9" class="text-muted" style="padding:var(--space-4); text-align:center;">No bets match these filters.</td></tr>`;

    return `
    <div style="display:flex; flex-direction:column; gap:var(--space-4);">
      <div style="display:flex; align-items:baseline; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <h1 style="margin:0;">Bet log</h1>
        <span class="text-muted" style="font-size:13px;">${esc(vm.filteredCountLabel)}</span>
      </div>

      <div style="display:flex; gap:var(--space-3); flex-wrap:wrap; align-items:center;">
        <input id="f-search" class="input" type="text" placeholder="Search event or selection" value="${esc(vm.filters.search)}" style="min-width:200px; flex:1;">
        <select id="f-sport-filter" class="input" style="width:auto;">${sportOpts}</select>
        <select id="f-market-filter" class="input" style="width:auto;">${marketOpts}</select>
        <select id="f-range-filter" class="input" style="width:auto;">${rangeOpts}</select>
      </div>

      <div class="card blueprint" style="margin:6px; padding:0; overflow-x:auto;">${CORNERS}
        <table class="table" style="min-width:820px;">
          <thead>
            <tr>
              <th data-sort="date" style="cursor:pointer; white-space:nowrap;">Date${sortArrow(vm, 'date')}</th>
              <th>Event</th>
              <th>Sport</th>
              <th>Market</th>
              <th>Odds</th>
              <th style="text-align:right;">Stake</th>
              <th>Book</th>
              <th style="text-align:center;">Result</th>
              <th data-sort="net" style="text-align:right; cursor:pointer; white-space:nowrap;">Net${sortArrow(vm, 'net')}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
    `;
  }

  function addTemplate(vm) {
    const sportChoiceOpts = vm.sportChoices.map(o => `<option value="${esc(o)}" ${vm.draft.sport === o ? 'selected' : ''}>${esc(o)}</option>`).join('');
    const marketChoiceOpts = vm.marketChoices.map(o => `<option value="${esc(o)}" ${vm.draft.market === o ? 'selected' : ''}>${esc(o)}</option>`).join('');
    const bookChoiceOpts = vm.bookChoices.map(o => `<option value="${esc(o)}" ${vm.draft.sportsbook === o ? 'selected' : ''}>${esc(o)}</option>`).join('');
    const resultOpts = ['pending', 'win', 'loss', 'push']
      .map(v => `<option value="${v}" ${vm.draft.result === v ? 'selected' : ''}>${v.charAt(0).toUpperCase() + v.slice(1)}</option>`).join('');

    const pasteBlock = vm.addMode === 'paste' ? `
      <div style="display:flex; flex-direction:column; gap:10px;">
        <div id="paste-zone" class="paste-zone" tabindex="0">
          ${vm.pastedImageUrl ? `
            <img src="${vm.pastedImageUrl}" style="width:72px; height:72px; object-fit:cover; border:1px solid var(--color-divider);">
            <div style="display:flex; flex-direction:column; gap:4px;">
              <span style="font-size:13px; font-weight:600;">${esc(vm.imageStatus)}</span>
              <button class="btn btn-secondary" data-action="clear-image" style="width:fit-content; font-size:12px; padding:4px 10px;">Remove</button>
            </div>
          ` : `
            <span class="text-muted" style="font-size:13px;">Click here, then paste a screenshot of your bet slip (Cmd/Ctrl+V) — or drop an image file</span>
          `}
        </div>
        <textarea id="f-pastetext" class="input" placeholder="e.g. &quot;Yankees ML -150 $40 on DraftKings&quot;" style="width:100%; min-height:90px;">${esc(vm.pasteText)}</textarea>
        <button class="btn btn-primary" data-action="parse-slip" style="align-self:flex-start;">Auto-parse</button>
        ${vm.parseStatus ? `<div class="text-muted" style="font-size:13px;">${esc(vm.parseStatus)}</div>` : ''}
      </div>
    ` : '';

    return `
    <div style="display:flex; flex-direction:column; gap:var(--space-4); max-width:640px;">
      <div>
        <h1 style="margin:0 0 4px;">Record a bet</h1>
        <p class="text-muted" style="margin:0; font-size:14.5px;">Paste your bet slip text and we'll pull out the details, or enter it by hand.</p>
      </div>

      <div class="seg" style="width:fit-content;">
        <label class="seg-opt">
          <input type="radio" name="addmode" data-addmode="paste" ${vm.addMode === 'paste' ? 'checked' : ''}>
          Paste slip
        </label>
        <label class="seg-opt">
          <input type="radio" name="addmode" data-addmode="manual" ${vm.addMode === 'manual' ? 'checked' : ''}>
          Manual entry
        </label>
      </div>

      ${pasteBlock}

      <div class="card blueprint" style="margin:6px; padding:var(--space-4); display:flex; flex-direction:column; gap:var(--space-3);">${CORNERS}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3);">
          <label class="field">
            <label>Date</label>
            <input id="f-draft-date" class="input" type="date" data-draft-field="date" value="${esc(vm.draft.date)}">
          </label>
          <label class="field">
            <label>Sport</label>
            <select id="f-draft-sport" class="input" data-draft-field="sport">${sportChoiceOpts}</select>
          </label>
        </div>
        <label class="field">
          <label>Event</label>
          <input id="f-draft-event" class="input" type="text" placeholder="e.g. Yankees @ Red Sox" data-draft-field="event" value="${esc(vm.draft.event)}">
        </label>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3);">
          <label class="field">
            <label>Market</label>
            <select id="f-draft-market" class="input" data-draft-field="market">${marketChoiceOpts}</select>
          </label>
          <label class="field">
            <label>Selection</label>
            <input id="f-draft-selection" class="input" type="text" placeholder="e.g. Yankees ML" data-draft-field="selection" value="${esc(vm.draft.selection)}">
          </label>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:var(--space-3);">
          <label class="field">
            <label>Odds (American)</label>
            <input id="f-draft-odds" class="input" type="text" placeholder="-110" data-draft-field="odds" value="${esc(vm.draft.odds)}">
          </label>
          <label class="field">
            <label>Stake ($)</label>
            <input id="f-draft-stake" class="input" type="text" placeholder="25" data-draft-field="stake" value="${esc(vm.draft.stake)}">
          </label>
          <label class="field">
            <label>Sportsbook</label>
            <select id="f-draft-sportsbook" class="input" data-draft-field="sportsbook">${bookChoiceOpts}</select>
          </label>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3);">
          <label class="field">
            <label>Result</label>
            <select id="f-draft-result" class="input" data-draft-field="result">${resultOpts}</select>
          </label>
          <label class="field">
            <label>Tag</label>
            <input id="f-draft-tag" class="input" type="text" placeholder="e.g. primetime" data-draft-field="tag" value="${esc(vm.draft.tag)}">
          </label>
        </div>
        <label class="field">
          <label>Notes</label>
          <input id="f-draft-notes" class="input" type="text" placeholder="optional" data-draft-field="notes" value="${esc(vm.draft.notes)}">
        </label>
        <button class="btn btn-primary" data-action="confirm-add" style="align-self:flex-start; margin-top:4px;">Add to log</button>
        ${vm.addStatus ? `<div class="text-muted" style="font-size:13px;">${esc(vm.addStatus)}</div>` : ''}
      </div>
    </div>
    `;
  }

  function insightsGrid(rows) {
    if (!rows.length) return `<div class="text-muted" style="font-size:13px;">Nothing settled here yet.</div>`;
    return `<div class="insight-grid">
      ${rows.map(row => `
        <div class="card blueprint" style="margin:6px;">${CORNERS}
          <div class="card-title" style="font-size:15px;">${esc(row.name)}</div>
          <div class="card-meta">${row.count} bets · ${esc(row.winRateDisplay)} win rate</div>
          <div style="font-family:var(--font-heading); font-size:20px; font-weight:700; color:${row.textColor};">${esc(row.netDisplay)}</div>
        </div>
      `).join('')}
    </div>`;
  }

  function insightsTemplate(vm) {
    return `
    <div style="display:flex; flex-direction:column; gap:var(--space-6);">
      <h1 style="margin:0;">Insights</h1>
      <div style="display:flex; flex-direction:column; gap:var(--space-3);">
        <h3 style="margin:0; font-size:16px;">By bet type</h3>
        ${insightsGrid(vm.byType)}
      </div>
      <div style="display:flex; flex-direction:column; gap:var(--space-3);">
        <h3 style="margin:0; font-size:16px;">By sport</h3>
        ${insightsGrid(vm.bySport)}
      </div>
    </div>
    `;
  }

  // ---------- app ----------

  class App {
    constructor(root) {
      this.root = root;
      this.state = {
        activeTab: 'dashboard',
        bets: loadBets(),
        filters: { sport: 'All sports', market: 'All markets', range: 'all', search: '' },
        sortKey: 'date',
        sortDesc: true,
        addMode: 'paste',
        pasteText: '',
        parseStatus: '',
        addStatus: '',
        draft: emptyDraft(),
        pastedImageUrl: null,
        imageStatus: ''
      };
      this.render();
    }

    setState(patch) {
      Object.assign(this.state, patch);
      if (Object.prototype.hasOwnProperty.call(patch, 'bets')) saveBets(this.state.bets);
      this.render();
    }

    setTab(tab) { this.setState({ activeTab: tab }); }

    setFilter(key, value) { this.setState({ filters: { ...this.state.filters, [key]: value } }); }

    setDraftField(field, value) { this.setState({ draft: { ...this.state.draft, [field]: value } }); }

    sortBy(key) {
      const s = this.state;
      this.setState({ sortKey: key, sortDesc: s.sortKey === key ? !s.sortDesc : true });
    }

    parseSlip() {
      const text = this.state.pasteText || '';
      if (!text.trim()) { this.setState({ parseStatus: 'Paste some slip text first.' }); return; }
      const patch = extractFieldsFromText(text);
      this.setState({ draft: { ...this.state.draft, ...patch }, parseStatus: 'Auto-filled what we could find below — check it over and add.' });
    }

    async handleImageFile(file) {
      if (!file || !file.type || !file.type.startsWith('image/')) return;
      if (this.state.pastedImageUrl) URL.revokeObjectURL(this.state.pastedImageUrl);
      const url = URL.createObjectURL(file);
      this.setState({ pastedImageUrl: url, imageStatus: 'Reading screenshot with OCR…', parseStatus: '' });

      if (typeof Tesseract === 'undefined') {
        this.setState({ imageStatus: "OCR isn't available right now (couldn't load the reader) — enter the details by hand." });
        return;
      }

      try {
        const { data } = await Tesseract.recognize(file, 'eng');
        const text = (data && data.text || '').trim();
        if (!text) {
          this.setState({ imageStatus: "Couldn't find any text in that screenshot — try a clearer image or fill in the fields by hand." });
          return;
        }
        const patch = extractFieldsFromText(text);
        if (Object.keys(patch).length === 0) {
          this.setState({ pasteText: text, imageStatus: "Read the screenshot, but couldn't match any fields — check the extracted text and adjust below." });
          return;
        }
        this.setState({
          draft: { ...this.state.draft, ...patch },
          pasteText: text,
          imageStatus: 'Screenshot read — fields filled in below.',
          parseStatus: 'Auto-filled from your screenshot — check it over and add.'
        });
      } catch (err) {
        this.setState({ imageStatus: "Couldn't read that image — try again or enter it manually." });
      }
    }

    onImagePaste(e) {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          e.preventDefault();
          this.handleImageFile(item.getAsFile());
          break;
        }
      }
    }

    onImageDrop(e) {
      e.preventDefault();
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) this.handleImageFile(file);
    }

    confirmAddBet() {
      const d = this.state.draft;
      if (!d.event || !d.odds || !d.stake) {
        this.setState({ addStatus: 'Add at least an event, odds, and stake.' });
        return;
      }
      const newBet = {
        id: Date.now(), date: d.date, sport: d.sport, event: d.event, market: d.market,
        selection: d.selection || d.event, odds: Number(d.odds), stake: Number(d.stake),
        sportsbook: d.sportsbook, result: d.result, tag: d.tag, notes: d.notes
      };
      if (this.state.pastedImageUrl) URL.revokeObjectURL(this.state.pastedImageUrl);
      this.setState({
        bets: [newBet, ...this.state.bets],
        draft: emptyDraft(),
        pasteText: '',
        parseStatus: '',
        addStatus: 'Added to your log.',
        activeTab: 'bets',
        pastedImageUrl: null,
        imageStatus: ''
      });
    }

    computeViewModel() {
      const s = this.state;
      const settled = s.bets.filter(b => b.result === 'win' || b.result === 'loss' || b.result === 'push');
      const wins = settled.filter(b => b.result === 'win');
      const losses = settled.filter(b => b.result === 'loss');
      const totalStaked = settled.reduce((a, b) => a + Number(b.stake), 0);
      const totalNet = settled.reduce((a, b) => a + netForBet(b), 0);
      const winRate = (wins.length + losses.length) ? (wins.length / (wins.length + losses.length)) * 100 : 0;
      const roi = totalStaked ? (totalNet / totalStaked) * 100 : 0;
      const withNet = settled.map(b => ({ ...b, net: netForBet(b) }));
      const biggestWin = withNet.filter(b => b.net > 0).sort((a, b) => b.net - a.net)[0];
      const biggestLoss = withNet.filter(b => b.net < 0).sort((a, b) => a.net - b.net)[0];
      const pendingCount = s.bets.length - settled.length;

      const stats = {
        netDisplay: fmtMoney(totalNet),
        netColor: totalNet >= 0 ? POS : NEG,
        roiDisplay: (roi >= 0 ? '+' : '') + roi.toFixed(1) + '%',
        roiColor: roi >= 0 ? POS : NEG,
        winRateDisplay: winRate.toFixed(0) + '%',
        record: wins.length + 'W – ' + losses.length + 'L',
        biggestWinDisplay: biggestWin ? fmtMoney(biggestWin.net) : '—',
        biggestWinLabel: biggestWin ? biggestWin.selection : 'no wins yet',
        biggestLossDisplay: biggestLoss ? fmtMoney(biggestLoss.net) : '—',
        biggestLossLabel: biggestLoss ? biggestLoss.selection : 'no losses yet'
      };
      const pendingNote = pendingCount > 0
        ? `${pendingCount} bet${pendingCount > 1 ? 's' : ''} still pending, not counted in totals below.`
        : 'All bets settled — nice and tidy.';

      function groupBy(keyFn, names) {
        return names.map(name => {
          const rows = withNet.filter(b => keyFn(b) === name);
          const net = rows.reduce((a, b) => a + b.net, 0);
          const w = rows.filter(b => b.result === 'win').length;
          const l = rows.filter(b => b.result === 'loss').length;
          return { name, count: rows.length, net, winRate: (w + l) ? (w / (w + l)) * 100 : 0 };
        }).filter(r => r.count > 0);
      }
      const typeRows = groupBy(b => b.market, MARKETS);
      const sportRows = groupBy(b => b.sport, SPORTS);
      const maxAbsType = Math.max(1, ...typeRows.map(r => Math.abs(r.net)));
      const maxAbsSport = Math.max(1, ...sportRows.map(r => Math.abs(r.net)));
      function decorate(rows, maxAbs) {
        return rows.map(r => ({
          name: r.name,
          count: r.count,
          netDisplay: fmtMoney(r.net),
          textColor: r.net >= 0 ? POS : NEG,
          barColor: r.net >= 0 ? 'var(--color-accent-500)' : 'var(--color-neutral-400)',
          barWidth: Math.max(6, (Math.abs(r.net) / maxAbs) * 100),
          winRateDisplay: r.winRate.toFixed(0) + '%'
        }));
      }
      const byType = decorate(typeRows, maxAbsType);
      const bySport = decorate(sportRows, maxAbsSport);

      const chronological = [...withNet].sort((a, b) => new Date(a.date) - new Date(b.date));
      let running = 500;
      const points = [{ x: 0, y: running }];
      chronological.forEach((b, i) => { running += b.net; points.push({ x: i + 1, y: running }); });
      const minY = Math.min(...points.map(p => p.y), 0);
      const maxY = Math.max(...points.map(p => p.y));
      const spanY = Math.max(1, maxY - minY);
      const W = 600, H = 180, pad = 8;
      const toXY = (p, i) => {
        const x = points.length > 1 ? (i / (points.length - 1)) * W : 0;
        const y = H - pad - ((p.y - minY) / spanY) * (H - pad * 2);
        return [x, y];
      };
      const coords = points.map((p, i) => toXY(p, i));
      const linePath = coords.map((c, i) => (i === 0 ? 'M' : 'L') + c[0].toFixed(1) + ',' + c[1].toFixed(1)).join(' ');
      const areaPath = linePath + ` L${W},${H} L0,${H} Z`;
      const zeroY = H - pad - ((500 - minY) / spanY) * (H - pad * 2);
      const chart = { linePath, areaPath, zeroY };

      const sportOptions = ['All sports', ...SPORTS];
      const marketOptions = ['All markets', ...MARKETS];
      let bets = s.bets.map(b => ({ ...b, net: netForBet(b) }));
      if (s.filters.sport !== 'All sports') bets = bets.filter(b => b.sport === s.filters.sport);
      if (s.filters.market !== 'All markets') bets = bets.filter(b => b.market === s.filters.market);
      if (s.filters.range !== 'all') {
        const cutoff = new Date();
        cutoff.setHours(0, 0, 0, 0);
        cutoff.setDate(cutoff.getDate() - Number(s.filters.range));
        bets = bets.filter(b => new Date(b.date) >= cutoff);
      }
      if (s.filters.search) {
        const q = s.filters.search.toLowerCase();
        bets = bets.filter(b => b.event.toLowerCase().includes(q) || b.selection.toLowerCase().includes(q));
      }
      bets.sort((a, b) => {
        const mult = s.sortDesc ? -1 : 1;
        if (s.sortKey === 'net') return (a.net - b.net) * mult;
        return (new Date(a.date) - new Date(b.date)) * mult;
      });
      const tagClass = { win: 'tag-accent', loss: 'tag-neutral', push: 'tag-outline', pending: 'tag-outline' };
      const netColorFor = { win: POS, loss: NEG, push: NEU, pending: NEU };
      const visibleBets = bets.map(b => ({
        ...b,
        dateDisplay: fmtDate(b.date),
        oddsDisplay: fmtOdds(b.odds),
        stakeDisplay: '$' + Number(b.stake).toFixed(0),
        netDisplay: (b.result === 'pending') ? '—' : fmtMoney(b.net),
        netColor: netColorFor[b.result],
        resultTagClass: tagClass[b.result]
      }));

      return {
        activeTab: s.activeTab,
        stats, pendingNote, chart, byType, bySport,
        sportOptions, marketOptions,
        filters: s.filters,
        filteredCountLabel: visibleBets.length + ' of ' + s.bets.length + ' bets',
        sortKey: s.sortKey, sortDesc: s.sortDesc,
        visibleBets,
        addMode: s.addMode,
        pasteText: s.pasteText,
        pastedImageUrl: s.pastedImageUrl,
        imageStatus: s.imageStatus,
        parseStatus: s.parseStatus,
        addStatus: s.addStatus,
        draft: s.draft,
        sportChoices: SPORTS,
        marketChoices: MARKETS,
        bookChoices: BOOKS
      };
    }

    attachListeners() {
      const root = this.root;

      root.querySelectorAll('input[name="tab"]').forEach(el => {
        el.addEventListener('change', () => this.setTab(el.dataset.tab));
      });

      const searchEl = root.querySelector('#f-search');
      if (searchEl) searchEl.addEventListener('input', e => this.setFilter('search', e.target.value));
      const sportFilterEl = root.querySelector('#f-sport-filter');
      if (sportFilterEl) sportFilterEl.addEventListener('change', e => this.setFilter('sport', e.target.value));
      const marketFilterEl = root.querySelector('#f-market-filter');
      if (marketFilterEl) marketFilterEl.addEventListener('change', e => this.setFilter('market', e.target.value));
      const rangeFilterEl = root.querySelector('#f-range-filter');
      if (rangeFilterEl) rangeFilterEl.addEventListener('change', e => this.setFilter('range', e.target.value));

      root.querySelectorAll('[data-sort]').forEach(el => {
        el.addEventListener('click', () => this.sortBy(el.dataset.sort));
      });

      root.querySelectorAll('input[name="addmode"]').forEach(el => {
        el.addEventListener('change', () => this.setState({ addMode: el.dataset.addmode }));
      });

      const pasteZone = root.querySelector('#paste-zone');
      if (pasteZone) {
        pasteZone.addEventListener('paste', e => this.onImagePaste(e));
        pasteZone.addEventListener('dragover', e => e.preventDefault());
        pasteZone.addEventListener('drop', e => this.onImageDrop(e));
      }

      const clearImageBtn = root.querySelector('[data-action="clear-image"]');
      if (clearImageBtn) clearImageBtn.addEventListener('click', () => {
        if (this.state.pastedImageUrl) URL.revokeObjectURL(this.state.pastedImageUrl);
        this.setState({ pastedImageUrl: null, imageStatus: '' });
      });

      const pasteTextEl = root.querySelector('#f-pastetext');
      if (pasteTextEl) pasteTextEl.addEventListener('input', e => this.setState({ pasteText: e.target.value }));

      const parseBtn = root.querySelector('[data-action="parse-slip"]');
      if (parseBtn) parseBtn.addEventListener('click', () => this.parseSlip());

      root.querySelectorAll('[data-draft-field]').forEach(el => {
        const evt = (el.tagName === 'SELECT') ? 'change' : 'input';
        el.addEventListener(evt, e => this.setDraftField(el.dataset.draftField, e.target.value));
      });

      const confirmBtn = root.querySelector('[data-action="confirm-add"]');
      if (confirmBtn) confirmBtn.addEventListener('click', () => this.confirmAddBet());
    }

    render() {
      const active = document.activeElement;
      const activeId = active && active.id;
      const hasSelection = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
      const selStart = hasSelection ? active.selectionStart : null;
      const selEnd = hasSelection ? active.selectionEnd : null;

      const vm = this.computeViewModel();
      let content = '';
      if (vm.activeTab === 'dashboard') content = dashboardTemplate(vm);
      else if (vm.activeTab === 'bets') content = betsTemplate(vm);
      else if (vm.activeTab === 'add') content = addTemplate(vm);
      else if (vm.activeTab === 'insights') content = insightsTemplate(vm);

      this.root.innerHTML = navTemplate(vm) + `<div class="app-main">${content}</div>`;
      this.attachListeners();

      if (activeId) {
        const el = document.getElementById(activeId);
        if (el) {
          el.focus();
          if (selStart != null && el.setSelectionRange) {
            try { el.setSelectionRange(selStart, selEnd); } catch (e) { /* not a text-selectable input */ }
          }
        }
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    new App(document.getElementById('app'));
  });
})();
