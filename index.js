// Không cho trình duyệt khôi phục vị trí cuộn/hash cũ sau khi reload.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function resetMainScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

if (window.location.hash) {
  history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
}
resetMainScroll();
window.addEventListener("pageshow", resetMainScroll);

// Javis note: Chỉ cần sửa khối này để cá nhân hoá toàn bộ thiệp.
const wedding = {
  bride: "Mai Hoa",
  groom: "Hoàng Long",
  date: "2026-12-20T11:00:00+07:00",
  dateLabel: "Chủ nhật · 20.12.2026",
  venue: "Trung tâm Tiệc cưới The Garden",
  address: "123 Đường Hạnh Phúc, Thành phố Hồ Chí Minh",
  mapUrl: "https://maps.google.com"
};

const guestCopy = {
  groom: "Gia đình nhà trai trân trọng kính mời",
  bride: "Gia đình nhà gái trân trọng kính mời"
};

const familyVenue = {
  groom: {
    name: "Tư gia nhà trai",
    address: "Số Nhà 14, Ngõ 20 La Thiện, Xã Cổ Đô (Tản Hồng cũ), Thành Phố Hà Nội",
    mapUrl: "https://maps.app.goo.gl/1xuwnMnj9jxj4D9N6"
  },
  bride: {
    name: "Nhà văn hóa thôn Phượng Lâu",
    address: "Khu 2, Bờ kênh, xã Vĩnh Thành, tỉnh Phú Thọ",
    mapUrl: "https://maps.app.goo.gl/w64dCNDFrRyD2w1U8"
  }
};

const familySchedules = {
  groom: [
    {
      date: "Ngày 19 tháng 12",
      events: [
        { time: "17:00", title: "Đón khách", icon: "fa-champagne-glasses" },
        { time: "17:30", title: "Khai tiệc", icon: "fa-utensils" }
      ]
    },
    {
      date: "Ngày 20 tháng 12",
      events: [
        { time: "10:00", title: "Đón khách", icon: "fa-champagne-glasses" },
        { time: "10:30", title: "Khai tiệc", icon: "fa-utensils" },
        { time: "12:00", title: "Nghi lễ thành hôn", icon: "fa-ring" },
        { time: "12:30", title: "Chụp hình kỷ niệm", icon: "fa-camera" }
      ]
    }
  ],
  bride: [
    {
      date: "Ngày 19 tháng 12",
      events: [
        { time: "16:00", title: "Đón khách", icon: "fa-champagne-glasses" },
        { time: "16:30", title: "Khai tiệc", icon: "fa-utensils" }
      ]
    },
    {
      date: "Ngày 20 tháng 12",
      events: [
        { time: "10:00", title: "Đón khách", icon: "fa-champagne-glasses" },
        { time: "10:30", title: "Khai tiệc", icon: "fa-utensils" },
        { time: "11:00", title: "Nghi lễ thành hôn", icon: "fa-ring" },
        { time: "11:20", title: "Đưa dâu", icon: "fa-car-side" }
      ]
    }
  ]
};

const guestId = new URLSearchParams(window.location.search).get("id")?.trim().toLowerCase();
const guestDirectory = window.WEDDING_GUESTS || {};
const guestName = guestId && guestDirectory[guestId]
  ? guestDirectory[guestId]
  : "Quý khách";

function renderCoupleOrder(side) {
  const names = side === "groom"
    ? [wedding.groom, wedding.bride]
    : [wedding.bride, wedding.groom];

  ["#coverNames", ".signature", "footer div"].forEach(selector => {
    const container = document.querySelector(selector);
    if (!container) return;
    const nameElements = container.querySelectorAll("[data-bride], [data-groom]");
    if (nameElements[0]) nameElements[0].textContent = names[0];
    if (nameElements[1]) nameElements[1].textContent = names[1];
  });

  document.title = `Thiệp cưới | ${names[0]} & ${names[1]}`;
}

function renderGiftAccount(side) {
  const accounts = document.querySelectorAll("[data-gift-side]");
  accounts.forEach(account => {
    const isSelected = account.dataset.giftSide === side;
    account.hidden = !isSelected;
    account.setAttribute("aria-hidden", String(!isSelected));
  });
  document.querySelector(".gift-accounts")?.classList.toggle("is-single", Boolean(side));
}

