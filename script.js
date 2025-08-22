// 페이지 로드 시 애니메이션 효과
document.addEventListener('DOMContentLoaded', function() {
  // 스크롤 애니메이션
  const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
          }
      });
  }, observerOptions);

  // 애니메이션을 적용할 요소들
  const animateElements = document.querySelectorAll('.marketer-card, .service-card, .testimonial-card');
  
  animateElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
  });

  // 스크롤 시 헤더 배경 변경
  window.addEventListener('scroll', function() {
      const header = document.querySelector('.hero-header');
      const scrolled = window.pageYOffset;
      
      /* if (scrolled > 100) {
          header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      } else {
          header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      } */
  });

  // 부드러운 스크롤 효과
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });

  // 마우스 움직임에 따른 마케터 카드 효과
  const marketerCards = document.querySelectorAll('.marketer-card');
  
  marketerCards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
          const rect = this.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const rotateX = (y - centerY) / 10;
          const rotateY = (centerX - x) / 10;
          
          this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
      });
      
      card.addEventListener('mouseleave', function() {
          this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      });
  });

  // 서비스 카드 호버 효과 강화
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-15px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0) scale(1)';
      });
  });

  // CTA 버튼 클릭 효과
  const ctaButtons = document.querySelectorAll('.cta-button');
  
  ctaButtons.forEach(button => {
      button.addEventListener('click', function(e) {
          // 클릭 효과
          const ripple = document.createElement('span');
          const rect = this.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const x = e.clientX - rect.left - size / 2;
          const y = e.clientY - rect.top - size / 2;
          
          ripple.style.width = ripple.style.height = size + 'px';
          ripple.style.left = x + 'px';
          ripple.style.top = y + 'px';
          ripple.classList.add('ripple');
          
          this.appendChild(ripple);
          
          setTimeout(() => {
              ripple.remove();
          }, 600);
      });
  });

  // 페이지 로드 완료 후 추가 애니메이션
  setTimeout(() => {
      document.body.style.opacity = '1';
  }, 100);
});

// 스크롤 진행률 표시
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = (scrolled / maxScroll) * 100;
  
  // 스크롤 진행률을 시각적으로 표시할 수 있음
  document.documentElement.style.setProperty('--scroll-progress', scrollProgress + '%');
});

// 이미지 로딩 최적화
function preloadImages() {
  const imageUrls = [
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      'https://images.unsplash.com/photo-1580518324671-c2f0833a3af3?w=300&h=300&fit=crop'
  ];
  
  imageUrls.forEach(url => {
      const img = new Image();
      img.src = url;
  });
}

// 페이지 로드 시 이미지 프리로드
window.addEventListener('load', preloadImages);