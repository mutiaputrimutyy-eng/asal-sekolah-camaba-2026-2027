
"use strict";

/* =====================================
   DATA CAMABA UNRIKA 2026/2027
===================================== */

const categories = [
  {
    name: "SMA NEGERI",
    totalSchools: 25,
    totalApplicants: 246,

    schools: [
      { name: "SMAN 5 BATAM", count: 35, rank: 1 },
      { name: "SMAN 19 BATAM", count: 33, rank: 2 },
      { name: "SMAN 17 BATAM", count: 32, rank: 3 }
    ],

    otherCount: 146,

    programs: [
      { name: "MANAJEMEN", count: 55 },
      { name: "TEKNIK INDUSTRI", count: 33 },
      { name: "TEKNIK MESIN", count: 27 },
      { name: "TEKNIK ELEKTRO", count: 27 },
      { name: "ILMU HUKUM", count: 26 }
    ],

    chartType: "vertical"
  },

  {
    name: "SMK NEGERI",
    totalSchools: 12,
    totalApplicants: 285,

    schools: [
      { name: "SMKN 5 BATAM", count: 139, rank: 1 },
      { name: "SMKN 1 BATAM", count: 70, rank: 2 },
      { name: "SMKN 3 BATAM", count: 28, rank: 3 }
    ],

    otherCount: 48,

    programs: [
      { name: "TEKNIK ELEKTRO", count: 81 },
      { name: "TEKNIK MESIN", count: 74 },
      { name: "TEKNIK INDUSTRI", count: 37 },
      { name: "MANAJEMEN", count: 23 },
      { name: "TEKNIK SIPIL", count: 18 }
    ],

    chartType: "bubble"
  },

  {
    name: "SMA SWASTA",
    totalSchools: 4,
    totalApplicants: 12,

    schools: [
      { name: "SMAS TUNAS BARU JIN SEUNG", count: 5, rank: 1 },
      { name: "SMAS ISLAM TERPADU ULIL ALBAB", count: 3, rank: 2 },
      { name: "SMA IT HIDAYATULLAH BATAM", count: 2, rank: 3 },
      { name: "SMAS HARAPAN UTAMA", count: 2, rank: 3 }
    ],

    otherCount: 0,

    programs: [
      { name: "TEKNIK MESIN", count: 3 },
      { name: "MANAJEMEN", count: 3 },
      { name: "ILMU HUKUM", count: 2 },
      { name: "TEKNIK INDUSTRI", count: 2 },
      { name: "TEKNIK ELEKTRO", count: 1 },
      { name: "TEKNIK SIPIL", count: 1 }
    ],

    chartType: "donut"
  },

  {
    name: "SMK SWASTA",
    totalSchools: 5,
    totalApplicants: 23,

    schools: [
      { name: "SMKS TELADAN BATAM", count: 10, rank: 1 },
      { name: "SMKS MUHAMMADIYAH BATAM", count: 7, rank: 2 },
      { name: "SMKIT DARUSSALAM BATAM", count: 3, rank: 3 }
    ],

    otherCount: 3,

    programs: [
      { name: "TEKNIK ELEKTRO", count: 7 },
      { name: "TEKNIK INDUSTRI", count: 6 },
      { name: "TEKNIK MESIN", count: 3 },
      { name: "TEKNIK SIPIL", count: 2 },
      { name: "AKUNTANSI", count: 2 }
    ],

    chartType: "pictogram"
  }
];


/* =====================================
   ELEMEN HTML
===================================== */

const categorySlides = document.getElementById("category-slides");
const progressBar = document.getElementById("progress-bar");

const medals = {
  1: "🥇",
  2: "🥈",
  3: "🥉"
};


/* =====================================
   HALAMAN PEMBATAS KATEGORI
===================================== */

function makeCover(category, pageNumber) {
  const slide = document.createElement("section");

  slide.className = "slide category-cover";

  slide.innerHTML = `
    <div class="cover-logo">
      <img src="logo-unrika.png" alt="Logo UNRIKA">
      <span>UNIVERSITAS RIAU KEPULAUAN</span>
    </div>

    <div class="cover-content">
      <p>ASAL SEKOLAH</p>
      <h1>${category.name}</h1>
      <span>Tahun Akademik 2026/2027</span>
    </div>

    <div class="cover-footer">
      UNRIKA BATAM • Unggul, Kreatif, dan Mandiri
    </div>
  `;

  return slide;
}


/* =====================================
   GRAFIK TOP 3 SEKOLAH
===================================== */

