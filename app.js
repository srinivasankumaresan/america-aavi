/* ==========================================================================
   AMERICA AAVI — Interactive Theatre Finder, Countdown, Gallery & Ghost Quiz
   ========================================================================== */

(function () {
  'use strict';

  const FANDANGO_URL = 'https://www.fandango.com/america-aavi-248831/movie-overview';
  const REGAL_MOVIE_URL = 'https://www.regmovies.com/movies/america-aavi-tamil-ho00023410';
  const HARKINS_MOVIE_URL = 'https://www.harkins.com/movies/america-aavi-tamil-subtitled';

  const VIDEOS = [
    {
      key: 'official',
      title: 'AMERICA AAVI — Official Trailer',
      subtitle: 'Starring Maaveeran Napoleon • Written & Directed by Thanjai JPR • Jeevan Films',
      url: 'https://www.youtube.com/watch?v=8d6crXSbbI0'
    },
    {
      key: 'teaser',
      title: 'America Aavi — First Look Poster & Teaser',
      subtitle: 'Sneak peek inside the haunted Nashville estate',
      url: 'https://www.youtube.com/watch?v=vafR2rNE6dE'
    },
    {
      key: 'launch',
      title: 'Audio & Trailer Launch — Actor Napoleon Speech',
      subtitle: 'Behind the making of the first Tamil film shot entirely in the United States',
      url: 'https://www.youtube.com/watch?v=3eMPg2j5ThA'
    }
  ];

  // Complete Official U.S. Theatre List (27 Theatres across 18 States)
  // Direct official chain/Fandango booking URLs — zero blocked Google redirect URLs
  const THEATRES = [
    { id: 1, state: 'AZ', stateName: 'Arizona', city: 'Chandler', theater: 'Chandler Fashion 20', chain: 'HARK', chainName: 'Harkins Theatres', format: 'Standard', ticketUrl: HARKINS_MOVIE_URL, chainHome: 'https://www.harkins.com/locations/chandler-fashion-20' },
    { id: 2, state: 'CA', stateName: 'California', city: 'Fremont', theater: 'Cine Lounge 7', chain: 'CLG', chainName: 'Cine Lounge', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinelounge.com/' },
    { id: 3, state: 'CA', stateName: 'California', city: 'Norwalk', theater: 'Norwalk 20', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/los-angeles/amc-norwalk-20' },
    { id: 4, state: 'CA', stateName: 'California', city: 'Orange', theater: 'Orange 30', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/los-angeles/amc-orange-30' },
    { id: 5, state: 'CO', stateName: 'Colorado', city: 'Aurora', theater: 'Century Aurora + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/co-aurora/century-aurora-and-xd' },
    { id: 6, state: 'DE', stateName: 'Delaware', city: 'Newark', theater: 'Peoples Plaza Stadium 17', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-peoples-plaza-0133', chainHome: REGAL_MOVIE_URL },
    { id: 7, state: 'FL', stateName: 'Florida', city: 'Gainesville', theater: 'Royal Park Stadium 16', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-royal-park-1860', chainHome: REGAL_MOVIE_URL },
    { id: 8, state: 'FL', stateName: 'Florida', city: 'Jacksonville', theater: 'Avenues Stadium 20 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', ticketUrl: REGAL_MOVIE_URL, chainHome: 'https://www.regmovies.com/' },
    { id: 9, state: 'FL', stateName: 'Florida', city: 'Orlando', theater: 'Cinemark Orlando + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/fl-orlando/cinemark-orlando-and-xd' },
    { id: 10, state: 'FL', stateName: 'Florida', city: 'Tallahassee', theater: 'Tallahassee 20', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/tallahassee/amc-tallahassee-20' },
    { id: 11, state: 'FL', stateName: 'Florida', city: 'Tampa', theater: 'Veterans Expressway 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/tampa-st-petersburg/amc-veterans-24' },
    { id: 12, state: 'GA', stateName: 'Georgia', city: 'Johns Creek', theater: 'Medlock Crossing Stadium 18 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', ticketUrl: 'https://www.regmovies.com/theatres/regal-medlock-crossing-rpx-0354', chainHome: REGAL_MOVIE_URL },
    { id: 13, state: 'IL', stateName: 'Illinois', city: 'Niles', theater: 'Cine Lounge 5', chain: 'CLG', chainName: 'Cine Lounge', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinelounge.com/' },
    { id: 14, state: 'MA', stateName: 'Massachusetts', city: 'Marlborough', theater: 'Solomon Pond Stadium 15', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: REGAL_MOVIE_URL, chainHome: 'https://www.regmovies.com/' },
    { id: 15, state: 'MO', stateName: 'Missouri', city: 'St Louis', theater: 'Ronnies Cinema 20', chain: 'MARCUS', chainName: 'Marcus Theatres', format: 'Standard', ticketUrl: 'https://www.marcustheatres.com/theatre-locations/ronnies-cinema-st-louis', chainHome: FANDANGO_URL },
    { id: 16, state: 'NC', stateName: 'North Carolina', city: 'Charlotte', theater: 'Pavillion 22', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/charlotte/amc-northlake-14' },
    { id: 17, state: 'NC', stateName: 'North Carolina', city: 'Concord', theater: 'Concord Mills 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/charlotte/amc-concord-mills-24' },
    { id: 18, state: 'NJ', stateName: 'New Jersey', city: 'South Plainfield', theater: 'Hadley Theatre Stadium 16', chain: 'REG', chainName: 'Regal', format: 'Standard', ticketUrl: 'https://www.regmovies.com/theatres/regal-hadley-theatre-0370', chainHome: REGAL_MOVIE_URL },
    { id: 19, state: 'NY', stateName: 'New York', city: 'Albany', theater: 'Crossgates Stadium 18 & IMAX', chain: 'REG', chainName: 'Regal', format: 'IMAX', ticketUrl: 'https://www.regmovies.com/theatres/regal-crossgates-1737', chainHome: REGAL_MOVIE_URL },
    { id: 20, state: 'OH', stateName: 'Ohio', city: 'Columbus', theater: 'Easton Town Center 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/columbus/amc-dine-in-easton-town-center-30' },
    { id: 21, state: 'OR', stateName: 'Oregon', city: 'Beaverton', theater: 'Cedar Hills 16', chain: 'CNMK', chainName: 'Cinemark', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/or-beaverton/century-cedar-hills-16' },
    { id: 22, state: 'TN', stateName: 'Tennessee', city: 'Nashville', theater: 'Hollywood Stadium 18 & RPX', chain: 'REG', chainName: 'Regal', format: 'RPX', filmingCity: true, ticketUrl: 'https://www.regmovies.com/theatres/regal-hollywood-rpx-nashville-0489', chainHome: REGAL_MOVIE_URL },
    { id: 23, state: 'TX', stateName: 'Texas', city: 'Pflugerville', theater: 'Tinseltown 20 + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/tx-pflugerville/cinemark-tinseltown-20-and-xd' },
    { id: 24, state: 'TX', stateName: 'Texas', city: 'Plano', theater: 'Legacy 24 + XD', chain: 'CNMK', chainName: 'Cinemark', format: 'XD', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/tx-plano/cinemark-legacy-and-xd' },
    { id: 25, state: 'TX', stateName: 'Texas', city: 'Sugarland', theater: 'First Colony 24', chain: 'AMC', chainName: 'AMC Theatres', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.amctheatres.com/movie-theatres/houston/amc-first-colony-24' },
    { id: 26, state: 'VA', stateName: 'Virginia', city: 'Ashburn', theater: 'Fox Stadium 16 & IMAX', chain: 'REG', chainName: 'Regal', format: 'IMAX', ticketUrl: 'https://www.regmovies.com/theatres/regal-fox-1869', chainHome: REGAL_MOVIE_URL },
    { id: 27, state: 'WA', stateName: 'Washington', city: 'Bellevue', theater: 'Lincoln Square Cinema', chain: 'CNMK', chainName: 'Cinemark', format: 'Standard', ticketUrl: FANDANGO_URL, chainHome: 'https://www.cinemark.com/theatres/wa-bellevue/cinemark-lincoln-square-cinemas-and-imax' }
  ];

  const GALLERY_ITEMS = [
    {
      src: 'assets/mansion-banner.png',
      title: 'At the Gates of the Haunted Estate',
      caption: 'Widescreen banner featuring Maaveeran Napoleon and cast outside the misty Nashville mansion gates.'
    },
    {
      src: 'assets/main-poster.jpg',
      title: 'Official Theatrical Release Poster',
      caption: 'Worldwide December 11, 2026 release — Comedy Horror starring Maaveeran Napoleon, written & directed by Thanjai JPR.'
    },
    {
      src: 'assets/theatre-list-poster.jpg',
      title: 'Official U.S. Theatre List Poster',
      caption: 'All 27 U.S. cinemas across 18 states screening America Aavi starting December 11.'
    },
    {
      src: 'assets/ensemble-launch-poster.png',
      title: 'Audio & Trailer Launch Ensemble Poster',
      caption: 'Introducing 200+ U.S.-based debutant professionals from over 40 countries alongside Maaveeran Napoleon.'
    }
  ];

  const GHOST_QUIPS = [
    '"200 doctors, scientists & engineers on set—and not a single one could debug the ghost!"',
    '"This Aavi does not haunt empty seats. Reserve yours for December 11!"',
    '"First Tamil ghost to hold a valid Tennessee zip code and a 3.5-acre backyard."',
    '"Warning: Side effects include sudden goosebumps followed immediately by uncontrollable laughter."',
    '"Why did the America Aavi cross the haunted hallway? To grab extra buttered popcorn!"',
    '"Even ghosts respect Maaveeran Napoleon\'s cowboy hat and mustache."'
  ];

  const QUIZ_QUESTIONS = [
    {
      q: '1. Midnight in the Nashville mansion. The Wi-Fi drops and the hallway lantern flickers green. Your immediate move?',
      options: [
        { text: 'Put on sunglasses indoors like Napoleon and ask the ghost for rent.', type: 'boss' },
        { text: 'Open a Jira ticket, reboot the router, and blame DNS.', type: 'techie' },
        { text: 'Offer the ghost hot filter coffee and invite it to dance.', type: 'host' }
      ]
    },
    {
      q: '2. You hear spooky footsteps right behind you on the wooden porch. What do you yell?',
      options: [
        { text: '"Who goes there? Step into the spotlight—we have a scene to shoot!"', type: 'boss' },
        { text: '"Relax everybody, I watched 47 horror movies, nobody split up!"', type: 'techie' },
        { text: '"Aavi-ji, please wait until after intermission snacks!"', type: 'host' }
      ]
    },
    {
      q: '3. The ghost finally appears holding party balloons. How do you handle opening night?',
      options: [
        { text: 'Lead the whole crew straight to the nearest IMAX/RPX screen.', type: 'boss' },
        { text: 'Record a reaction vlog and double-check the showtime twice.', type: 'techie' },
        { text: 'Befriend the ghost so it saves the best middle-row seats.', type: 'host' }
      ]
    }
  ];

  const QUIZ_RESULTS = {
    boss: {
      badge: 'Opening Night Archetype',
      title: 'The Fearless Ghostbuster',
      desc: 'Ghosts take one look at your confidence and politely step aside. You belong front-and-center on December 11 leading the whistle-worthy applause.'
    },
    techie: {
      badge: 'Opening Night Archetype',
      title: 'The Panicking Debug Genius',
      desc: 'Just like the 200+ real-life engineers, doctors, and scientists in America Aavi, you try logic first—right before sprinting down the hallway laughing!'
    },
    host: {
      badge: 'Opening Night Archetype',
      title: 'The Friendly Aavi Diplomat',
      desc: 'Why run from a haunted mansion when you can turn it into a party? You are here for the comedy, music, popcorn, and pure family fun.'
    }
  };

  let activeState = 'ALL';
  let activeChain = 'ALL';
  let activeFormat = 'ALL';
  let searchQuery = '';
  let savedOnly = false;
  let viewMode = 'cards';
  let savedIds = new Set();
  let quipIndex = 0;
  let lightboxIdx = 0;
  let quizStep = 0;
  let quizScores = { boss: 0, techie: 0, host: 0 };

  try {
    const stored = JSON.parse(localStorage.getItem('america_aavi_saved') || '[]');
    if (Array.isArray(stored)) savedIds = new Set(stored);
  } catch (_) {}

  function saveToStorage() {
    try {
      localStorage.setItem('america_aavi_saved', JSON.stringify(Array.from(savedIds)));
    } catch (_) {}
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function copyTextSafely(text, successMsg) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || 'Copied to clipboard!');
      } catch (_) {
        showToast('Select the link box to copy.');
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg || 'Copied to clipboard!')).catch(fallback);
    } else {
      fallback();
    }
  }

  function getOsmMapUrl(item) {
    const q = encodeURIComponent(`${item.theater}, ${item.city}, ${item.state}`);
    return `https://www.openstreetmap.org/search?query=${q}`;
  }

  // 1. Live Countdown to December 11, 2026
  function initCountdown() {
    const target = new Date('2026-12-11T00:00:00-05:00').getTime();
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');
    const statusEl = document.getElementById('countdown-status-label');

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (statusEl) statusEl.textContent = 'NOW PLAYING IN THEATRES WORLDWIDE';
        if (dEl) dEl.textContent = '00';
        if (hEl) hEl.textContent = '00';
        if (mEl) mEl.textContent = '00';
        if (sEl) sEl.textContent = '00';
        return;
      }
      if (dEl) dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      if (hEl) hEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      if (mEl) mEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      if (sEl) sEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
  }

  // 2. State Filter Pills & Theatre Directory
  function renderStatePills() {
    const strip = document.getElementById('state-strip');
    if (!strip) return;

    const counts = {};
    THEATRES.forEach((t) => {
      counts[t.state] = (counts[t.state] || 0) + 1;
    });
    const states = Object.keys(counts).sort();

    let html = `<button type="button" class="state-pill ${activeState === 'ALL' ? 'active' : ''}" data-state="ALL">ALL <span class="count">(${THEATRES.length})</span></button>`;
    states.forEach((st) => {
      html += `<button type="button" class="state-pill ${activeState === st ? 'active' : ''}" data-state="${st}">${st} <span class="count">(${counts[st]})</span></button>`;
    });
    strip.innerHTML = html;

    strip.querySelectorAll('.state-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeState = btn.dataset.state;
        renderStatePills();
        renderTheatres();
      });
    });
  }

  function getFilteredTheatres() {
    const q = searchQuery.trim().toLowerCase();
    return THEATRES.filter((t) => {
      if (activeState !== 'ALL' && t.state !== activeState) return false;
      if (activeChain !== 'ALL' && t.chain !== activeChain) return false;
      if (activeFormat !== 'ALL' && t.format !== activeFormat) return false;
      if (savedOnly && !savedIds.has(t.id)) return false;
      if (q) {
        const hay = `${t.state} ${t.stateName} ${t.city} ${t.theater} ${t.chain} ${t.chainName} ${t.format}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTheatres() {
    const list = getFilteredTheatres();
    const cardsEl = document.getElementById('theatre-cards-container');
    const tableEl = document.getElementById('theatre-table-container');
    const emptyEl = document.getElementById('theatre-empty');
    const summaryEl = document.getElementById('theatre-results-summary');
    const resetBtn = document.getElementById('reset-filters-btn');
    const savedCountEl = document.getElementById('saved-count');

    if (savedCountEl) savedCountEl.textContent = String(savedIds.size);

    const hasFilters =
      activeState !== 'ALL' || activeChain !== 'ALL' || activeFormat !== 'ALL' || searchQuery.trim() !== '' || savedOnly;
    if (resetBtn) resetBtn.hidden = !hasFilters;

    if (summaryEl) {
      summaryEl.innerHTML = `Showing <strong>${list.length}</strong> of ${THEATRES.length} U.S. theatres${
        activeState !== 'ALL' ? ` in <strong>${activeState}</strong>` : ''
      }`;
    }

    if (list.length === 0) {
      cardsEl.hidden = true;
      tableEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    if (viewMode === 'cards') {
      cardsEl.hidden = false;
      tableEl.hidden = true;

      cardsEl.innerHTML = list
        .map((t) => {
          const isSaved = savedIds.has(t.id);
          return `
            <article class="ticket-card">
              <div class="ticket-top">
                <div class="ticket-badges">
                  <div class="ticket-left-tags">
                    <span class="state-tag">${t.state}</span>
                    <span class="chain-tag" title="${t.chainName}">${t.chain}</span>
                    ${t.format !== 'Standard' ? `<span class="format-tag">${t.format}</span>` : ''}
                    ${t.filmingCity ? `<span class="filming-tag">Filming City</span>` : ''}
                  </div>
                  <button
                    type="button"
                    class="save-btn ${isSaved ? 'saved' : ''}"
                    data-save-id="${t.id}"
                    aria-label="${isSaved ? 'Remove' : 'Save'} ${t.theater}"
                    title="${isSaved ? 'Remove from saved theatres' : 'Bookmark this theatre'}"
                  >
                    ${isSaved ? '★' : '☆'}
                  </button>
                </div>
                <h3 class="ticket-theatre">${t.theater}</h3>
                <p class="ticket-city">${t.city}, ${t.stateName} &bull; ${t.chainName}</p>
              </div>
              <div class="ticket-perf" aria-hidden="true"></div>
              <div class="ticket-actions">
                <button
                  type="button"
                  class="ticket-link-primary"
                  style="background:none;border:none;padding:0;"
                  data-open-theatre="${t.id}"
                >
                  🎟️ Tickets &amp; Showtimes →
                </button>
                <div class="ticket-mini-btns">
                  <button type="button" class="mini-btn" data-copy-id="${t.id}">Copy Info</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    } else {
      cardsEl.hidden = true;
      tableEl.hidden = false;

      tableEl.innerHTML = `
        <table class="theatre-table">
          <thead>
            <tr>
              <th>State</th>
              <th>City</th>
              <th>Theater</th>
              <th>Chain</th>
              <th>Format</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map((t) => {
                const isSaved = savedIds.has(t.id);
                return `
                  <tr>
                    <td><span class="state-tag">${t.state}</span></td>
                    <td>${t.city}</td>
                    <td class="col-theater">
                      ${t.theater}
                      ${t.filmingCity ? ` <span class="filming-tag">Filming City</span>` : ''}
                    </td>
                    <td><span class="chain-tag">${t.chain}</span></td>
                    <td>${t.format !== 'Standard' ? `<span class="format-tag">${t.format}</span>` : 'Standard'}</td>
                    <td style="white-space:nowrap;">
                      <button type="button" class="mini-btn" style="color:var(--amber);border-color:rgba(242,184,48,0.4);margin-right:0.45rem;" data-open-theatre="${t.id}">🎟️ Tickets</button>
                      <button type="button" class="mini-btn" data-save-id="${t.id}">${isSaved ? '★ Saved' : '☆ Save'}</button>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      `;
    }

    document.querySelectorAll('[data-open-theatre]').forEach((btn) => {
      btn.addEventListener('click', () => openTheatreModal(Number(btn.dataset.openTheatre)));
    });

    document.querySelectorAll('[data-save-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.saveId);
        const theatre = THEATRES.find((x) => x.id === id);
        if (savedIds.has(id)) {
          savedIds.delete(id);
          showToast(`Removed ${theatre.theater} from saved list`);
        } else {
          savedIds.add(id);
          showToast(`Saved ${theatre.theater} (${theatre.city}, ${theatre.state})`);
        }
        saveToStorage();
        renderTheatres();
      });
    });

    document.querySelectorAll('[data-copy-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = THEATRES.find((x) => x.id === Number(btn.dataset.copyId));
        const text = `America Aavi (Opening Dec 11, 2026) — ${t.theater}, ${t.city}, ${t.state} (${t.chainName}) | Tickets: ${t.ticketUrl}`;
        copyTextSafely(text, 'Theatre details & ticket link copied!');
      });
    });
  }

  function resetFilters() {
    activeState = 'ALL';
    activeChain = 'ALL';
    activeFormat = 'ALL';
    searchQuery = '';
    savedOnly = false;
    const searchInput = document.getElementById('theatre-search');
    const chainSel = document.getElementById('chain-filter');
    const fmtSel = document.getElementById('format-filter');
    const savedBtn = document.getElementById('saved-only-btn');
    if (searchInput) searchInput.value = '';
    if (chainSel) chainSel.value = 'ALL';
    if (fmtSel) fmtSel.value = 'ALL';
    if (savedBtn) {
      savedBtn.setAttribute('aria-pressed', 'false');
      savedBtn.style.borderColor = '';
      savedBtn.style.color = '';
    }
    renderStatePills();
    renderTheatres();
  }

  // 3. In-Page Theatre Booking Modal
  function openTheatreModal(id) {
    const t = THEATRES.find((x) => x.id === id);
    if (!t) return;
    const modal = document.getElementById('theatre-modal');
    const titleEl = document.getElementById('theatre-modal-title');
    const bodyEl = document.getElementById('theatre-modal-body');

    const mapUrl = getOsmMapUrl(t);
    const shareText = `America Aavi (Dec 11 Release) — ${t.theater}, ${t.city}, ${t.state} (${t.chainName}) | Tickets: ${t.ticketUrl}`;

    titleEl.textContent = `🎟️ ${t.theater} (${t.city}, ${t.state})`;
    bodyEl.innerHTML = `
      <div class="modal-card-block">
        <div class="ticket-left-tags">
          <span class="state-tag">${t.state}</span>
          <span class="chain-tag">${t.chainName} (${t.chain})</span>
          ${t.format !== 'Standard' ? `<span class="format-tag">${t.format}</span>` : ''}
          ${t.filmingCity ? `<span class="filming-tag">Filming City</span>` : ''}
        </div>
        <h4>${t.theater}</h4>
        <p>${t.city}, ${t.stateName} &bull; Opening Friday, December 11, 2026 &bull; Tamil (English Subtitled)</p>
      </div>

      <div class="modal-card-block">
        <h4>Official Booking Link</h4>
        <div class="url-copy-row">
          <input type="text" readonly class="url-readonly" value="${t.ticketUrl}" aria-label="Official ticket URL" onclick="this.select()" />
          <button type="button" class="btn btn-primary" id="modal-copy-ticket-url">Copy URL</button>
        </div>
        <div class="modal-action-row">
          <a href="${t.ticketUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson">Open Ticket Page ↗</a>
          ${t.ticketUrl !== FANDANGO_URL ? `<a href="${FANDANGO_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Fandango Showtimes ↗</a>` : ''}
          ${t.chainHome && t.chainHome !== t.ticketUrl ? `<a href="${t.chainHome}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t.chainName} Page ↗</a>` : ''}
          <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">OpenStreetMap ↗</a>
        </div>
      </div>

      <div class="modal-action-row" style="justify-content:space-between;">
        <button type="button" class="btn btn-ghost" id="modal-copy-share">📋 Copy Invite Details for Friends</button>
        <button type="button" class="btn btn-ghost" id="modal-toggle-save">${savedIds.has(t.id) ? '★ Saved' : '☆ Save Theatre'}</button>
      </div>

      <p class="preview-tip">
        Tip: If you are viewing this page inside a sandboxed preview pane that restricts external tabs, click <strong>Copy URL</strong> above and paste it into your browser address bar to go straight to live showtimes.
      </p>
    `;

    document.getElementById('modal-copy-ticket-url').addEventListener('click', () => {
      copyTextSafely(t.ticketUrl, 'Official ticket link copied!');
    });
    document.getElementById('modal-copy-share').addEventListener('click', () => {
      copyTextSafely(shareText, 'Theatre invite details copied!');
    });
    document.getElementById('modal-toggle-save').addEventListener('click', () => {
      if (savedIds.has(t.id)) {
        savedIds.delete(t.id);
        showToast(`Removed ${t.theater}`);
      } else {
        savedIds.add(t.id);
        showToast(`Saved ${t.theater}`);
      }
      saveToStorage();
      renderTheatres();
      openTheatreModal(t.id);
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTheatreModal() {
    document.getElementById('theatre-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 4. In-Page Trailer & Videos Modal
  function openTrailerModal(focusKey) {
    const modal = document.getElementById('trailer-modal');
    const bodyEl = document.getElementById('trailer-modal-body');

    const sorted = [...VIDEOS].sort((a, b) => (a.key === focusKey ? -1 : b.key === focusKey ? 1 : 0));

    bodyEl.innerHTML = `
      ${sorted
        .map(
          (v, idx) => `
          <div class="modal-card-block" style="${idx === 0 ? 'border-color:rgba(242,184,48,0.45);' : ''}">
            <h4>${idx === 0 ? '▶ ' : ''}${v.title}</h4>
            <p>${v.subtitle}</p>
            <div class="url-copy-row">
              <input type="text" readonly class="url-readonly" value="${v.url}" aria-label="${v.title} YouTube URL" onclick="this.select()" />
              <button type="button" class="btn btn-primary" data-copy-video="${v.url}">Copy Link</button>
            </div>
            <div class="modal-action-row">
              <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson">Open on YouTube ↗</a>
            </div>
          </div>
        `
        )
        .join('')}
      <p class="preview-tip">
        Tip: Preview panes block embedded YouTube/Google frames for security. Use <strong>Open on YouTube ↗</strong> when hosted in a normal browser, or click <strong>Copy Link</strong> to watch immediately in a new browser tab.
      </p>
    `;

    bodyEl.querySelectorAll('[data-copy-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyTextSafely(btn.dataset.copyVideo, 'YouTube link copied to clipboard!');
      });
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeTrailerModal() {
    document.getElementById('trailer-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 5. Lightbox Modal
  function openLightbox(idx) {
    lightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lightboxIdx];
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');

    img.src = item.src;
    img.alt = item.title;
    title.textContent = item.title;
    caption.textContent = item.caption;
    counter.textContent = `${lightboxIdx + 1} / ${GALLERY_ITEMS.length}`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // 6. Interactive Survival Quiz
  function renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    if (quizStep < QUIZ_QUESTIONS.length) {
      const current = QUIZ_QUESTIONS[quizStep];
      container.innerHTML = `
        <div class="quiz-progress">Question ${quizStep + 1} of ${QUIZ_QUESTIONS.length}</div>
        <h3 class="quiz-question">${current.q}</h3>
        <div class="quiz-options">
          ${current.options
            .map((opt, idx) => `<button type="button" class="quiz-opt" data-quiz-type="${opt.type}" data-opt-idx="${idx}">${opt.text}</button>`)
            .join('')}
        </div>
      `;

      container.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizScores[btn.dataset.quizType] = (quizScores[btn.dataset.quizType] || 0) + 1;
          quizStep += 1;
          renderQuiz();
        });
      });
    } else {
      const winner = Object.entries(quizScores).sort((a, b) => b[1] - a[1])[0][0];
      const res = QUIZ_RESULTS[winner];
      container.innerHTML = `
        <span class="quiz-result-badge">${res.badge}</span>
        <h3 class="quiz-result-title">${res.title}</h3>
        <p class="quiz-result-desc">${res.desc}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="#theatres" class="btn btn-primary">🎟️ Find Your Dec 11 Theatre</a>
          <button type="button" class="btn btn-ghost" id="quiz-restart">Retake Quiz</button>
        </div>
      `;
      document.getElementById('quiz-restart').addEventListener('click', () => {
        quizStep = 0;
        quizScores = { boss: 0, techie: 0, host: 0 };
        renderQuiz();
      });
    }
  }

  // 7. Wire Everything Up
  function init() {
    initCountdown();
    renderStatePills();
    renderTheatres();
    renderQuiz();

    document.getElementById('theatre-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderTheatres();
    });
    document.getElementById('chain-filter').addEventListener('change', (e) => {
      activeChain = e.target.value;
      renderTheatres();
    });
    document.getElementById('format-filter').addEventListener('change', (e) => {
      activeFormat = e.target.value;
      renderTheatres();
    });

    const savedBtn = document.getElementById('saved-only-btn');
    savedBtn.addEventListener('click', () => {
      savedOnly = !savedOnly;
      savedBtn.setAttribute('aria-pressed', String(savedOnly));
      savedBtn.style.borderColor = savedOnly ? 'var(--amber)' : '';
      savedBtn.style.color = savedOnly ? 'var(--amber)' : '';
      renderTheatres();
    });

    document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

    const cardsBtn = document.getElementById('view-cards-btn');
    const tableBtn = document.getElementById('view-table-btn');
    cardsBtn.addEventListener('click', () => {
      viewMode = 'cards';
      cardsBtn.classList.add('active');
      cardsBtn.setAttribute('aria-selected', 'true');
      tableBtn.classList.remove('active');
      tableBtn.setAttribute('aria-selected', 'false');
      renderTheatres();
    });
    tableBtn.addEventListener('click', () => {
      viewMode = 'table';
      tableBtn.classList.add('active');
      tableBtn.setAttribute('aria-selected', 'true');
      cardsBtn.classList.remove('active');
      cardsBtn.setAttribute('aria-selected', 'false');
      renderTheatres();
    });

    document.getElementById('ghost-whisper-btn').addEventListener('click', () => {
      quipIndex = (quipIndex + 1) % GHOST_QUIPS.length;
      document.getElementById('quip-num').textContent = String(quipIndex + 1);
      document.getElementById('quip-text').textContent = GHOST_QUIPS[quipIndex];
    });

    document.querySelectorAll('[data-open-trailer]').forEach((el) => {
      el.addEventListener('click', () => openTrailerModal(el.dataset.openTrailer));
    });
    document.getElementById('trailer-modal-close').addEventListener('click', closeTrailerModal);
    document.getElementById('trailer-modal').addEventListener('click', (e) => {
      if (e.target.id === 'trailer-modal') closeTrailerModal();
    });

    document.getElementById('theatre-modal-close').addEventListener('click', closeTheatreModal);
    document.getElementById('theatre-modal').addEventListener('click', (e) => {
      if (e.target.id === 'theatre-modal') closeTheatreModal();
    });

    document.querySelectorAll('[data-gallery-idx]').forEach((el) => {
      const open = () => openLightbox(Number(el.dataset.galleryIdx));
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    document.getElementById('zoom-main-poster').addEventListener('click', () => openLightbox(1));
    document.getElementById('hero-open-theatre-poster').addEventListener('click', () => openLightbox(2));
    document.getElementById('btn-view-list-poster').addEventListener('click', () => openLightbox(2));

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', () => openLightbox(lightboxIdx - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => openLightbox(lightboxIdx + 1));
    document.getElementById('lightbox-modal').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-modal') closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeTrailerModal();
        closeTheatreModal();
      }
      if (document.getElementById('lightbox-modal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') openLightbox(lightboxIdx - 1);
        if (e.key === 'ArrowRight') openLightbox(lightboxIdx + 1);
      }
    });

    const flashBtn = document.getElementById('flashlight-toggle');
    flashBtn.addEventListener('click', () => {
      const active = document.body.classList.toggle('flashlight-active');
      flashBtn.setAttribute('aria-pressed', String(active));
      showToast(active ? '🔦 Haunted Mansion Lantern ON — move cursor to explore!' : 'Lantern turned off');
    });
    window.addEventListener('pointermove', (e) => {
      if (!document.body.classList.contains('flashlight-active')) return;
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    });

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const navList = document.getElementById('primary-nav');
    menuBtn.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
