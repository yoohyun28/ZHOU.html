/**
 * P4 포트폴리오 메인 스크립트 (js/main.js)
 * 인터랙션: 차트 갤러리 탭 필터링, 라이트박스 모달, E-book 뷰어 모드 전환, 내비게이션 스크롤
 */

// 10개 차트 데이터셋 (계획서 및 실제 파일 정합성 준수)
const CHARTS_DATA = [
  {
    id: 1,
    figNum: "그림 01",
    title: "카테고리별 폐기율 및 품절률 현황",
    category: "status",
    categoryLabel: "과제① 현황 진단",
    badgeType: "obs",
    badgeText: "관측 실측",
    imgSrc: "./assets/images/figures/figure-01.png",
    fallbackSrc: "./assets/images/figures/figure-01.png",
    unit: "비율 (%)",
    source: "교수자 제공 가상 데이터 (2026.01~06, 10,860행)",
    description: "2026년 1~6월 가상 운영 데이터에서 전체 폐기율은 9.79%, 품절률은 2.38%입니다. 폐기율은 수산(11.95%), 채소(10.94%), 정육(10.77%) 순으로 높았고, 품절률은 간편식(4.83%)이 가장 높았습니다."
  },
  {
    id: 2,
    figNum: "그림 02",
    title: "카테고리별 경제적 손실 규모 분석",
    category: "status",
    categoryLabel: "과제① 현황 진단",
    badgeType: "obs",
    badgeText: "관측 실측",
    imgSrc: "./assets/images/figures/figure-02.png",
    fallbackSrc: "./assets/images/figures/figure-02.png",
    unit: "금액 (백만원)",
    source: "과거 실측 폐기원가 및 품절 기회손실 집계",
    description: "가상 운영 데이터 기준 총 경제적 손실은 약 12.52억 원(폐기 손실 약 10.87억 원, 품절 기회 손실 약 1.65억 원)입니다. 정육과 수산이 손실액의 약 63.0%를 차지하여 금액 기준 우선 관리 대상입니다."
  },
  {
    id: 3,
    figNum: "그림 03",
    title: "물류센터 × 카테고리 손실 히트맵",
    category: "status",
    categoryLabel: "과제① 현황 진단",
    badgeType: "obs",
    badgeText: "관측 실측",
    imgSrc: "./assets/images/figures/figure-03.png",
    fallbackSrc: "./assets/images/figures/figure-03.png",
    unit: "총 경제적 손실 (백만원)",
    source: "FC_대구·FC_이천 센터별 카테고리 교차 집계",
    description: "FC_대구와 FC_이천의 카테고리별 경제적 손실을 비교했습니다. FC_이천의 총손실이 더 크며, 두 센터 모두 정육과 수산에 손실이 집중되었습니다."
  },
  {
    id: 4,
    figNum: "그림 04",
    title: "프로모션 및 명절별 기존 시스템 예측 오차",
    category: "forecast",
    categoryLabel: "과제② 기존 예측 분석",
    badgeType: "obs",
    badgeText: "기존 시스템",
    imgSrc: "./assets/images/figures/figure-04.png",
    fallbackSrc: "./assets/images/figures/figure-04.png",
    unit: "WAPE (%)",
    source: "기존 룰 기반(+12% 일괄 가산) 시스템 오차",
    description: "기존 시스템의 WAPE는 평시 17.22%, 프로모션만 있는 경우 23.51%, 명절만 있는 경우 27.26%, 두 이벤트가 겹치면 45.52%였습니다. 일괄 12% 가산 규칙은 이벤트 구간 수요 변화를 충분히 보완하지 못했습니다."
  },
  {
    id: 5,
    figNum: "그림 05",
    title: "기존 시스템의 예측 편향(Bias) 분포",
    category: "forecast",
    categoryLabel: "과제② 기존 예측 분석",
    badgeType: "obs",
    badgeText: "기존 시스템",
    imgSrc: "./assets/images/figures/figure-05.png",
    fallbackSrc: "./assets/images/figures/figure-05.png",
    unit: "Bias (%)",
    source: "02_forecast_diagnostics.csv, Bias = (예측−실제)/실제 수요 합계",
    description: "기존 시스템 예측의 전체 Bias는 −2.92%로 수요를 다소 과소 예측했습니다. 카테고리별로 간편식(−6.36%)과 과일(−6.07%)의 과소 예측이 두드러집니다. 예측 편향과 실제 발주량은 일괄 12% 가산 규칙을 구분하여 해석해야 합니다."
  },
  {
    id: 6,
    figNum: "그림 06",
    title: "AI 예측 모델 후보군 성능 비교",
    category: "forecast",
    categoryLabel: "과제③ AI 예측 모델링",
    badgeType: "sim",
    badgeText: "AI 모델 검증",
    imgSrc: "./assets/images/figures/figure-06.png",
    fallbackSrc: "./assets/images/figures/figure-06.png",
    unit: "WAPE (%) / MAE (개)",
    source: "6월 테스트셋 (WAPE/MAE 단위 상이 주의)",
    description: "기존 시스템 예측, SKU·센터·요일 평균, 기온 포함 HistGBM, 기온 제외 HistGBM을 비교했습니다. 5월 검증 WAPE로 선택한 기온 제외 HistGBM의 6월 테스트 WAPE는 12.75%로 기존 시스템(18.66%)보다 5.91%p 낮았습니다."
  },
  {
    id: 7,
    figNum: "그림 07",
    title: "6월 일별 실제 수요와 AI 예측 추이 비교",
    category: "forecast",
    categoryLabel: "과제③ AI 예측 모델링",
    badgeType: "sim",
    badgeText: "AI 모델 검증",
    imgSrc: "./assets/images/figures/figure-07.png",
    fallbackSrc: "./assets/images/figures/figure-07.png",
    unit: "일별 수요량 (개)",
    source: "선택 AI 모델(HistGBM) 6월 테스트셋 결과",
    description: "FC_이천 SKU001의 2026년 6월 일별 실제 수요와 선택 모델 예측을 비교한 예시입니다. 실제 수요 흐름을 기존 시스템보다 가깝게 따라가지만 일부 날짜에서는 과대 예측이 나타납니다. 단일 SKU 사례이므로 전체 성능으로 일반화할 수 없습니다."
  },
  {
    id: 8,
    figNum: "그림 08",
    title: "SKU별 Newsvendor 최적 발주량 비교",
    category: "ordering",
    categoryLabel: "과제④ 스마트 발주 최적화",
    badgeType: "sim",
    badgeText: "최적화 모델",
    imgSrc: "./assets/images/figures/figure-08.png",
    fallbackSrc: "./assets/images/figures/figure-08.png",
    unit: "발주 수량 (개)",
    source: "검증 구간 잔차 분포 및 마진·원가 한계 비용",
    description: "SKU별 원가와 마진으로 Newsvendor 임계비율을 산정하고, 5월 검증셋의 표본 외 잔차 분위수를 6월 예측값에 적용하여 권장 발주량을 계산했습니다. 그림은 FC_이천 SKU001의 예시이며, 서비스 수준 제약 없이 계산한 결과입니다."
  },
  {
    id: 9,
    figNum: "그림 09",
    title: "정책별 손실과 모의 이익 비교 (정책 B 성과)",
    category: "simulation",
    categoryLabel: "과제⑤ 정책 시뮬레이션",
    badgeType: "sim",
    badgeText: "단일기간 모의",
    imgSrc: "./assets/images/figures/figure-09.png",
    fallbackSrc: "./assets/images/figures/figure-09.png",
    unit: "손실·모의 순이익 (백만원)",
    source: "6월 단일기간 모의평가 시뮬레이션",
    description: "정책 B 적용 시 단일기간 시뮬레이션에서 미판매 잔량이 63.6% 감소하고 모의 순이익이 15.24% 증가했습니다. 반면 품절 수량이 14.7% 증가하는 상충관계(Trade-off)가 관측되어 제약형 발주의 보완이 필요함을 확인했습니다."
  },
  {
    id: 10,
    figNum: "그림 10",
    title: "유통기한별 동적 할인 민감도 분석 (PoC)",
    category: "simulation",
    categoryLabel: "확장·가설 검증",
    badgeType: "poc",
    badgeText: "가정 기반 PoC",
    imgSrc: "./assets/images/figures/figure-10.png",
    fallbackSrc: "./assets/images/figures/figure-10.png",
    unit: "모의 이익 (백만원)",
    source: "잔여일수별 할인율·전환율 가정 기반 시뮬레이션",
    description: "정책 B의 모의 미판매 잔량을 대상으로 할인율 20%·35%, 가정 전환율 25%·50%·75%, 할인 매출 대비 처리비용 5%를 적용한 민감도 분석입니다. 정책 B 대비 모의 이익 변화(+2.02~7.46%)는 가정에서 계산한 값이며, 실제 할인 효과나 폐기 감소로 검증된 결과가 아닙니다."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initAppConfig();
  initNavigation();
  initChartsGallery();
  initLightbox();
  initEbookSection();
  initBackToTop();
});

