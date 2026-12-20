(() => {
  const DATA = window.LYMMA_DEMO_DATA;
  if (!DATA) return;

  const isTheater = document.body.classList.contains('theater-body');

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function probeVideoExists(url) {
    return new Promise((resolve) => {
      const v = document.createElement('video');
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        v.removeAttribute('src');
        v.load();
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), 1800);
      v.preload = 'metadata';
      v.onloadedmetadata = () => {
        clearTimeout(timer);
        done(v.videoWidth > 0);
      };
      v.onerror = () => {
        clearTimeout(timer);
        done(false);
      };
      v.src = url;
    });
  }

  /* =========================================================
     1. Main Cinema Video Stage (shared by index.html & theater.html)
     ========================================================= */
  const stageVideo = document.getElementById('stage-video');
  const stageViewport = document.getElementById('stage-viewport');
  const stageOverlay = document.getElementById('main-slot-overlay');
  const stageBadge = document.getElementById('stage-badge');
  const stageTitle = document.getElementById('stage-title');
  const stageCues = document.getElementById('stage-cues');
  const seekBar = document.getElementById('seek-bar');
  const timeReadout = document.getElementById('time-readout');
  const btnPlay = document.getElementById('btn-play');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnLoop = document.getElementById('btn-loop');
  const btnAuto = document.getElementById('btn-auto');
  const btnMute = document.getElementById('btn-mute');
  const btnFs = document.getElementById('btn-fs');
  const speedSelect = document.getElementById('speed-select');
  const localFileInput = document.getElementById('local-video-input');
  const playlistContainer = document.getElementById('playlist-items');
  const playlistTabs = document.querySelectorAll('.pl-tab');
  const theaterDock = document.getElementById('theater-dock');

  let chapters = DATA.chapters.map((c) => ({ ...c }));
  let currentIndex = 1; // Defaults to 01 iPhone full interaction unless main-demo.mp4 exists
  let activeFilter = 'all';
  let mainSlotReady = false;
  let localObjectUrl = null;
  let autoAdvance = true;
  let loopCurrent = false;

  function applyAspectClass(aspect) {
    if (!stageViewport) return;
    stageViewport.classList.remove('aspect-portrait', 'aspect-square', 'aspect-landscape');
    stageViewport.classList.add(`aspect-${aspect || 'landscape'}`);
  }

  function updatePlayButton() {
    if (!btnPlay || !stageVideo) return;
    btnPlay.textContent = stageVideo.paused ? '▶ 播放' : '⏸ 暂停';
  }

  function updateToggleButtons() {
    if (btnAuto) {
      btnAuto.classList.toggle('active', autoAdvance);
      btnAuto.textContent = autoAdvance ? '连播：开' : '连播：关';
    }
    if (btnLoop) {
      btnLoop.classList.toggle('active', loopCurrent);
      btnLoop.textContent = loopCurrent ? '循环：开' : '循环：关';
    }
    if (btnMute && stageVideo) {
      btnMute.textContent = stageVideo.muted ? '静音中' : '声音：开';
    }
  }

  function renderPlaylist() {
    if (playlistContainer) {
      playlistContainer.innerHTML = '';
      chapters.forEach((ch, idx) => {
        if (activeFilter !== 'all' && ch.category !== activeFilter) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pl-item${idx === currentIndex ? ' active' : ''}`;
        const statusTag = ch.isMainSlot
          ? (mainSlotReady ? '已就绪' : '待导入')
          : ch.duration;
        btn.innerHTML = `
          <span class="pl-num num">${ch.indexLabel}</span>
          <span>
            <div class="pl-name">${ch.shortTitle}</div>
            <div class="pl-cat">${ch.categoryLabel} · ${ch.resolution}</div>
          </span>
          <span class="pl-dur num">${statusTag}</span>
        `;
        btn.addEventListener('click', () => loadChapter(idx, true));
        playlistContainer.appendChild(btn);
      });
    }

    if (theaterDock) {
      theaterDock.innerHTML = '';
      chapters.forEach((ch, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `dock-pill${idx === currentIndex ? ' active' : ''}`;
        pill.textContent = `${ch.indexLabel} ${ch.shortTitle}`;
        pill.addEventListener('click', () => loadChapter(idx, true));
        theaterDock.appendChild(pill);
      });
    }
  }

  function loadChapter(idx, shouldPlay = false) {
    if (!stageVideo) return;
    currentIndex = (idx + chapters.length) % chapters.length;
    const ch = chapters[currentIndex];

    if (stageBadge) stageBadge.textContent = `${ch.indexLabel} · ${ch.categoryLabel}`;
    if (stageTitle) stageTitle.textContent = ch.title;

    if (stageCues) {
      stageCues.innerHTML = ch.cues.map((line) => `<li>${line}</li>`).join('');
    }

    applyAspectClass(ch.aspect);
    renderPlaylist();

    if (ch.isMainSlot && !mainSlotReady) {
      stageVideo.pause();
      stageVideo.removeAttribute('src');
      stageVideo.load();
      if (stageOverlay) stageOverlay.classList.add('visible');
      if (timeReadout) timeReadout.textContent = '00:00 / 00:00';
      if (seekBar) seekBar.value = 0;
      updatePlayButton();
      return;
    }

    if (stageOverlay) stageOverlay.classList.remove('visible');
    stageVideo.poster = ch.poster || '';
    stageVideo.src = ch.src;
    stageVideo.loop = loopCurrent;
    stageVideo.playbackRate = speedSelect ? Number(speedSelect.value) : 1;
    stageVideo.load();

    if (shouldPlay) {
      stageVideo.play().catch(() => {
        // Fallback for autoplay policy: mute and play
        stageVideo.muted = true;
        updateToggleButtons();
        stageVideo.play().catch(() => {});
      });
    }
    updatePlayButton();
  }

  function loadLocalVideoFile(file) {
    if (!file) return;
    if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
    localObjectUrl = URL.createObjectURL(file);
    mainSlotReady = true;
    const mainCh = chapters[0];
    mainCh.src = localObjectUrl;
    mainCh.title = `现场本地视频 · ${file.name}`;
    mainCh.shortTitle = `本地主视频 (${file.name.slice(0, 12)})`;
    mainCh.duration = '本地直播';
    mainCh.resolution = '本地文件';
    mainCh.cues = [
      `正在离线播放本机视频：${file.name}（未上传至任何服务器）`,
      '按 Space 播放/暂停，按 ← / → 可随时切回主仓 01–13 实景分镜',
      '按 F 进入全屏投屏，或在剧场页按 H 隐藏所有控件获得纯净大屏'
    ];
    loadChapter(0, true);
  }

  if (stageVideo) {
    stageVideo.addEventListener('loadedmetadata', () => {
      if (timeReadout) {
        timeReadout.textContent = `${formatTime(stageVideo.currentTime)} / ${formatTime(stageVideo.duration)}`;
      }
      // Dynamically adjust aspect for custom main video
      if (currentIndex === 0 && stageVideo.videoWidth && stageVideo.videoHeight) {
        const ratio = stageVideo.videoWidth / stageVideo.videoHeight;
        const aspect = ratio < 0.8 ? 'portrait' : (ratio < 1.18 ? 'square' : 'landscape');
        chapters[0].aspect = aspect;
        chapters[0].resolution = `${stageVideo.videoWidth}×${stageVideo.videoHeight}`;
        chapters[0].duration = formatTime(stageVideo.duration);
        applyAspectClass(aspect);
        renderPlaylist();
      }
    });

    stageVideo.addEventListener('timeupdate', () => {
      if (!stageVideo.duration) return;
      if (seekBar) seekBar.value = (stageVideo.currentTime / stageVideo.duration) * 100;
      if (timeReadout) {
        timeReadout.textContent = `${formatTime(stageVideo.currentTime)} / ${formatTime(stageVideo.duration)}`;
      }
    });

    stageVideo.addEventListener('play', updatePlayButton);
    stageVideo.addEventListener('pause', updatePlayButton);

    stageVideo.addEventListener('ended', () => {
      if (loopCurrent) return;
      if (autoAdvance) {
        let nextIdx = (currentIndex + 1) % chapters.length;
        if (nextIdx === 0 && !mainSlotReady) nextIdx = 1;
        loadChapter(nextIdx, true);
      } else {
        updatePlayButton();
      }
    });

    if (seekBar) {
      seekBar.addEventListener('input', () => {
        if (stageVideo.duration) {
          stageVideo.currentTime = (Number(seekBar.value) / 100) * stageVideo.duration;
        }
      });
    }

    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        if (currentIndex === 0 && !mainSlotReady) {
          loadChapter(1, true);
          return;
        }
        if (stageVideo.paused) {
          stageVideo.play().catch(() => {});
        } else {
          stageVideo.pause();
        }
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        let prevIdx = (currentIndex - 1 + chapters.length) % chapters.length;
        if (prevIdx === 0 && !mainSlotReady) prevIdx = chapters.length - 1;
        loadChapter(prevIdx, true);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        let nextIdx = (currentIndex + 1) % chapters.length;
        if (nextIdx === 0 && !mainSlotReady) nextIdx = 1;
        loadChapter(nextIdx, true);
      });
    }

    if (btnAuto) {
      btnAuto.addEventListener('click', () => {
        autoAdvance = !autoAdvance;
        if (autoAdvance) {
          loopCurrent = false;
          stageVideo.loop = false;
        }
        updateToggleButtons();
      });
    }

    if (btnLoop) {
      btnLoop.addEventListener('click', () => {
        loopCurrent = !loopCurrent;
        stageVideo.loop = loopCurrent;
        if (loopCurrent) autoAdvance = false;
        updateToggleButtons();
      });
    }

    if (btnMute) {
      btnMute.addEventListener('click', () => {
        stageVideo.muted = !stageVideo.muted;
        updateToggleButtons();
      });
    }

    if (speedSelect) {
      speedSelect.addEventListener('change', () => {
        stageVideo.playbackRate = Number(speedSelect.value);
      });
    }

    if (btnFs) {
      btnFs.addEventListener('click', () => {
        const target = isTheater ? document.documentElement : (stageViewport || stageVideo);
        if (!document.fullscreenElement) {
          target.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      });
    }

    // Local video file picker triggers
    document.querySelectorAll('[data-pick-local]').forEach((btn) => {
      btn.addEventListener('click', () => localFileInput?.click());
    });

    if (localFileInput) {
      localFileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) loadLocalVideoFile(file);
        localFileInput.value = '';
      });
    }

    // Start built-in reel button inside dropzone
    document.querySelectorAll('[data-start-reel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        autoAdvance = true;
        loopCurrent = false;
        updateToggleButtons();
        loadChapter(1, true);
      });
    });

    // Hero play button scrolls to stage & plays
    document.querySelectorAll('[data-jump-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stageEl = document.getElementById('demo-stage');
        stageEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        loadChapter(mainSlotReady ? 0 : 1, true);
      });
    });

    // Drag & Drop local video onto stage viewport
    if (stageViewport) {
      ['dragenter', 'dragover'].forEach((evt) => {
        stageViewport.addEventListener(evt, (e) => {
          e.preventDefault();
          stageViewport.classList.add('drag-over');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        stageViewport.addEventListener(evt, (e) => {
          e.preventDefault();
          stageViewport.classList.remove('drag-over');
        });
      });
      stageViewport.addEventListener('drop', (e) => {
        const file = e.dataTransfer?.files?.[0];
        if (file && file.type.startsWith('video/')) {
          loadLocalVideoFile(file);
        }
      });
    }

    playlistTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.dataset.filter || 'all';
        playlistTabs.forEach((t) => t.classList.toggle('active', t === tab));
        renderPlaylist();
      });
    });

    // Probe optional main-demo.mp4 in assets/videos/
    probeVideoExists(DATA.mainVideoPath).then((exists) => {
      if (exists) {
        mainSlotReady = true;
        chapters[0].title = 'Lymma 现场完整演示视频';
        chapters[0].shortTitle = '现场主演示视频';
        chapters[0].duration = '主视频';
        loadChapter(0, isTheater);
      } else {
        // Default immediately to flagship iPhone interactions demo unless ?c= is explicitly passed
        const params = new URLSearchParams(window.location.search);
        const rawC = params.get('c');
        const startParam = rawC !== null && rawC !== '' ? Number(rawC) : NaN;
        const startIdx = Number.isInteger(startParam) && startParam >= 0 && startParam < chapters.length
          ? startParam
          : 1;
        loadChapter(startIdx, isTheater);
      }
      updateToggleButtons();
    });
  }

  /* =========================================================
     2. Theater Mode Keyboard Shortcuts & HUD Toggle
     ========================================================= */
  const btnHud = document.getElementById('btn-hud');
  if (btnHud) {
    btnHud.addEventListener('click', () => {
      document.body.classList.toggle('hud-hidden');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (!stageVideo) return;
    // On index.html, only intercept when user is in theater or presses Escape for modal
    if (!isTheater) {
      if (e.key === 'Escape') closeBadgeModal();
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
      btnPlay?.click();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      btnNext?.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      btnPrev?.click();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      btnFs?.click();
    } else if (e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      btnAuto?.click();
    } else if (e.key === 'l' || e.key === 'L') {
      e.preventDefault();
      btnLoop?.click();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      btnMute?.click();
    } else if (e.key === 'h' || e.key === 'H') {
      e.preventDefault();
      document.body.classList.toggle('hud-hidden');
    } else if (e.key >= '0' && e.key <= '9') {
      const idx = Number(e.key);
      if (idx < chapters.length) {
        e.preventDefault();
        loadChapter(idx, true);
      }
    }
  });

  /* =========================================================
     3. Apple Watch Cold-Start Logo Animation Switcher
     ========================================================= */
  const launchVideo = document.getElementById('launch-video');
  const launchBtns = document.querySelectorAll('[data-launch-theme]');
  if (launchVideo && launchBtns.length) {
    launchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.launchTheme;
        launchBtns.forEach((b) => b.classList.toggle('active', b === btn));
        launchVideo.src = theme === 'light'
          ? 'assets/videos/lymma-logo-launch-light.mp4'
          : 'assets/videos/lymma-logo-launch-dark.mp4';
        launchVideo.currentTime = 0;
        launchVideo.play().catch(() => {});
      });
    });
  }

  /* =========================================================
     4. Vision 5-Exercise Interactive 2D Skeleton Switcher
     ========================================================= */
  const visionVideo = document.getElementById('vision-video');
  const visionTag = document.getElementById('vision-tag');
  const visionNote = document.getElementById('vision-note');
  const visionTabsEl = document.getElementById('vision-tabs');

  if (visionTabsEl && visionVideo) {
    let activeEx = 0;
    function selectExercise(idx) {
      activeEx = idx;
      const ex = DATA.exercises[idx];
      visionVideo.poster = ex.poster;
      visionVideo.src = ex.video;
      visionVideo.play().catch(() => {});
      if (visionTag) visionTag.textContent = `${ex.num} ${ex.name} · 14 关节 2D 骨架`;
      if (visionNote) visionNote.textContent = ex.summary;
      visionTabsEl.querySelectorAll('.ex-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === idx);
      });
    }

    visionTabsEl.innerHTML = DATA.exercises.map((ex, i) => `
      <button type="button" class="ex-btn${i === 0 ? ' active' : ''}" data-ex="${i}">
        <strong>${ex.num} ${ex.name}</strong>
        <span>${ex.focus}</span>
      </button>
    `).join('');

    visionTabsEl.querySelectorAll('.ex-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectExercise(Number(btn.dataset.ex)));
    });
    selectExercise(0);
  }

  /* =========================================================
     5. Mochi Room & Water Level Interactive Video Studio
     ========================================================= */
  const mochiVideo = document.getElementById('mochi-video');
  const mochiCaption = document.getElementById('mochi-caption');
  const mochiTabsEl = document.getElementById('mochi-tabs');

  if (mochiTabsEl && mochiVideo) {
    function selectMochi(idx) {
      const clip = DATA.mochiClips[idx];
      mochiVideo.poster = clip.poster;
      mochiVideo.src = clip.video;
      mochiVideo.play().catch(() => {});
      if (mochiCaption) mochiCaption.textContent = clip.caption;
      mochiTabsEl.querySelectorAll('.chip-tab').forEach((btn, i) => {
        btn.classList.toggle('active', i === idx);
      });
    }

    mochiTabsEl.innerHTML = DATA.mochiClips.map((c, i) => `
      <button type="button" class="chip-tab${i === 0 ? ' active' : ''}" data-mochi="${i}">${c.label}</button>
    `).join('');

    mochiTabsEl.querySelectorAll('.chip-tab').forEach((btn) => {
      btn.addEventListener('click', () => selectMochi(Number(btn.dataset.mochi)));
    });
    selectMochi(0);
  }

  /* =========================================================
     6. 13 Original Badges Gallery & Detail Modal
     ========================================================= */
  const badgeGrid = document.getElementById('badge-grid');
  const badgeModal = document.getElementById('badge-modal');
  const modalImg = document.getElementById('modal-badge-img');
  const modalTitle = document.getElementById('modal-badge-title');
  const modalStars = document.getElementById('modal-badge-stars');
  const modalCond = document.getElementById('modal-badge-cond');
  const modalClose = document.getElementById('modal-close');

  function openBadgeModal(b) {
    if (!badgeModal) return;
    if (modalImg) {
      modalImg.src = b.file;
      modalImg.alt = b.title;
    }
    if (modalTitle) modalTitle.textContent = b.title;
    if (modalStars) modalStars.textContent = `${'★'.repeat(b.stars)} ${b.featured ? '· 五星隐藏款' : `· ${b.stars} 星成就`}`;
    if (modalCond) modalCond.textContent = b.condition;
    badgeModal.classList.add('open');
  }

  function closeBadgeModal() {
    badgeModal?.classList.remove('open');
  }

  if (badgeGrid) {
    badgeGrid.innerHTML = DATA.badges.map((b, idx) => `
      <button type="button" class="badge-tile${b.featured ? ' featured' : ''}" data-badge="${idx}">
        <img src="${b.file}" alt="${b.title}" loading="lazy">
        <div class="badge-name">${b.title}</div>
        <div class="badge-stars" aria-label="${b.stars} 星">${'★'.repeat(b.stars)}</div>
      </button>
    `).join('');

    badgeGrid.querySelectorAll('.badge-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        openBadgeModal(DATA.badges[Number(tile.dataset.badge)]);
      });
    });
  }

  modalClose?.addEventListener('click', closeBadgeModal);
  badgeModal?.addEventListener('click', (e) => {
    if (e.target === badgeModal) closeBadgeModal();
  });
})();
