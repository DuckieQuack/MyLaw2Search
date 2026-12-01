// ==========================================
// MyLaw2Search — Live API & Citation Engines
// ==========================================

const API_KEYS = {
  NY_SENATE: 'A3vbNaM9sFJ7OJvDrEaeyXw0q7acqZaF',
  OPEN_STATES: 'ab609b45-3faf-4110-9fc6-a2429cbeda55'
};

// 1. Safe JSON Fetcher with 8-second timeout (prevents UI freezes)
async function safeFetchJson(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    clearTimeout(timer);
    console.warn('API fallback triggered:', url, err.message);
    return null;
  }
}

// 2. Live NY Open Legislation API (Prioritizes Penal Law, VTL & CPL)
async function fetchNySenateLaws(query, callback) {
  const base = ['https:', '', 'legislation.nysenate.gov', 'api', '3', 'laws', 'search'].join('/');
  const url = base + '?term=' + encodeURIComponent(query) + '&limit=15&key=' + encodeURIComponent(API_KEYS.NY_SENATE);
  const data = await safeFetchJson(url);

  if (data && data.success && data.result && Array.isArray(data.result.items)) {
    const priorityOrder = { PEN: 1, VAT: 2, CPL: 3, CVP: 4 };
    const sorted = data.result.items.sort(function(a, b) {
      const lawA = (a.result || a).lawId || '';
      const lawB = (b.result || b).lawId || '';
      return (priorityOrder[lawA] || 99) - (priorityOrder[lawB] || 99);
    });
    callback(sorted);
  } else {
    callback([]);
  }
}

// 3. Live 50-State Legislation API (Open States v3)
async function fetchOpenStatesBills(stateName, query, callback) {
  if (!API_KEYS.OPEN_STATES || API_KEYS.OPEN_STATES === 'YOUR_FREE_OPENSTATES_KEY') {
    callback([]);
    return;
  }
  const base = ['https:', '', 'v3.openstates.org', 'bills'].join('/');
  const url = base + '?jurisdiction=' + encodeURIComponent(stateName) + '&q=' + encodeURIComponent(query) + '&per_page=10&apikey=' + encodeURIComponent(API_KEYS.OPEN_STATES);
  const data = await safeFetchJson(url);

  if (data && Array.isArray(data.results)) {
    callback(data.results);
  } else {
    callback([]);
  }
}

// 4. Live Federal eCFR API (DOT / FMCSA & Federal Regulations)
async function fetchFederalEcfr(query, filterType, callback) {
  const apiBase = ['https:', '', 'www.ecfr.gov', 'api', 'search', 'v1', 'results'].join('/');
  const agencyParam = filterType === 'dot'
    ? '&agency_slugs[]=transportation-department&agency_slugs[]=federal-motor-carrier-safety-administration'
    : '';
  const url = apiBase + '?query=' + encodeURIComponent(query) + agencyParam + '&per_page=10';
  const data = await safeFetchJson(url);

  if (data && Array.isArray(data.results) && data.results.length > 0) {
    callback(data.results);
  } else {
    callback([]);
  }
}

