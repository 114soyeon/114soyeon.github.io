const menuToggle = document.querySelector('.ham_btn');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.menu');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const sections = document.querySelectorAll('main section[id]');
const setActiveNav = () => {
  const y = window.scrollY;
  const lastSection = sections[sections.length - 1];
  let current = sections[0]?.id || 'home';

  sections.forEach(section => {
    if (y >= section.offsetTop - 160) current = section.id;
  });

  // contact 는 마지막 섹션이라 스크롤이 거의 끝나야 offsetTop - 160 에 도달함.
  // 화면 절반 이상 보이거나 페이지 하단이면 활성화 (skills 에서 contact 로 넘어가도록)
  const lastTop = lastSection.getBoundingClientRect().top;
  const atBottom = Math.ceil(y) + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (lastTop <= window.innerHeight * 0.5 || atBottom) current = lastSection.id;

  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};
window.addEventListener('scroll', setActiveNav, { passive: true });
window.addEventListener('resize', setActiveNav);
setActiveNav();

/* projects 슬라이드 */
document.querySelectorAll('.works-slider-block').forEach(block => {
  if (typeof Swiper === 'undefined') return;

  new Swiper(block.querySelector('.works-slider'), {
    // swiper 는 브레이크포인트 중 '가장 큰 일치 항목 하나'만 base 에 덮어쓰기 하므로
    // 각 구간마다 slidesPerView 를 직접 지정해야 함 (PC ≥1200 도 2개 유지)
    slidesPerView: 1,
    centeredSlides: true,
    loop: true,
    spaceBetween: 24,
    breakpoints: {
      // 프로젝트 카드(.project-grid 1열 전환: 900px)와 동일한 구간에서 1↔2개 전환
      901: { slidesPerView: 2, centeredSlides: false, spaceBetween: 30 },
      1200: { slidesPerView: 2, centeredSlides: false, spaceBetween: 50 },
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });
});