function createSchoolChart(category) {
  const chartItems = [
    ...category.schools.map(school => ({
      name: school.name,
      count: school.count
    })),

    {
      name: "LAIN-LAIN",
      count: category.otherCount,
      isOther: true
    }
  ];

  const highest = Math.max(
    ...chartItems.map(item => item.count),
    1
  );

  return chartItems.map(item => `
    <div class="chart-row ${item.isOther ? "other-chart-row" : ""}">

      <div class="school-name">
        ${item.name}
      </div>

      <div class="bar-background">
        <div
          class="bar-fill ${item.isOther ? "other-bar-fill" : ""}"
          style="--bar-width:${item.count / highest * 100}%">
        </div>
      </div>

      <div class="chart-value">
        ${item.count}
      </div>

    </div>
  `).join("");
}


/* =====================================
   HALAMAN TOP 3
===================================== */

function makeTop3(category, pageNumber) {
  const slide = document.createElement("section");

  slide.className = "slide category-result";

  slide.innerHTML = `
    <div class="page-header">

      <div class="brand">
        <img src="logo-unrika.png" alt="Logo UNRIKA">

        <div>
          <h2>UNRIKA BATAM</h2>
          <p>ASAL SEKOLAH ${category.name}</p>
        </div>
      </div>

      <span class="page-number">
        ${String(pageNumber).padStart(2, "0")}
      </span>

    </div>

    <div class="category-stats">

      <div class="stat-card">
        <span>Total Sekolah</span>
        <strong>${category.totalSchools}</strong>
      </div>

      <div class="stat-card">
        <span>Total Pendaftaran</span>
        <strong>${category.totalApplicants}</strong>
      </div>

      <div class="stat-card">
        <span>Kategori</span>
        <strong>${category.name}</strong>
      </div>

    </div>

    <h2 class="section-title">
      🏆 TOP 3 ASAL SEKOLAH
    </h2>

    <div class="top-three">

      ${category.schools.map(school => `
        <div class="top-card">

          <div class="medal">
            ${medals[school.rank]}
          </div>

          <h3>${school.name}</h3>

          <strong>${school.count}</strong>

          <small>Pendaftar</small>

        </div>
      `).join("")}

    </div>

    <div class="chart-section">

      <h2>Grafik Asal Sekolah ${category.name}</h2>

      <div class="chart-list">
        ${createSchoolChart(category)}
      </div>

    </div>

    <footer class="page-footer">
      <span>UNIVERSITAS RIAU KEPULAUAN</span>
      <span>Unggul, Kreatif, dan Mandiri</span>
    </footer>
  `;

  return slide;
}


/* =====================================
   GRAFIK PROGRAM STUDI
===================================== */

function createProgramGraphic(category) {
  const programs = category.programs;

  const max = Math.max(
    ...programs.map(program => program.count)
  );


  /* SMA NEGERI: GRAFIK BATANG */

  if (category.chartType === "vertical") {
    return `
      <div class="vertical-chart">

        ${programs.map(program => `
          <div class="vertical-item">

            <strong>${program.count}</strong>

            <div class="vertical-track">
              <div
                class="vertical-bar"
                style="--bar-height:${program.count / max * 100}%">
              </div>
            </div>

            <span>${program.name}</span>

          </div>
        `).join("")}

      </div>
    `;
  }


  /* SMK NEGERI: GRAFIK GELEMBUNG */

  if (category.chartType === "bubble") {
    return `
      <div class="bubble-chart">

        ${programs.map(program => `
          <div class="bubble-row">

            <span>${program.name}</span>

            <div class="bubble-space">
              <i style="--bubble-size:${Math.max(
                22,
                program.count / max * 76
              )}px"></i>
            </div>

            <b>${program.count}</b>

          </div>
        `).join("")}

      </div>
    `;
  }


  /* SMA SWASTA: GRAFIK DONUT */

  if (category.chartType === "donut") {
    const total = programs.reduce(
      (sum, program) => sum + program.count,
      0
    );

    let cursor = 0;

    const colors = [
      "#e77b22",
      "#80512d",
      "#f3b36e",
      "#a6a6a6",
      "#d8d8d8",
      "#ffc078"
    ];

    const parts = programs.map((program, index) => {
      const start = cursor;

      cursor += program.count / total * 100;

      return `${colors[index % colors.length]} ${start}% ${cursor}%`;
    });

    return `
      <div class="donut-layout">

        <div
          class="donut-chart"
          style="background:conic-gradient(${parts.join(",")})">

          <div class="donut-hole">
            <b>${total}</b>
            <span>Total</span>
          </div>

        </div>

        <div class="donut-legend">

          ${programs.map((program, index) => `
            <div>
              <i style="--legend-color:${colors[index % colors.length]}"></i>
              <span>${program.name}</span>
              <b>${program.count}</b>
            </div>
          `).join("")}

        </div>

      </div>
    `;
  }


  /* SMK SWASTA: GRAFIK PIKTOGRAM */

  return `
    <div class="pictogram-chart">

      <div class="pictogram-note">
        Setiap titik mewakili 1 pendaftar
      </div>

      ${programs.map(program => `
        <div class="pictogram-row">

          <span>${program.name}</span>

          <div class="pictogram-dots">
            ${Array.from(
              { length: program.count },
              () => "<i></i>"
            ).join("")}
          </div>

          <b>${program.count}</b>

        </div>
      `).join("")}

    </div>
  `;
}


