/* 레푸스 원주점 — 메뉴 패널 · FAQ 아코디언 · OUR SPACE 슬라이드 · 4탭 메뉴 상세 모달 · 요양원 출장 상세 팝업 · 유튜브 16:9 · 9:16 클립 재생 모달 */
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

  /* ---------- 글자 크게 2단계 토글 (기본 1배 ↔ 3배 크게) ---------- */
  var textScaleBtn = document.getElementById("text-scale-btn");
  var textScaleLabel = document.getElementById("text-scale-label");
  var TEXT_SCALE_KEY = "refuss_text_scale";
  var TEXT_SCALE_ORDER = ["", "xl"];
  var TEXT_SCALE_META = {
    "": { label: "글자 크게", aria: "글자 크기를 3배 크게 바꿉니다. 현재 기본 크기" },
    lg: { label: "기본 크기", aria: "글자 크기를 기본 크기로 되돌립니다. 현재 큰 글씨" },
    xl: { label: "기본 크기", aria: "글자 크기를 기본 크기로 되돌립니다. 현재 3배 크기" }
  };
  var TEXT_SCALE_TOAST = {
    "": "글자 크기를 기본 크기로 되돌렸습니다",
    lg: "글자 크기를 3배 크게 바꿨습니다",
    xl: "글자 크기를 3배 크게 바꿨습니다"
  };

  function getTextScale() {
    var v = document.documentElement.getAttribute("data-text-scale");
    return v === "lg" || v === "xl" ? v : "";
  }

  function paintTextScaleBtn(value) {
    if (!textScaleBtn) return;
    var meta = TEXT_SCALE_META[value] || TEXT_SCALE_META[""];
    if (textScaleLabel) textScaleLabel.textContent = meta.label;
    textScaleBtn.setAttribute("aria-label", meta.aria);
    textScaleBtn.setAttribute("data-scale-state", value || "default");
  }

  function applyTextScale(value, announce) {
    var next = value === "lg" || value === "xl" ? value : "";
    if (next) {
      document.documentElement.setAttribute("data-text-scale", next);
    } else {
      document.documentElement.removeAttribute("data-text-scale");
    }
    try {
      if (next) window.localStorage.setItem(TEXT_SCALE_KEY, next);
      else window.localStorage.removeItem(TEXT_SCALE_KEY);
    } catch (e) { /* 저장이 막힌 환경에서도 토글 자체는 동작하게 */ }
    paintTextScaleBtn(next);
    if (announce) showToast(TEXT_SCALE_TOAST[next]);
  }

  if (textScaleBtn) {
    paintTextScaleBtn(getTextScale());
    textScaleBtn.addEventListener("click", function () {
      var cur = getTextScale();
      var idx = TEXT_SCALE_ORDER.indexOf(cur);
      var next = TEXT_SCALE_ORDER[(idx + 1) % TEXT_SCALE_ORDER.length];
      applyTextScale(next, true);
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

  /* ---------- 메뉴 상세 모달 (4탭: 관리·비용 / 전후 사진 / 관리 영상 / 관리 후기) ----------
     실제 사례 사진: assets/cases/{ingrown|scaling|callus|insole}-{01..}.jpg (count 장)
     count가 0인 카테고리는 자리표시 카드(ba-compare)를 보여줍니다.
     영상·후기는 실제로 보유한 원주점 자료만 연결합니다. (추측 링크·창작 후기 없음) */
  var PHOTO_MENUS = {
    ingrown: {
      title: "내성발톱",
      desc: "발톱이 말린 정도와 눌리는 부위를 확인한 뒤, 관리 비용과 영상, 전·후 사진, 후기를 아래로 내려 확인해 보세요.",
      file: "ba-ingrown",
      count: 8,
      price: {
        title: "내성발톱 관리",
        unit: "발톱 1개 기준 · 기본 발톱 정리 포함",
        sub: "발톱이 살을 파고들어요",
        /* 내성발톱 모달 전용 카드형 가격표: 실제 부착 사진 + 이름 + 가격 + 작은 설명 */
        braces: [
          {
            src: "assets/braces/podofix.jpg",
            name: "포도픽스",
            price: "80,000원",
            desc: "발톱 표면에 패드를 붙이고 와이어로 부드럽게 당겨 주는 부착형 관리. 얇은 발톱이나 가볍게 말린 초기·유지 단계에 적합해요."
          },
          {
            src: "assets/braces/podostripe.jpg",
            name: "스트립",
            price: "90,000원",
            desc: "반창고처럼 얇고 티가 거의 안 나는 탄성 밴드형 관리. 발톱 모양에 유연하게 붙어 민감하거나 말린 발톱도 편안하게 관리해요."
          },
          {
            src: "assets/braces/combiped.jpg",
            name: "콤비패드",
            price: "100,000원",
            desc: "한쪽은 와이어로 걸고 반대쪽은 패드로 붙이는 결합형 관리. 한쪽만 유독 말린 발톱이나 조금 더 강한 지지력이 필요할 때 알맞아요."
          },
          {
            src: "assets/braces/3to.jpg",
            name: "3TO",
            price: "최초 160,000원",
            subprice: "재관리 90,000원|(새 제품 사용 시 160,000원)",
            desc: "접착제 없이 양쪽 발톱 끝에 와이어를 걸어 당겨 주는 가장 강한 지지력의 맞춤 관리. 심하게 말리거나 두꺼운 발톱에 주로 안내해요."
          }
        ],
        noteStrong: "보통 3~4주 간격으로 관리합니다. 발 상태에 따라 더 빨라지거나 늦어질 수 있어요.",
        note: "관리 제품은 고객님 발톱 상태에 맞춰 안내해 드립니다. 발톱의 말림 정도와 눌리는 부위를 확인한 후 적합한 관리 방법을 안내합니다. 관리 방법에 따라 비용과 재방문 주기가 달라질 수 있습니다."
      }
    },
    scaling: {
      title: "발톱 스케일링",
      desc: "두꺼워지거나 표면이 고르지 않은 발톱을 정리한 뒤의 모습을 전·후 사진과 영상으로 확인해 보세요.",
      file: "ba-scaling",
      count: 6,
      price: {
        title: "발톱 스케일링",
        unit: "발톱 1개 기준",
        sub: "발톱이 두꺼워서 깎기 어려워요",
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
        sub: "뒤꿈치와 발바닥이 거칠어요",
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
        sub: "오래 걷거나 서 있으면 발이 불편해요",
        rows: [
          ["맞춤 인솔 1세트", "260,000원"]
        ],
        note: "발 모양과 체중이 실리는 부위를 확인하고 개인의 발을 본떠 수작업으로 제작합니다. 가격에는 발 측정 및 상담이 포함됩니다."
      }
    }
  };

  /* 실제 보유 원주점 영상만 연결
     - 세로형 클립: assets/records/case-01.mp4(변형된 엄지발톱 · 총 8회 → 발톱 스케일링),
                    assets/records/case-02.mp4(관리 1회차 와이어 장치 · 총 7회 → 내성발톱)
     - 유튜브: YdAK-aTxZfA(두꺼운 발톱 스케일링), x5QsRCDQsYM(발바닥 각질) — oEmbed 제목으로 확인 */
  var MENU_VIDEOS = {
    "ingrown": [
      {
        "type": "clip",
        "title": "파고드는 내성발톱",
        "src": "assets/records/case-02.mp4",
        "poster": "assets/records/case-02-poster.jpg",
        "cover": "assets/records/case-02-before.jpg",
        "ask": "7회 관리 후, 어떻게 달라졌을까요?",
        "recordTitle": "파고드는 내성발톱 · 7회 관리",
        "recordDesc": "총 7회 관리 과정",
        "time": "7회 관리"
      }
    ],
    "scaling": [
      {
        "type": "clip",
        "title": "변형된 엄지발톱",
        "src": "assets/records/case-01.mp4",
        "poster": "assets/records/case-01-poster.jpg",
        "cover": "assets/records/case-01-before.jpg",
        "ask": "8회 관리 후, 어떻게 달라졌을까요?",
        "recordTitle": "변형된 엄지발톱 · 8회 관리",
        "recordDesc": "총 8회 관리 과정",
        "time": "8회 관리"
      },
      {
        "type": "youtube",
        "title": "두꺼워진 발톱 스케일링, 원주점 관리 현장",
        "id": "YdAK-aTxZfA",
        "thumb": "assets/media/yt-scaling.jpg",
        "thumbAlt": "두꺼워진 발톱 스케일링 관리 전과 관리 후"
      }
    ],
    "callus": [
      {
        "type": "youtube",
        "title": "쩍쩍 갈라진 발바닥 각질, 원주점 관리 현장",
        "id": "x5QsRCDQsYM",
        "thumb": "assets/media/yt-callus.jpg",
        "thumbAlt": "갈라진 발바닥 각질 관리 전과 관리 후"
      },
      {
        "type": "youtube",
        "title": "거칠어진 뒤꿈치 각질, 원주점 관리 현장",
        "id": "HZ6WPQDCLv4",
        "thumb": "assets/media/yt-heel.jpg",
        "thumbAlt": "거칠어진 뒤꿈치 각질 관리 전과 관리 후"
      }
    ],
    "insole": []
  };

  /* 실제 원주점 블로그 글 (제목은 기존 사이트 표기 그대로) */
  var MENU_REVIEWS = {
    ingrown: [
      {
        href: "https://m.blog.naver.com/refuss-wonju/224502976350",
        thumb: "assets/media/blog-02.jpg",
        title: "원주 내성발톱 관리 후기, 말려 있던 발톱의 변화 과정",
        alt: "안으로 말린 내성발톱 관리 후기 네이버 블로그 썸네일"
      }
    ],
    scaling: [
      {
        href: "https://m.blog.naver.com/refuss-wonju/224518675252",
        thumb: "assets/media/blog-01.jpg",
        title: "원주 문제성 발톱, 꾸준히 관리하면 어떤 변화가 있을까요?",
        alt: "꾸준한 발톱 관리 과정 안내 네이버 블로그 썸네일"
      }
    ],
    callus: [
      {
        href: "https://m.blog.naver.com/refuss-wonju/224536542152",
        thumb: "assets/quick/quick-03.png",
        title: "원주 발각질 관리, 크림을 발라도 뒤꿈치 각질이 사라지지 않았던 이유",
        alt: "원주 발각질 관리 네이버 블로그 글 썸네일"
      }
    ],
    insole: []
  };

  /* 실제 네이버 플레이스 방문자 리뷰 발췌 (2026-12-31 수집 · 메뉴별 해당 고객 후기만)
     - 원문을 그대로 쓰고, 중간을 줄인 곳은 …로 표시했습니다.
     - 닉네임은 쓰지 않고 "네이버 방문자 · 방문 연월 · 방문 횟수"만 표시합니다.
     - 의료법상 위험한 표현이 없는 후기만 골랐습니다. */
  var VISITOR_REVIEWS = {
    ingrown: [
      {
        text: "왼쪽 엄지 내성발톱 때문에 방문해서 관리받았어요 😊 평소 불편함이 있었는데 발톱 상태를 꼼꼼하게 확인해주시고, 하나하나 세심하게 케어해주셔서 편하게 받을 수 있었습니다! … 내성발톱 때문에 불편하신 분들이라면 꾸준히 관리받아보셔도 좋을 것 같아요 :)",
        date: "2026.08",
        rating: 5,
        visit: "1번째 방문",
        tags: ["친절해요", "상담이 자세해요", "매장이 청결해요"]
      },
      {
        text: "내성발톱 때문에 불편함이 계속 있어서 레푸스 원주점에 발관리 받으러 다녀왔어요! 전체적으로 매장이 깔끔하고 프라이빗하게 관리 받을 수 있는 공간이라 편하게 케어 받을 수 있었던 점이 좋았어요 🙂 … 무엇보다 아프지 않게 관리해주셔서 내성발톱 때문에 걱정했던 부분이 많이 줄었어요 👍",
        date: "2026.04",
        rating: 5,
        visit: "1번째 방문",
        tags: ["관리 효과가 좋아요", "문제성 관리를 잘해줘요", "매장이 청결해요"]
      }
    ],
    scaling: [
      {
        text: "… 꼼꼼하고 친절하게 관리해주셔서 좋았어요. 과정도 자세히 설명해주시고 편안하게 받을 수 있었어요! 꾸준히 관리받아보려고요 😊",
        date: "2026.09",
        rating: 5,
        visit: "1번째 방문",
        tags: ["친절해요", "상담이 자세해요", "손이 빨라요"]
      },
      {
        text: "문제성발톱 스케일링 받았는데 꼼꼼하게 잘 해주셨어요! 주기적으로 받아볼 생각입니다!",
        date: "2026.05",
        rating: 5,
        visit: "3번째 방문",
        tags: ["친절해요", "문제성 관리를 잘해줘요"]
      },
      {
        text: "친절하시고 관리법을 세심하게 알려주셔서 좋았어요! 스케일링도 전혀 안 아프고 깔끔하게 정리되서 좋았습니다💖",
        date: "2025.11",
        rating: null,
        visit: "1번째 방문",
        tags: ["친절해요", "상담이 자세해요", "관리법을 잘 알려줘요"]
      }
    ],
    callus: [
      {
        text: "발이 건조해서 종종 방문하는데 꼼꼼히 관리해 주셔서 좋아요. 관리 후에 확실히 좋은 상태가 오래 유지되어서 좋아요.",
        date: "2026.11",
        rating: 5,
        visit: "3번째 방문",
        tags: ["관리 효과가 좋아요", "맞춤 케어를 잘해줘요", "손발 케어를 잘해줘요"]
      },
      {
        text: "발 스캔하고 상태 체크 해서 꼼꼼하고 친절하게 상담해주시고 주의사항도 알려주시면서 발 굳은살이 깔끔하게 없어졌어요 굳은살 심한분들 오시면 신세계를 경험하게 될거 같아요 👍",
        date: "2026.10",
        rating: 5,
        visit: "1번째 방문",
        tags: ["친절해요", "상담이 자세해요", "매장이 청결해요"]
      },
      {
        text: "발각질 관리 받으러 방문했는데 관리 전 설명도 꼼꼼하게 해주시고 담당 선생님도 정말 친절하셔서 편하게 받고 왔어요👣 매장 분위기도 조용하고 깔끔해서 관리 받는 동안 힐링되는 느낌이었습니당ㅎㅎ … 관리 끝나고 발 만져봤는데 진짜 애기발 된 느낌이라 너무 만족했어요!!",
        date: "2026.05",
        rating: 5,
        visit: "1번째 방문",
        tags: ["상담이 자세해요", "친절해요", "매장이 청결해요"]
      },
      {
        text: "엄지발가락 옆이랑 발바닥 앞쪽에 굳은살이 너무 두껍게 생겨서 걸을 때마다 불편했는데 이번에 관리받고 정말 만족했어요ㅠㅠ 이제 신발 벗는 식당갈수있어요!! … 뭐때문에 생기고 안생기려면 어떻게해야되는지까지 꼼꼼하게 상담해주셔서 너무 감사했어요~~다음에 또 예약하고 갈거에여!!!",
        date: "2026.06",
        rating: 5,
        visit: "1번째 방문",
        tags: ["관리 효과가 좋아요", "상담이 자세해요", "문제성 관리를 잘해줘요"]
      }
    ],
    insole: [
      {
        text: "레푸스로 맞춤깔창하러왔는데 선생님이 친절하시고 궁금한거 질문하는것도 답변도 잘해주시고 무엇보다 매장도 깔끔해요! 다음번엔 발각질 받으러와야겠어요!!!😊",
        date: "2026.06",
        rating: 5,
        visit: "1번째 방문",
        tags: ["친절해요", "매장이 청결해요"]
      },
      {
        text: "불편한게 없으니 너무 좋아요~ 맞춤깔창도 하고다니니 너무 편하고 좋아요!!",
        date: "2024.01",
        rating: null,
        visit: "2번째 방문",
        tags: ["친절해요", "상담이 자세해요"]
      }
    ]
  };

  var WONJU_LINKS = {
    review: "https://m.place.naver.com/nailshop/1178461799/review/visitor",
    place: "https://m.place.naver.com/nailshop/1178461799",
    photo: "https://m.place.naver.com/nailshop/1178461799/photo",
    blog: "https://blog.naver.com/refuss-wonju",
    youtube: "https://www.youtube.com/@refusswonju1585",
    kakao: "http://pf.kakao.com/_Qenwxj/chat",
    tel: "tel:01065983511",
    sms: "sms:01065983511",
    /* 네이버 톡톡: 원주점 톡톡 주소를 확인하면 이 값만 채우면 모든 톡톡 버튼이 바로 링크로 전환됩니다. 빈 값이면 "연결 준비 중" 안내만 표시 */
    talktalk: ""
  };

  /* ---------- 네이버 톡톡 버튼: 주소가 있으면 링크로 전환, 없으면 준비 중 안내 ---------- */
  var TALKTALK_PENDING_MSG = "네이버 톡톡 연결 준비 중입니다. 카카오톡·전화·문자로 문의해 주세요.";
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var toastHideTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastHideTimer);
    /* 숨김 상태에서 다시 표시할 때 전환 효과가 살아나도록 한 프레임 넘김 */
    void toastEl.offsetWidth;
    toastEl.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-show");
      toastHideTimer = window.setTimeout(function () {
        toastEl.hidden = true;
      }, 220);
    }, 2800);
  }

  if (WONJU_LINKS.talktalk) {
    document.querySelectorAll("[data-talktalk]").forEach(function (btn) {
      var link = document.createElement("a");
      link.className = btn.className;
      link.href = WONJU_LINKS.talktalk;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "네이버 톡톡 상담");
      link.innerHTML = btn.innerHTML;
      /* 모바일 드로어 안의 톡톡 버튼을 누르면 메뉴를 닫음(기존 링크와 동일 동작) */
      if (btn.closest && btn.closest("#site-menu")) {
        link.addEventListener("click", function () {
          setMenu(false);
        });
      }
      btn.parentNode.replaceChild(link, btn);
    });
  } else {
    document.querySelectorAll("[data-talktalk-pending]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showToast(TALKTALK_PENDING_MSG);
      });
    });
  }

  var photoModal = document.getElementById("photo-modal");
  var photoDialog = photoModal ? photoModal.querySelector(".photo-modal-dialog") : null;
  var photoScroll = document.getElementById("photo-modal-scroll");
  var photoEyebrow = photoModal ? document.getElementById("photo-modal-eyebrow") : null;
  var photoTitle = photoModal ? document.getElementById("photo-modal-title") : null;
  var photoDesc = photoModal ? document.getElementById("photo-modal-desc") : null;
  var photoTrigger = null;

  /* 4개 섹션을 탭 숨김 없이 세로로 연속 스크롤: 상단 바로가기 바는 해당 섹션으로 부드럽게 이동,
     스크롤 위치에 따라 현재 보고 있는 섹션을 바로가기 바에 강조 표시합니다. */
  var menuTabs = photoModal ? Array.prototype.slice.call(photoModal.querySelectorAll("[data-menu-jump]")) : [];
  var menuPanels = {
    cost: document.getElementById("menu-panel-cost"),
    photo: document.getElementById("menu-panel-photo"),
    video: document.getElementById("menu-panel-video"),
    review: document.getElementById("menu-panel-review")
  };
  var menuOrder = ["cost", "photo", "video", "review"];
  var menuActive = "cost";
  var menuSpyTimer = null;

  var modalCostSub = document.getElementById("modal-cost-sub");
  var modalPrice = document.getElementById("modal-price");
  var modalPriceTitle = document.getElementById("modal-price-title");
  var modalPriceUnit = document.getElementById("modal-price-unit");
  var modalPriceRows = document.getElementById("modal-price-rows");
  var modalPriceNote = document.getElementById("modal-price-note");
  var modalPriceExtra = document.getElementById("modal-price-extra");
  var modalVideos = document.getElementById("modal-videos");
  var modalReviews = document.getElementById("modal-reviews");

  function setMenuActive(name) {
    menuActive = name;
    menuTabs.forEach(function (tab) {
      var on = tab.getAttribute("data-menu-jump") === name;
      tab.classList.toggle("is-active", on);
      if (on) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });
  }

  function menuJumpOffset() {
    var jump = photoModal ? photoModal.querySelector(".menu-jump") : null;
    return (jump ? jump.offsetHeight : 0) + 6;
  }

  function jumpToMenuSection(name, smooth) {
    var panel = menuPanels[name];
    if (!panel || !photoScroll) return;
    var top = panel.getBoundingClientRect().top - photoScroll.getBoundingClientRect().top + photoScroll.scrollTop - menuJumpOffset();
    setMenuActive(name);
    photoScroll.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
  }

  function updateMenuSpy() {
    if (!photoScroll || !menuTabs.length) return;
    var line = menuJumpOffset() + 18;
    var scrollRect = photoScroll.getBoundingClientRect();
    var cur = menuOrder[0];
    menuOrder.forEach(function (k) {
      var p = menuPanels[k];
      if (!p) return;
      if (p.getBoundingClientRect().top - scrollRect.top <= line) cur = k;
    });
    /* 맨 아래까지 내리면 마지막 섹션(관리 후기)을 현재 섹션으로 */
    if (photoScroll.scrollTop + photoScroll.clientHeight >= photoScroll.scrollHeight - 4) {
      cur = menuOrder[menuOrder.length - 1];
    }
    if (cur !== menuActive) setMenuActive(cur);
  }

  menuTabs.forEach(function (tab) {
    tab.addEventListener("click", function (e) {
      e.preventDefault();
      jumpToMenuSection(tab.getAttribute("data-menu-jump"), true);
    });
  });

  if (photoScroll) {
    photoScroll.addEventListener("scroll", function () {
      window.clearTimeout(menuSpyTimer);
      menuSpyTimer = window.setTimeout(updateMenuSpy, 70);
    }, { passive: true });
  }

  /* 탭 1: 선택한 메뉴의 가격표 (기존 관리 프로그램·가격 문구 그대로) */
  function renderModalPrice(menu) {
    if (!modalPrice) return;
    var price = menu.price;
    if (!price) {
      modalPrice.hidden = true;
      return;
    }
    modalPrice.hidden = false;
    if (modalCostSub) {
      modalCostSub.textContent = price.sub || "";
      modalCostSub.hidden = !price.sub;
    }
    if (modalPriceTitle) modalPriceTitle.textContent = price.title;
    if (modalPriceUnit) modalPriceUnit.textContent = price.unit || "";
    if (modalPriceUnit) modalPriceUnit.hidden = !price.unit;
    /* 내성발톱만 카드형 가격표(braces). 나머지 메뉴는 기존 행형 가격표 그대로 */
    var isBraces = !!(price.braces && price.braces.length);
    modalPrice.classList.toggle("is-braces", isBraces);
    if (modalPriceRows) {
      modalPriceRows.innerHTML = "";
      if (isBraces) {
        modalPriceRows.className = "price-rows brace-cards";
        price.braces.forEach(function (brace) {
          var li = document.createElement("li");
          li.className = "brace-card";

          var thumb = document.createElement("button");
          thumb.type = "button";
          thumb.className = "brace-thumb";
          thumb.setAttribute("aria-label", brace.name + " 부착 사진 크게 보기");
          var thumbImg = document.createElement("img");
          thumbImg.src = brace.src;
          thumbImg.alt = "";
          thumbImg.width = 360;
          thumbImg.height = 360;
          thumbImg.loading = "lazy";
          thumbImg.decoding = "async";
          thumb.appendChild(thumbImg);
          thumb.addEventListener("click", function () {
            openBraceLightbox(brace, thumb);
          });

          var body = document.createElement("div");
          body.className = "brace-body";

          var head = document.createElement("div");
          head.className = "brace-head";
          var name = document.createElement("span");
          name.className = "brace-name";
          name.textContent = brace.name;
          var pricing = document.createElement("span");
          pricing.className = "brace-pricing";
          var val = document.createElement("span");
          val.className = "brace-price";
          val.textContent = brace.price;
          pricing.appendChild(val);
          if (brace.subprice) {
            var sub = document.createElement("span");
            sub.className = "brace-subprice";
            /* "|" 로 나뉜 구간은 각각 한 덩어리로 두고, 자리가 좁을 때만 그 사이에서 줄을 바꿉니다. */
            String(brace.subprice).split("|").forEach(function (part, idx) {
              if (idx > 0) sub.appendChild(document.createTextNode(" "));
              var partEl = document.createElement("span");
              partEl.textContent = part;
              sub.appendChild(partEl);
            });
            pricing.appendChild(sub);
          }
          head.appendChild(name);
          head.appendChild(pricing);
          body.appendChild(head);

          var desc = document.createElement("p");
          desc.className = "brace-desc";
          desc.textContent = brace.desc;
          body.appendChild(desc);

          li.appendChild(thumb);
          li.appendChild(body);
          modalPriceRows.appendChild(li);
        });
      } else {
        modalPriceRows.className = "price-rows";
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
    }
    if (modalPriceNote) {
      if (isBraces) {
        modalPriceNote.className = "price-note brace-note";
        modalPriceNote.innerHTML = "";
        if (price.noteStrong) {
          var noteStrong = document.createElement("strong");
          noteStrong.textContent = price.noteStrong;
          modalPriceNote.appendChild(noteStrong);
        }
        if (price.note) {
          var noteText = document.createElement("span");
          noteText.textContent = price.note;
          modalPriceNote.appendChild(noteText);
        }
        modalPriceNote.hidden = !(price.note || price.noteStrong);
      } else {
        modalPriceNote.className = "price-note";
        modalPriceNote.textContent = price.note || "";
        modalPriceNote.hidden = !price.note;
      }
    }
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

  /* 섹션 3: 관리 영상 — 세로형 클립(case-01/02.mp4)은 #recordModal 재생,
     유튜브 영상은 실제 썸네일과 함께 youtu.be 새 창으로 바로 연결합니다. */
  function renderMenuVideos(key) {
    if (!modalVideos) return;
    modalVideos.innerHTML = "";
    var items = MENU_VIDEOS[key] || [];
    /* 영상이 있는 항목은 영상 → 사진, 없는 항목은 사진 → 영상 안내 순서 */
    var first = items.length ? "video" : "photo", second = items.length ? "photo" : "video";
    menuOrder = ["cost", first, second, "review"];
    menuPanels[second].before(menuPanels[first]);
    var tabOf = function (n) { return photoModal.querySelector('[data-menu-jump="' + n + '"]'); };
    tabOf(second).before(tabOf(first));
    modalVideos.classList.toggle("has-two", items.filter(function (v) { return v.type === "clip"; }).length > 1);
    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "mv-empty";
      var et = document.createElement("strong");
      et.textContent = "관리 영상은 유튜브에서 보실 수 있어요.";
      var ep = document.createElement("p");
      ep.textContent = "레푸스 원주점 공식 YouTube 채널에서 다양한 발 관리 과정을 확인해 보세요.";
      var yt = document.createElement("a");
      yt.className = "mv-empty-yt";
      yt.href = WONJU_LINKS.youtube;
      yt.target = "_blank";
      yt.rel = "noopener";
      yt.innerHTML = "<span class=\"mv-cta-icon\" aria-hidden=\"true\">▶</span> 원주점 공식 YouTube 채널 바로가기 <span class=\"mv-cta-ext\" aria-hidden=\"true\">↗</span>";
      var links = document.createElement("div");
      links.className = "mv-empty-links";
      [
        ["블로그 보기", WONJU_LINKS.blog],
        ["네이버 플레이스 보기", WONJU_LINKS.place]
      ].forEach(function (pair) {
        var a = document.createElement("a");
        a.href = pair[1];
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = pair[0] + " <span aria-hidden=\"true\">↗</span>";
        links.appendChild(a);
      });
      empty.appendChild(et);
      empty.appendChild(ep);
      empty.appendChild(yt);
      empty.appendChild(links);
      modalVideos.appendChild(empty);
      return;
    }

    items.forEach(function (item) {
      var isClip = item.type === "clip";
      var card;
      if (isClip) {
        card = document.createElement("button");
        card.type = "button";
      } else {
        /* 유튜브 카드: 새 창으로 YouTube 바로 열기 */
        card = document.createElement("a");
        card.href = "https://youtu.be/" + item.id;
        card.target = "_blank";
        card.rel = "noopener";
      }
      card.className = "mv-card " + (isClip ? "is-clip" : "is-youtube");

      var thumb = document.createElement("span");
      thumb.className = "mv-thumb";
      var img = document.createElement("img");
      img.src = isClip ? item.cover : item.thumb;
      img.alt = isClip ? item.title : (item.thumbAlt || item.title);
      img.loading = "lazy";
      img.decoding = "async";
      thumb.appendChild(img);
      var chip = document.createElement("span");
      chip.className = "mv-chip";
      chip.textContent = isClip ? "관리 전" : "유튜브";
      thumb.appendChild(chip);
      var play = document.createElement("span");
      play.className = "mv-play";
      play.setAttribute("aria-hidden", "true");
      play.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M8 5.2v13.6a.8.8 0 0 0 1.220.68l11-6.800a.8.8 0 0 0 0-1.360l-11-6.800A.8.8 0 0 0 8 5.200z\"/></svg><span>영상 보기</span>";
      thumb.appendChild(play);

      var body = document.createElement("span");
      body.className = "mv-body";
      var title = document.createElement("span");
      title.className = "mv-title";
      title.textContent = item.title;
      var cta = document.createElement("span");
      cta.className = "mv-cta";
      cta.innerHTML = "<span class=\"mv-cta-icon\" aria-hidden=\"true\">▶</span> YouTube에서 보기 <span class=\"mv-cta-ext\" aria-hidden=\"true\">↗</span>";

      if (isClip) {
        var ask = document.createElement("span");
        ask.className = "mv-ask";
        ask.textContent = item.ask;
        body.appendChild(ask);
        var sub = document.createElement("span");
        sub.className = "mv-sub";
        var subName = document.createElement("span");
        subName.textContent = item.title;
        var subTime = document.createElement("span");
        subTime.textContent = item.time;
        sub.appendChild(subName);
        sub.appendChild(subTime);
        body.appendChild(sub);
      } else {
        body.appendChild(title);
      }
      if (!isClip) body.appendChild(cta);
      card.appendChild(thumb);
      card.appendChild(body);

      if (isClip) {
        card.setAttribute("data-record-src", item.src);
        card.setAttribute("data-record-poster", item.poster);
        card.setAttribute("data-record-title", item.recordTitle);
        card.setAttribute("data-record-desc", item.recordDesc);
        card.setAttribute("aria-label", item.title + " 영상 재생");
        card.addEventListener("click", function () {
          openRecordModal(card);
        });
      } else {
        card.setAttribute("data-youtube-id", item.id);
        card.setAttribute("aria-label", item.title + " — YouTube에서 보기 (새 창)");
      }
      modalVideos.appendChild(card);
    });
  }

  /* 탭 4: 관리 후기 */
  function renderMenuReviews(key) {
    if (!modalReviews) return;
    modalReviews.innerHTML = "";
    var menu = PHOTO_MENUS[key];
    var blogs = MENU_REVIEWS[key] || [];

    if (blogs.length) {
      var bh = document.createElement("p");
      bh.className = "rv-heading";
      bh.textContent = "관련 블로그 글";
      modalReviews.appendChild(bh);
      blogs.forEach(function (post) {
        var a = document.createElement("a");
        a.className = "rv-blog";
        a.href = post.href;
        a.target = "_blank";
        a.rel = "noopener";
        var th = document.createElement("span");
        th.className = "rv-blog-thumb";
        var im = document.createElement("img");
        im.src = post.thumb;
        im.alt = post.alt || post.title;
        im.loading = "lazy";
        im.decoding = "async";
        th.appendChild(im);
        var bd = document.createElement("span");
        bd.className = "rv-blog-body";
        var tt = document.createElement("span");
        tt.className = "rv-blog-title";
        tt.textContent = post.title;
        var lk = document.createElement("span");
        lk.className = "rv-blog-link";
        lk.innerHTML = "블로그 글 보기 <span aria-hidden=\"true\">↗</span>";
        bd.appendChild(tt);
        bd.appendChild(lk);
        a.appendChild(th);
        a.appendChild(bd);
        modalReviews.appendChild(a);
      });
    }

    var vh = document.createElement("p");
    vh.className = "rv-heading";
    vh.textContent = "실제 고객 방문 후기";
    modalReviews.appendChild(vh);

    var vcap = document.createElement("p");
    vcap.className = "rv-sub";
    vcap.textContent = "네이버 플레이스 방문자 리뷰에서 「" + (menu ? menu.title : "") + "」 후기만 골라 담았습니다.";
    modalReviews.appendChild(vcap);

    var quotes = VISITOR_REVIEWS[key] || [];
    if (quotes.length) {
      var qlist = document.createElement("div");
      qlist.className = "rv-quotes";
      quotes.forEach(function (q) {
        var fig = document.createElement("figure");
        fig.className = "rv-quote";
        var bq = document.createElement("blockquote");
        bq.className = "rv-quote-text";
        var m1 = document.createElement("span");
        m1.className = "rv-quote-mark";
        m1.setAttribute("aria-hidden", "true");
        m1.textContent = "“";
        var m2 = document.createElement("span");
        m2.className = "rv-quote-mark rv-quote-mark-end";
        m2.setAttribute("aria-hidden", "true");
        m2.textContent = "”";
        bq.appendChild(m1);
        bq.appendChild(document.createTextNode(q.text));
        bq.appendChild(m2);
        fig.appendChild(bq);

        var meta = document.createElement("figcaption");
        meta.className = "rv-quote-meta";
        if (q.rating) {
          var st = document.createElement("span");
          st.className = "rv-quote-stars";
          st.setAttribute("aria-label", "별점 " + q.rating + "점");
          var rounded = Math.round(q.rating);
          var starStr = "";
          for (var s = 0; s < 5; s++) starStr += s < rounded ? "★" : "☆";
          st.textContent = starStr;
          meta.appendChild(st);
          var sc = document.createElement("span");
          sc.className = "rv-quote-score";
          sc.textContent = String(q.rating);
          meta.appendChild(sc);
        }
        var who = document.createElement("span");
        who.className = "rv-quote-who";
        who.textContent = "네이버 방문자 · " + q.date + (q.visit ? " · " + q.visit : "");
        meta.appendChild(who);
        fig.appendChild(meta);

        if (q.tags && q.tags.length) {
          var tg = document.createElement("div");
          tg.className = "rv-quote-tags";
          q.tags.forEach(function (t) {
            var chip = document.createElement("span");
            chip.className = "rv-quote-tag";
            chip.textContent = "#" + t;
            tg.appendChild(chip);
          });
          fig.appendChild(tg);
        }
        qlist.appendChild(fig);
      });
      modalReviews.appendChild(qlist);
    }

    var visit = document.createElement("a");
    visit.className = "rv-naver-banner";
    visit.href = WONJU_LINKS.review;
    visit.target = "_blank";
    visit.rel = "noopener";
    visit.setAttribute("aria-label", "네이버 방문자 후기 2,252건 전체 보기 (새 창)");
    var nl = document.createElement("span");
    nl.className = "rv-naver-logo";
    nl.setAttribute("aria-hidden", "true");
    nl.textContent = "N";
    var nb = document.createElement("span");
    nb.className = "rv-naver-body";
    var nbst = document.createElement("strong");
    nbst.textContent = "네이버 방문자 후기 2,252건 전체 보기";
    var nbsm = document.createElement("small");
    nbsm.textContent = "네이버 플레이스에 등록된 실제 방문자 후기입니다.";
    nb.appendChild(nbst);
    nb.appendChild(nbsm);
    var nar = document.createElement("span");
    nar.className = "rv-naver-arrow";
    nar.setAttribute("aria-hidden", "true");
    nar.textContent = "↗";
    visit.appendChild(nl);
    visit.appendChild(nb);
    visit.appendChild(nar);
    modalReviews.appendChild(visit);

    var links = document.createElement("div");
    links.className = "rv-links rv-brand-links";
    [
      {
        cls: "rv-brand-place",
        label: "플레이스",
        sub: "리뷰·위치",
        href: WONJU_LINKS.place,
        icon: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z\"/></svg>"
      },
      {
        cls: "rv-brand-blog",
        label: "블로그",
        sub: "전체 글",
        href: WONJU_LINKS.blog,
        icon: "<span class=\"rv-blog-mark\" aria-hidden=\"true\">B</span>"
      },
      {
        cls: "rv-brand-youtube",
        label: "유튜브",
        sub: "채널 보기",
        href: WONJU_LINKS.youtube,
        icon: "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z\"/></svg>"
      }
    ].forEach(function (item) {
      var a = document.createElement("a");
      a.className = "rv-brand-card " + item.cls;
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML =
        "<span class=\"rv-brand-icon\">" + item.icon + "</span>" +
        "<span class=\"rv-brand-label\">" + item.label + "</span>" +
        "<span class=\"rv-brand-sub\">" + item.sub + " <span aria-hidden=\"true\">↗</span></span>";
      links.appendChild(a);
    });
    modalReviews.appendChild(links);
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

    if (photoEyebrow) photoEyebrow.textContent = "관리 메뉴 상세";
    if (photoTitle) photoTitle.textContent = menu.title;
    if (photoDesc) photoDesc.textContent = menu.desc;
    renderModalPrice(menu);
    renderMenuVideos(key);
    renderMenuReviews(key);
    if (caseGallery) caseGallery.classList.toggle("is-insole", isInsole);
    var insoleAll = document.getElementById("insole-all");
    if (insoleAll) insoleAll.hidden = !isInsole;

    if (isInsole) {
      caseState.key = null;
      caseState.menu = null;
      if (caseGallery) caseGallery.hidden = true;
      if (baCompare) baCompare.hidden = true;
    } else if (menu.count > 0 && caseGallery) {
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
    if (photoScroll) photoScroll.scrollTop = 0;
    setMenuActive("cost");
    if (photoDialog) photoDialog.focus();
  }

  function closePhotoModal() {
    if (!photoModal || photoModal.hidden) return;
    photoModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (photoTrigger && typeof photoTrigger.focus === "function") {
      photoTrigger.focus();
    }
  }

  /* 모달 안에서 보이는 포커스 가능 요소만 (숨긴 탭의 요소는 제외) */
  function visibleFocusables(dialog) {
    if (!dialog) return [];
    return Array.prototype.slice.call(dialog.querySelectorAll('a[href], button:not([disabled]), video[controls]')).filter(function (el) {
      return !el.closest("[hidden]");
    });
  }

  function trapFocus(e, dialog) {
    var focusables = visibleFocusables(dialog);
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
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
      /* 영상 팝업(#recordModal · #videoModal)이 위에 떠 있으면 그쪽에서 처리 */
      if (recordModal && !recordModal.hidden) return;
      if (videoModal && !videoModal.hidden) return;
      /* 교정기 사진 확대 보기(#brace-lightbox)가 위에 떠 있으면 그쪽에서 처리 */
      if (braceLightbox && !braceLightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closePhotoModal();
        return;
      }
      var photoSectionInView = !!menuPanels.photo && menuActive === "photo";
      if (photoSectionInView && caseState.menu && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        showCase(caseState.index + (e.key === "ArrowRight" ? 1 : -1));
        return;
      }
      if (e.key === "Tab" && photoDialog) {
        trapFocus(e, photoDialog);
      }
    });
  }

  /* ---------- 요양원 출장 방문 상세 팝업 ---------- */
  var seniorModal = document.getElementById("senior-modal");
  var seniorDialog = seniorModal ? seniorModal.querySelector(".senior-modal-dialog") : null;
  var seniorScroll = document.getElementById("senior-modal-scroll");
  var seniorTrigger = null;

  function openSeniorModal(trigger) {
    if (!seniorModal) return;
    seniorTrigger = trigger || document.activeElement;
    seniorModal.hidden = false;
    document.body.classList.add("modal-open");
    if (seniorScroll) seniorScroll.scrollTop = 0;
    if (seniorDialog) seniorDialog.focus();
  }

  function closeSeniorModal() {
    if (!seniorModal || seniorModal.hidden) return;
    seniorModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (seniorTrigger && typeof seniorTrigger.focus === "function") seniorTrigger.focus();
  }

  if (seniorModal) {
    document.querySelectorAll("[data-senior-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openSeniorModal(btn);
      });
    });

    seniorModal.querySelectorAll("[data-senior-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeSeniorModal();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (seniorModal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeSeniorModal();
        return;
      }
      if (e.key === "Tab" && seniorDialog) {
        trapFocus(e, seniorDialog);
      }
    });
  }

  /* ---------- 매장 사진 크게 보기 (라이트박스) ----------
     OUR SPACE 썸네일 10장(.space-thumb)을 한 그룹으로 넘겨 봅니다.
     대표 사진(#space-open)을 누르면 현재 보고 있는 사진부터 열리고, 라이트박스에서 넘긴 사진은 대표 사진·썸네일과 동기화됩니다. */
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

  document.querySelectorAll(".space-thumb").forEach(function (btn, i) {
    var thumbImg = btn.querySelector("img");
    shopItems.push({
      key: btn.getAttribute("data-space-index") || String(i),
      src: btn.getAttribute("data-full") || (thumbImg ? thumbImg.getAttribute("src") : ""),
      w: btn.getAttribute("data-w") || "",
      h: btn.getAttribute("data-h") || "",
      alt: btn.getAttribute("data-alt") || "",
      caption: btn.getAttribute("data-alt") || ""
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
      if (item.w) shopImg.setAttribute("width", item.w);
      if (item.h) shopImg.setAttribute("height", item.h);
    }
    if (shopCaption) shopCaption.textContent = item.caption;
    if (shopCount) shopCount.textContent = shopIndex + 1 + " / " + total;
    /* 라이트박스에서 넘긴 사진을 대표 사진 뷰어·썸네일과 동기화 */
    if (typeof showSpace === "function") showSpace(shopIndex);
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
    var spaceOpenTrigger = document.getElementById("space-open");
    if (spaceOpenTrigger) {
      spaceOpenTrigger.addEventListener("click", function () {
        openShopLightbox(spaceIndex, spaceOpenTrigger);
      });
    }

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

  /* ---------- 내성발톱 교정기 부착 사진 확대 보기 (#brace-lightbox) ----------
     내성발톱 모달 관리·비용 카드의 썸네일(.brace-thumb)을 누르면 열립니다.
     ←/→ 로 4종을 넘겨 보고, ESC · 배경 · × 로 닫습니다. */
  var braceLightbox = document.getElementById("brace-lightbox");
  var braceLbImg = document.getElementById("brace-lightbox-img");
  var braceLbCaption = document.getElementById("brace-lightbox-caption");
  var braceLbCount = document.getElementById("brace-lightbox-count");
  var braceLbPrev = document.getElementById("brace-lightbox-prev");
  var braceLbNext = document.getElementById("brace-lightbox-next");
  var braceLbDialog = braceLightbox ? braceLightbox.querySelector(".brace-lightbox-dialog") : null;
  var braceItems = (PHOTO_MENUS.ingrown && PHOTO_MENUS.ingrown.price && PHOTO_MENUS.ingrown.price.braces) || [];
  var braceIndex = 0;
  var braceTrigger = null;

  function braceCaptionText(item) {
    return item.name + " · " + item.price + (item.subprice ? " · " + String(item.subprice).replace(/\s*\|\s*/g, " ") : "");
  }

  function showBrace(i) {
    if (!braceItems.length || !braceLightbox) return;
    var total = braceItems.length;
    braceIndex = ((i % total) + total) % total;
    var item = braceItems[braceIndex];
    if (braceLbImg) {
      braceLbImg.src = item.src;
      braceLbImg.alt = item.name + " 부착 사진";
    }
    if (braceLbCaption) braceLbCaption.textContent = braceCaptionText(item);
    if (braceLbCount) braceLbCount.textContent = braceIndex + 1 + " / " + total;
  }

  function openBraceLightbox(brace, trigger) {
    if (!braceLightbox || !braceItems.length) return;
    var idx = braceItems.indexOf(brace);
    braceTrigger = trigger || document.activeElement;
    showBrace(idx < 0 ? 0 : idx);
    braceLightbox.hidden = false;
    document.body.classList.add("modal-open");
    if (braceLbDialog) braceLbDialog.focus();
  }

  function closeBraceLightbox() {
    if (!braceLightbox || braceLightbox.hidden) return;
    braceLightbox.hidden = true;
    /* 내성발톱 모달이 아래에 열려 있으면 모달 스크롤 잠금은 그대로 유지 */
    if (!photoModal || photoModal.hidden) document.body.classList.remove("modal-open");
    if (braceTrigger && typeof braceTrigger.focus === "function") braceTrigger.focus();
  }

  if (braceLightbox) {
    braceLightbox.querySelectorAll("[data-brace-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeBraceLightbox();
      });
    });
    if (braceLbPrev) {
      braceLbPrev.addEventListener("click", function () {
        showBrace(braceIndex - 1);
      });
    }
    if (braceLbNext) {
      braceLbNext.addEventListener("click", function () {
        showBrace(braceIndex + 1);
      });
    }
    document.addEventListener("keydown", function (e) {
      if (braceLightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeBraceLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showBrace(braceIndex - 1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showBrace(braceIndex + 1);
        return;
      }
      if (e.key === "Tab" && braceLbDialog) {
        var bFocusables = braceLbDialog.querySelectorAll('a[href], button:not([disabled])');
        if (!bFocusables.length) return;
        var bFirst = bFocusables[0];
        var bLast = bFocusables[bFocusables.length - 1];
        if (e.shiftKey && (document.activeElement === bFirst || document.activeElement === braceLbDialog)) {
          e.preventDefault();
          bLast.focus();
        } else if (!e.shiftKey && document.activeElement === bLast) {
          e.preventDefault();
          bFirst.focus();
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

  /* ---------- OUR SPACE 갤러리 (큰 대표 사진 뷰어 + 썸네일 10장) ----------
     썸네일 탭 → 대표 사진 즉시 전환(카운터 n / 10 · 크림슨 테두리 동기화)
     대표 사진 좌/우 화살표(또는 모바일 스와이프) → 이전/다음, 대표 사진 탭 → #shop-lightbox 확대 */
  var spaceStage = document.getElementById("space-stage");
  var spaceStageImg = document.getElementById("space-stage-img");
  var spaceOpenBtn = document.getElementById("space-open");
  var spacePrev = document.getElementById("space-prev");
  var spaceNext = document.getElementById("space-next");
  var spaceCount = document.getElementById("space-count");
  var spaceThumbBtns = Array.prototype.slice.call(document.querySelectorAll(".space-thumb"));
  var spaceIndex = 0;

  function showSpace(index) {
    var total = spaceThumbBtns.length;
    if (!total || !spaceStageImg) return;
    spaceIndex = ((index % total) + total) % total;
    var btn = spaceThumbBtns[spaceIndex];
    var src = btn.getAttribute("data-full");
    var w = btn.getAttribute("data-w");
    var h = btn.getAttribute("data-h");
    if (src && spaceStageImg.getAttribute("src") !== src) spaceStageImg.setAttribute("src", src);
    spaceStageImg.alt = btn.getAttribute("data-alt") || "";
    if (w) spaceStageImg.setAttribute("width", w);
    if (h) spaceStageImg.setAttribute("height", h);
    if (spaceCount) spaceCount.textContent = spaceIndex + 1 + " / " + total;
    spaceThumbBtns.forEach(function (t, i) {
      var on = i === spaceIndex;
      t.classList.toggle("is-active", on);
      if (on) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    });
    if (spaceOpenBtn) {
      spaceOpenBtn.setAttribute("aria-label", "매장 사진 " + (spaceIndex + 1) + "번째 크게 보기 (" + (spaceIndex + 1) + " / " + total + ")");
    }
    /* 옆 사진 미리 불러오기 */
    [spaceIndex + 1, spaceIndex - 1].forEach(function (n) {
      var nb = spaceThumbBtns[(n + total) % total];
      var u = nb ? nb.getAttribute("data-full") : "";
      if (u) {
        var pre = new Image();
        pre.src = u;
      }
    });
  }

  if (spaceThumbBtns.length) {
    spaceThumbBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        showSpace(i);
      });
    });
    if (spacePrev) spacePrev.addEventListener("click", function () { showSpace(spaceIndex - 1); });
    if (spaceNext) spaceNext.addEventListener("click", function () { showSpace(spaceIndex + 1); });

    /* 모바일 스와이프: 대표 사진 위를 좌우로 넘기면 이전/다음 사진 */
    if (spaceStage) {
      var spaceTouchX = null;
      var spaceTouchY = null;
      spaceStage.addEventListener("touchstart", function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        spaceTouchX = e.touches[0].clientX;
        spaceTouchY = e.touches[0].clientY;
      }, { passive: true });
      spaceStage.addEventListener("touchend", function (e) {
        if (spaceTouchX === null || !e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - spaceTouchX;
        var dy = e.changedTouches[0].clientY - spaceTouchY;
        spaceTouchX = null;
        spaceTouchY = null;
        if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        showSpace(spaceIndex + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }

    showSpace(0);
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
    if (!photoModal || photoModal.hidden) document.body.classList.remove("modal-open");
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
    if (!photoModal || photoModal.hidden) document.body.classList.remove("modal-open");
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
