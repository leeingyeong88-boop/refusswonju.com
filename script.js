/* 레푸스 원주점 — 메뉴 패널 · FAQ 아코디언 · OUR SPACE 슬라이드 · 유튜브 16:9 재생 모달 · CARE RECORD 9:16 모달 */
(function () {
  "use strict";

  /* ---------- 메뉴 패널 ---------- */
  var menuBtn = document.getElementById("menu-btn");
  var menuPanel = document.getElementById("site-menu");

  function setMenu(open) {
    if (!menuBtn || !menuPanel) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuPanel.hidden = !open;
  }

  if (menuBtn && menuPanel) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuPanel.hidden);
    });

    menuPanel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("click", function (e) {
      if (menuPanel.hidden) return;
      if (menuPanel.contains(e.target) || menuBtn.contains(e.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menuPanel.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    /* PC 폭으로 넓어지면 열려 있던 드로어를 닫음 */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && !menuPanel.hidden) setMenu(false);
    });
  }

  /* ---------- 아코디언 (FAQ) ---------- */
  function toggleAccordion(btn) {
    var panelId = btn.getAttribute("aria-controls");
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    var willOpen = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    panel.hidden = !willOpen;
  }

  document.querySelectorAll(".faq-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggleAccordion(btn);
    });
  });

  /* ---------- 매장 사진 더 보기 / 접기 (기본 3장 + 추가 4장) ---------- */
  var aboutMoreBtn = document.getElementById("about-more-btn");
  var aboutExtras = document.querySelectorAll(".about-card-extra");

  if (aboutMoreBtn && aboutExtras.length) {
    aboutMoreBtn.addEventListener("click", function () {
      var open = aboutMoreBtn.getAttribute("aria-expanded") !== "true";
      aboutMoreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      aboutExtras.forEach(function (card) {
        if (open) {
          card.hidden = false;
          card.classList.remove("is-revealed");
          void card.offsetWidth; /* 슬라이드-인 애니메이션을 다시 재생 */
          card.classList.add("is-revealed");
        } else {
          card.hidden = true;
          card.classList.remove("is-revealed");
        }
      });
      aboutMoreBtn.textContent = open ? "매장 사진 접기" : "매장 사진 더 보기 (" + aboutExtras.length + "장)";
    });
  }

  /* ---------- 관리 전·후 사례 갤러리 모달 ----------
     실제 사례 사진: assets/cases/{ingrown|scaling|callus|insole}-{01..}.jpg (count 장)
     count가 0인 카테고리는 자리표시 카드(ba-compare)를 보여주고,
     assets/ba-{카테고리}-before.jpg / -after.jpg 파일이 들어오면 자동 표시됩니다. */
  var PHOTO_MENUS = {
    ingrown: {
      title: "내성발톱",
      desc: "발톱이 말린 정도와 눌리는 부위를 확인한 뒤, 관리 전·후 상태를 함께 살펴보세요.",
      file: "ba-ingrown",
      count: 8,
      price: {
        title: "내성발톱 관리",
        unit: "발톱 1개 기준 · 기본 발톱 정리 포함",
        rows: [
          ["포도픽스", "80,000원"],
          ["스트립", "90,000원"],
          ["콤비패드", "100,000원"],
          ["3TO 최초 관리(새 제품)", "160,000원"],
          ["3TO 재관리", "90,000원"]
        ],
        note: "발톱의 말림 정도와 눌리는 부위를 확인한 후 적합한 관리 방법을 안내합니다. 3TO 최초 관리는 새 제품 기준 160,000원, 3TO 재관리는 90,000원이며, 새 제품을 사용하는 경우 다시 160,000원입니다. 관리 방법에 따라 비용과 재방문 주기가 달라질 수 있습니다."
      }
    },
    scaling: {
      title: "발톱 스케일링",
      desc: "두꺼워지거나 표면이 고르지 않은 발톱을 정리한 전·후 모습입니다.",
      file: "ba-scaling",
      count: 6,
      price: {
        title: "발톱 스케일링",
        unit: "발톱 1개 기준",
        rows: [
          ["엄지발톱 (1개)", "50,000~150,000원"],
          ["작은 발톱", "10,000~30,000원"]
        ],
        note: "발톱의 두께와 변형 정도, 관리가 필요한 발톱의 개수에 따라 총비용이 달라집니다. 여러 발톱을 함께 관리하는 경우 관리 전 예상 총비용을 안내해 드리며, 고객님께서 동의하신 범위에서 관리를 진행합니다. 홈케어 제품은 별도입니다.",
        extra: {
          title: "여러 개의 발톱을 관리하면 얼마인가요?",
          items: [
            "엄지발톱 1개 · 5~15만 원",
            "양쪽 엄지발톱 · 10~30만 원",
            "엄지 1개와 작은 발톱 2개 · 7~21만 원"
          ],
          text: "관리가 필요한 발톱의 개수와 두께, 변형 정도에 따라 비용이 달라집니다. 관리 전 발 상태를 함께 확인하고 전체 예상 비용을 안내한 후 동의하신 범위에서 진행합니다."
        }
      }
    },
    callus: {
      title: "발바닥 각질",
      desc: "뒤꿈치 각질과 발바닥 굳은살을 상태에 맞게 정리한 전·후 모습입니다.",
      file: "ba-callus",
      count: 6,
      price: {
        title: "발바닥 각질 관리",
        unit: "양발 기준",
        rows: [
          ["문제성 발 각질 관리", "100,000원~"]
        ],
        note: "굳은살의 두께와 넓이 등에 따라 비용이 달라질 수 있어 사전 상담 후 안내해 드립니다."
      }
    },
    insole: {
      title: "맞춤 인솔",
      desc: "발 모양을 본떠 수작업으로 제작한 맞춤 인솔의 제작 과정과 적용 후 변화를 확인해 보세요.",
      file: "ba-insole",
      count: 2,
      price: {
        title: "맞춤 인솔",
        unit: "발 측정 및 상담 포함",
        rows: [
          ["맞춤 인솔 1세트", "260,000원"]
        ],
        note: "발 모양과 체중이 실리는 부위를 확인하고 개인의 발을 본떠 수작업으로 제작합니다. 가격에는 발 측정 및 상담이 포함됩니다."
      }
    }
  };

  var photoModal = document.getElementById("photo-modal");
  var photoDialog = photoModal ? photoModal.querySelector(".photo-modal-dialog") : null;
  var photoEyebrow = photoModal ? document.getElementById("photo-modal-eyebrow") : null;
  var photoTitle = photoModal ? document.getElementById("photo-modal-title") : null;
  var photoDesc = photoModal ? document.getElementById("photo-modal-desc") : null;
  var photoTrigger = null;

  var modalPrice = document.getElementById("modal-price");
  var modalPriceTitle = document.getElementById("modal-price-title");
  var modalPriceUnit = document.getElementById("modal-price-unit");
  var modalPriceRows = document.getElementById("modal-price-rows");
  var modalPriceNote = document.getElementById("modal-price-note");
  var modalPriceExtra = document.getElementById("modal-price-extra");

  /* 모달 상단에 선택한 메뉴의 가격표(#services 와 동일한 문구·가격)를 채웁니다. */
  function renderModalPrice(menu) {
    if (!modalPrice) return;
    var price = menu.price;
    if (!price) {
      modalPrice.hidden = true;
      return;
    }
    modalPrice.hidden = false;
    if (modalPriceTitle) modalPriceTitle.textContent = price.title;
    if (modalPriceUnit) modalPriceUnit.textContent = price.unit || "";
    if (modalPriceUnit) modalPriceUnit.hidden = !price.unit;
    if (modalPriceRows) {
      modalPriceRows.innerHTML = "";
      (price.rows || []).forEach(function (row) {
        var li = document.createElement("li");
        li.className = "price-row";
        var name = document.createElement("span");
        name.className = "price-name";
        name.textContent = row[0];
        var val = document.createElement("span");
        val.className = "price-val";
        val.textContent = row[1];
        li.appendChild(name);
        li.appendChild(val);
        modalPriceRows.appendChild(li);
      });
    }
    if (modalPriceNote) modalPriceNote.textContent = price.note || "";
    if (modalPriceNote) modalPriceNote.hidden = !price.note;
    if (modalPriceExtra) {
      modalPriceExtra.innerHTML = "";
      if (price.extra) {
        var strong = document.createElement("strong");
        strong.textContent = price.extra.title;
        modalPriceExtra.appendChild(strong);
        if (price.extra.items && price.extra.items.length) {
          var ul = document.createElement("ul");
          price.extra.items.forEach(function (it) {
            var li = document.createElement("li");
            li.textContent = it;
            ul.appendChild(li);
          });
          modalPriceExtra.appendChild(ul);
        }
        if (price.extra.text) {
          var p = document.createElement("p");
          p.textContent = price.extra.text;
          modalPriceExtra.appendChild(p);
        }
        modalPriceExtra.hidden = false;
      } else {
        modalPriceExtra.hidden = true;
      }
    }
  }

  var caseGallery = document.getElementById("case-gallery");
  var caseImg = document.getElementById("case-img");
  var casePrev = document.getElementById("case-prev");
  var caseNext = document.getElementById("case-next");
  var caseIndexEl = document.getElementById("case-index");
  var caseTotalEl = document.getElementById("case-total");
  var caseThumbs = document.getElementById("case-thumbs");
  var baCompare = document.getElementById("ba-compare");

  var caseState = { key: null, menu: null, index: 0 };

  function caseSrc(key, i) {
    var n = String(i + 1);
    if (n.length < 2) n = "0" + n;
    return "assets/cases/" + key + "-" + n + ".jpg";
  }

  function showCase(index) {
    var menu = caseState.menu;
    var key = caseState.key;
    if (!menu || !menu.count || !key) return;
    var total = menu.count;
    var i = ((index % total) + total) % total;
    caseState.index = i;

    if (caseImg) {
      caseImg.src = caseSrc(key, i);
      var altLabel = key === "insole" ? "맞춤 인솔 제작 과정 및 사례 사진" : menu.title + " 관리 전·후 사진";
      caseImg.alt = altLabel + " " + (i + 1) + " / " + total;
    }
    if (caseIndexEl) caseIndexEl.textContent = String(i + 1);
    if (caseTotalEl) caseTotalEl.textContent = String(total);
    if (caseThumbs) {
      caseThumbs.querySelectorAll(".case-thumb").forEach(function (btn, idx) {
        if (idx === i) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
    }

    var pre = new Image();
    pre.src = caseSrc(key, (i + 1) % total);
  }

  function buildCaseThumbs(key, menu) {
    if (!caseThumbs) return;
    caseThumbs.innerHTML = "";
    for (var i = 0; i < menu.count; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "case-thumb";
      b.setAttribute("aria-label", (i + 1) + "번째 사진 보기");
      var im = document.createElement("img");
      im.src = caseSrc(key, i);
      im.alt = "";
      im.loading = "lazy";
      b.appendChild(im);
      (function (idx) {
        b.addEventListener("click", function () {
          showCase(idx);
        });
      })(i);
      caseThumbs.appendChild(b);
    }
  }

  function loadBaImage(kind, menu) {
    if (!photoModal) return;
    var img = photoModal.querySelector('[data-ba-img="' + kind + '"]');
    var placeholder = photoModal.querySelector('[data-ba-placeholder="' + kind + '"]');
    if (!img || !placeholder) return;

    img.hidden = true;
    placeholder.hidden = false;
    img.alt = menu.title + (kind === "before" ? " 관리 전 사진" : " 관리 후 사진");

    img.onload = function () {
      if (img.naturalWidth > 0) {
        img.hidden = false;
        placeholder.hidden = true;
      }
    };
    img.onerror = function () {
      img.hidden = true;
      placeholder.hidden = false;
    };

    img.removeAttribute("src");
    img.src = "assets/" + menu.file + "-" + kind + ".jpg";

    if (img.complete && img.naturalWidth > 0) {
      img.hidden = false;
      placeholder.hidden = true;
    }
  }

  function openPhotoModal(key, trigger) {
    var menu = PHOTO_MENUS[key];
    if (!menu || !photoModal) return;
    photoTrigger = trigger || document.activeElement;
    var isInsole = key === "insole";

    /* 맞춤 인솔은 관리 전·후가 아닌 제작 과정·사례 모달로 보여줍니다 */
    if (photoEyebrow) photoEyebrow.textContent = isInsole ? "맞춤 인솔" : "관리 전 · 관리 후";
    if (photoTitle) photoTitle.textContent = isInsole ? "제작 과정 및 사례" : menu.title;
    if (photoDesc) photoDesc.textContent = menu.desc;
    renderModalPrice(menu);
    if (caseGallery) caseGallery.classList.toggle("is-insole", isInsole);

    if (menu.count > 0 && caseGallery) {
      caseState.key = key;
      caseState.menu = menu;
      caseState.index = 0;
      if (baCompare) baCompare.hidden = true;
      caseGallery.hidden = false;
      buildCaseThumbs(key, menu);
      showCase(0);
    } else {
      caseState.key = null;
      caseState.menu = null;
      if (caseGallery) caseGallery.hidden = true;
      if (baCompare) baCompare.hidden = false;
      loadBaImage("before", menu);
      loadBaImage("after", menu);
    }

    photoModal.hidden = false;
    document.body.classList.add("modal-open");
    if (photoDialog) {
      photoDialog.scrollTop = 0;
      photoDialog.focus();
    }
  }

  function closePhotoModal() {
    if (!photoModal || photoModal.hidden) return;
    photoModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (photoTrigger && typeof photoTrigger.focus === "function") {
      photoTrigger.focus();
    }
  }

  if (photoModal) {
    document.querySelectorAll("[data-photo]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPhotoModal(btn.getAttribute("data-photo"), btn);
      });
    });

    photoModal.querySelectorAll("[data-photo-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closePhotoModal();
      });
    });

    if (casePrev) {
      casePrev.addEventListener("click", function () {
        showCase(caseState.index - 1);
      });
    }
    if (caseNext) {
      caseNext.addEventListener("click", function () {
        showCase(caseState.index + 1);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (photoModal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closePhotoModal();
        return;
      }
      if (caseState.menu && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        showCase(caseState.index + (e.key === "ArrowRight" ? 1 : -1));
        return;
      }
      if (e.key === "Tab" && photoDialog) {
        var focusables = photoDialog.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === photoDialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 매장 사진 크게 보기 (라이트박스) ----------
     [data-lightbox="shop"] 요소를 모아 한 그룹으로 넘겨 봅니다. (data-key 가 같은 항목은 한 번만 담음) */
  var shopLightbox = document.getElementById("shop-lightbox");
  var shopImg = document.getElementById("shop-lightbox-img");
  var shopCaption = document.getElementById("shop-lightbox-caption");
  var shopCount = document.getElementById("shop-lightbox-count");
  var shopPrev = document.getElementById("shop-lightbox-prev");
  var shopNext = document.getElementById("shop-lightbox-next");
  var shopDialog = shopLightbox ? shopLightbox.querySelector(".shop-lightbox-dialog") : null;
  var shopItems = [];
  var shopIndex = 0;
  var shopTrigger = null;

  document.querySelectorAll('[data-lightbox="shop"]').forEach(function (btn) {
    var key = btn.getAttribute("data-key");
    var exists = shopItems.some(function (it) {
      return it.key === key;
    });
    if (exists) return;
    var img = btn.querySelector("img");
    shopItems.push({
      key: key,
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: btn.getAttribute("data-caption") || (img ? img.getAttribute("alt") : "")
    });
  });

  function showShop(i) {
    if (!shopItems.length || !shopLightbox) return;
    var total = shopItems.length;
    shopIndex = ((i % total) + total) % total;
    var item = shopItems[shopIndex];
    if (shopImg) {
      shopImg.src = item.src;
      shopImg.alt = item.alt || item.caption;
    }
    if (shopCaption) shopCaption.textContent = item.caption;
    if (shopCount) shopCount.textContent = shopIndex + 1 + " / " + total;
  }

  function openShopLightbox(index, trigger) {
    if (!shopLightbox) return;
    shopTrigger = trigger || document.activeElement;
    showShop(index);
    shopLightbox.hidden = false;
    document.body.classList.add("modal-open");
    if (shopDialog) {
      shopDialog.scrollTop = 0;
      shopDialog.focus();
    }
  }

  function closeShopLightbox() {
    if (!shopLightbox || shopLightbox.hidden) return;
    shopLightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (shopTrigger && typeof shopTrigger.focus === "function") {
      shopTrigger.focus();
    }
  }

  if (shopLightbox) {
    document.querySelectorAll('[data-lightbox="shop"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-key");
        var idx = 0;
        shopItems.forEach(function (it, i) {
          if (it.key === key) idx = i;
        });
        openShopLightbox(idx, btn);
      });
    });

    shopLightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeShopLightbox();
      });
    });

    if (shopPrev) {
      shopPrev.addEventListener("click", function () {
        showShop(shopIndex - 1);
      });
    }
    if (shopNext) {
      shopNext.addEventListener("click", function () {
        showShop(shopIndex + 1);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (shopLightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeShopLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showShop(shopIndex - 1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showShop(shopIndex + 1);
        return;
      }
      if (e.key === "Tab" && shopDialog) {
        var focusables = shopDialog.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === shopDialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 히어로 슬라이드쇼 (3초 자동 크로스페이드 0.85s · 점 인디케이터 · 호버/포커스 일시정지) ----------
     prefers-reduced-motion: reduce 환경에서는 자동 전환을 끄고 점으로만 수동 전환합니다. */
  var heroSlidesEl = document.querySelector("[data-hero-slides]");
  var heroVisual = heroSlidesEl ? heroSlidesEl.closest(".hero-visual") : null;

  if (heroSlidesEl && heroVisual) {
    var heroSlides = Array.prototype.slice.call(heroSlidesEl.querySelectorAll(".hero-slide"));
    var heroDots = Array.prototype.slice.call(heroVisual.querySelectorAll(".hero-dot"));
    var heroInterval = parseInt(heroSlidesEl.getAttribute("data-interval"), 10) || 3000;
    var heroIndex = 0;
    var heroTimer = null;
    var heroHovered = false;
    var heroFocused = false;
    var reduceMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    function showHeroSlide(index) {
      var total = heroSlides.length;
      if (!total) return;
      heroIndex = ((index % total) + total) % total;
      heroSlides.forEach(function (slide, i) {
        var on = i === heroIndex;
        slide.classList.toggle("is-active", on);
        if (on) slide.removeAttribute("aria-hidden");
        else slide.setAttribute("aria-hidden", "true");
      });
      heroDots.forEach(function (dot, i) {
        if (i === heroIndex) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      heroVisual.setAttribute("data-active", String(heroIndex));
    }

    function stopHeroTimer() {
      if (heroTimer !== null) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    }

    function heroAutoAllowed() {
      if (reduceMotion && reduceMotion.matches) return false;
      if (heroHovered || heroFocused) return false;
      if (document.hidden) return false;
      return heroSlides.length > 1;
    }

    function startHeroTimer() {
      stopHeroTimer();
      if (!heroAutoAllowed()) return;
      heroTimer = window.setInterval(function () {
        showHeroSlide(heroIndex + 1);
      }, heroInterval);
    }

    heroDots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        showHeroSlide(i);
        startHeroTimer(); /* 점을 탭하면 타이머 리셋 */
      });
    });

    heroVisual.addEventListener("mouseenter", function () {
      heroHovered = true;
      stopHeroTimer();
    });
    heroVisual.addEventListener("mouseleave", function () {
      heroHovered = false;
      startHeroTimer();
    });
    heroVisual.addEventListener("focusin", function () {
      heroFocused = true;
      stopHeroTimer();
    });
    heroVisual.addEventListener("focusout", function (e) {
      if (e.relatedTarget && heroVisual.contains(e.relatedTarget)) return;
      heroFocused = false;
      startHeroTimer();
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopHeroTimer();
      else startHeroTimer();
    });

    if (reduceMotion) {
      if (typeof reduceMotion.addEventListener === "function") {
        reduceMotion.addEventListener("change", startHeroTimer);
      } else if (typeof reduceMotion.addListener === "function") {
        reduceMotion.addListener(startHeroTimer);
      }
    }

    showHeroSlide(0);
    startHeroTimer();
  }

  /* ---------- OUR SPACE 슬라이드 (PC 3장씩 · 모바일 1장씩 · 좌우 화살표) ----------
     가로 스크롤 + scroll-snap 으로 동작하고, 화살표는 한 화면(clientWidth)씩 부드럽게 움직입니다. */
  var spaceTrack = document.getElementById("space-track");
  var spacePrev = document.getElementById("space-prev");
  var spaceNext = document.getElementById("space-next");

  function updateSpaceArrows() {
    if (!spaceTrack || !spacePrev || !spaceNext) return;
    var maxLeft = spaceTrack.scrollWidth - spaceTrack.clientWidth;
    var atStart = spaceTrack.scrollLeft <= 4;
    var atEnd = spaceTrack.scrollLeft >= maxLeft - 4;
    spacePrev.disabled = atStart;
    spaceNext.disabled = atEnd;
    /* 스크롤이 필요 없을 만큼 사진이 다 보이면 화살표 숨김 */
    var nav = spaceTrack.parentElement ? spaceTrack.parentElement.querySelector(".space-nav") : null;
    if (nav) nav.style.visibility = maxLeft <= 4 ? "hidden" : "visible";
  }

  function scrollSpace(dir) {
    if (!spaceTrack) return;
    spaceTrack.scrollBy({ left: dir * spaceTrack.clientWidth, behavior: "smooth" });
  }

  if (spaceTrack) {
    if (spacePrev) spacePrev.addEventListener("click", function () { scrollSpace(-1); });
    if (spaceNext) spaceNext.addEventListener("click", function () { scrollSpace(1); });
    spaceTrack.addEventListener("scroll", function () {
      window.clearTimeout(spaceTrack._scrollT);
      spaceTrack._scrollT = window.setTimeout(updateSpaceArrows, 80);
    });
    window.addEventListener("resize", updateSpaceArrows);
    updateSpaceArrows();
  }

  /* ---------- 유튜브 16:9 팝업 재생 모달 ----------
     썸네일 클릭 시 #videoModal(16:9)에서 youtube-nocookie iframe 재생.
     닫기(× · 배경 클릭 · ESC) 시 iframe 을 즉시 비워 소리를 정지합니다. */
  var videoModal = document.getElementById("videoModal");
  var videoFrame = document.getElementById("video-modal-frame");
  var videoTitleEl = document.getElementById("video-modal-title");
  var videoDialog = videoModal ? videoModal.querySelector(".video-modal-dialog") : null;
  var videoTrigger = null;

  function openVideoModal(id, title, trigger) {
    if (!videoModal || !videoFrame || !id) return;
    videoTrigger = trigger || document.activeElement;
    var label = title || "유튜브 영상";
    if (videoTitleEl) videoTitleEl.textContent = label;

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = label;
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    videoFrame.innerHTML = "";
    videoFrame.appendChild(iframe);

    videoModal.hidden = false;
    document.body.classList.add("modal-open");
    if (videoDialog) videoDialog.focus();
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    if (videoFrame) videoFrame.innerHTML = ""; /* iframe 을 비워 소리를 즉시 멈춤 */
    document.body.classList.remove("modal-open");
    if (videoTrigger && typeof videoTrigger.focus === "function") videoTrigger.focus();
  }

  if (videoModal) {
    document.querySelectorAll("[data-video-embed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-video-embed");
        var title = btn.getAttribute("data-video-title") || (btn.getAttribute("aria-label") || "").replace(/^영상 재생:\s*/, "");
        openVideoModal(id, title, btn);
      });
    });

    videoModal.querySelectorAll("[data-video-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeVideoModal();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (videoModal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeVideoModal();
        return;
      }
      if (e.key === "Tab" && videoDialog) {
        var focusables = videoDialog.querySelectorAll('a[href], button:not([disabled]), iframe');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === videoDialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 관리 기록 9:16 세로형 영상 모달 (무음 재생 · 자동 재생 없음) ----------
     카드 클릭 시 #recordModal 을 열고 <video controls muted playsinline autoplay> 로 재생.
     닫기(× · 배경 클릭 · ESC) 시 일시정지 + src 초기화. */
  var recordModal = document.getElementById("recordModal");
  var recordVideo = document.getElementById("record-modal-video");
  var recordTitleEl = document.getElementById("record-modal-title");
  var recordDescEl = document.getElementById("record-modal-desc");
  var recordDialog = recordModal ? recordModal.querySelector(".record-modal-dialog") : null;
  var recordTrigger = null;

  function openRecordModal(btn) {
    if (!recordModal || !recordVideo || !btn) return;
    var src = btn.getAttribute("data-record-src");
    if (!src) return;
    recordTrigger = btn;
    if (recordTitleEl) recordTitleEl.textContent = btn.getAttribute("data-record-title") || "관리 기록";
    if (recordDescEl) recordDescEl.textContent = btn.getAttribute("data-record-desc") || "";

    recordVideo.pause();
    recordVideo.setAttribute("poster", btn.getAttribute("data-record-poster") || "");
    recordVideo.src = src;
    recordVideo.muted = true;

    recordModal.hidden = false;
    document.body.classList.add("modal-open");
    if (recordDialog) recordDialog.focus();

    var playPromise = recordVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () { /* 브라우저가 막으면 컨트롤 재생 버튼으로 재생 */ });
    }
  }

  function closeRecordModal() {
    if (!recordModal || recordModal.hidden) return;
    if (recordVideo) {
      recordVideo.pause();
      recordVideo.removeAttribute("src");
      recordVideo.removeAttribute("poster");
      recordVideo.load();
    }
    recordModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (recordTrigger && typeof recordTrigger.focus === "function") recordTrigger.focus();
  }

  if (recordModal) {
    document.querySelectorAll("[data-record-src]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openRecordModal(btn);
      });
    });

    recordModal.querySelectorAll("[data-record-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeRecordModal();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (recordModal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeRecordModal();
        return;
      }
      if (e.key === "Tab" && recordDialog) {
        var focusables = recordDialog.querySelectorAll('a[href], button:not([disabled]), video[controls]');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === recordDialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- 이미지 로드 실패 시(오프라인 미리보기 등) 조용히 숨김 ---------- */
  document.querySelectorAll("img[data-fallback-hide]").forEach(function (img) {
    img.addEventListener("error", function () {
      img.style.visibility = "hidden";
    });
    if (img.complete && img.naturalWidth === 0) {
      img.style.visibility = "hidden";
    }
  });
})();
