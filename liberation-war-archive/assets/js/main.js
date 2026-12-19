var menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
  menuBtn.onclick = function () {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  };
  document.querySelectorAll("#mobileMenu a").forEach(function (a) {
    a.onclick = function () {
      document.getElementById("mobileMenu").classList.add("hidden");
    };
  });
}

const damyData = [
  {
    id: 1,
    title: "Proclamation of Independence",
    category: "Declarations",
    badgeLabel: "Declaration",
    date: "10 April 1971 (effective 26 March 1971)",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%2314532d'/%3E%3Ccircle cx='400' cy='225' r='110' fill='%23dc2626'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='28' font-weight='bold'%3E1971 ARCHIVE%3C/text%3E%3Ctext x='400' y='252' text-anchor='middle' fill='%23dcfce7' font-family='Arial, sans-serif' font-size='18'%3EProclamation of Independence%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/1.html",
  },
  {
    id: 2,
    title: "The 7th March Speech",
    category: "Declarations",
    badgeLabel: "Declaration",
    date: "7 March 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%231e293b'/%3E%3Crect x='60' y='60' width='680' height='330' rx='16' fill='%230f172a' stroke='%2316a34a' stroke-width='4'/%3E%3Ctext x='400' y='210' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='30' font-weight='bold'%3E7 MARCH 1971%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%2386efac' font-family='Arial, sans-serif' font-size='20'%3EHistoric Speech%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/2.html",
  },
  {
    id: 3,
    title: "Instrument of Surrender",
    category: "Treaties",
    badgeLabel: "Treaty",
    date: "16 December 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23334155'/%3E%3Crect x='80' y='70' width='640' height='310' rx='12' fill='%231e293b' stroke='%23cbd5e1' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23f8fafc' font-family='Arial, sans-serif' font-size='28' font-weight='bold'%3E16 DECEMBER 1971%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23cbd5e1' font-family='Arial, sans-serif' font-size='19'%3EInstrument of Surrender%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/3.html",
  },
  {
    id: 4,
    title: "The Blood Telegram",
    category: "Correspondence",
    badgeLabel: "Correspondence",
    date: "6 April 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23f1f5f9'/%3E%3Crect x='90' y='65' width='620' height='320' rx='8' fill='%23ffffff' stroke='%2394a3b8' stroke-width='3'/%3E%3Ctext x='400' y='205' text-anchor='middle' fill='%230f172a' font-family='Courier New, monospace' font-size='28' font-weight='bold'%3EBLOOD TELEGRAM%3C/text%3E%3Ctext x='400' y='248' text-anchor='middle' fill='%23475569' font-family='Courier New, monospace' font-size='18'%3E6 April 1971 • Diplomatic Cable%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/4.html",
  },
  {
    id: 5,
    title: "Swadhin Bangla Betar Kendra Bulletins",
    category: "Reports",
    badgeLabel: "Report",
    date: "March – December 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%231e3a8a'/%3E%3Ccircle cx='400' cy='225' r='120' fill='none' stroke='%2393c5fd' stroke-width='4'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3ESWADHIN BANGLA BETAR%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23bfdbfe' font-family='Arial, sans-serif' font-size='18'%3EBroadcast Bulletins (1971)%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/5.html",
  },
  {
    id: 6,
    title: "India's Recognition of Bangladesh",
    category: "Declarations",
    badgeLabel: "Declaration",
    date: "6 December 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23065f46'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%23064e3b' stroke='%2334d399' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='27' font-weight='bold'%3EDIPLOMATIC RECOGNITION%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23a7f3d0' font-family='Arial, sans-serif' font-size='18'%3E6 December 1971%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/6.html",
  },
  {
    id: 7,
    title: "Mujibnagar Oath of Office",
    category: "Declarations",
    badgeLabel: "Declaration",
    date: "17 April 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%2314532d'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%23052e16' stroke='%234ade80' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='28' font-weight='bold'%3EMUJIBNAGAR GOVERNMENT%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23bbf7d0' font-family='Arial, sans-serif' font-size='18'%3EOath of Office • 17 April 1971%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/7.html",
  },
  {
    id: 8,
    title: "Indo-Soviet Treaty of Peace, Friendship and Cooperation",
    category: "Treaties",
    badgeLabel: "Treaty",
    date: "9 August 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23312e81'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%231e1b4b' stroke='%23a5b4fc' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3ETREATY OF AUGUST 1971%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23c7d2fe' font-family='Arial, sans-serif' font-size='18'%3EPeace, Friendship and Cooperation%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/8.html",
  },
  {
    id: 9,
    title: "Bangladesh-India Treaty of Friendship, Cooperation and Peace",
    category: "Treaties",
    badgeLabel: "Treaty",
    date: "19 March 1972",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%231d4ed8'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%231e3a8a' stroke='%2393c5fd' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3EBILATERAL TREATY 1972%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23dbeafe' font-family='Arial, sans-serif' font-size='18'%3E19 March 1972%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/9.html",
  },
  {
    id: 10,
    title: "Letters from Exile Government to World Leaders",
    category: "Correspondence",
    badgeLabel: "Correspondence",
    date: "May – November 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%237c2d12'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%23431407' stroke='%23fdba74' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3EDIPLOMATIC LETTERS%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23fed7aa' font-family='Arial, sans-serif' font-size='18'%3EMay – November 1971%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/10.html",
  },
  {
    id: 11,
    title: "UN High Commissioner for Refugees Situation Report",
    category: "Reports",
    badgeLabel: "Report",
    date: "October 1971",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%230369a1'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%230c4a6e' stroke='%237dd3fc' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3EUNHCR SITUATION REPORT%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23bae6fd' font-family='Arial, sans-serif' font-size='18'%3EOctober 1971 Archive%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/11.html",
  },
  {
    id: 12,
    title: "International Jurists Commission Report on 1971",
    category: "Reports",
    badgeLabel: "Report",
    date: "1972",
    image:
      "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23374151'/%3E%3Crect x='80' y='75' width='640' height='300' rx='14' fill='%23111827' stroke='%239ca3af' stroke-width='3'/%3E%3Ctext x='400' y='215' text-anchor='middle' fill='%23ffffff' font-family='Arial, sans-serif' font-size='26' font-weight='bold'%3EJURISTS COMMISSION REPORT%3C/text%3E%3Ctext x='400' y='255' text-anchor='middle' fill='%23d1d5db' font-family='Arial, sans-serif' font-size='18'%3E1972 Documentation%3C/text%3E%3C/svg%3E",
    detailsUrl: "/documents/12.html",
  },
];

