const adInventory = {
  national: [
    {
      title: "Need to Form an LLC or Draft Legal Docs? Start with LegalZoom",
      subtitle: "Trusted legal forms & business filings nationwide.",
      cta: "Get Started →",
      url: "YOUR_AFFILIATE_LINK_HERE",
      bg: "linear-gradient(90deg, #1a365d 0%, #2b6cb0 100%)",
      textColor: "#ffffff"
    }
  ],
  state: {
    "NY": [
      {
        title: "New York State Legal Directory — Connect with Licensed NY Attorneys",
        subtitle: "Free initial case evaluations across New York State.",
        cta: "Find NY Counsel →",
        url: "YOUR_NY_SPONSOR_OR_AFFILIATE_LINK",
        bg: "linear-gradient(90deg, #0f2942 0%, #1e4e79 100%)",
        textColor: "#ffffff"
      }
    ]
  },
  local: {
    "Binghamton, NY": [
      {
        title: "Broome County & Binghamton Local Law Offices",
        subtitle: "Local representation for family, traffic, and civil matters.",
        cta: "Book Consult →",
        url: "YOUR_LOCAL_SPONSOR_LINK",
        bg: "linear-gradient(90deg, #1e3a2f 0%, #2f6b55 100%)",
        textColor: "#ffffff"
      }
    ]
  }
};

function renderFooterAd(selectedState = "", selectedCity = "") {
  const container = document.getElementById("dynamic-footer-banner");
  if (!container) return;

  let pool = [];
  if (selectedCity && adInventory.local[selectedCity]) {
    pool = adInventory.local[selectedCity];
  } else if (selectedState && adInventory.state[selectedState.toUpperCase()]) {
    pool = adInventory.state[selectedState.toUpperCase()];
  } else {
    pool = adInventory.national;
  }

  const ad = pool[Math.floor(Math.random() * pool.length)];

  container.innerHTML = `
    <a href="${ad.url}" target="_blank" rel="sponsored noopener noreferrer" 
       style="display: flex; align-items: center; justify-content: space-between; width: 100%; height: 100%; padding: 0 24px; box-sizing: border-box; background: ${ad.bg}; color: ${ad.textColor}; text-decoration: none; font-family: sans-serif;">
      <div style="text-align: left; max-width: 75%;">
        <div style="font-size: 15px; font-weight: 700; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${ad.title}
        </div>
        <div style="font-size: 12px; opacity: 0.9; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
          ${ad.subtitle}
        </div>
      </div>
      <div style="background: #f6ad55; color: #1a202c; font-weight: 700; font-size: 13px; padding: 8px 16px; border-radius: 4px; white-space: nowrap;">
        ${ad.cta}
      </div>
    </a>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderFooterAd(); 
});