function renderFamilySchedule(side) {
  const scheduleList = document.querySelector("#scheduleList");
  const days = familySchedules[side];
  scheduleList.replaceChildren(...days.map((day, dayIndex) => {
    const section = document.createElement("section");
    const headingId = `scheduleDay${19 + dayIndex}`;
    section.className = "schedule-day";
    section.setAttribute("aria-labelledby", headingId);

    const heading = document.createElement("h4");
    heading.id = headingId;
    heading.textContent = day.date;

    const events = document.createElement("div");
    events.className = "schedule-day-items";
    day.events.forEach(event => {
      const item = document.createElement("div");
      item.className = "schedule-item";

      const icon = document.createElement("span");
      icon.className = "schedule-icon";
      const iconGlyph = document.createElement("i");
      iconGlyph.className = `fa-solid ${event.icon}`;
      iconGlyph.setAttribute("aria-hidden", "true");
      icon.append(iconGlyph);

      const time = document.createElement("time");
      time.textContent = event.time;
      const dot = document.createElement("span");
      dot.className = "schedule-dot";
      const title = document.createElement("p");
      title.textContent = event.title;

      item.append(icon, time, dot, title);
      events.append(item);
    });

    section.append(heading, events);
    return section;
  }));
}

const welcomeScreen = document.querySelector("#welcomeScreen");
const guestPicker = document.querySelector("#guestPicker");
const invitationCover = document.querySelector("#invitationCover");
const weddingMusic = document.querySelector("#weddingMusic");
const musicToggle = document.querySelector("#musicToggle");
const coverFamily = document.querySelector("#coverFamily");
if (coverFamily) coverFamily.textContent = guestName;

const heroSlides = [...document.querySelectorAll("[data-hero-slide]")];
const heroSlideDots = [...document.querySelectorAll(".hero-slide-dot")];
let heroSlideIndex = 0;
let heroAutoplayId;

function showHeroSlide(index) {
  heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === heroSlideIndex;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  heroSlideDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === heroSlideIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

function startHeroAutoplay() {
  clearInterval(heroAutoplayId);
  heroAutoplayId = setInterval(() => showHeroSlide(heroSlideIndex + 1), 6000);
}

heroSlideDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showHeroSlide(index);
    startHeroAutoplay();
  });
});

// Lá được dựng bằng CSS để chuyển động nhẹ mà không cần tải thư viện nặng.
const leafLayer = document.querySelector("#fallingLeaves");
for (let index = 0; index < 24; index += 1) {
  const leaf = document.createElement("span");
  leaf.className = "falling-leaf";
  leaf.style.left = `${Math.random() * 100}%`;
  leaf.style.setProperty("--size", `${12 + Math.random() * 16}px`);
  leaf.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
  leaf.style.setProperty("--sway", `${25 + Math.random() * 55}px`);
  leaf.style.setProperty("--leaf-opacity", `${0.22 + Math.random() * 0.3}`);
  leaf.style.animationDuration = `${7 + Math.random() * 10}s`;
  leaf.style.animationDelay = `${Math.random() * -17}s`;
  leafLayer.appendChild(leaf);
}