/* =====================================
   HALAMAN TOP 5 PROGRAM STUDI
===================================== */

function makeTop5(category, pageNumber) {
  const slide = document.createElement("section");

  slide.className = `slide program-result style-${category.chartType}`;

  const displayedProgramTotal = category.programs.reduce(
    (sum, program) => sum + program.count,
    0
  );

  slide.innerHTML = `
    <div class="page-header">

      <div class="brand">
        <img src="logo-unrika.png" alt="Logo UNRIKA">

        <div>
          <h2>UNRIKA BATAM</h2>
          <p>TOP PROGRAM STUDI • ${category.name}</p>
        </div>
      </div>

      <span class="page-number">
        ${String(pageNumber).padStart(2, "0")}
      </span>

    </div>

    <div class="program-heading">

      <span>TAHUN AKADEMIK 2026/2027</span>

      <h1>TOP 5 PROGRAM STUDI</h1>

      <h2>${category.name}</h2>

    </div>

    <div class="program-summary">
      <strong>${displayedProgramTotal}</strong>
      <span>Total pendaftar dari program studi yang ditampilkan</span>
    </div>

    <div class="program-chart-panel">

      <h3>Grafik Program Studi yang Diminati</h3>

      ${createProgramGraphic(category)}

    </div>

    <footer class="page-footer">
      <span>UNIVERSITAS RIAU KEPULAUAN</span>
      <span>Unggul, Kreatif, dan Mandiri</span>
    </footer>
  `;

  return slide;
}


/* =====================================
   MEMBUAT HALAMAN 3 SAMPAI 14
===================================== */

let pageCounter = 3;

categories.forEach(category => {

  // Halaman pembatas kategori
  categorySlides.appendChild(
    makeCover(category, pageCounter++)
  );

  // Halaman Top 3 sekolah
  categorySlides.appendChild(
    makeTop3(category, pageCounter++)
  );

  // Halaman Top 5 program studi
  categorySlides.appendChild(
    makeTop5(category, pageCounter++)
  );

});


/* =====================================
   PENGATURAN 14 HALAMAN SLIDESHOW
===================================== */

const slides = Array.from(
  document.querySelectorAll("#slideshow .slide")
);

/* Durasi dalam milidetik */

const durations = [
  20000, 15000,  // Halaman 1 dan 2

  10000, 20000, 15000, // SMA Negeri

  10000, 20000, 15000, // SMK Negeri

  10000, 20000, 15000, // SMA Swasta

  10000, 20000, 15000  // SMK Swasta
];

let currentSlide = 0;
let startTime = Date.now();


/* =====================================
   MENAMPILKAN HALAMAN
===================================== */

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  currentSlide = index;
  startTime = Date.now();

  progressBar.style.width = "0%";

  // Mengulang animasi grafik ketika halaman muncul
  const animatedElements = slides[index].querySelectorAll(
    ".bar-fill, .vertical-bar, .bubble-space i, .pictogram-row i"
  );

  animatedElements.forEach(element => {
    element.style.animation = "none";

    void element.offsetWidth;

    element.style.animation = "";
  });
}


/* =====================================
   PROGRESS BAR DAN PERGANTIAN OTOMATIS
===================================== */

function updateProgress() {
  const duration = durations[currentSlide];
  const elapsed = Date.now() - startTime;

  progressBar.style.width =
    `${Math.min(elapsed / duration * 100, 100)}%`;

  if (elapsed >= duration) {
    const nextSlide = (currentSlide + 1) % slides.length;
    showSlide(nextSlide);
  }

  requestAnimationFrame(updateProgress);
}


/* =====================================
   MULAI SLIDESHOW
===================================== */

console.log("Jumlah halaman slideshow:", slides.length);

if (slides.length === 14) {
  showSlide(0);
  requestAnimationFrame(updateProgress);
} else {
  console.error(
    "Jumlah halaman tidak sesuai. Seharusnya 14 halaman, tetapi ditemukan:",
    slides.length
  );
}