// 5. Smart Citation Parser (Detects 49 CFR, NY VTL, NY Penal Law, CPL & U.S. Code)
function parseDirectCitation(rawQuery) {
  const q = rawQuery.trim();

  // Match Federal CFR (e.g., "49 CFR 395.3" or "49 CFR § 393.40")
  const cfrMatch = q.match(/\b(\d{1,2})\s*cfr\s*(?:§+\s*)?(\d+\.\d+)/i);
  if (cfrMatch) {
    const title = cfrMatch[1];
    const sec = cfrMatch[2];
    const url = ['https:', '', 'www.ecfr.gov', 'current', 'title-' + title, 'section-' + sec].join('/');
    return {
      badge: 'DIRECT FEDERAL CITATION MATCH • TITLE ' + title + ' CFR',
      title: title + ' CFR § ' + sec + ' — Official Electronic Code of Federal Regulations',
      desc: 'Jump directly to the full codified federal regulatory text on eCFR.gov.',
      linkText: 'Open ' + title + ' CFR § ' + sec + ' on eCFR.gov ↗',
      url: url
    };
  }

  // Match U.S. Code (e.g., "18 USC 922" or "42 U.S.C. § 1983")
  const uscMatch = q.match(/\b(\d{1,2})\s*u\.?s\.?c\.?\s*(?:§+\s*)?(\d+[a-z0-9\-]*)/i);
  if (uscMatch) {
    const title = uscMatch[1];
    const sec = uscMatch[2];
    const url = ['https:', '', 'www.law.cornell.edu', 'uscode', 'text', title, sec].join('/');
    return {
      badge: 'DIRECT FEDERAL STATUTE MATCH • U.S. CODE',
      title: title + ' U.S.C. § ' + sec + ' — United States Code',
      desc: 'Jump directly to the official federal statutory text via Cornell LII.',
      linkText: 'Open ' + title + ' U.S.C. § ' + sec + ' ↗',
      url: url
    };
  }

  // Match NY Vehicle & Traffic Law (e.g., "VTL 1180", "NY VTL 1192(2)", "VAT 511")
  const vtlMatch = q.match(/\b(?:ny\s*)?(?:vtl|vat)\s*(?:§+\s*)?(\d+[a-z0-9\-]*)/i);
  if (vtlMatch) {
    const sec = vtlMatch[1].toUpperCase();
    const url = ['https:', '', 'www.nysenate.gov', 'legislation', 'laws', 'VAT', sec].join('/');
    return {
      badge: 'DIRECT NY STATUTE MATCH • VEHICLE & TRAFFIC LAW',
      title: 'NY Vehicle & Traffic Law (VAT) § ' + sec,
      desc: 'Jump directly to the official New York State Senate statutory text for VTL § ' + sec + '.',
      linkText: 'Open NY VTL § ' + sec + ' on NYSenate.gov ↗',
      url: url
    };
  }

  // Match NY Penal Law (e.g., "PL 120.00", "Penal Law 155.25", "PEN 265.01")
  const penMatch = q.match(/\b(?:ny\s*)?(?:pl|pen|penal\s*law)\s*(?:§+\s*)?(\d+\.\d+)/i);
  if (penMatch) {
    const sec = penMatch[1];
    const url = ['https:', '', 'www.nysenate.gov', 'legislation', 'laws', 'PEN', sec].join('/');
    return {
      badge: 'DIRECT NY STATUTE MATCH • PENAL LAW',
      title: 'NY Penal Law (PEN) § ' + sec,
      desc: 'Jump directly to the official New York State Senate statutory text for Penal Law § ' + sec + '.',
      linkText: 'Open NY Penal Law § ' + sec + ' on NYSenate.gov ↗',
      url: url
    };
  }

  // Match NY Criminal Procedure Law (e.g., "CPL 140.10", "CPL 710.20")
  const cplMatch = q.match(/\b(?:ny\s*)?cpl\s*(?:§+\s*)?(\d+\.\d+)/i);
  if (cplMatch) {
    const sec = cplMatch[1];
    const url = ['https:', '', 'www.nysenate.gov', 'legislation', 'laws', 'CPL', sec].join('/');
    return {
      badge: 'DIRECT NY STATUTE MATCH • CRIMINAL PROCEDURE LAW',
      title: 'NY Criminal Procedure Law (CPL) § ' + sec,
      desc: 'Jump directly to the official New York State Senate statutory text for CPL § ' + sec + '.',
      linkText: 'Open NY CPL § ' + sec + ' on NYSenate.gov ↗',
      url: url
    };
  }
  return null;
}
  // 6. Live NY Open Legislation Municipal Statutes (GMU, TWN, VIL, MHR)
async function fetchNyMunicipalLaws(query, callback) {
  const base = ['https:', '', 'legislation.nysenate.gov', 'api', '3', 'laws', 'search'].join('/');
  const url = base + '?term=' + encodeURIComponent(query + ' AND (lawId:GMU OR lawId:TWN OR lawId:VIL OR lawId:MHR)') + '&limit=10&key=' + encodeURIComponent(API_KEYS.NY_SENATE);
  const data = await safeFetchJson(url);

  if (data && data.success && data.result && Array.isArray(data.result.items)) {
    callback(data.result.items);
  } else {
    callback([]);
  }
}

// 7. Live NYC Open Data API (Socrata JSON - No API Key Required)
async function fetchNycLocalLaws(query, callback) {
  const nycBase = ['https:', '', 'data.cityofnewyork.us', 'resource', '2d74-3v3m.json'].join('/');
  const url = nycBase + '?$q=' + encodeURIComponent(query) + '&$limit=8';
  const data = await safeFetchJson(url);

  if (Array.isArray(data) && data.length > 0) {
    callback(data);
  } else {
    callback([]);
  }
}

  // 8. Statutory Fine, Points & Penalty Lookup Helper