document.querySelectorAll("[data-side]").forEach(button => {
  button.addEventListener("click", () => {
    const side = button.dataset.side;
    const invitationLine = document.querySelector("#coverInvitationLine");
    if (invitationLine) invitationLine.textContent = guestCopy[side];
    document.querySelectorAll("[data-family-wedding-time]").forEach(element => {
      element.textContent = side === "bride" ? "10:00" : "11:00";
    });
    renderFamilySchedule(side);
    document.querySelectorAll("[data-family-venue]").forEach(element => {
      element.textContent = familyVenue[side].name;
    });
    document.querySelectorAll("[data-family-address]").forEach(element => {
      element.firstChild.textContent = `${familyVenue[side].address} `;
      element.href = familyVenue[side].mapUrl
        || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(familyVenue[side].address)}`;
    });
    renderCoupleOrder(side);
    renderGiftAccount(side);
    showHeroSlide(side === "groom" ? 0 : 1);
    sessionStorage.setItem("weddingGuestSide", side);
    guestPicker.classList.add("is-hidden");
    invitationCover.classList.add("is-visible");
    invitationCover.setAttribute("aria-hidden", "false");
  });
});

document.querySelector("#coverBack").addEventListener("click", () => {
  invitationCover.classList.remove("is-visible");
  invitationCover.setAttribute("aria-hidden", "true");
  guestPicker.classList.remove("is-hidden");
});

document.querySelector("#openInvitation").addEventListener("click", event => {
  const button = event.currentTarget;
  if (invitationCover.classList.contains("is-opening")) return;
  resetMainScroll();
  button.disabled = true;
  invitationCover.classList.add("is-opening");
  weddingMusic.volume = 0;
  weddingMusic.play().then(() => musicToggle.classList.add("is-playing")).catch(() => {
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  });

  setTimeout(() => {
    const site = document.querySelector("#siteContent");
    resetMainScroll();
    site.classList.add("is-open");
    site.setAttribute("aria-hidden", "false");
    startHeroAutoplay();
    welcomeScreen.classList.add("is-leaving");
    musicToggle.classList.add("is-visible");
    document.body.style.overflow = "auto";
    let fadeStep = 0;
    const fadeMusic = setInterval(() => {
      if (weddingMusic.paused || fadeStep >= 20) return clearInterval(fadeMusic);
      fadeStep += 1;
      weddingMusic.volume = Math.min(0.65, fadeStep * 0.0325);
    }, 50);
    setTimeout(() => {
      welcomeScreen.remove();
      resetMainScroll();
      requestAnimationFrame(() => requestAnimationFrame(startScrollReveal));
    }, 750);
  }, 900);
});

musicToggle.addEventListener("click", () => {
  if (weddingMusic.paused) {
    weddingMusic.volume = 0.65;
    weddingMusic.play().then(() => {
      musicToggle.classList.add("is-playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Tắt nhạc");
    });
  } else {
    weddingMusic.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  }
});

document.body.style.overflow = "hidden";

document.title = `Thiệp cưới | ${wedding.bride} & ${wedding.groom}`;
document.querySelectorAll("[data-bride]").forEach(el => el.textContent = wedding.bride);
document.querySelectorAll("[data-groom]").forEach(el => el.textContent = wedding.groom);
document.querySelectorAll("[data-wedding-year]").forEach(el => el.textContent = new Date(wedding.date).getFullYear());
document.querySelectorAll("[data-date-label]").forEach(el => el.textContent = wedding.dateLabel);

const countdownGrid = document.querySelector("#countdownGrid");
const countdownMessage = document.querySelector("#countdownMessage");
if (countdownGrid && countdownMessage) {
  const weddingTime = new Date(wedding.date).getTime();
  let countdownInterval;

  function updateWeddingCountdown() {
    const remaining = weddingTime - Date.now();
    if (remaining <= 0) {
      countdownGrid.hidden = true;
      countdownMessage.hidden = false;
      if (countdownInterval) clearInterval(countdownInterval);
      return;
    }

    document.querySelector("#countdownDays").textContent = String(Math.floor(remaining / 86400000)).padStart(3, "0");
    document.querySelector("#countdownHours").textContent = String(Math.floor((remaining / 3600000) % 24)).padStart(2, "0");
    document.querySelector("#countdownMinutes").textContent = String(Math.floor((remaining / 60000) % 60)).padStart(2, "0");
    document.querySelector("#countdownSeconds").textContent = String(Math.floor((remaining / 1000) % 60)).padStart(2, "0");
  }

  updateWeddingCountdown();
  if (weddingTime > Date.now()) countdownInterval = window.setInterval(updateWeddingCountdown, 1000);
}

// Chỉ khởi tạo reveal sau khi màn mở thiệp đã nhường chỗ cho trang chính.
let sectionObserver;
let revealResetObserver;
let scrollRevealStarted = false;

function startScrollReveal() {
  if (scrollRevealStarted) return;
  scrollRevealStarted = true;

  document.querySelectorAll(".hero .reveal").forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${index * 140}ms`);
    element.classList.add("visible");
  });

  // Mỗi selector là một mốc riêng: chỉ phần đang tiến vào viewport mới chạy.
  const revealSelectors = [
    "#invitation .wedding-mark",
    "#invitation .section-kicker",
    "#invitation .family-meal",
    "#invitation .family-meal-divider",
    "#invitation h2",
    "#invitation .invitation-time",
    "#invitation .invitation-date",
    "#invitation .invitation-year",
    "#invitation .lunar-date",
    "#invitation .invitation-divider",
    "#invitation .venue-label",
    "#invitation h3",
    "#invitation .family-address",
    "#invitation .wedding-calendar",
    "#event .schedule-heading .section-kicker",
    "#event .schedule-heading h2",
    "#event .wedding-countdown",
    "#event .wedding-schedule h3",
    "#event .schedule-day h4",
    "#event .schedule-item",
    "#gallery .gallery-title .section-kicker",
    "#gallery .gallery-title h2",
    "#gallery .gallery-carousel",
    "#rsvp .guestbook-intro > .section-kicker",
    "#rsvp .guestbook-intro > h2",
    "#rsvp .guestbook-intro > p",
    "#rsvp .wish-preview",
    "#rsvp .wish-form > *",
    "#gift > h2",
    "#gift .gift-trigger",
    "#gift .gift-hint"
  ];

  document.querySelectorAll("main .reveal").forEach(element => element.classList.add("visible"));
  const revealItems = document.querySelectorAll(revealSelectors.join(","));
  revealItems.forEach(element => element.classList.add("scroll-reveal-item"));

  // Cho trình duyệt vẽ trạng thái ẩn trước, rồi mới bắt đầu quan sát ở frame sau.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("is-scroll-visible");
      });
    }, {
      threshold: 0.15,
      rootMargin: "-5% 0px -15%"
    });

    // Chỉ reset sau khi phần tử rời hẳn màn hình, tránh biến mất khi còn đang đọc.
    revealResetObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) entry.target.classList.remove("is-scroll-visible");
      });
    }, { threshold: 0 });

    revealItems.forEach(element => {
      sectionObserver.observe(element);
      revealResetObserver.observe(element);
    });
  }));
}

