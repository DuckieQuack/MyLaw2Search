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


  return null;
}
