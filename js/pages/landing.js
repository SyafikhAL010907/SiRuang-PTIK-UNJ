(function () {
  function initLanding() {
    var data = window.SiRuangLandingData;
    if (!data) return;

    var activeKey = 'sfd';
    var slideIndex = 0;
    var cardsPerPage = window.innerWidth >= 768 ? 2 : 1;

    var tabBtns = document.querySelectorAll('[data-gedung-tab]');
    var sliderContainer = document.getElementById('floor-slider-container');
    var modalEl = document.getElementById('floor-preview-modal');
    var modalEyebrow = document.getElementById('modal-gedung-label');
    var modalTitle = document.getElementById('modal-floor-title');
    var modalMapBox = document.getElementById('modal-map-box');
    var modalCloseBtn = document.getElementById('modal-close-btn');
    var modalDenahLink = document.getElementById('modal-denah-link');

    function getActiveGedung() {
      for (var i = 0; i < data.gedungList.length; i++) {
        if (data.gedungList[i].key === activeKey) return data.gedungList[i];
      }
      return data.gedungList[0];
    }

    function openPreviewModal(floorItem, gedungLabel) {
      if (!modalEl || !floorItem) return;
      if (modalEyebrow) modalEyebrow.textContent = gedungLabel;
      if (modalTitle) modalTitle.textContent = 'Denah Lantai ' + floorItem.lantai;
      if (modalMapBox) {
        modalMapBox.style.aspectRatio = String(floorItem.ratio);
        modalMapBox.innerHTML = floorItem.svg;
      }
      if (modalDenahLink && floorItem.href) {
        modalDenahLink.setAttribute('href', floorItem.href);
      }
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closePreviewModal() {
      if (!modalEl) return;
      modalEl.hidden = true;
      document.body.style.overflow = '';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closePreviewModal);
    if (modalEl) {
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closePreviewModal();
      });
    }
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalEl && !modalEl.hidden) closePreviewModal();
    });

    function buildFloorCardHtml(item, gedungLabel, extraClass) {
      return (
        '<div class="' + extraClass + '">' +
          '<figure class="floor-figure">' +
            '<div class="floor-frame">' +
              '<button type="button" class="floor-zoom-btn" data-zoom-lantai="' + item.lantai + '" aria-label="Perbesar Denah Lantai ' + item.lantai + '" title="Perbesar Tampilan Denah">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>' +
              '</button>' +
              '<div class="floor-svg-box" data-zoom-lantai="' + item.lantai + '" style="aspect-ratio:' + item.ratio + '">' +
                '<div style="width:100%;height:100%;pointer-events:none;user-select:none;" aria-hidden="true">' +
                  item.svg +
                '</div>' +
              '</div>' +
            '</div>' +
            '<figcaption class="floor-caption">' +
              '<span class="floor-caption__title">Lantai ' + item.lantai + '</span>' +
              '<span class="floor-caption__bar"></span>' +
              '<span class="floor-caption__sub">' + gedungLabel + '</span>' +
            '</figcaption>' +
          '</figure>' +
        '</div>'
      );
    }

    function renderFloors() {
      if (!sliderContainer) return;
      var gedung = getActiveGedung();
      var floors = gedung.floors;
      var totalPages = Math.ceil(floors.length / cardsPerPage);
      if (slideIndex >= totalPages) slideIndex = 0;

      if (totalPages <= 1) {
        var htmlSingle = '<div class="floor-grid-single">';
        floors.forEach(function (item) {
          htmlSingle += buildFloorCardHtml(
            item,
            gedung.label,
            cardsPerPage === 2 ? 'floor-card-col floor-card-col--half' : 'floor-card-col'
          );
        });
        htmlSingle += '</div>';
        sliderContainer.innerHTML = htmlSingle;
      } else {
        var pagesHtml = '';
        for (var i = 0; i < floors.length; i += cardsPerPage) {
          var chunk = floors.slice(i, i + cardsPerPage);
          pagesHtml += '<div class="floor-slide-page">';
          chunk.forEach(function (item) {
            pagesHtml += buildFloorCardHtml(
              item,
              gedung.label,
              cardsPerPage === 2 ? 'floor-card-col floor-card-col--half' : 'floor-card-col'
            );
          });
          pagesHtml += '</div>';
        }

        var dotsHtml = '<div class="dot-indicator dot-indicator--light" role="tablist" aria-label="Indikator slide">';
        for (var d = 0; d < totalPages; d++) {
          dotsHtml +=
            '<button type="button" role="tab" aria-selected="' + (d === slideIndex) + '" aria-label="Slide ' + (d + 1) + '" data-floor-dot="' + d + '" class="dot-indicator__btn' + (d === slideIndex ? ' is-active' : '') + '"></button>';
        }
        dotsHtml += '</div>';

        sliderContainer.innerHTML =
          '<div class="relative w-full">' +
            '<div id="floor-slider-track" class="floor-slider-track">' + pagesHtml + '</div>' +
            '<div class="floor-controls">' +
              '<button type="button" id="floor-prev-btn" class="floor-arrow-btn" aria-label="Halaman sebelumnya"' + (slideIndex === 0 ? ' disabled' : '') + '>' +
                '<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>' +
              '</button>' +
              dotsHtml +
              '<button type="button" id="floor-next-btn" class="floor-arrow-btn" aria-label="Halaman berikutnya"' + (slideIndex >= totalPages - 1 ? ' disabled' : '') + '>' +
                '<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>' +
              '</button>' +
            '</div>' +
          '</div>';

        attachSliderEvents(totalPages);
      }

      var zoomTriggers = sliderContainer.querySelectorAll('[data-zoom-lantai]');
      zoomTriggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (sliderContainer.dataset.justDragged === 'true') return;
          var lantaiNum = Number(btn.getAttribute('data-zoom-lantai'));
          var found = floors.find(function (f) { return f.lantai === lantaiNum; });
          if (found) openPreviewModal(found, gedung.label);
        });
      });
    }

    function attachSliderEvents(totalPages) {
      var track = document.getElementById('floor-slider-track');
      var prevBtn = document.getElementById('floor-prev-btn');
      var nextBtn = document.getElementById('floor-next-btn');
      var dotBtns = sliderContainer.querySelectorAll('[data-floor-dot]');

      function syncControls() {
        if (prevBtn) prevBtn.disabled = slideIndex === 0;
        if (nextBtn) nextBtn.disabled = slideIndex >= totalPages - 1;
        dotBtns.forEach(function (dot, idx) {
          dot.classList.toggle('is-active', idx === slideIndex);
          dot.setAttribute('aria-selected', String(idx === slideIndex));
        });
      }

      function goToSlide(idx) {
        slideIndex = Math.max(0, Math.min(totalPages - 1, idx));
        if (track) {
          track.scrollTo({ left: slideIndex * track.clientWidth, behavior: 'smooth' });
        }
        syncControls();
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(slideIndex - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(slideIndex + 1); });
      dotBtns.forEach(function (dot) {
        dot.addEventListener('click', function () {
          goToSlide(Number(dot.getAttribute('data-floor-dot')));
        });
      });

      if (track) {
        var raf = null;
        track.addEventListener('scroll', function () {
          if (raf) cancelAnimationFrame(raf);
          raf = requestAnimationFrame(function () {
            if (!track.clientWidth) return;
            var newIdx = Math.min(totalPages - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
            if (newIdx !== slideIndex) {
              slideIndex = newIdx;
              syncControls();
            }
          });
        });

        var isDown = false;
        var isDragging = false;
        var startX = 0;
        var startScroll = 0;

        track.addEventListener('pointerdown', function (e) {
          if (e.button !== 0) return;
          isDown = true;
          isDragging = false;
          startX = e.clientX;
          startScroll = track.scrollLeft;
        });

        track.addEventListener('pointermove', function (e) {
          if (!isDown) return;
          var dx = e.clientX - startX;
          if (!isDragging && Math.abs(dx) > 4) {
            isDragging = true;
            track.classList.add('is-dragging');
            sliderContainer.dataset.justDragged = 'true';
          }
          if (isDragging) {
            track.scrollLeft = startScroll - dx;
          }
        });

        function endDrag() {
          if (!isDown) return;
          isDown = false;
          track.classList.remove('is-dragging');
          setTimeout(function () {
            sliderContainer.dataset.justDragged = 'false';
          }, 50);
        }

        track.addEventListener('pointerup', endDrag);
        track.addEventListener('pointercancel', endDrag);
      }
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeKey = btn.getAttribute('data-gedung-tab');
        slideIndex = 0;
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderFloors();
      });
    });

    window.addEventListener('resize', function () {
      var nextPerPage = window.innerWidth >= 768 ? 2 : 1;
      if (nextPerPage !== cardsPerPage) {
        cardsPerPage = nextPerPage;
        renderFloors();
      }
    });

    renderFloors();

    var CANVAS_W = 1161;
    var CANVAS_H = 409;
    var SLOTS = [
      { left: 0, top: 88, width: 77, height: 240, radius: 40, img: { left: 10.5, top: 12, width: 56, height: 216, radius: 26 } },
      { left: 121, top: 50, width: 101, height: 315, radius: 40, img: { left: 13.5, top: 16, width: 74, height: 283, radius: 26 } },
      { left: 266, top: 0, width: 629, height: 409, radius: 40, img: { left: 327, top: 20, width: 286, height: 368, radius: 40 } },
      { left: 939, top: 50, width: 101, height: 315, radius: 40, img: { left: 13.5, top: 16, width: 74, height: 283, radius: 26 } },
      { left: 1084, top: 88, width: 77, height: 240, radius: 40, img: { left: 10.5, top: 12, width: 56, height: 216, radius: 26 } },
    ];

    var stageOuter = document.getElementById('testimonial-stage-outer');
    var stage = document.getElementById('testimonial-stage');
    var dotsWrap = document.getElementById('testimonial-dots');
    var activeTestimonial = 0;
    var n = data.testimonials.length;
    var half = Math.floor(n / 2);

    if (stage && stageOuter && dotsWrap) {

      stage.innerHTML = data.testimonials
        .map(function (item, i) {
          return (
            '<div class="carousel-card" role="button" tabindex="0" data-testi-idx="' + i + '" aria-label="Testimoni ' + (i + 1) + '">' +
              '<div class="carousel-img-box">' +
                '<img src="' + item.src + '" alt="Foto testimoni ' + (i + 1) + '" draggable="false" class="carousel-img" style="object-position:' + item.focusX + '% top" />' +
              '</div>' +
              '<p class="carousel-quote">' + item.quote + '</p>' +
              '<p class="carousel-role">— ' + item.role + '</p>' +
            '</div>'
          );
        })
        .join('');

      dotsWrap.innerHTML = data.testimonials
        .map(function (_, i) {
          return '<button type="button" role="tab" aria-label="Slide ' + (i + 1) + '" data-testi-dot="' + i + '" class="dot-indicator__btn"></button>';
        })
        .join('');

      var cards = stage.querySelectorAll('.carousel-card');
      var tDots = dotsWrap.querySelectorAll('.dot-indicator__btn');

      function layoutCarousel() {
        cards.forEach(function (card, i) {
          var offset = ((i - activeTestimonial + n + half) % n) - half;
          var slot = SLOTS[offset + 2];
          var isActive = offset === 0;

          card.classList.toggle('is-active', isActive);
          card.setAttribute('aria-current', String(isActive));
          card.style.left = slot.left + 'px';
          card.style.top = slot.top + 'px';
          card.style.width = slot.width + 'px';
          card.style.height = slot.height + 'px';
          card.style.borderRadius = slot.radius + 'px';
          card.style.zIndex = String(30 - Math.abs(offset) * 5);

          var imgBox = card.querySelector('.carousel-img-box');
          if (imgBox) {
            imgBox.style.left = slot.img.left + 'px';
            imgBox.style.top = slot.img.top + 'px';
            imgBox.style.width = slot.img.width + 'px';
            imgBox.style.height = slot.img.height + 'px';
            imgBox.style.borderRadius = slot.img.radius + 'px';
          }
        });

        tDots.forEach(function (dot, i) {
          var active = i === activeTestimonial;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-selected', String(active));
        });
      }

      function updateStageScale() {
        var scale = Math.min(1, stageOuter.clientWidth / CANVAS_W);
        stage.style.transform = 'scale(' + scale + ')';
        stageOuter.style.height = CANVAS_H * scale + 'px';
      }

      cards.forEach(function (card) {
        card.addEventListener('click', function () {
          activeTestimonial = Number(card.getAttribute('data-testi-idx'));
          layoutCarousel();
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activeTestimonial = Number(card.getAttribute('data-testi-idx'));
            layoutCarousel();
          }
        });
      });

      tDots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          activeTestimonial = Number(dot.getAttribute('data-testi-dot'));
          layoutCarousel();
        });
      });

      if ('ResizeObserver' in window) {
        new ResizeObserver(updateStageScale).observe(stageOuter);
      } else {
        window.addEventListener('resize', updateStageScale);
      }

      layoutCarousel();
      updateStageScale();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanding);
  } else {
    initLanding();
  }
})();