/**
 * 1. 설정 파일(website-config.js) 적용
 */
function initAppConfig() {
  const cfg = (typeof WEBSITE_CONFIG !== "undefined") ? WEBSITE_CONFIG : {
    author: { name: "[표시 이름]", major: "[전공/소속]" },
    ebook: { embedUrl: "", publicUrl: "", pdfPath: "./assets/reports/P4_final_report.pdf", docxPath: "./assets/reports/P4_final_report.docx" }
  };

  // 작성자 정보 바인딩
  const nameEl = document.getElementById("profileName");
  const majorEl = document.getElementById("profileMajor");
  const bioEl = document.getElementById("profileBio");
  
  if (nameEl) nameEl.textContent = cfg.author.name || "[표시 이름]";
  if (majorEl) majorEl.textContent = cfg.author.major || "[전공 / 소속]";
  if (bioEl && cfg.author.bio) bioEl.textContent = cfg.author.bio;

  // 다운로드 버튼 링크 동기화
  const pdfDownloadBtns = document.querySelectorAll(".btn-download-pdf");
  const docxDownloadBtns = document.querySelectorAll(".btn-download-docx");

  const pdfUrl = (cfg.ebook && cfg.ebook.pdfPath) ? cfg.ebook.pdfPath : "./assets/reports/P4_final_report.pdf";
  const docxUrl = (cfg.ebook && cfg.ebook.docxPath) ? cfg.ebook.docxPath : "./assets/reports/P4_final_report.docx";

  pdfDownloadBtns.forEach(btn => {
    btn.setAttribute("href", pdfUrl);
    btn.setAttribute("download", "P4_신선식품_수요예측_발주최적화_최종보고서.pdf");
  });

  docxDownloadBtns.forEach(btn => {
    btn.setAttribute("href", docxUrl);
    btn.setAttribute("download", "P4_신선식품_수요예측_발주최적화_최종보고서.docx");
  });
}

