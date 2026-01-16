document.addEventListener("DOMContentLoaded", function () {
  /*
   * header
   */
  // ハンバーガーボタンのクリックイベント
  const hamburgerButton = document.querySelector(".c-hamburger");
  if (hamburgerButton) {
    hamburgerButton.addEventListener("click", function () {
      this.classList.toggle("active");
      const gnav = document.getElementById("gnav");
      if (gnav) {
        gnav.classList.toggle("panelactive");
      }
    });
  }

  // ナビゲーションリンクのクリックイベント
  const headerNavLinks = document.querySelectorAll("#gnav .c-gnav__menu a");
  if (headerNavLinks.length > 0) {
    headerNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        const hamburger = document.querySelector(".c-hamburger");
        const gnav = document.getElementById("gnav");
        if (hamburger) {
          hamburger.classList.remove("active");
        }
        if (gnav) {
          gnav.classList.remove("panelactive");
        }
      });
    });
  }
  /*
   * accordion
   */
  document.querySelectorAll(".accordion > :first-child").forEach(function (accordion) {
    accordion.addEventListener("click", function () {
      accordion.parentElement.classList.toggle("open"); // openクラスの付け外し
    });
  });

    /*
   * slider
   */
  let swiper = null;

  function initSwiper() {
    // 既存のSwiperがある場合は破棄
    if (swiper) swiper.destroy(true, true);

    swiper = new Swiper(".swiper", {
      loop: true,
      autoplay: {
        delay: 5000,
      },
      slidesPerView: 1,
      loopAdditionalSlides: 1,
      centeredSlides: false,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      initialSlide: 1, // デフォルトSP
      breakpoints: {
        1170: {
          slidesPerView: 2.1,
          spaceBetween: 30,
          initialSlide: 0,
          loopAdditionalSlides: 0,
        },
      }
    });
  }

  // 初期化実行
  initSwiper();

  // リサイズ時の再初期化
  window.addEventListener("resize", function () {
    // デバウンス処理（連続したリサイズイベントを制御）
    clearTimeout(window.swiperResizeTimer);
    window.swiperResizeTimer = setTimeout(() => {
      initSwiper();
    }, 200);
  });

  /*
   * YouTube動画モーダル
   */
  const modal = document.getElementById('youtube-modal');
  const videoContainer = document.getElementById('youtube-video-container');
  const closeButton = document.querySelector('.youtube-modal__close');
  const overlay = document.querySelector('.youtube-modal__overlay');

  // 動画トリガーのクリックイベント（スライダー内の要素に対応）
  function attachVideoTriggers() {
    const voiceTriggers = document.querySelectorAll('.voice-trigger');
    voiceTriggers.forEach(trigger => {
      trigger.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const videoId = this.getAttribute('data-video-id');
        openModal(videoId);
      });
    });
  }

  // 初期化時とSwiper更新時にイベントを再設定
  attachVideoTriggers();

  // Swiperの初期化後にもイベントを設定
  setTimeout(() => {
    attachVideoTriggers();
  }, 100);

  // モーダルを開く関数
  function openModal(videoId) {
    // YouTube動画のiframeを作成
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.title = 'YouTube動画';

    // 動画コンテナに追加
    videoContainer.innerHTML = '';
    videoContainer.appendChild(iframe);

    // モーダルを表示
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // フェードイン効果
    setTimeout(() => {
      modal.classList.add('show');
    }, 10);
  }

  // モーダルを閉じる関数
  function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';

    // フェードアウト後にモーダルを非表示
    setTimeout(() => {
      modal.style.display = 'none';
      videoContainer.innerHTML = ''; // 動画を削除して停止
    }, 300);
  }

  // 閉じるボタンのクリックイベント
  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  // オーバーレイのクリックイベント
  if (overlay) {
    overlay.addEventListener('click', closeModal);
  }

  // ESCキーでモーダルを閉じる
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
      closeModal();
    }
  });

  // sec08 ロゴリスト無限スクロール用にliを複製
  const logoList = document.querySelector('.sec08__list');
  if (logoList) {
    const items = Array.from(logoList.children);
    const originalCount = items.length;
    // 2回複製して合計3セットに
    for (let n = 0; n < 1; n++) {
      items.forEach(item => {
        logoList.appendChild(item.cloneNode(true));
      });
    }

    function setLogoScrollAnimation() {
      let setWidth = 0;
      for (let i = 0; i < originalCount; i++) {
        setWidth += logoList.children[i].offsetWidth;
        const style = window.getComputedStyle(logoList.children[i]);
        setWidth += parseFloat(style.marginRight || 0);
      }
      logoList.style.animation = `sec08-logo-scroll 100s linear infinite`;
      const styleId = 'sec08-logo-scroll-keyframes';
      let styleTag = document.getElementById(styleId);
      if (styleTag) styleTag.remove();
      styleTag = document.createElement('style');
      styleTag.id = styleId;
      styleTag.innerHTML = `
        @keyframes sec08-logo-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${setWidth}px); }
        }
      `;
      document.head.appendChild(styleTag);
    }
    setLogoScrollAnimation();
    window.addEventListener('resize', setLogoScrollAnimation);
  }

  // fadeUpTriggerが画面内に入ったらfadeUpクラスを付与
  const fadeUpTargets = document.querySelectorAll('.fadeUpTrigger');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fadeUp');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.8
    });
    fadeUpTargets.forEach(target => observer.observe(target));
  } else {
    // Fallback: 一度に全て付与
    fadeUpTargets.forEach(target => target.classList.add('fadeUp'));
  }

  // rotateYTriggerが画面内に入ったらrotateYクラスを付与
  const rotateYTargets = document.querySelectorAll('.rotateYTrigger');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('rotateY');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.8
    });
    rotateYTargets.forEach(target => observer.observe(target));
  } else {
    rotateYTargets.forEach(target => target.classList.add('rotateY'));
  }

  // #contactセクションが表示されているときにl-fixedセクションを非表示にする
  const contactSection = document.querySelector('#contact');
  const fixedSection = document.querySelector('.l-fixed');

  if (contactSection && fixedSection && 'IntersectionObserver' in window) {
    // アニメーション用のスタイルを設定
    fixedSection.style.transition = 'opacity 0.3s ease-in-out';
    fixedSection.style.opacity = '1';

    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // #contactが画面内に入ったらl-fixedをフェードアウト
          fixedSection.style.opacity = '0';
          fixedSection.style.pointerEvents = 'none';

          // フェードアウトアニメーション完了後にdisplayも非表示
          setTimeout(() => {
            fixedSection.style.display = 'none';
          }, 300); // transition時間と合わせる
        } else {
          // #contactが画面外に出た時の処理
          // 先にdisplayを表示してからフェードイン
          fixedSection.style.display = '';
          fixedSection.style.pointerEvents = 'auto';

          // 少し遅延してからフェードイン（displayが反映されてから）
          setTimeout(() => {
            fixedSection.style.opacity = '1';
          }, 10);
        }
      });
    }, {
      threshold: 0.1
    });

    contactObserver.observe(contactSection);
  }

  // グローバルナビのアクティブ状態制御（シンプルなscroll位置判定方式）
  const navLinks = document.querySelectorAll('.c-gnav__menu a');
  const navSections = Array.from(navLinks).map(link => {
    const id = link.getAttribute('href').replace('#', '');
    return document.getElementById(id);
  });

  function updateActiveNav() {
    const scrollY = window.pageYOffset;
    let currentIndex = 0;
    navSections.forEach((section, i) => {
      if (section && section.offsetTop - 120 <= scrollY) {
        currentIndex = i;
      }
    });
    navLinks.forEach((link, i) => {
      link.parentElement.classList.toggle('active', i === currentIndex);
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  window.addEventListener('resize', updateActiveNav);
  document.addEventListener('DOMContentLoaded', updateActiveNav);

  // PC版でのheader data-type制御（#aboutセクションが上部に来た時）
  const aboutSection = document.querySelector('#about');
  const headerElement = document.querySelector('.l-header');

  if (aboutSection && headerElement && 'IntersectionObserver' in window) {
    let hasReachedAbout = false; // #aboutに到達したかのフラグ
    let isInitialized = false; // 初期化完了フラグ

    const headerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // PC版の判定（画面幅864px以上）
        const isPC = window.innerWidth >= 1170;

        if (isPC) {
          if (entry.isIntersecting) {
            // #aboutが画面内に入った（上部に到達）
            hasReachedAbout = true;
            headerElement.setAttribute('data-type', 'floating');
          } else {
            // #aboutが画面外に出た場合の判定
            const rect = entry.boundingClientRect;
            if (rect.top > 0) {
              // #aboutが画面より下にある（まだ到達していない）
              const currentType = headerElement.getAttribute('data-type');

              // floatingからfixedへの変更時のみアニメーション実行
              if (isInitialized && hasReachedAbout && currentType === 'floating') {
                hasReachedAbout = false;
                headerElement.classList.add('slide-out');

                // アニメーション完了後にfixedに変更してクラスを削除
                setTimeout(() => {
                  headerElement.setAttribute('data-type', 'fixed');
                  headerElement.classList.remove('slide-out');
                }, 300); // 0.3秒後（アニメーション時間に合わせて調整）
              } else {
                // 初期化時やfixed状態の場合はアニメーションなしで状態のみ更新
                hasReachedAbout = false;
                headerElement.setAttribute('data-type', 'fixed');
              }
            }
            // rect.top < 0 の場合（#aboutより下にスクロール）はfloatingを維持
          }
        }
      });
    }, {
      threshold: 0,
      rootMargin: '0px 0px -90% 0px' // 画面上部10%の位置で判定
    });

    // 少し遅延してからObserverを開始し、初期化完了フラグを立てる
    setTimeout(() => {
      headerObserver.observe(aboutSection);
      isInitialized = true;
    }, 100); // 100ms遅延

    // リサイズ時の処理
    window.addEventListener('resize', () => {
      const isPC = window.innerWidth >= 864;
      if (!isPC) {
        // PC版でない場合はfixedに戻す
        headerElement.setAttribute('data-type', 'fixed');
        headerElement.classList.remove('slide-out'); // アニメーションクラスも削除
        hasReachedAbout = false;
      }
    });
  }
});