const menuLinks = [...document.querySelectorAll(".nav-links a")];
const menuSections = menuLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const menuObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    menuLinks.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
menuSections.forEach(section => menuObserver.observe(section));

const galleryTrack = document.querySelector("#galleryTrack");
if (galleryTrack) {
  const originalSlides = [...galleryTrack.querySelectorAll(".gallery-item")];
  const dots = document.querySelector("#galleryDots");
  const galleryLightbox = document.querySelector("#galleryLightbox");
  const galleryLightboxImage = document.querySelector("#galleryLightboxImage");
  const galleryLightboxCount = document.querySelector("#galleryLightboxCount");
  const closeGalleryLightbox = document.querySelector("#closeGalleryLightbox");
  const slideCount = originalSlides.length;
  let currentIndex = slideCount;
  let lightboxIndex = 0;
  let autoplayId;
  let scrollTimer;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let isDragging = false;
  let didDrag = false;
  let pressedSlide = null;

  // Ba bộ slide giúp việc chuyển từ ảnh cuối sang ảnh đầu diễn ra liền mạch.
  originalSlides.slice().reverse().forEach(slide => {
    const clone = slide.cloneNode(true);
    clone.classList.add("is-clone");
    galleryTrack.insertBefore(clone, galleryTrack.firstChild);
  });
  originalSlides.forEach(slide => {
    const clone = slide.cloneNode(true);
    clone.classList.add("is-clone");
    galleryTrack.appendChild(clone);
  });
  const slides = [...galleryTrack.querySelectorAll(".gallery-item")];

  originalSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Xem ảnh ${index + 1}`);
    dot.addEventListener("click", () => goToLogicalSlide(index));
    dots.appendChild(dot);
  });

  const logicalIndex = () => ((currentIndex - slideCount) % slideCount + slideCount) % slideCount;

  const updateDots = () => {
    const active = logicalIndex();
    [...dots.children].forEach((dot, index) => dot.classList.toggle("is-active", index === active));
    slides.forEach((slide, index) => slide.classList.toggle("is-active", index === currentIndex));
  };

  const centerSlide = (index, behavior = "smooth") => {
    currentIndex = index;
    const slide = slides[currentIndex];
    if (behavior === "auto") galleryTrack.classList.add("is-jumping");
    galleryTrack.scrollTo({
      left: slide.offsetLeft - (galleryTrack.clientWidth - slide.offsetWidth) / 2,
      behavior
    });
    if (behavior === "auto") requestAnimationFrame(() => galleryTrack.classList.remove("is-jumping"));
    updateDots();
  };

  const goToLogicalSlide = index => centerSlide(slideCount + ((index % slideCount) + slideCount) % slideCount);

  const normalizeLoop = () => {
    if (currentIndex < slideCount) centerSlide(currentIndex + slideCount, "auto");
    if (currentIndex >= slideCount * 2) centerSlide(currentIndex - slideCount, "auto");
  };

  const startAutoplay = () => {
    clearInterval(autoplayId);
    if (galleryLightbox.open) return;
    autoplayId = setInterval(() => centerSlide(currentIndex + 1), 4000);
  };

  const showLightboxImage = index => {
    lightboxIndex = (index + slideCount) % slideCount;
    const image = originalSlides[lightboxIndex].querySelector("img");
    galleryLightboxImage.src = image.currentSrc || image.src;
    galleryLightboxImage.alt = image.alt;
    galleryLightboxCount.textContent = `${lightboxIndex + 1} / ${slideCount}`;
    centerSlide(slideCount + lightboxIndex);
  };

  const openLightbox = slide => {
    const image = slide.querySelector("img");
    const imageIndex = originalSlides.findIndex(original =>
      original.querySelector("img").getAttribute("src") === image.getAttribute("src")
    );
    if (imageIndex < 0) return;

    clearInterval(autoplayId);
    showLightboxImage(imageIndex);
    galleryLightbox.showModal();
    closeGalleryLightbox.focus();
  };

  const closeLightbox = () => galleryLightbox.close();

  document.querySelector("#previousGalleryImage").addEventListener("click", () => showLightboxImage(lightboxIndex - 1));
  document.querySelector("#nextGalleryImage").addEventListener("click", () => showLightboxImage(lightboxIndex + 1));
  closeGalleryLightbox.addEventListener("click", closeLightbox);
  galleryLightbox.addEventListener("click", event => {
    if (event.target === galleryLightbox) closeLightbox();
  });
  galleryLightbox.addEventListener("close", startAutoplay);
  document.addEventListener("keydown", event => {
    if (!galleryLightbox.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showLightboxImage(lightboxIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showLightboxImage(lightboxIndex + 1);
    }
  });

  document.querySelector(".gallery-prev").addEventListener("click", () => { centerSlide(currentIndex - 1); startAutoplay(); });
  document.querySelector(".gallery-next").addEventListener("click", () => { centerSlide(currentIndex + 1); startAutoplay(); });
  galleryTrack.addEventListener("scroll", () => {
    const center = galleryTrack.scrollLeft + galleryTrack.clientWidth / 2;
    currentIndex = slides.reduce((closest, slide, index) =>
      Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center) < Math.abs(slides[closest].offsetLeft + slides[closest].offsetWidth / 2 - center) ? index : closest, 0);
    updateDots();
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(normalizeLoop, 140);
  }, { passive: true });

  galleryTrack.addEventListener("pointerdown", event => {
    clearInterval(autoplayId);
    pressedSlide = event.target.closest(".gallery-item");
    didDrag = false;
    dragStartX = event.clientX;
    dragStartScroll = galleryTrack.scrollLeft;
    if (event.pointerType !== "mouse") return;
    isDragging = true;
    galleryTrack.classList.add("is-dragging");
    galleryTrack.setPointerCapture(event.pointerId);
  });
  galleryTrack.addEventListener("pointermove", event => {
    const distance = event.clientX - dragStartX;
    if (Math.abs(distance) > 4) didDrag = true;
    if (!isDragging) return;
    galleryTrack.scrollLeft = dragStartScroll - distance;
  });
  galleryTrack.addEventListener("pointerup", () => {
    const clickedSlide = didDrag ? null : pressedSlide;
    pressedSlide = null;
    isDragging = false;
    galleryTrack.classList.remove("is-dragging");
    if (clickedSlide) {
      centerSlide(slides.indexOf(clickedSlide));
      openLightbox(clickedSlide);
    } else {
      centerSlide(currentIndex);
    }
    startAutoplay();
  });
  galleryTrack.addEventListener("pointercancel", () => {
    pressedSlide = null;
    isDragging = false;
    galleryTrack.classList.remove("is-dragging");
    startAutoplay();
  });
  slides.forEach(slide => slide.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openLightbox(slide);
  }));
  galleryTrack.addEventListener("mouseenter", () => clearInterval(autoplayId));
  galleryTrack.addEventListener("mouseleave", startAutoplay);
  requestAnimationFrame(() => centerSlide(slideCount, "auto"));
  startAutoplay();
}

const wishSuggestions = [
  "Chúc hai bạn trăm năm hạnh phúc, mãi luôn yêu thương và đồng hành cùng nhau trên mọi chặng đường.",
  "Mong rằng tình yêu của hai bạn luôn là nguồn sức mạnh để cùng nhau vượt qua mọi thử thách.",
  "Chúc tổ ấm nhỏ của hai bạn luôn ngập tràn tiếng cười, bình yên và thật nhiều yêu thương.",
  "Hy vọng hai bạn luôn tìm thấy hạnh phúc và bình yên trong vòng tay của nhau.",
  "Chúc hai bạn luôn trân trọng từng khoảnh khắc và cùng viết nên một câu chuyện tình yêu thật đẹp.",
  "Chúc cuộc hôn nhân của hai bạn là hành trình tuyệt vời, đầy ắp những kỷ niệm đáng nhớ.",
  "Mong hai bạn mãi giữ được ánh mắt yêu thương như ngày đầu và cùng nhau đi đến bạc đầu.",
  "Chúc Hoàng Long và Mai Hoa một đời đồng hành, hai lòng son sắt, vạn ngày an vui.",
  "Chúc tình yêu của hai bạn ngày càng bền chặt và tổ ấm luôn rộn ràng những điều hạnh phúc.",
  "Từ hôm nay, chúc hai bạn có thêm một người bạn đời để sẻ chia mọi niềm vui và nỗi buồn."
];

// Lưu và đọc lời chúc chung qua Supabase REST API.
const supabaseConfig = window.SUPABASE_CONFIG || {};
const supabaseConfigured = Boolean(
  supabaseConfig.url
  && supabaseConfig.publishableKey
  && !supabaseConfig.publishableKey.startsWith("PASTE_")
);

function supabaseHeaders(extra = {}) {
  return {
    apikey: supabaseConfig.publishableKey,
    Authorization: `Bearer ${supabaseConfig.publishableKey}`,
    ...extra
  };
}

const wishStore = {
  async load() {
    if (!supabaseConfigured) throw new Error("Supabase chưa được cấu hình Publishable key.");
    const query = "select=id,name,message,guest_side,created_at&is_approved=eq.true&order=created_at.desc&limit=100";
    const response = await fetch(`${supabaseConfig.url}/rest/v1/wishes?${query}`, {
      headers: supabaseHeaders()
    });
    if (!response.ok) throw new Error(`Không tải được lời chúc (${response.status}).`);
    return response.json();
  },
  async save(wish) {
    if (!supabaseConfigured) throw new Error("Supabase chưa được cấu hình Publishable key.");
    const response = await fetch(`${supabaseConfig.url}/rest/v1/wishes`, {
      method: "POST",
      headers: supabaseHeaders({
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      }),
      body: JSON.stringify({
        name: wish.name,
        message: wish.message,
        guest_side: wish.guestSide || null
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Không gửi được lời chúc (${response.status}): ${detail}`);
    }
  }
};

