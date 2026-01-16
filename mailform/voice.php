<?php
/**
 * ベースURLを取得する関数
 * @return string ベースURL（末尾にスラッシュ付き）
 */
function get_base_url() {
    global $site_top;
    return $site_top;
}
?>
<section id="voice" class="l-section sec05">
      <div class="l-section__inner">
        <div class="l-section__contents">
          <h2 class="c-title">会員様の声</h2>

          <div class="c-slider swiper">
            <ul class="swiper-wrapper">
              <li class="swiper-slide c-slider__item voice-trigger" data-video-id="17eGyaGEaIs">
                <div class="sec05__image c-image">
                  <img src="<?php echo get_base_url(); ?>image/sec05__voice3.webp" alt="株式会社ダイレクトメッセンジャー 代表取締役" width="300" height="200">
                  <div class="sec05__play-button">
                    <span>▶</span>
                  </div>
                </div>
                <div class="sec05__textarea">
                  <div class="sec05__content">
                    <p class="sec05__content-name">
                      株式会社ダイレクトメッセンジャー <br class="sp">代表取締役
                    </p>
                    <h3 class="sec05__content-title">
                      SCORE Xでスケジュールがパンパンに<br class="">10件以上の成約が生まれました。
                    </h3>
                    <p class="sec05__content-text">
                      SCORE Xは良い方が多く、課題と予算に加えて、細かいプロフィールが登録されているので、話が進めやすいです。
                    </p>
                  </div>
                </div>
              </li>
              <li class="swiper-slide c-slider__item voice-trigger" data-video-id="AVYerdeYKxs">
                <div class="sec05__image c-image">
                  <img src="<?php echo get_base_url(); ?>image/sec05__voice1.webp" alt="株式会社ZY 代表取締役" width="300" height="200">
                  <div class="sec05__play-button">
                    <span>▶</span>
                  </div>
                </div>
                <div class="sec05__textarea">
                  <div class="sec05__content">
                    <p class="sec05__content-name">
                      株式会社ZY 代表取締役
                    </p>
                    <h3 class="sec05__content-title">
                      利用開始約1ヶ月で、<br>440万円の利益が出ています。
                    </h3>
                    <p class="sec05__content-text">
                      初月で40件の商談獲得。属人的な営業から再現性のある営業導線を構築することができました。
                    </p>
                  </div>
                </div>
              </li>
              <li class="swiper-slide c-slider__item voice-trigger" data-video-id="AzYCfSu6slY">
                <div class="sec05__image c-image">
                  <img src="<?php echo get_base_url(); ?>image/sec05__voice2.webp" alt="昌弘貿易株式会社 代表取締役" width="300" height="200">
                  <div class="sec05__play-button">
                    <span>▶</span>
                  </div>
                </div>
                <div class="sec05__textarea">
                  <div class="sec05__content">
                    <p class="sec05__content-name">
                      昌弘貿易株式会社 代表取締役
                    </p>
                    <h3 class="sec05__content-title">
                      課題と予算が明確なので、話が早く、<br class="">無駄な時間を削減できています。
                    </h3>
                    <p class="sec05__content-text">
                      弊社は現在の20倍の事業スケール実現に向けて、<br class="sp">今必要なサービスを提案してもらえるので助かっ<br class="sp">ています。
                    </p>
                  </div>
                </div>
              </li>
              <li class="swiper-slide c-slider__item">
                <div class="sec05__image c-image">
                  <img src="<?php echo get_base_url(); ?>image/sec05__voice4.webp" alt="株式会社マサチューン 代表取締役" width="300" height="200">
                  <div class="sec05__play-button">
                    <span>▶</span>
                  </div>
                </div>
                <div class="sec05__textarea">
                  <div class="sec05__content">
                    <p class="sec05__content-name">
                      株式会社マサチューン 代表取締役
                    </p>
                    <h3 class="sec05__content-title">
                      色々試した結果、<br>SCORE Xがコスパ最強です。
                    </h3>
                    <p class="sec05__content-text">
                      質が高い商談を毎月30件以上獲得。<br>商談1件あたり約1,600円で、粗利数百万円を<br class="sp">達成しました。
                    </p>
                  </div>
                </div>
              </li>
            </ul>
            <div class="swiper-pagination"></div>
            <div class="swiper-button-prev"></div>
            <div class="swiper-button-next"></div>
            <p class="sec05__text1">
              ※右上のアイコンをクリックすると、インタビュー動画が再生されます。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- YouTube動画モーダル -->
    <div id="youtube-modal" class="youtube-modal">
      <div class="youtube-modal__overlay"></div>
      <div class="youtube-modal__content">
        <button class="youtube-modal__close" type="button">&times;</button>
        <div class="youtube-modal__video-container" id="youtube-video-container">
          <!-- YouTube動画がここに動的に挿入されます -->
        </div>
      </div>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js" defer></script>
    <script src="<?php echo get_base_url(); ?>js/script.js" defer></script>