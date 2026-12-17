/* =========================================================
   PC 몰입 효과 (immersive.js)
   ========================================================= */
(function () {
  // PC(1025px 이상) + 마우스로 조작하는 환경인지
  const pcQuery = window.matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)');
  // 운영체제 '동작 줄이기' 설정
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 2. 관람코스 스포트라이트 ---------- */
  const course = document.getElementById('course');
  if (course) {
    const canLight = () => pcQuery.matches && !reduceQuery.matches;
    const applyLight = () => course.classList.toggle('has-light', canLight());
    applyLight();
    pcQuery.addEventListener('change', applyLight);
    reduceQuery.addEventListener('change', applyLight);

    // 빛이 마우스에 딱 붙지 않고 살짝 늦게 따라오게 해서 부드럽게 보이도록 함
    let targetX = 0, targetY = 0, lightX = 0, lightY = 0, moving = null;
    function follow() {
      lightX += (targetX - lightX) * 0.12;
      lightY += (targetY - lightY) * 0.12;
      course.style.setProperty('--mx', lightX + 'px');
      course.style.setProperty('--my', lightY + 'px');
      if (Math.abs(targetX - lightX) > 0.5 || Math.abs(targetY - lightY) > 0.5) {
        moving = requestAnimationFrame(follow);
      } else {
        moving = null;
      }
    }
    course.addEventListener('mousemove', e => {
      if (!canLight()) return;
      const rect = course.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!moving) moving = requestAnimationFrame(follow);
    });
    course.addEventListener('mouseenter', e => {
      // 들어온 위치에서 바로 빛이 켜지도록 시작점을 맞춤
      const rect = course.getBoundingClientRect();
      lightX = targetX = e.clientX - rect.left;
      lightY = targetY = e.clientY - rect.top;
      course.style.setProperty('--mx', lightX + 'px');
      course.style.setProperty('--my', lightY + 'px');
      course.classList.add('is-lit');
    });
    course.addEventListener('mouseleave', () => course.classList.remove('is-lit'));
  }

  /* ---------- 3. 카드 순차 등장 ---------- */
  // 같은 섹션의 카드끼리 0.15초씩 늦게 나타남 (최대 0.6초)
  ['.course-card', '.exhi-event-card'].forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('rv');
      el.style.setProperty('--rv-delay', Math.min(i * 0.15, 0.6) + 's');
    });
  });
})();