const wishDialog = document.querySelector("#wishDialog");
const suggestionList = document.querySelector("#suggestionList");
const wishMessage = document.querySelector("#wishMessage");
const wishList = document.querySelector("#wishList");
const wishForm = document.querySelector("#wishForm");

if (guestName !== "Quý khách") wishForm.elements.name.value = guestName;

function updateCharacterCount(input) {
  const counter = document.querySelector(`[data-count-for="${input.id}"]`);
  if (!counter) return;
  counter.textContent = `${input.value.length}/${input.maxLength}`;
  counter.classList.toggle("is-near-limit", input.value.length >= input.maxLength * 0.9);
}

document.querySelectorAll("[data-count-for]").forEach(counter => {
  const input = document.querySelector(`#${counter.dataset.countFor}`);
  if (!input) return;
  input.addEventListener("input", () => updateCharacterCount(input));
  updateCharacterCount(input);
});

function renderSuggestions() {
  suggestionList.replaceChildren();
  [...wishSuggestions].sort(() => Math.random() - 0.5).slice(0, 5).forEach(message => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = message;
    button.addEventListener("click", () => {
      wishMessage.value = message;
      updateCharacterCount(wishMessage);
      wishDialog.close();
      wishMessage.focus();
    });
    suggestionList.appendChild(button);
  });
}