// 8. Expanded Statutory Fine, Points, Surcharges & Penalty Lookup Helper
async function getStatutoryPenalty(codeOrSec) {
  const s = String(codeOrSec || '').toUpperCase().replace(/\s+/g, ' ');

  // ==========================================
  // NEW YORK VEHICLE & TRAFFIC LAW (VTL / VAT)
  // ==========================================
  // Speeding (VTL § 1180)
  if (/1180\(B\)|1180\(D\)/.test(s)) return 'Fine: $45–$150 (1–10 mph over), $90–$300 (11–30 mph over), $180–$600 (31+ mph over) + $88/$93 NY Surcharge • 3–11 DMV Points';
  if (/1180\(C\)/.test(s)) return 'School Zone Speeding: Fine $90–$300 (1–10 mph), $180–$600 (11–30 mph), $360–$1,200 (31+ mph) + Surcharge • 3–11 DMV Points';
  if (/1180\(F\)/.test(s)) return 'Work Zone Speeding: Mandatory Min. Fine $90–$1,200 (Doubled) + Surcharge • License Suspension on 2nd Conviction';
  if (/1180\(A\)|1180\(E\)|1180/.test(s)) return 'Fine: $45–$150 (1st offense) + $88/$93 NY Surcharge • Up to 15 days jail • 3 DMV Points';
  if (/1181/.test(s)) return 'Impeding Traffic: Fine $0–$150 (1st offense) + $88/$93 NY Surcharge • 3 DMV Points';

  // Signals, Stop Signs, Right-of-Way & Move Over
  if (/1110\(A\)/.test(s)) return 'Disobeying Traffic Device: Fine $0–$150 (1st offense) + $88/$93 Surcharge • 2 DMV Points';
  if (/1111/.test(s)) return 'Red Light Violation: Fine $0–$150 (1st offense; $225–$450 in NYC) + $88/$93 Surcharge • 3 DMV Points';
  if (/1113/.test(s)) return 'Flashing Signal Violation: Fine $0–$150 (1st offense) + $88/$93 Surcharge • 3 DMV Points';
  if (/1172/.test(s)) return 'Stop Sign Violation: Fine $0–$150 (1st offense) + $88/$93 Surcharge • 3 DMV Points';
  if (/1140|1141|1142/.test(s)) return 'Failure to Yield Right-of-Way: Fine $0–$150 (1st offense) + $88/$93 Surcharge • 3 DMV Points';
  if (/1144-A/.test(s)) return 'Move Over Law: Fine $275–$400 (1st offense) + $88/$93 Surcharge • 3 DMV Points';
  if (/1174/.test(s)) return 'Passing Stopped School Bus: Fine $250–$400 (1st offense), $600–$750 (2nd), $750–$1,000 (3rd) • 5 DMV Points';

  // Cell Phone, Seatbelts, Reckless Driving, Licensing & Insurance
  if (/1225-C|1225-D/.test(s)) return 'Cell Phone / Texting: Fine $50–$200 (1st), up to $250 (2nd), up to $450 (3rd) + Surcharge • 5 DMV Points';
  if (/1229-C/.test(s)) return 'Seatbelt / Child Restraint: Fine up to $50 (adult) or $25–$100 (child under 16) + Surcharge • 3 DMV Points (child)';
  if (/1212/.test(s)) return 'Reckless Driving (Unclassified Misdemeanor): Fine $100–$300 (1st) + Surcharge • Up to 30 days jail • 5 DMV Points';
  if (/509/.test(s)) return 'Unlicensed Operator: Fine $75–$300 (or $200–$500 if expired 60+ days) + Surcharge • Up to 15 days jail';
  if (/511\(1\)/.test(s)) return 'Aggravated Unlicensed Operation 3rd (Misdemeanor): Fine $200–$500 + Surcharge • Up to 30 days jail';
  if (/511\(2\)/.test(s)) return 'Aggravated Unlicensed Operation 2nd (Misdemeanor): Mandatory Fine $500–$1,000 • Up to 180 days jail/probation';
  if (/511\(3\)/.test(s)) return 'Aggravated Unlicensed Operation 1st (Class E Felony): Fine $500–$5,000 • Up to 4 years prison';
  if (/319/.test(s)) return 'Operating Without Insurance: Fine $150–$1,500 + Surcharge • Up to 15 days jail • Mandatory 1-Year Revocation';
  if (/600\(1\)/.test(s)) return 'Leaving Scene of Property Damage Accident: Fine up to $250 + Surcharge • Up to 15 days jail • 3 DMV Points';
  if (/600\(2\)/.test(s)) return 'Leaving Scene of Personal Injury Accident (Misdemeanor/Felony): Fine $500–$5,000 • Up to 1–7 years incarceration';

  // DWI / DWAI (VTL § 1192)
  if (/1192\(1\)/.test(s)) return 'DWAI (Alcohol Violation): Fine $300–$500 + $260 Surcharge • Up to 15 days jail • 90-Day Suspension';
  if (/1192\(2-A\)/.test(s)) return 'Aggravated DWI (0.18%+ BAC Misdemeanor): Fine $1,000–$2,500 + $400 Surcharge • Up to 1 year jail • Min. 1-Year Revocation';
  if (/1192\(2\)|1192\(3\)|1192\(4\)/.test(s)) return 'DWI / DWAI-Drugs (Misdemeanor): Fine $500–$1,000 + $400 Surcharge • Up to 1 year jail • Min. 6-Month Revocation';

  // ==========================================
  // NEW YORK PENAL LAW (PL §§ 70.00–80.05)
  // ==========================================
  if (/CLASS A-I FELONY|CLASS A-II FELONY|CLASS A FELONY/.test(s)) return 'NY Class A Felony: Fine up to $100,000 (drug) or $5,000 • 15–25 years to Life imprisonment';
  if (/CLASS B FELONY|120\.10|160\.15|140\.30/.test(s)) return 'NY Class B Felony: Fine up to $5,000 (or double gain) • Up to 25 years prison (Violent: min. 5 years)';
  if (/CLASS C FELONY|140\.25|160\.10/.test(s)) return 'NY Class C Felony: Fine up to $5,000 (or double gain) • Up to 15 years prison (Violent: min. 3.5 years)';
  if (/CLASS D FELONY|120\.05|155\.35|140\.20/.test(s)) return 'NY Class D Felony: Fine up to $5,000 (or double gain) • Up to 7 years prison';
  if (/CLASS E FELONY|155\.30|265\.01-B/.test(s)) return 'NY Class E Felony: Fine up to $5,000 (or double gain) • Up to 4 years prison';
  if (/CLASS A MISDEMEANOR|120\.00|155\.25|140\.15|240\.30|265\.01/.test(s)) return 'NY Class A Misdemeanor: Fine up to $1,000 (or double gain) + $200/$205 Surcharge • Up to 364 days jail';
  if (/CLASS B MISDEMEANOR|120\.45|140\.10/.test(s)) return 'NY Class B Misdemeanor: Fine up to $500 + $200/$205 Surcharge • Up to 3 months jail';
  if (/VIOLATION|240\.26|140\.05/.test(s)) return 'NY Violation (Non-Criminal): Fine up to $250 + $120/$125 Surcharge • Up to 15 days jail';

  // ==========================================
  // FEDERAL DOT / FMCSA / PHMSA (49 CFR)
  // ==========================================
  if (/392\.80|392\.82/.test(s)) return 'FMCSA Civil Penalty: Up to $4,562 (Driver) / Up to $18,248 (Carrier) • Serious Traffic Violation (CDL Disqualification)';
  if (/395\.1|395\.3|395\.8/.test(s)) return 'FMCSA HOS / ELD Penalty: Up to $18,248 per violation • Immediate 10-Hour / 34-Hour Out-of-Service Order';
  if (/382\.201|382\.211|382\.305|392\.5/.test(s)) return 'FMCSA Drug/Alcohol Penalty: Up to $18,248 • Immediate Out-of-Service & FMCSA Clearinghouse Violation';
  if (/383\.23|383\.51|383\.91|383\.93/.test(s)) return 'FMCSA CDL Violation: Up to $6,844 (Driver) / Up to $18,248 (Employer) • 60-Day to Lifetime CDL Disqualification';
  if (/393\.40|393\.42|393\.45|393\.47|393\.55|393\.75|393\.11|393\.95/.test(s)) return 'FMCSA Equipment Penalty: Up to $18,248 per violation • Roadside Out-of-Service Order if critical defect';
  if (/393\.100|393\.102|393\.110/.test(s)) return 'FMCSA Cargo Securement Penalty: Up to $18,248 per violation • Immediate Roadside Out-of-Service Order';
  if (/396\.3|396\.9|396\.11|396\.13|396\.17/.test(s)) return 'FMCSA Inspection/Maintenance Penalty: Up to $14,960 (recordkeeping) / Up to $18,248 (safety) • Out-of-Service';
 if (/172\.200|172\.504|177\.817/.test(s)) return 'PHMSA Hazmat Civil Penalty: Up to $99,756 per day/violation (up to $232,762 if death/serious injury)';

  return '';
}