let filterData = damyData;

const photographParent = document.getElementById("photographParent");

const fetchData = () => {
  if (!photographParent) return;
  photographParent.innerHTML = "";
  for (let x = 0; x < filterData.length; x++) {
    const newDiv = document.createElement("div");
    newDiv.classList =
      "photo-card bg-white border rounded shadow-sm overflow-hidden cursor-pointer";
    newDiv.innerHTML = `<img src="${filterData[x].image}" alt="Martyrs' Memorial Monument, Barisal" class="w-full h-44 object-cover">
        <figcaption class="p-3 text-sm"><span class="font-semibold">${filterData[x].title}</span><br><span class="text-gray-500 text-xs">${filterData[x].category}</span></figcaption>`;
    photographParent.appendChild(newDiv);
  }
};

let selectedPhotoGellary = "all";

const changeGalary = (gallary) => {
  selectedPhotoGellary = gallary;
  if (gallary == "all") {
    filterData = damyData;
  } else {
    filterData = damyData.filter(
      (item) => item.category == selectedPhotoGellary,
    );
    
  }
  fetchData();
};

fetchData();

/* ---------- Documents page: "View details" popup ---------- */
(function () {
  var modal = document.getElementById("docModal");
  if (!modal) return;

  var typeEl = document.getElementById("docModalType");
  var titleEl = document.getElementById("docModalTitle");
  var metaEl = document.getElementById("docModalMeta");
  var imgEl = document.getElementById("docModalImg");
  var descEl = document.getElementById("docModalDesc");
  var sourceEl = document.getElementById("docModalSource");
  var closeBtn = document.getElementById("docModalClose");

  function openModal(card) {
    typeEl.textContent = card.dataset.type || "";
    titleEl.textContent = card.dataset.title || "";
    metaEl.textContent = card.dataset.date || "";
    imgEl.src = card.dataset.img || "";
    imgEl.alt = card.dataset.title || "";
    descEl.textContent = card.dataset.desc || "";
    sourceEl.textContent = card.dataset.source
      ? "Source: " + card.dataset.source
      : "";
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".doc-card").forEach(function (card) {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.addEventListener("click", function () {
      openModal(card);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* Document type filters */
  var filterBox = document.getElementById("docFilters");
  if (filterBox) {
    filterBox.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBox.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        var f = btn.dataset.filter;
        document.querySelectorAll(".doc-card").forEach(function (card) {
          card.style.display =
            f === "all" || card.dataset.type === f ? "" : "none";
        });
      });
    });
  }
})();

/* ---------- Footer year ---------- */
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