async function renderWishes() {
  wishList.replaceChildren();
  wishList.setAttribute("aria-busy", "true");
  try {
    const wishes = await wishStore.load();
    wishes.forEach(wish => {
      const article = document.createElement("article");
      const header = document.createElement("header");
      const author = document.createElement("strong");
      const time = document.createElement("time");
      const message = document.createElement("p");
      author.textContent = wish.name;
      const createdAtValue = wish.created_at || wish.createdAt;
      const createdAt = new Date(createdAtValue);
      time.dateTime = createdAtValue;
      time.textContent = Number.isNaN(createdAt.getTime()) ? "" : createdAt.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
      message.textContent = wish.message;
      header.append(author, time);
      article.append(header, message);
      wishList.appendChild(article);
    });
  } catch (error) {
    const notice = document.createElement("p");
    notice.className = "wish-load-error";
    notice.textContent = supabaseConfigured
      ? "Chưa thể tải lời chúc. Vui lòng thử lại sau."
      : "Chưa cấu hình kết nối Supabase.";
    wishList.appendChild(notice);
    console.error(error);
  } finally {
    wishList.removeAttribute("aria-busy");
  }
}

document.querySelector("#suggestWish").addEventListener("click", () => {
  renderSuggestions();
  wishDialog.showModal();
});
document.querySelector("#moreWishes").addEventListener("click", renderSuggestions);
document.querySelector("#closeWishes").addEventListener("click", () => wishDialog.close());
document.querySelector("#cancelWishes").addEventListener("click", () => wishDialog.close());
wishDialog.addEventListener("click", event => {
  if (event.target === wishDialog) wishDialog.close();
});

