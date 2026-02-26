/**
 * 主交互逻辑模块
 * 包含导航栏、滚动动画、技能条动画等
 */
(function () {
    const navbar = document.getElementById('navbar');
    const navHamburger = document.getElementById('navHamburger');
    const navLinks = document.querySelector('.nav-links');
    const allNavLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    /* ========================================
       导航栏滚动效果
       ======================================== */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    /* ========================================
       导航栏高亮当前区域
       ======================================== */
    function highlightActiveNavLink() {
        const scrollPosition = window.scrollY + 150;

        for (const section of sections) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                for (const link of allNavLinks) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                }
            }
        }
    }

    /* ========================================
       移动端汉堡菜单
       ======================================== */
    function toggleMobileMenu() {
        navLinks.classList.toggle('open');
        const spans = navHamburger.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    function closeMobileMenu() {
        navLinks.classList.remove('open');
        const spans = navHamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }

    /* ========================================
       滚动动画 (Intersection Observer)
       ======================================== */
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const scrollObserver = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // 技能条动画
                    const skillFills = entry.target.querySelectorAll('.skill-fill');
                    for (const fill of skillFills) {
                        const level = fill.getAttribute('data-level');
                        fill.style.width = `${level}%`;
                    }
                }
            }
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        for (const element of animatedElements) {
            scrollObserver.observe(element);
        }
    }

    /* ========================================
       平滑滚动（点击导航链接）
       ======================================== */
    function initSmoothScroll() {
        for (const link of allNavLinks) {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    closeMobileMenu();
                }
            });
        }
    }

    /* ========================================
       视差效果（Hero 区域）
       ======================================== */
    function handleParallax() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && window.scrollY < window.innerHeight) {
            const scrollRatio = window.scrollY / window.innerHeight;
            heroContent.style.transform = `translateY(${scrollRatio * 60}px)`;
            heroContent.style.opacity = 1 - scrollRatio * 1.2;
        }
    }

    /* ========================================
       事件绑定
       ======================================== */
    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        highlightActiveNavLink();
        handleParallax();
    });

    navHamburger.addEventListener('click', toggleMobileMenu);

    // 初始化
    initScrollAnimations();
    initSmoothScroll();
    handleNavbarScroll();
})();
