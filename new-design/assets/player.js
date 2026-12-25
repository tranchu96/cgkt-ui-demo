/**
 * Bình Vũ LMS — Professional Video Player & Curriculum Progress Sync (assets/player.js)
 * Dual-mode: Native HTML5 <video> (when data-video-src is provided by Backend)
 *            + Interactive HiDPI Canvas Lecture Engine (100% offline-capable demo).
 */
(function () {
  const STORAGE_KEY = 'bv-lms-tt99-progress';
  const stage = document.getElementById('bv-video-stage');
  const videoEl = document.getElementById('bv-video-el');
  const canvasEl = document.getElementById('bv-lecture-canvas');
  if (!stage || !canvasEl) return;

  const ctx = canvasEl.getContext('2d');
  const posterTitle = document.getElementById('active-lesson-title');
  const posterDur = document.getElementById('active-lesson-dur');
  const barTitle = document.getElementById('player-bar-title');
  const playToggleBtn = document.getElementById('bv-play-toggle');
  const bigPlayBtn = document.getElementById('bv-big-play');
  const seekWrap = document.getElementById('bv-seek-wrap');
  const seekFill = document.getElementById('bv-seek-fill');
  const seekTip = document.getElementById('bv-seek-tip');
  const timeLabel = document.getElementById('bv-time-label');
  const muteBtn = document.getElementById('bv-mute-btn');
  const volRange = document.getElementById('bv-vol-range');
  const speedWrap = document.getElementById('bv-speed-wrap');
  const speedBtn = document.getElementById('bv-speed-btn');
  const fsBtn = document.getElementById('bv-fs-btn');
  const completeNextBtn = document.getElementById('bv-complete-next');
  const courseBadge = document.getElementById('course-progress-badge');
  const courseBar = document.getElementById('course-progress-bar');
  const qaLessonIdInput = document.getElementById('qa-lesson-id');
  const qaLessonBadge = document.getElementById('qa-lesson-badge');

  const LESSONS = {
    '1.1': {
      title: 'Bài 1.1: Bối cảnh ban hành & Phạm vi áp dụng Thông tư 99/2025/TT-BTC',
      dur: '25:10',
      slides: [
        'Hiệu lực thi hành & đối tượng doanh nghiệp chuyển đổi từ TT200',
        'Điểm mới cốt lõi trong hệ thống chứng từ & sổ kế toán tự chủ',
        'Nguyên tắc trình bày trung thực bản chất giao dịch kinh tế',
        'Checklist 5 việc kế toán trưởng cần rà soát trước kỳ BCTC'
      ]
    },
    '1.2': {
      title: 'Bài 1.2: Bảng đối chiếu chuyển đổi Hệ thống Tài khoản (TT200 → TT99)',
      dur: '40:00',
      slides: [
        'Các tài khoản đổi tên, gộp mã và bổ sung mới theo Thông tư 99',
        'Hướng dẫn chuyển đổi số dư đầu kỳ mẫu trên Excel thực hành',
        'Xử lý công nợ, hàng tồn kho & tài sản cố định khi chuyển tiếp',
        'Đối chiếu tránh lệch chỉ tiêu Bảng cân đối kế toán'
      ]
    },
    '2.1': {
      title: 'Bài 2.1: Trình bày Chính sách Kế toán Trọng yếu trên BCTC',
      dur: '32:15',
      slides: [
        'Phân biệt chính sách trọng yếu vs thông tin phụ lục hình thức',
        'Phương pháp xác định ngưỡng trọng yếu theo quy mô doanh nghiệp',
        'Cách diễn giải xét đoán và ước tính kế toán rõ ràng, mạch lạc',
        'Liên kết số liệu giữa Bảng CĐKT, KQKD và Thuyết minh'
      ]
    },
    '2.2': {
      title: 'Bài 2.2: Thuyết minh BCTC giảm rủi ro "bóp méo số liệu"',
      dur: '35:20',
      slides: [
        'Mang tính ĐỘT PHÁ: Đi sâu vào bản chất thông tin tài chính',
        'Trình bày đầy đủ xét đoán, giá trị hợp lý & ước tính trọng yếu',
        'Công bố chi tiết quản trị rủi ro tín dụng, thanh khoản, thị trường',
        'Giảm thiểu rủi ro sai sót & bảo vệ doanh nghiệp khi quyết toán'
      ]
    },
    '2.3': {
      title: 'Bài 2.3: Quản trị rủi ro Tín dụng, Thanh khoản & Sai phạm Hóa đơn',
      dur: '28:40',
      slides: [
        'Phân tích tuổi nợ phải thu & trích lập dự phòng chuẩn xác',
        'Kiểm soát dòng tiền & hệ số khả năng thanh toán ngắn hạn',
        'Cập nhật Nghị định 310/2025 về thời điểm lập hóa đơn điện tử',
        'Case study xử lý tình huống thực tế từ Hội thảo MISA 1.000 khách'
      ]
    },
    '3.1': {
      title: 'Bài 3.1: Đối chiếu Kế toán & Luật Thuế TNDN 67/2025/QH15',
      dur: '50:00',
      slides: [
        'Xử lý chênh lệch tạm thời & chênh lệch vĩnh viễn cuối năm',
        'Chi phí được trừ & chứng từ hợp lệ theo quy định 2026',
        'Tạm nộp thuế TNDN tối thiểu 80% và quyết toán đúng hạn',
        'Tổng kết & hướng dẫn nộp bài kiểm tra cuối khóa'
      ]
    }
  };

  // Load presenter avatar for canvas PiP
  const speakerImg = new Image();
  speakerImg.src = '../media/images/real-avatar-portrait.jpg';

  const parseDur = (str) => {
    const [m, s] = (str || '30:00').split(':').map(Number);
    return (m || 0) * 60 + (s || 0);
  };
  const fmtTime = (sec) => {
    const t = Math.max(0, Math.floor(sec));
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  let completedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '["1.1","1.2","2.1"]'));
  let activeId = '2.2';
  let useNativeVideo = false;
  let playing = false;
  let simTime = 0;
  let simDuration = parseDur(LESSONS['2.2'].dur);
  let speed = 1;
  let volume = 0.85;
  let muted = false;
  let lastTs = 0;
  let rafId = null;

  const iconPlay = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  const iconPause = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  const iconVol = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const iconMute = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  const syncSidebarUI = () => {
    const lessonBtns = Array.from(document.querySelectorAll('[data-lesson-id]'));
    lessonBtns.forEach((btn) => {
      const id = btn.dataset.lessonId;
      const done = completedSet.has(id);
      const isCur = id === activeId;
      btn.classList.toggle('btn-primary', isCur);
      btn.classList.toggle('btn-ghost', !isCur);
      const prefix = btn.querySelector('.lesson-status-icon');
      if (prefix) prefix.textContent = isCur ? '▶' : done ? '✓' : '○';
    });

    // Update chapter counters
    document.querySelectorAll('[data-chapter-box]').forEach((box) => {
      const btns = Array.from(box.querySelectorAll('[data-lesson-id]'));
      const doneCount = btns.filter((b) => completedSet.has(b.dataset.lessonId)).length;
      const badge = box.querySelector('.chapter-badge');
      if (badge) {
        badge.textContent = doneCount === btns.length ? `${doneCount}/${btns.length} ✓` : `${doneCount}/${btns.length}`;
        badge.className = `badge chapter-badge ${doneCount === btns.length ? 'badge-success' : 'badge-warning'}`;
      }
    });

    // Update top course progress (15 base lessons + completed in visible chapters)
    const totalCourse = 24;
    const baseDone = 15;
    const doneTotal = Math.min(totalCourse, baseDone + completedSet.size);
    const pct = Math.round((doneTotal / totalCourse) * 100);
    if (courseBadge) courseBadge.textContent = `Tiến độ: ${doneTotal}/${totalCourse} buổi (${pct}%)`;
    if (courseBar) courseBar.style.width = `${pct}%`;
  };

  const drawLectureFrame = (nowMs) => {
    const w = canvasEl.width;
    const h = canvasEl.height;
    const lesson = LESSONS[activeId] || LESSONS['2.2'];
    const progress = simDuration > 0 ? simTime / simDuration : 0;
    const activeSlide = Math.min(lesson.slides.length - 1, Math.floor(progress * lesson.slides.length));

    // Executive navy-forest background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0B1D2E');
    grad.addColorStop(0.65, '#0F2942');
    grad.addColorStop(1, '#1A3A24');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle grid accent
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }

    // Top bar
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(0, 0, w, 62);
    ctx.fillStyle = '#84CC16';
    ctx.beginPath();
    ctx.roundRect(28, 16, 130, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#09110D';
    ctx.font = '700 13px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('BÌNH VŨ LMS', 46, 36);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 15px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(lesson.title.slice(0, 62), 174, 36);

    ctx.fillStyle = '#BEF264';
    ctx.font = '700 12px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('● HD 1080p', w - 108, 35);

    // Left Slide Card
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.beginPath();
    ctx.roundRect(28, 84, w * 0.62, h - 150, 16);
    ctx.fill();

    ctx.fillStyle = '#4D7C0F';
    ctx.font = '700 13px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(`NỘI DUNG TRỌNG TÂM • PHẦN ${activeSlide + 1}/${lesson.slides.length}`, 54, 122);

    ctx.fillStyle = '#0F2942';
    ctx.font = '800 22px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(lesson.title.split(':')[0] + ' — Bài giảng Thực chiến', 54, 156);

    // Slide bullet items
    lesson.slides.forEach((text, i) => {
      const y = 192 + i * 68;
      const isCur = i === activeSlide;
      const isPast = i < activeSlide;
      ctx.fillStyle = isCur ? '#ECFCCB' : '#F8FAF5';
      ctx.strokeStyle = isCur ? '#4D7C0F' : '#DCE5D3';
      ctx.lineWidth = isCur ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(54, y, w * 0.62 - 52, 52, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isCur ? '#3F6212' : isPast ? '#15803D' : '#64748B';
      ctx.font = '700 14px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(isPast ? '✓' : `0${i + 1}`, 70, y + 31);

      ctx.fillStyle = isCur ? '#0F2942' : '#475569';
      ctx.font = `${isCur ? '700' : '500'} 14px "Be Vietnam Pro", system-ui, sans-serif`;
      ctx.fillText(text, 104, y + 31);
    });

    // Right Presenter PiP Card
    const pipX = w * 0.62 + 48;
    const pipW = w - pipX - 28;
    ctx.fillStyle = 'rgba(17, 28, 22, 0.9)';
    ctx.strokeStyle = 'rgba(132, 204, 22, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pipX, 84, pipW, h - 150, 16);
    ctx.fill();
    ctx.stroke();

    if (speakerImg.complete && speakerImg.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pipX + 14, 98, pipW - 28, (h - 150) * 0.68, 12);
      ctx.clip();
      const imgAspect = speakerImg.naturalWidth / speakerImg.naturalHeight;
      const boxW = pipW - 28;
      const boxH = (h - 150) * 0.68;
      const drawH = boxW / imgAspect;
      ctx.drawImage(speakerImg, pipX + 14, 98, boxW, Math.max(boxH, drawH));
      ctx.restore();
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 15px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('Ms. Vũ Thị Bình', pipX + 18, h - 142);
    ctx.fillStyle = '#BEF264';
    ctx.font = '500 12px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('Chuyên gia Tài chính & Thuế • 23+ năm KN', pipX + 18, h - 122);

    // Animated voice waveform bars while playing
    const bars = 14;
    for (let b = 0; b < bars; b++) {
      const amp = playing ? (0.35 + 0.65 * Math.abs(Math.sin(nowMs / 170 + b * 0.7))) : 0.2;
      const bh = Math.round(amp * 20);
      ctx.fillStyle = playing ? '#84CC16' : 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.roundRect(pipX + 18 + b * 14, h - 86 - bh, 8, bh, 4);
      ctx.fill();
    }
  };

  const updateControlsUI = () => {
    const cur = useNativeVideo ? (videoEl.currentTime || 0) : simTime;
    const dur = useNativeVideo ? (videoEl.duration || simDuration) : simDuration;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    if (seekFill) seekFill.style.width = `${pct}%`;
    if (timeLabel) timeLabel.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    if (playToggleBtn) playToggleBtn.innerHTML = playing ? iconPause : iconPlay;
    if (muteBtn) muteBtn.innerHTML = (muted || volume === 0) ? iconMute : iconVol;
    stage.classList.toggle('is-paused', !playing);
  };

  const loop = (now) => {
    if (!useNativeVideo) {
      if (playing && lastTs) {
        const dt = (now - lastTs) / 1000;
        simTime += dt * speed;
        if (simTime >= simDuration) {
          simTime = simDuration;
          playing = false;
          completedSet.add(activeId);
          localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSet]));
          syncSidebarUI();
          BV.toast('Đã hoàn thành bài giảng! Bạn có thể chuyển sang bài tiếp theo.');
        }
      }
      drawLectureFrame(now);
    }
    lastTs = now;
    updateControlsUI();
    rafId = requestAnimationFrame(loop);
  };

  const play = () => {
    stage.classList.add('is-started');
    playing = true;
    lastTs = performance.now();
    if (useNativeVideo) videoEl.play().catch(() => {});
    updateControlsUI();
  };
  const pause = () => {
    playing = false;
    if (useNativeVideo) videoEl.pause();
    updateControlsUI();
  };
  const togglePlay = () => (playing ? pause() : play());

  const seekTo = (sec) => {
    const dur = useNativeVideo ? (videoEl.duration || simDuration) : simDuration;
    const clamped = Math.max(0, Math.min(dur, sec));
    if (useNativeVideo) videoEl.currentTime = clamped;
    else simTime = clamped;
    updateControlsUI();
  };

  const loadLesson = (id, autoPlay = true, videoSrc = '') => {
    const info = LESSONS[id];
    if (!info) return;
    activeId = id;
    simDuration = parseDur(info.dur);
    simTime = 0;

    if (posterTitle) posterTitle.textContent = info.title;
    if (posterDur) posterDur.textContent = `Thời lượng: ${info.dur} • Giảng viên: Ms. Vũ Thị Bình`;
    if (barTitle) barTitle.textContent = info.title;
    if (qaLessonIdInput) qaLessonIdInput.value = id;
    if (qaLessonBadge) qaLessonBadge.textContent = `Bài ${id}`;

    if (videoSrc && videoEl) {
      useNativeVideo = true;
      videoEl.src = videoSrc;
      videoEl.style.display = 'block';
      canvasEl.style.display = 'none';
      videoEl.playbackRate = speed;
      videoEl.volume = muted ? 0 : volume;
    } else {
      useNativeVideo = false;
      if (videoEl) { videoEl.pause(); videoEl.style.display = 'none'; }
      canvasEl.style.display = 'block';
    }

    syncSidebarUI();
    if (autoPlay) play();
    else pause();
  };

  // Event bindings
  let controlsTimer = null;
  const flashControls = () => {
    stage.classList.add('controls-visible');
    if (controlsTimer) clearTimeout(controlsTimer);
    controlsTimer = setTimeout(() => {
      if (playing) stage.classList.remove('controls-visible');
    }, 3200);
  };

  if (bigPlayBtn) bigPlayBtn.addEventListener('click', () => { play(); flashControls(); BV.toast(`Đang phát ${LESSONS[activeId].title}`); });
  if (playToggleBtn) playToggleBtn.addEventListener('click', () => { togglePlay(); flashControls(); });
  const handleStageTap = (e) => {
    if (e.pointerType === 'touch' && playing && !stage.classList.contains('controls-visible')) {
      flashControls();
      return;
    }
    togglePlay();
    if (playing) flashControls();
  };
  canvasEl.addEventListener('pointerup', (e) => { if (e.button === 0 || e.pointerType === 'touch') handleStageTap(e); });
  videoEl?.addEventListener('pointerup', (e) => { if (e.button === 0 || e.pointerType === 'touch') handleStageTap(e); });
  canvasEl.addEventListener('dblclick', () => fsBtn && fsBtn.click());

  document.getElementById('bv-rew-btn')?.addEventListener('click', () => seekTo((useNativeVideo ? videoEl.currentTime : simTime) - 10));
  document.getElementById('bv-fwd-btn')?.addEventListener('click', () => seekTo((useNativeVideo ? videoEl.currentTime : simTime) + 10));

  if (seekWrap) {
    const calcTimeAt = (clientX) => {
      const rect = seekWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const dur = useNativeVideo ? (videoEl.duration || simDuration) : simDuration;
      return { ratio, sec: ratio * dur };
    };
    seekWrap.addEventListener('mousemove', (e) => {
      const { ratio, sec } = calcTimeAt(e.clientX);
      if (seekTip) { seekTip.style.left = `${ratio * 100}%`; seekTip.textContent = fmtTime(sec); }
    });
    seekWrap.addEventListener('click', (e) => {
      const { sec } = calcTimeAt(e.clientX);
      seekTo(sec);
      if (!stage.classList.contains('is-started')) play();
      flashControls();
    });
    seekWrap.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      const { sec } = calcTimeAt(e.touches[0].clientX);
      seekTo(sec);
      if (!stage.classList.contains('is-started')) play();
      flashControls();
    }, { passive: true });
    seekWrap.addEventListener('touchmove', (e) => {
      if (!e.touches.length) return;
      const { sec } = calcTimeAt(e.touches[0].clientX);
      seekTo(sec);
      flashControls();
    }, { passive: true });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      muted = !muted;
      if (useNativeVideo) videoEl.muted = muted;
      if (volRange) volRange.value = muted ? 0 : volume;
      updateControlsUI();
    });
  }
  if (volRange) {
    volRange.addEventListener('input', () => {
      volume = parseFloat(volRange.value);
      muted = volume === 0;
      if (useNativeVideo) { videoEl.volume = volume; videoEl.muted = muted; }
      updateControlsUI();
    });
  }

  if (speedBtn && speedWrap) {
    speedBtn.addEventListener('click', (e) => { e.stopPropagation(); speedWrap.classList.toggle('open'); });
    speedWrap.querySelectorAll('.bv-speed-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        speed = parseFloat(opt.dataset.speed);
        if (useNativeVideo) videoEl.playbackRate = speed;
        speedBtn.textContent = `${speed}x`;
        speedWrap.querySelectorAll('.bv-speed-opt').forEach((o) => o.classList.remove('active'));
        opt.classList.add('active');
        speedWrap.classList.remove('open');
      });
    });
    document.addEventListener('click', () => speedWrap.classList.remove('open'));
  }

  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) stage.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.();
    });
  }

  // Sidebar lesson selection
  document.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      loadLesson(btn.dataset.lessonId, true, btn.dataset.videoSrc || '');
      BV.toast(`Đang phát ${LESSONS[btn.dataset.lessonId].title}`);
    });
  });

  // Complete & Next lesson
  if (completeNextBtn) {
    completeNextBtn.addEventListener('click', () => {
      completedSet.add(activeId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSet]));
      const ids = Array.from(document.querySelectorAll('[data-lesson-id]')).map((b) => b.dataset.lessonId);
      const nextIdx = ids.indexOf(activeId) + 1;
      if (nextIdx < ids.length) {
        loadLesson(ids[nextIdx], true, document.querySelector(`[data-lesson-id="${ids[nextIdx]}"]`)?.dataset.videoSrc || '');
        BV.toast(`Đã hoàn thành! Chuyển sang ${LESSONS[ids[nextIdx]].title}`);
      } else {
        syncSidebarUI();
        BV.toast('Chúc mừng! Bạn đã hoàn thành toàn bộ các buổi học trong chương trình.');
      }
    });
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.code === 'Space' || e.key.toLowerCase() === 'k') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowLeft') seekTo((useNativeVideo ? videoEl.currentTime : simTime) - 10);
    else if (e.key === 'ArrowRight') seekTo((useNativeVideo ? videoEl.currentTime : simTime) + 10);
    else if (e.key.toLowerCase() === 'm' && muteBtn) muteBtn.click();
    else if (e.key.toLowerCase() === 'f' && fsBtn) fsBtn.click();
  });

  // Init
  loadLesson('2.2', false);
  rafId = requestAnimationFrame(loop);

  // Lecture Q&A Form (Attachment <= 10MB + Validation)
  const qaForm = document.getElementById('bv-lecture-qa-form');
  if (qaForm) {
    const qaQuestion = document.getElementById('qa-question');
    const qaQuestionErr = document.getElementById('qa-question-error');
    const qaFileInput = document.getElementById('qa-file-input');
    const qaAttachBtn = document.getElementById('qa-attach-btn');
    const qaFileHint = document.getElementById('qa-file-hint');
    const qaFileChip = document.getElementById('qa-file-chip');
    const qaFileName = document.getElementById('qa-file-name');
    const qaFileRemove = document.getElementById('qa-file-remove');
    const qaFileErr = document.getElementById('qa-file-error');

    const MAX_FILE_BYTES = 10 * 1024 * 1024;
    const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'application/pdf']);
    const ALLOWED_EXT_RE = /\.(png|jpe?g|webp|pdf)$/i;
    let selectedFile = null;

    const formatFileSize = (bytes) => {
      if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    };

    const clearFileError = () => {
      if (!qaFileErr) return;
      qaFileErr.textContent = '';
      qaFileErr.classList.remove('show');
    };

    const showFileError = (msg) => {
      if (qaFileErr) {
        qaFileErr.textContent = msg;
        qaFileErr.classList.add('show');
      }
      if (window.BV?.toast) BV.toast(msg);
    };

    const setAttachment = (file) => {
      selectedFile = file || null;
      if (selectedFile) {
        qaFileName.textContent = `${selectedFile.name} (${formatFileSize(selectedFile.size)})`;
        qaFileChip.hidden = false;
        qaFileHint.hidden = true;
      } else {
        qaFileInput.value = '';
        qaFileName.textContent = '';
        qaFileChip.hidden = true;
        qaFileHint.hidden = false;
      }
    };

    const validateQuestion = () => {
      const val = qaQuestion.value.trim();
      const valid = val.length >= 5;
      qaQuestion.classList.toggle('is-invalid', !valid);
      qaQuestion.classList.toggle('is-valid', valid);
      if (qaQuestionErr) qaQuestionErr.classList.toggle('show', !valid);
      return valid;
    };

    qaQuestion.addEventListener('input', () => {
      if (qaQuestion.classList.contains('is-invalid') || qaQuestion.value.trim().length >= 5) {
        validateQuestion();
      }
    });
    qaQuestion.addEventListener('blur', validateQuestion);

    qaAttachBtn.addEventListener('click', () => qaFileInput.click());

    qaFileInput.addEventListener('change', () => {
      clearFileError();
      const file = qaFileInput.files?.[0];
      if (!file) return;

      const isAllowedType = ALLOWED_TYPES.has(file.type) || ALLOWED_EXT_RE.test(file.name);
      if (!isAllowedType) {
        setAttachment(null);
        showFileError('Định dạng không hợp lệ. Vui lòng chọn tệp ảnh (PNG, JPG, WEBP) hoặc PDF.');
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setAttachment(null);
        showFileError('Tệp vượt quá dung lượng tối đa 10MB.');
        return;
      }
      setAttachment(file);
    });

    qaFileRemove.addEventListener('click', () => {
      clearFileError();
      setAttachment(null);
    });

    qaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateQuestion()) {
        if (window.BV?.toast) BV.toast('Vui lòng nhập nội dung câu hỏi tối thiểu 5 ký tự.');
        qaQuestion.focus();
        return;
      }
      const lessonId = qaLessonIdInput?.value || activeId;
      const attachNote = selectedFile ? ` (kèm ${selectedFile.name})` : '';
      if (window.BV?.toast) {
        BV.toast(`Đã gửi câu hỏi cho Bài ${lessonId}${attachNote}! Giảng viên sẽ hỗ trợ sớm nhất.`);
      }
      qaForm.reset();
      qaQuestion.classList.remove('is-valid', 'is-invalid');
      if (qaQuestionErr) qaQuestionErr.classList.remove('show');
      clearFileError();
      setAttachment(null);
      if (qaLessonIdInput) qaLessonIdInput.value = activeId;
    });
  }
})();