const giftBox = document.querySelector("#giftBox");
const giftTrigger = document.querySelector("#openGift");
const giftCard = document.querySelector("#giftCard");
const closeGift = document.querySelector("#closeGift");

function setGiftOpen(isOpen) {
  giftBox.classList.toggle("is-open", isOpen);
  giftTrigger.setAttribute("aria-expanded", String(isOpen));
  giftCard.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) setTimeout(() => closeGift.focus(), 650);
  else giftTrigger.focus();
}

giftTrigger.addEventListener("click", () => setGiftOpen(true));
closeGift.addEventListener("click", () => setGiftOpen(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && giftBox.classList.contains("is-open")) setGiftOpen(false);
});

document.querySelectorAll(".copy-account").forEach(button => {
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.dataset.copy);
    const original = button.innerHTML;
    button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Đã sao chép';
    setTimeout(() => { button.innerHTML = original; }, 1600);
  });
});

wishForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submitButton = wishForm.querySelector('[type="submit"]');
  const formNote = document.querySelector("#formNote");
  const data = new FormData(wishForm);
  const wish = {
    name: data.get("name").trim(),
    message: data.get("message").trim(),
    guestSide: sessionStorage.getItem("weddingGuestSide") || null
  };
  if (!wish.name || !wish.message) return;

  submitButton.disabled = true;
  formNote.textContent = "Đang gửi lời chúc...";
  try {
    await wishStore.save(wish);
    await renderWishes();
    formNote.textContent = `Cảm ơn ${wish.name}! Lời chúc của bạn đã được ghi lại. ♡`;
    wishForm.elements.message.value = "";
    updateCharacterCount(wishMessage);
  } catch (error) {
    formNote.textContent = "Chưa gửi được lời chúc. Bạn vui lòng thử lại nhé.";
    console.error(error);
  } finally {
    submitButton.disabled = false;
  }
});

renderWishes();

// Cuộn anchor với easing mềm hơn scroll-behavior mặc định của trình duyệt.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = window.scrollY;
    const destination = target.getBoundingClientRect().top + start - 76;
    const distance = destination - start;
    const duration = reduceMotion ? 0 : 900;
    const startedAt = performance.now();
    const ease = progress => progress < .5 ? 4 * progress ** 3 : 1 - ((-2 * progress + 2) ** 3) / 2;

    const animate = now => {
      const progress = duration === 0 ? 1 : Math.min((now - startedAt) / duration, 1);
      window.scrollTo(0, start + distance * ease(progress));
      if (progress < 1) requestAnimationFrame(animate);
      else history.replaceState(null, "", id);
    };
    requestAnimationFrame(animate);
  });
});