/**
 * 2. 내비게이션 & 스크롤 감지
 */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // 헤더 스크롤 그림자
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // 섹션 감지 및 활성 메뉴 업데이트
    let currentId = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // 모바일 메뉴 토글
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }
}

/**
 * 3. 10개 차트 갤러리 렌더링 & 탭 필터링
 */
function initChartsGallery() {
  const grid = document.getElementById("chartsGrid");
  const tabBtns = document.querySelectorAll(".tab-btn");
  if (!grid) return;

  function renderCharts(category = "all") {
    grid.innerHTML = "";
    const filtered = category === "all" ? CHARTS_DATA : CHARTS_DATA.filter(c => c.category === category);

    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "chart-card";
      card.dataset.id = item.id;

      let badgeClass = "badge-obs";
      if (item.badgeType === "sim") badgeClass = "badge-sim";
      if (item.badgeType === "poc") badgeClass = "badge-poc";

      card.innerHTML = `
        <div class="chart-thumb-wrapper">
          <img src="${item.imgSrc}" alt="${item.title}" loading="lazy" onerror="this.src='${item.fallbackSrc}'; this.onerror=null;">
          <div class="chart-badge-overlay">
            <span class="badge ${badgeClass}">${item.badgeText}</span>
          </div>
          <div class="chart-zoom-icon" title="크게 보기">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </div>
        </div>
        <div class="chart-body">
          <div class="chart-meta-row">
            <span class="chart-fig-num">${item.figNum}</span>
            <span>${item.categoryLabel}</span>
          </div>
          <h4 class="chart-title">${item.title}</h4>
          <p class="chart-desc">${item.description}</p>
          <div class="chart-unit-box">
            <span><strong>단위:</strong> ${item.unit}</span>
            <span>클릭하여 확대</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => openLightbox(item.id));
      grid.appendChild(card);
    });
  }

  // 탭 클릭 이벤트
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const targetCat = btn.dataset.category || "all";
      renderCharts(targetCat);
    });
  });

  renderCharts("all");
}

/**
 * 4. 차트 라이트박스 (확대 보기, 키보드 네비게이션)
 */
let currentLightboxIndex = 0;

function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");

  if (!modal) return;

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  prevBtn.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + CHARTS_DATA.length) % CHARTS_DATA.length;
    renderLightboxContent(CHARTS_DATA[currentLightboxIndex]);
  });

  nextBtn.addEventListener("click", () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % CHARTS_DATA.length;
    renderLightboxContent(CHARTS_DATA[currentLightboxIndex]);
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });
}

function openLightbox(id) {
  const modal = document.getElementById("lightboxModal");
  const foundIndex = CHARTS_DATA.findIndex(c => c.id === id);
  if (foundIndex === -1) return;

  currentLightboxIndex = foundIndex;
  renderLightboxContent(CHARTS_DATA[currentLightboxIndex]);

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function renderLightboxContent(item) {
  const figNumEl = document.getElementById("lightboxFigNum");
  const titleEl = document.getElementById("lightboxTitle");
  const imgEl = document.getElementById("lightboxImg");
  const descEl = document.getElementById("lightboxDesc");
  const unitEl = document.getElementById("lightboxUnit");
  const sourceEl = document.getElementById("lightboxSource");
  const categoryEl = document.getElementById("lightboxCategory");

  if (figNumEl) figNumEl.textContent = item.figNum;
  if (titleEl) titleEl.textContent = item.title;
  if (imgEl) {
    imgEl.src = item.imgSrc;
    imgEl.onerror = () => { imgEl.src = item.fallbackSrc; };
  }
  if (descEl) descEl.textContent = item.description;
  if (unitEl) unitEl.textContent = item.unit;
  if (sourceEl) sourceEl.textContent = item.source;
  if (categoryEl) categoryEl.textContent = item.categoryLabel;
}

/**
 * 5. E-book 섹션: 온라인 플립북 임베드 또는 로컬 PDF 전환
 */
function initEbookSection() {
  const cfg = (typeof WEBSITE_CONFIG !== "undefined") ? WEBSITE_CONFIG : {};
  const embedUrl = cfg.ebook && cfg.ebook.embedUrl ? cfg.ebook.embedUrl.trim() : "";
  const publicUrl = cfg.ebook && cfg.ebook.publicUrl ? cfg.ebook.publicUrl.trim() : "";
  const pdfPath = cfg.ebook && cfg.ebook.pdfPath ? cfg.ebook.pdfPath : "./assets/reports/P4_final_report.pdf";

  const placeholderBox = document.getElementById("ebookPlaceholder");
  const iframeBox = document.getElementById("ebookIframeBox");
  const iframeEl = document.getElementById("ebookIframe");
  const openNewTabBtn = document.getElementById("btnEbookNewTab");
  const toggleLocalPdfBtn = document.getElementById("btnToggleLocalPdf");
  const statusBadge = document.getElementById("ebookStatusBadge");

  let showingLocalPdf = false;

  // 온라인 URL이 실제로 입력되어 있는 경우
  if (embedUrl) {
    if (placeholderBox) placeholderBox.style.display = "none";
    if (iframeBox) iframeBox.style.display = "block";
    if (iframeEl) iframeEl.src = embedUrl;
    if (statusBadge) {
      statusBadge.textContent = "온라인 플립북 연결됨";
      statusBadge.className = "badge badge-sim";
    }
  } else {
    // URL 미등록 상태: 플레이스홀더 노출
    if (placeholderBox) placeholderBox.style.display = "block";
    if (iframeBox) iframeBox.style.display = "none";
    if (statusBadge) {
      statusBadge.textContent = "온라인 URL 대기중 (플레이스홀더)";
      statusBadge.className = "badge badge-poc";
    }
  }

  // 새 창 열기 버튼
  if (openNewTabBtn) {
    openNewTabBtn.addEventListener("click", (e) => {
      if (publicUrl) {
        window.open(publicUrl, "_blank");
      } else {
        // 온라인 URL이 없을 경우 로컬 PDF 새 창으로 열기 제공
        window.open(pdfPath, "_blank");
      }
    });
  }

  // 로컬 PDF 뷰어 토글 버튼 (오프라인/로컬 발표용)
  if (toggleLocalPdfBtn) {
    toggleLocalPdfBtn.addEventListener("click", () => {
      showingLocalPdf = !showingLocalPdf;
      if (showingLocalPdf) {
        if (placeholderBox) placeholderBox.style.display = "none";
        if (iframeBox) iframeBox.style.display = "block";
        if (iframeEl) iframeEl.src = pdfPath;
        toggleLocalPdfBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          안내 화면으로 전환
        `;
        if (statusBadge) {
          statusBadge.textContent = "로컬 PDF 직접 뷰어 실행중";
          statusBadge.className = "badge badge-obs";
        }
      } else {
        if (!embedUrl) {
          if (placeholderBox) placeholderBox.style.display = "block";
          if (iframeBox) iframeBox.style.display = "none";
          if (iframeEl) iframeEl.src = "";
          if (statusBadge) {
            statusBadge.textContent = "온라인 URL 대기중 (플레이스홀더)";
            statusBadge.className = "badge badge-poc";
          }
        } else {
          if (iframeEl) iframeEl.src = embedUrl;
          if (statusBadge) {
            statusBadge.textContent = "온라인 플립북 연결됨";
            statusBadge.className = "badge badge-sim";
          }
        }
        toggleLocalPdfBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          로컬 PDF 직접 보기 (오프라인 모드)
        `;
      }
    });
  }
}

/**
 * 6. 맨 위로 가기 버튼
 */
function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
