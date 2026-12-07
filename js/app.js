(() => {
  "use strict";

  const STORAGE_LANG = "nt_lang";
  const STORAGE_USER = "nt_session_user";

  const translations = {
    vi: {
      "nav.home": "Trang chủ",
      "nav.services": "Giải pháp",
      "nav.projects": "Dự án",
      "nav.stack": "Công nghệ",
      "nav.contact": "Liên hệ",
      "nav.portal": "Đăng nhập",
      "nav.account": "Tài khoản",

      "hero.badge": "Cloud • AI Engineering • Soft UI",
      "hero.titleLead": "Kiến tạo hệ thống số cho",
      "hero.desc": "Không gian công nghệ cá nhân kết hợp phát triển Web hiệu năng cao, giải pháp AI tự động hóa và trải nghiệm giao diện tinh gọn chuẩn Neumorphism.",
      "hero.ctaProjects": "Khám phá dự án",
      "hero.ctaContact": "Hợp tác & Liên hệ",
      "hero.metric1": "Sản phẩm & API",
      "hero.metric2": "Độ ổn định hệ thống",
      "hero.metric3": "Web • Mobile • AI",

      "auth.loginTitle": "Chào mừng",
      "auth.loginSubtitle": "Đăng nhập để tiếp tục hành trình",
      "auth.regTitle": "Tạo tài khoản",
      "auth.regSubtitle": "Tham gia hệ sinh thái nguyenthannew.tech",
      "auth.forgotTitle": "Khôi phục",
      "auth.forgotSubtitle": "Nhập email để nhận liên kết đặt lại mật khẩu",
      "auth.nameLabel": "Họ và tên",
      "auth.emailLabel": "Địa chỉ Email",
      "auth.passwordLabel": "Mật khẩu",
      "auth.remember": "Ghi nhớ tôi",
      "auth.forgot": "Quên mật khẩu?",
      "auth.loginBtn": "Đăng nhập",
      "auth.regBtn": "Đăng ký ngay",
      "auth.forgotBtn": "Gửi liên kết",
      "auth.noAccount": "Chưa có tài khoản?",
      "auth.hasAccount": "Đã có tài khoản?",
      "auth.remembered": "Đã nhớ mật khẩu?",
      "auth.sessionStatus": "Trạng thái",
      "auth.sessionOnline": "Đang kết nối",
      "auth.sessionRole": "Quyền truy cập",
      "auth.goWorkspace": "Mở không gian dự án",
      "auth.logoutPrompt": "Kết thúc phiên?",

      "services.tag": "Năng lực cốt lõi",
      "services.title": "Giải pháp & Dịch vụ công nghệ",
      "services.subtitle": "Thiết kế đồng bộ từ kiến trúc hạ tầng đến trải nghiệm người dùng mềm mại, tốc độ cao.",
      "services.s1Title": "Web & Cloud Platform",
      "services.s1Desc": "Xây dựng hệ thống web hiện đại, API bảo mật cao, tối ưu SEO và hiệu năng tải trang tức thì.",
      "services.s2Title": "AI & Tự động hóa",
      "services.s2Desc": "Tích hợp trợ lý AI, xử lý ngôn ngữ, tự động hóa quy trình làm việc và chạy mô hình cục bộ.",
      "services.s3Title": "Ứng dụng Mobile Native",
      "services.s3Desc": "Phát triển ứng dụng Android mượt mà với Jetpack Compose, tối ưu bộ nhớ và hoạt động offline.",
      "services.s4Title": "UI/UX Design System",
      "services.s4Desc": "Xây dựng hệ thống thiết kế nhất quán: Soft UI / Neumorphism, Glassmorphism và micro-interactions.",

      "projects.tag": "Danh mục sản phẩm",
      "projects.title": "Dự án tiêu biểu",
      "projects.subtitle": "Các nền tảng và công cụ thực chiến được phát triển tại hệ sinh thái nguyenthannew.tech.",
      "projects.filterAll": "Tất cả",
      "projects.filterWeb": "Web & Cloud",
      "projects.filterAi": "AI & Data",
      "projects.filterMobile": "Mobile",
      "projects.p1Title": "NT Auth & Cloud Gateway",
      "projects.p1Desc": "Cổng xác thực SSO, quản lý phiên truy cập và bảng điều khiển dịch vụ với giao diện Neumorphism tinh gọn.",
      "projects.p2Title": "Edge AI Studio",
      "projects.p2Desc": "Trợ lý AI xử lý cục bộ trên thiết bị, hỗ trợ tóm tắt tài liệu, sinh mã nguồn và tự động hóa tác vụ.",
      "projects.p3Title": "Android Vitals Suite",
      "projects.p3Desc": "Bộ ứng dụng di động tối ưu hiệu năng cho từng phân khúc RAM với giao diện Compose mượt mà.",
      "projects.viewDetail": "Xem chi tiết",

      "stack.tag": "Hệ sinh thái kỹ thuật",
      "stack.title": "Chuẩn mực kỹ thuật & Hiệu suất",
      "stack.subtitle": "Mỗi sản phẩm tại nguyenthannew.tech đều được tối ưu về bảo mật, tốc độ phản hồi và khả năng mở rộng.",

      "contact.tag": "Kết nối trực tiếp",
      "contact.title": "Bắt đầu dự án cùng nguyenthannew.tech",
      "contact.subtitle": "Gửi yêu cầu thiết kế web, xây dựng hệ thống hoặc tích hợp AI. Phản hồi nhanh trong 24 giờ.",
      "contact.nameLabel": "Tên của bạn",
      "contact.emailLabel": "Email liên hệ",
      "contact.msgLabel": "Nội dung trao đổi",
      "contact.sendBtn": "Gửi tin nhắn",

      "footer.rights": "Thiết kế theo phong cách Neumorphism Soft UI.",
      "modal.inquire": "Yêu cầu tư vấn",
      "modal.close": "Đóng",

      "msg.invalidEmail": "Vui lòng nhập địa chỉ email hợp lệ.",
      "msg.shortPass": "Mật khẩu cần tối thiểu 6 ký tự.",
      "msg.missingName": "Vui lòng nhập họ và tên.",
      "msg.loginSuccess": "Đăng nhập thành công vào nguyenthannew.tech!",
      "msg.regSuccess": "Tạo tài khoản thành công! Đang chuyển vào phiên làm việc...",
      "msg.resetSent": "Đã gửi liên kết đặt lại mật khẩu tới email của bạn.",
      "msg.logoutSuccess": "Bạn đã đăng xuất an toàn.",
      "msg.contactMissing": "Vui lòng điền đầy đủ tên, email và nội dung.",
      "msg.contactSent": "Cảm ơn bạn! Tin nhắn đã được ghi nhận."
    },
    en: {
      "nav.home": "Home",
      "nav.services": "Solutions",
      "nav.projects": "Projects",
      "nav.stack": "Tech Stack",
      "nav.contact": "Contact",
      "nav.portal": "Login",
      "nav.account": "Account",

      "hero.badge": "Cloud • AI Engineering • Soft UI",
      "hero.titleLead": "Building digital systems for",
      "hero.desc": "A personal technology hub combining high-performance Web engineering, automated AI workflows, and tactile Neumorphism interfaces.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Work With Me",
      "hero.metric1": "Products & APIs",
      "hero.metric2": "System Uptime",
      "hero.metric3": "Web • Mobile • AI",

      "auth.loginTitle": "Welcome",
      "auth.loginSubtitle": "Login to continue your journey",
      "auth.regTitle": "Create Account",
      "auth.regSubtitle": "Join the nguyenthannew.tech ecosystem",
      "auth.forgotTitle": "Reset Access",
      "auth.forgotSubtitle": "Enter your email to receive a password reset link",
      "auth.nameLabel": "Full Name",
      "auth.emailLabel": "Email Address",
      "auth.passwordLabel": "Password",
      "auth.remember": "Remember me",
      "auth.forgot": "Forgot Password?",
      "auth.loginBtn": "Login",
      "auth.regBtn": "Sign Up",
      "auth.forgotBtn": "Send Reset Link",
      "auth.noAccount": "Don't have an account?",
      "auth.hasAccount": "Already have an account?",
      "auth.remembered": "Remembered your password?",
      "auth.sessionStatus": "Status",
      "auth.sessionOnline": "Connected",
      "auth.sessionRole": "Access Tier",
      "auth.goWorkspace": "Open Project Workspace",
      "auth.logoutPrompt": "End this session?",

      "services.tag": "Core Capabilities",
      "services.title": "Technology Solutions & Services",
      "services.subtitle": "Cohesive engineering from resilient cloud architecture to soft, tactile user interfaces.",
      "services.s1Title": "Web & Cloud Platform",
      "services.s1Desc": "Modern full-stack web platforms, secure APIs, SEO-ready architecture, and instant page speed.",
      "services.s2Title": "AI & Automation",
      "services.s2Desc": "Intelligent assistants, language processing, automated pipelines, and on-device model inference.",
      "services.s3Title": "Native Mobile Apps",
      "services.s3Desc": "Smooth Android apps built with Jetpack Compose, tuned for low memory overhead and offline usage.",
      "services.s4Title": "UI/UX Design System",
      "services.s4Desc": "Consistent design systems featuring Soft UI / Neumorphism, crisp typography, and micro-interactions.",

      "projects.tag": "Product Showcase",
      "projects.title": "Featured Projects",
      "projects.subtitle": "Production-ready platforms and engineering tools built under nguyenthannew.tech.",
      "projects.filterAll": "All",
      "projects.filterWeb": "Web & Cloud",
      "projects.filterAi": "AI & Data",
      "projects.filterMobile": "Mobile",
      "projects.p1Title": "NT Auth & Cloud Gateway",
      "projects.p1Desc": "Unified SSO authentication portal, session management, and service dashboard in pure Soft UI.",
      "projects.p2Title": "Edge AI Studio",
      "projects.p2Desc": "On-device AI assistant for document summarization, code generation, and workflow automation.",
      "projects.p3Title": "Android Vitals Suite",
      "projects.p3Desc": "Memory-tiered Android applications built with Jetpack Compose and offline-first storage.",
      "projects.viewDetail": "View Details",

      "stack.tag": "Engineering Stack",
      "stack.title": "Reliability & Performance First",
      "stack.subtitle": "Every product at nguyenthannew.tech is engineered for security, low latency, and clean scalability.",

      "contact.tag": "Direct Channel",
      "contact.title": "Start a project with nguyenthannew.tech",
      "contact.subtitle": "Reach out for web design, custom software architecture, or AI integration. Fast reply within 24h.",
      "contact.nameLabel": "Your Name",
      "contact.emailLabel": "Contact Email",
      "contact.msgLabel": "Project Details",
      "contact.sendBtn": "Send Message",

      "footer.rights": "Crafted with Neumorphism Soft UI.",
      "modal.inquire": "Request Consultation",
      "modal.close": "Close",

      "msg.invalidEmail": "Please enter a valid email address.",
      "msg.shortPass": "Password must be at least 6 characters.",
      "msg.missingName": "Please enter your full name.",
      "msg.loginSuccess": "Successfully signed in to nguyenthannew.tech!",
      "msg.regSuccess": "Account created! Entering your workspace...",
      "msg.resetSent": "Password reset link sent to your email.",
      "msg.logoutSuccess": "You have signed out safely.",
      "msg.contactMissing": "Please fill in your name, email, and message.",
      "msg.contactSent": "Thank you! Your message has been received."
    }
  };

  const projectDetails = {
    "cloud-portal": {
      category: { vi: "Web & Cloud", en: "Web & Cloud" },
      title: { vi: "NT Auth & Cloud Gateway", en: "NT Auth & Cloud Gateway" },
      desc: {
        vi: "Hệ thống cổng đăng nhập tập trung và điều phối dịch vụ cho tên miền nguyenthannew.tech, thiết kế theo ngôn ngữ Soft UI tối giản.",
        en: "Centralized authentication gateway and service router for nguyenthannew.tech, crafted with a tactile Soft UI system."
      },
      highlights: {
        vi: [
          "Xác thực bảo mật với phiên làm việc kiểm soát theo vai trò",
          "Giao diện Neumorphism đồng bộ sáng/mềm, phản hồi tức thì",
          "Hỗ trợ đa ngôn ngữ Việt / Anh theo thời gian thực"
        ],
        en: [
          "Role-aware session management and secure token gateway",
          "Tactile Neumorphism interface with instant state feedback",
          "Real-time Vietnamese / English localization"
        ]
      }
    },
    "local-ai": {
      category: { vi: "AI & Data", en: "AI & Data" },
      title: { vi: "Edge AI Studio", en: "Edge AI Studio" },
      desc: {
        vi: "Nền tảng chạy mô hình ngôn ngữ và xử lý dữ liệu trực tiếp trên thiết bị cá nhân, bảo vệ quyền riêng tư tuyệt đối.",
        en: "On-device LLM inference and workflow orchestration platform keeping sensitive data completely private."
      },
      highlights: {
        vi: [
          "Tối ưu hóa độ trễ phản hồi và tiêu thụ RAM thấp",
          "Tích hợp pipeline RAG tìm kiếm tài liệu cục bộ",
          "Giao diện điều khiển trực quan trên cả Desktop & Mobile"
        ],
        en: [
          "Low-latency inference tuned for constrained memory footprints",
          "Built-in local RAG indexing and document summarization",
          "Responsive control workspace across desktop and mobile"
        ]
      }
    },
    "mobile-suite": {
      category: { vi: "Mobile", en: "Mobile" },
      title: { vi: "Android Vitals Suite", en: "Android Vitals Suite" },
      desc: {
        vi: "Chuỗi ứng dụng Android thuần Kotlin & Jetpack Compose tối ưu hóa cho các dòng máy từ 4GB đến 12GB RAM.",
        en: "Native Kotlin & Jetpack Compose mobile suite tuned dynamically for 4GB to 12GB+ RAM tiers."
      },
      highlights: {
        vi: [
          "Kiến trúc Offline-first hoạt động ổn định không cần mạng",
          "Tối ưu hóa khởi động nguội (cold start) dưới 500ms",
          "Đóng gói APK ký số chuẩn phát hành"
        ],
        en: [
          "Offline-first architecture with zero-dependency local storage",
          "Sub-500ms cold start optimization",
          "Signed release APK build pipeline"
        ]
      }
    }
  };

  let currentLang = safeGetStorage(STORAGE_LANG) || "vi";
  let currentUser = null;

  try {
    const savedUser = safeGetStorage(STORAGE_USER);
    if (savedUser) currentUser = JSON.parse(savedUser);
  } catch {
    currentUser = null;
  }

  // DOM References
  const langButtons = document.querySelectorAll(".lang-btn");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const navPortalBtn = document.getElementById("navPortalBtn");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const forgotForm = document.getElementById("forgotForm");
  const sessionView = document.getElementById("sessionView");
  const authFeedback = document.getElementById("authFeedback");
  const authBadgeIcon = document.getElementById("authBadgeIcon");

  const goRegisterBtn = document.getElementById("goRegisterBtn");
  const goForgotBtn = document.getElementById("goForgotBtn");
  const backLoginBtns = document.querySelectorAll(".back-login-btn");
  const logoutBtn = document.getElementById("logoutBtn");

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const detailButtons = document.querySelectorAll(".btn-detail");

  const projectModal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDismissBtn = document.getElementById("modalDismissBtn");
  const modalContactBtn = document.getElementById("modalContactBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  const globalToast = document.getElementById("globalToast");

  let toastTimer = null;

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function safeRemoveStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  }

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "nav.portal" && currentUser) {
        el.textContent = t("nav.account");
        return;
      }
      el.textContent = t(key);
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  function showToast(message) {
    if (!globalToast) return;
    globalToast.textContent = message;
    globalToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      globalToast.classList.remove("show");
    }, 3200);
  }

  function setFeedback(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = "auth-feedback";
    if (type === "error") el.classList.add("is-error");
    if (type === "success") el.classList.add("is-success");
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function switchAuthView(viewName) {
    const views = [loginForm, registerForm, forgotForm, sessionView];
    views.forEach((v) => v && v.classList.remove("active"));
    setFeedback(authFeedback, "", "");

    if (viewName === "login" && loginForm) {
      loginForm.classList.add("active");
      setBadgeIcon("lock");
    } else if (viewName === "register" && registerForm) {
      registerForm.classList.add("active");
      setBadgeIcon("user");
    } else if (viewName === "forgot" && forgotForm) {
      forgotForm.classList.add("active");
      setBadgeIcon("key");
    } else if (viewName === "session" && sessionView) {
      sessionView.classList.add("active");
      setBadgeIcon("check");
    }
  }

  function setBadgeIcon(type) {
    if (!authBadgeIcon) return;
    const paths = {
      lock: '<path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm3 7.73V17a1 1 0 1 1-2 0v-2.27a1.75 1.75 0 1 1 2 0Z"/>',
      user: '<path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z"/>',
      key: '<path d="M15.5 7A4.5 4.5 0 0 0 11.1 10.5H3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2v1.5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V15.5h2.1A4.5 4.5 0 1 0 15.5 7Zm0 6a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5Z"/>',
      check: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.7 8.7-5.2 5.2a1 1 0 0 1-1.4 0l-2.5-2.5a1 1 0 1 1 1.4-1.4l1.8 1.8 4.5-4.5a1 1 0 0 1 1.4 1.4Z"/>'
    };
    authBadgeIcon.innerHTML = paths[type] || paths.lock;
  }

  function renderSession(user) {
    currentUser = user;
    const nameEl = document.getElementById("sessionUserName");
    const emailEl = document.getElementById("sessionUserEmail");
    if (nameEl) nameEl.textContent = user.name || "Member";
    if (emailEl) emailEl.textContent = user.email;
    switchAuthView("session");
    applyTranslations();
  }

  // Language Switcher
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (!nextLang || nextLang === currentLang) return;
      currentLang = nextLang;
      safeSetStorage(STORAGE_LANG, currentLang);
      applyTranslations();
    });
  });

  // Mobile Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Password Visibility Toggles
  document.querySelectorAll(".toggle-visibility").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;

      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");

      const svg = btn.querySelector("svg");
      if (svg) {
        svg.innerHTML = showing
          ? '<path d="M12 5C6.5 5 2 9.5 1 12c1 2.5 5.5 7 11 7s10-4.5 11-7c-1-2.5-5.5-7-11-7Zm0 11.5A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 0 1 0 9Zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/>'
          : '<path d="M3.28 2.22a.75.75 0 1 0-1.06 1.06l2.4 2.4C2.63 7.22 1.38 9.65 1 12c1 2.5 5.5 7 11 7 2.08 0 4.02-.64 5.72-1.64l3 3a.75.75 0 1 0 1.06-1.06L3.28 2.22ZM12 16.5a4.5 4.5 0 0 1-4.46-5.13l1.34 1.34A2.5 2.5 0 0 0 12.79 16l1.34 1.34c-.67.11-1.39.16-2.13.16Zm8.87-4.5c-.62 1.34-2.1 3.19-4.18 4.44l-1.48-1.48A4.5 4.5 0 0 0 9.04 8.79L7.48 7.23C8.84 6.45 10.36 6 12 6c5.5 0 10 4.5 11 7-.22.55-.6 1.24-1.13 2Z"/>';
      }
    });
  });

  // Auth View Switching
  if (goRegisterBtn) goRegisterBtn.addEventListener("click", () => switchAuthView("register"));
  if (goForgotBtn) goForgotBtn.addEventListener("click", () => switchAuthView("forgot"));
  backLoginBtns.forEach((btn) => btn.addEventListener("click", () => switchAuthView("login")));

  // Login Form Submit
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const remember = document.getElementById("rememberMe").checked;

      if (!isValidEmail(email)) {
        setFeedback(authFeedback, t("msg.invalidEmail"), "error");
        return;
      }
      if (password.length < 6) {
        setFeedback(authFeedback, t("msg.shortPass"), "error");
        return;
      }

      const displayName = email.split("@")[0].replace(/[._-]+/g, " ");
      const user = {
        name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
        email
      };

      if (remember) {
        safeSetStorage(STORAGE_USER, JSON.stringify(user));
      } else {
        safeRemoveStorage(STORAGE_USER);
      }

      renderSession(user);
      showToast(t("msg.loginSuccess"));
    });
  }

  // Register Form Submit
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value;

      if (name.length < 2) {
        setFeedback(authFeedback, t("msg.missingName"), "error");
        return;
      }
      if (!isValidEmail(email)) {
        setFeedback(authFeedback, t("msg.invalidEmail"), "error");
        return;
      }
      if (password.length < 6) {
        setFeedback(authFeedback, t("msg.shortPass"), "error");
        return;
      }

      const user = { name, email };
      safeSetStorage(STORAGE_USER, JSON.stringify(user));
      setFeedback(authFeedback, t("msg.regSuccess"), "success");
      setTimeout(() => {
        renderSession(user);
        showToast(t("msg.loginSuccess"));
      }, 600);
    });
  }

  // Forgot Password Form Submit
  if (forgotForm) {
    forgotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("forgotEmail").value.trim();
      if (!isValidEmail(email)) {
        setFeedback(authFeedback, t("msg.invalidEmail"), "error");
        return;
      }
      setFeedback(authFeedback, t("msg.resetSent"), "success");
      showToast(t("msg.resetSent"));
    });
  }

  // Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      currentUser = null;
      safeRemoveStorage(STORAGE_USER);
      if (loginForm) loginForm.reset();
      switchAuthView("login");
      applyTranslations();
      showToast(t("msg.logoutSuccess"));
    });
  }

  // Project Filters
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Project Detail Modal
  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !projectModal) return;

    modalCategory.textContent = data.category[currentLang];
    modalTitle.textContent = data.title[currentLang];
    modalDesc.textContent = data.desc[currentLang];

    const listItems = data.highlights[currentLang]
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    modalHighlights.innerHTML = `<ul>${listItems}</ul>`;

    projectModal.hidden = false;
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeProjectModal);
  if (modalContactBtn) modalContactBtn.addEventListener("click", closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && projectModal && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  // Contact Form Submit
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const msg = document.getElementById("contactMsg").value.trim();

      if (!name || !msg) {
        setFeedback(contactFeedback, t("msg.contactMissing"), "error");
        return;
      }
      if (!isValidEmail(email)) {
        setFeedback(contactFeedback, t("msg.invalidEmail"), "error");
        return;
      }

      setFeedback(contactFeedback, t("msg.contactSent"), "success");
      showToast(t("msg.contactSent"));
      contactForm.reset();
    });
  }

  // Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAnchorList = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchorList.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Initialize State
  if (currentUser) {
    renderSession(currentUser);
  } else {
    switchAuthView("login");
    applyTranslations();
  }
})();