// 9. Live Case Law & Court Opinions API (CourtListener v4 Search)
const COURTLISTENER_TOKEN = 'dca83942b7a367efef8c5bdd45e1970cfc593ed8';

async function fetchCourtListenerOpinions(query, stateName, callback) {
  if (!COURTLISTENER_TOKEN) {
    callback([]);
    return;
  }
  const apiBase = ['https:', '', 'www.courtlistener.com', 'api', 'rest', 'v4', 'search'].join('/');
  const courtParam = stateName === 'New York'
    ? '&court=ny+nyappdiv+nyappterm+nysupct+ca2+nyed+nynd+nysd+nywd'
    : '';
  const url = apiBase + '/?q=' + encodeURIComponent(query) + '&type=o' + courtParam;

  try {
    const res = await fetch(url, {
      headers: { 'Authorization': 'Token ' + COURTLISTENER_TOKEN }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    callback(Array.isArray(data.results) ? data.results : []);
  } catch (err) {
    callback([]);
  }
    try {
    const res = await fetch(url, {
      headers: { 'Authorization': 'Token ' + COURTLISTENER_TOKEN }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    callback(Array.isArray(data.results) ? data.results : []);
  } catch (err) {
    callback([]);
  }
}

// 10. One-Click Copy Citation & Shareable Search URL Helpers
function copyCitationText(btnEl, textToCopy) {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(textToCopy).then(function() {
    const orig = btnEl.textContent;
    btnEl.textContent = '✅ Copied!';
    btnEl.style.background = '#e6f4ea';
    btnEl.style.color = '#137333';
    btnEl.style.borderColor = '#137333';
    setTimeout(function() {
      btnEl.textContent = orig;
      btnEl.style.background = '#f1f3f4';
      btnEl.style.color = '#3c4043';
      btnEl.style.borderColor = '#dadce0';
    }, 1800);
  });
}

function updateSearchUrlParams(query, filter) {
  if (!window.history || !window.history.replaceState) return;
  const params = new URLSearchParams(window.location.search);
  if (query) {
    params.set('q', query);
  } else {
    params.delete('q');
  }
  if (filter && filter !== 'all') {
    params.set('filter', filter);
  } else {
    params.delete('filter');
  }
  const newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
  window.history.replaceState({}, '', newUrl);
}

// 11. Auto-Attach "📋 Copy Citation" Buttons to Every Live API & Direct Citation Card
window.addEventListener('DOMContentLoaded', function() {
  const resultsEl = document.getElementById('results');
  if (!resultsEl || !window.MutationObserver) return;

  const observer = new MutationObserver(function() {
    // Attach to all .sub-item rows (Live NY Senate, eCFR, Open States, CourtListener & Built-in)
    resultsEl.querySelectorAll('.sub-item').forEach(function(item) {
      if (item.querySelector('.auto-copy-btn')) return;
      const titleEl = item.querySelector('div');
      const linkEl = item.querySelector('a');
      if (!titleEl || !linkEl) return;

      const citeText = titleEl.textContent.trim();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'auto-copy-btn';
      btn.textContent = '📋 Copy Citation';
      btn.style.cssText = 'margin-left:12px; background:#f1f3f4; color:#3c4043; border:1px solid #dadce0; border-radius:6px; padding:2px 8px; font-size:12px; cursor:pointer;';
      btn.onclick = function(e) {
        e.stopPropagation();
        copyCitationText(btn, citeText);
      };
      linkEl.insertAdjacentElement('afterend', btn);
    });

    // Attach to top-level Direct Citation Match cards (e.g., "VTL 1180", "49 CFR 395.3")
    resultsEl.querySelectorAll('.statute-card').forEach(function(card) {
      if (card.querySelector('.substatute-list') || card.querySelector('.auto-copy-btn')) return;
      const titleEl = card.querySelector('.card-title');
      const linkEl = card.querySelector('a');
      if (!titleEl || !linkEl) return;

      const citeText = titleEl.textContent.trim();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'auto-copy-btn';
      btn.textContent = '📋 Copy Citation';
      btn.style.cssText = 'margin-left:12px; background:#f1f3f4; color:#3c4043; border:1px solid #dadce0; border-radius:6px; padding:2px 8px; font-size:12px; cursor:pointer;';
      btn.onclick = function(e) {
        e.stopPropagation();
        copyCitationText(btn, citeText);
      };
      linkEl.insertAdjacentElement('afterend', btn);
    });
  });

  observer.observe(resultsEl, { childList: true, subtree: true });
});
