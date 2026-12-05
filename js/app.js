(() => {
  const cfg = window.POCKET_BALLROOM_CONFIG || {};

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Interactive Hero Listen Preview ---------- */
  const DEMO_DANCES = {
    waltz: {
      songTitle: "Can't Help Falling in Love",
      songArtist: "Elvis Presley",
      name: "Slow Waltz",
      shortName: "Waltz",
      bpm: 90,
      meter: "3/4",
      beats: 3,
      lane: "Travel",
      confidence: "96%",
      isLikely: false,
      altDanceKey: "foxtrot",
      altLabel: "★ Foxtrot",
      octaveLabel: "Double speed (2×)",
      watchCue: "1 · 2 · 3",
      steps: [
        {
          name: "Left Box Step",
          tonight: true,
          lead: "LF fwd on 1, RF side on 2, close on 3. Rise gently.",
          follow: "RF back on 1, LF side on 2, close on 3. Stay in frame."
        },
        {
          name: "Underarm Turn",
          tonight: false,
          lead: "Raise L hand on 1, guide partner smoothly through 2–3.",
          follow: "Walk forward under L arch on 1–2–3, settle on 1."
        },
        {
          name: "Progressive Twinkle",
          tonight: false,
          lead: "Step LF fwd into promenade on 3, close feet crisp.",
          follow: "Open head to promenade on 3, brush ankles cleanly."
        }
      ]
    },
    rumba: {
      songTitle: "Stand by Me",
      songArtist: "Ben E. King",
      name: "American Rumba",
      shortName: "Rumba",
      bpm: 118,
      meter: "4/4",
      beats: 4,
      lane: "In place",
      confidence: "94%",
      isLikely: false,
      altDanceKey: "chacha",
      altLabel: "★ Cha-Cha",
      octaveLabel: "Half speed (½×)",
      watchCue: "Slow · Q · Q",
      steps: [
        {
          name: "Rumba Box",
          tonight: true,
          lead: "Slow fwd LF (1–2), Quick side RF (3), Quick close (4).",
          follow: "Slow back RF (1–2), Quick side LF (3), Quick close (4)."
        },
        {
          name: "Fifth Position Breaks",
          tonight: false,
          lead: "Step back into open break on Slow, collect on Quick-Quick.",
          follow: "Rock back cleanly on Slow, return to partner on Q–Q."
        },
        {
          name: "Underarm Turn",
          tonight: false,
          lead: "Lift L hand on Slow, keep box compact while partner turns.",
          follow: "Pivot smoothly clockwise under arch on Slow–Q–Q."
        }
      ]
    },
    chacha: {
      songTitle: "Mambo No. 5",
      songArtist: "Lou Bega",
      name: "Cha-Cha",
      shortName: "Cha-Cha",
      bpm: 126,
      meter: "4/4",
      beats: 4,
      lane: "In place",
      confidence: "91%",
      isLikely: false,
      altDanceKey: "rumba",
      altLabel: "★ Rumba",
      octaveLabel: "Half speed (½×)",
      watchCue: "2 · 3 · Cha-Cha",
      steps: [
        {
          name: "Basic & Chassé",
          tonight: true,
          lead: "Rock fwd LF on 2, replace 3, triple side on 4-&-1.",
          follow: "Rock back RF on 2, replace 3, triple side on 4-&-1."
        },
        {
          name: "Cross-Over Break",
          tonight: false,
          lead: "Open to side on 2, check weight, chassé back to center.",
          follow: "Step across on 2 with free arm extended, return on 4-&-1."
        },
        {
          name: "Chase Turn",
          tonight: false,
          lead: "Step fwd LF on 2, pivot 180° on 3, triple on 4-&-1.",
          follow: "Follow partner's lead on 2–3, crisp lock on 4-&-1."
        }
      ]
    },
    foxtrot: {
      songTitle: "It Had to Be You",
      songArtist: "Frank Sinatra",
      name: "Social Foxtrot",
      shortName: "Foxtrot",
      bpm: 133,
      meter: "4/4",
      beats: 4,
      lane: "Travel",
      confidence: "72% · Likely",
      isLikely: true,
      altDanceKey: "waltz",
      altLabel: "★ Waltz",
      octaveLabel: "Half speed (½×)",
      watchCue: "S · S · Q · Q",
      steps: [
        {
          name: "Magic Step",
          tonight: true,
          lead: "Walk LF Slow, walk RF Slow, side-close Quick-Quick.",
          follow: "Glide back RF Slow, LF Slow, side-close Quick-Quick."
        },
        {
          name: "Left Rock Turn",
          tonight: false,
          lead: "Turn 90° left on Slow-Slow, finish side-close Q–Q.",
          follow: "Match frame rotation on Slow-Slow, close cleanly."
        },
        {
          name: "Promenade Walk",
          tonight: false,
          lead: "Open to promenade for two Smooth walks, close on Q–Q.",
          follow: "Keep gaze down Line of Dance, glide smoothly."
        }
      ]
    },
    salsa: {
      songTitle: "Vivir Mi Vida",
      songArtist: "Marc Anthony",
      name: "Salsa (On1)",
      shortName: "Salsa",
      bpm: 180,
      meter: "4/4",
      beats: 4,
      lane: "In place",
      confidence: "95%",
      isLikely: false,
      altDanceKey: "chacha",
      altLabel: "★ Cha-Cha",
      octaveLabel: "Half speed (½×)",
      watchCue: "1·2·3 · 5·6·7",
      steps: [
        {
          name: "On1 Basic",
          tonight: true,
          lead: "LF fwd on 1, replace 2, close 3 (hold 4); RF back 5–6–7.",
          follow: "RF back on 1, replace 2, close 3 (hold 4); LF fwd 5–6–7."
        },
        {
          name: "Cross-Body Lead",
          tonight: false,
          lead: "1–2–3 open side lane · 5–6–7 guide partner across slot.",
          follow: "1–2–3 step fwd into slot · 5–6–7 walk across and pivot."
        },
        {
          name: "Right Underarm Turn",
          tonight: false,
          lead: "Raise L hand on 3, keep compact basic while partner turns 5–6–7.",
          follow: "Step fwd on 5, pivot right on 6, finish facing on 7."
        }
      ]
    }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentDanceKey = "waltz";
  let currentRole = "lead";
  let currentBeat = 1;
  let isBeatPlaying = !prefersReducedMotion;
  let beatTimer = null;
  let heroOctaveScaled = false;
  const savedSongs = new Set(["rumba"]);

  const elSongTitle = document.getElementById("hero-song-title");
  const elSongArtist = document.getElementById("hero-song-artist");
  const elBookmarkBtn = document.getElementById("hero-bookmark-btn");
  const elDanceName = document.getElementById("hero-dance-name");
  const elSubline = document.getElementById("hero-subline");
  const elConfidence = document.getElementById("hero-confidence");
  const elAltPill = document.getElementById("hero-alt-pill");
  const elAdjustBtn = document.getElementById("hero-adjust-btn");
  const elAdjustDrawer = document.getElementById("hero-adjust-drawer");
  const elOctaveBtn = document.getElementById("hero-octave-btn");
  const elMovesHeading = document.getElementById("hero-moves-heading");
  const elSteps = document.getElementById("hero-steps");

  const elBeatBar = document.querySelector(".beat-bar");
  const elBeatToggle = document.getElementById("hero-beat-toggle");
  const elBeatDots = document.getElementById("hero-beat-dots");
  const elBpm = document.getElementById("hero-bpm");
  const elSnapBtn = document.getElementById("hero-snap-btn");

  const elWatchRing = document.getElementById("hero-watch-ring");
  const elWatchBeat = document.getElementById("hero-watch-beat");
  const elWatchCue = document.getElementById("hero-watch-cue");
  const roleLeadBtn = document.getElementById("role-lead-btn");
  const roleFollowBtn = document.getElementById("role-follow-btn");

  function activeHeroBpm() {
    const d = DEMO_DANCES[currentDanceKey];
    if (!heroOctaveScaled) return d.bpm;
    return d.octaveLabel.startsWith("Double speed") ? Math.round(d.bpm * 2) : Math.round(d.bpm / 2);
  }

  function renderBeatDots(totalBeats, beatNumber) {
    if (!elBeatDots) return;
    if (elBeatDots.children.length !== totalBeats) {
      elBeatDots.innerHTML = Array.from({ length: totalBeats }, () => '<span class="beat-dot-pip"></span>').join("");
    }
    Array.from(elBeatDots.children).forEach((pip, idx) => {
      const isCurrent = idx + 1 === beatNumber;
      pip.classList.toggle("is-active", isCurrent);
      pip.classList.toggle("is-beat1", isCurrent && beatNumber === 1);
    });
  }

  function renderBeatDisplay(beatNumber) {
    const d = DEMO_DANCES[currentDanceKey];
    const isBeat1 = beatNumber === 1;
    renderBeatDots(d.beats, beatNumber);
    if (elWatchBeat) {
      elWatchBeat.textContent = String(beatNumber);
      elWatchBeat.classList.toggle("is-beat1", isBeat1);
    }
    if (elWatchRing) {
      elWatchRing.classList.remove("pulse-beat1", "pulse-tick");
      void elWatchRing.offsetWidth;
      if (isBeatPlaying) {
        elWatchRing.classList.add(isBeat1 ? "pulse-beat1" : "pulse-tick");
      }
    }
  }

  function syncBeatControls() {
    if (elBeatBar) elBeatBar.classList.toggle("is-paused", !isBeatPlaying);
    if (elBeatToggle) {
      elBeatToggle.setAttribute("aria-label", isBeatPlaying ? "Pause beat coach" : "Play beat coach");
    }
  }

  function startBeatPulse() {
    if (beatTimer) clearInterval(beatTimer);
    beatTimer = null;
    syncBeatControls();

    const d = DEMO_DANCES[currentDanceKey];
    currentBeat = 1;
    renderBeatDisplay(currentBeat);
    if (!isBeatPlaying) return;

    const bpm = activeHeroBpm();
    const intervalMs = Math.round(60000 / bpm);
    beatTimer = setInterval(() => {
      currentBeat = currentBeat >= d.beats ? 1 : currentBeat + 1;
      renderBeatDisplay(currentBeat);
    }, intervalMs);
  }

  function renderHeroDance() {
    if (!elDanceName) return;
    const d = DEMO_DANCES[currentDanceKey];
    const bpm = activeHeroBpm();

    if (elSongTitle) elSongTitle.textContent = d.songTitle;
    if (elSongArtist) elSongArtist.textContent = d.songArtist;
    if (elBookmarkBtn) {
      const isSaved = savedSongs.has(currentDanceKey);
      elBookmarkBtn.classList.toggle("saved", isSaved);
      elBookmarkBtn.setAttribute("aria-pressed", String(isSaved));
      elBookmarkBtn.setAttribute(
        "aria-label",
        isSaved ? `Saved ${d.songTitle} for My Studio` : `Save ${d.songTitle} to Studio Memory`
      );
    }

    elDanceName.textContent = d.name;
    if (elSubline) elSubline.textContent = `${d.watchCue} · ${bpm} BPM · ${d.lane}`;
    if (elConfidence) {
      elConfidence.textContent = d.confidence;
      elConfidence.classList.toggle("is-likely", d.isLikely);
    }
    if (elAltPill) {
      elAltPill.textContent = d.altLabel;
      elAltPill.dataset.targetDance = d.altDanceKey;
    }
    if (elOctaveBtn) {
      elOctaveBtn.textContent = d.octaveLabel;
      elOctaveBtn.classList.toggle("active", heroOctaveScaled);
    }
    if (elMovesHeading) elMovesHeading.textContent = `Your ${d.shortName} Moves`;
    if (elBpm) elBpm.textContent = `${bpm} BPM`;
    if (elWatchCue) elWatchCue.textContent = d.watchCue;

    elSteps.innerHTML = d.steps
      .map(
        (s) => `
        <div class="step-item${s.tonight ? " is-tonight" : ""}">
          <div class="step-item-head">
            <span class="step-name">${s.name}</span>
            ${s.tonight ? '<span class="tonight-tag">★ Tonight</span>' : ""}
          </div>
          <div class="step-cue">${currentRole === "lead" ? s.lead : s.follow}</div>
        </div>`
      )
      .join("");

    roleLeadBtn.classList.toggle("active-lead", currentRole === "lead");
    roleFollowBtn.classList.toggle("active-follow", currentRole === "follow");
    roleLeadBtn.setAttribute("aria-pressed", String(currentRole === "lead"));
    roleFollowBtn.setAttribute("aria-pressed", String(currentRole === "follow"));

    document.querySelectorAll("[data-demo-dance]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.demoDance === currentDanceKey);
    });

    startBeatPulse();
  }

  if (roleLeadBtn && roleFollowBtn) {
    roleLeadBtn.addEventListener("click", () => {
      currentRole = "lead";
      renderHeroDance();
    });
    roleFollowBtn.addEventListener("click", () => {
      currentRole = "follow";
      renderHeroDance();
    });
  }

  document.querySelectorAll("[data-demo-dance]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentDanceKey = btn.dataset.demoDance;
      heroOctaveScaled = false;
      renderHeroDance();
    });
  });

  if (elAltPill) {
    elAltPill.addEventListener("click", () => {
      const target = elAltPill.dataset.targetDance;
      if (target && DEMO_DANCES[target]) {
        currentDanceKey = target;
        heroOctaveScaled = false;
        renderHeroDance();
      }
    });
  }

  if (elBookmarkBtn) {
    elBookmarkBtn.addEventListener("click", () => {
      if (savedSongs.has(currentDanceKey)) {
        savedSongs.delete(currentDanceKey);
      } else {
        savedSongs.add(currentDanceKey);
      }
      renderHeroDance();
    });
  }

  if (elAdjustBtn && elAdjustDrawer) {
    elAdjustBtn.addEventListener("click", () => {
      const expanded = elAdjustBtn.getAttribute("aria-expanded") === "true";
      elAdjustBtn.setAttribute("aria-expanded", String(!expanded));
      elAdjustDrawer.hidden = expanded;
    });
  }

  if (elOctaveBtn) {
    elOctaveBtn.addEventListener("click", () => {
      heroOctaveScaled = !heroOctaveScaled;
      renderHeroDance();
    });
  }

  if (elBeatToggle) {
    elBeatToggle.addEventListener("click", () => {
      isBeatPlaying = !isBeatPlaying;
      startBeatPulse();
    });
  }

  if (elSnapBtn) {
    elSnapBtn.addEventListener("click", () => {
      isBeatPlaying = true;
      startBeatPulse();
    });
  }

  renderHeroDance();

  /* ---------- Interactive Dance Switch, Speed Adjust & Studio Memory (Chapter 1) ---------- */
  const FEEL_MAP = {
    chacha: { badge: "Cha-Cha · 88%", note: "2 · 3 · Cha-Cha-Cha · In place" },
    foxtrot: { badge: "Foxtrot · 72% Likely", note: "Slow · Slow · Quick · Quick · Travel" },
    tango: { badge: "Tango · 84%", note: "Slow · Slow · Q · Q · Slow · Travel" },
    rumba: { badge: "Rumba · 86%", note: "Slow · Quick · Quick · In place" },
    nc2s: { badge: "NC 2-Step · 79%", note: "Slow · Quick · Quick · Slow ballad" }
  };

  let f1Feel = "chacha";
  let f1Octave = 1;
  let f1Saved = false;
  let f1Visible = false;
  let f1Beat = 1;
  let f1Timer = null;
  let f1ClearTimer = null;

  const feelBadge = document.getElementById("feel-match-badge");
  const feelNote = document.getElementById("feel-match-note");
  const f1BpmText = document.getElementById("f1-bpm-text");
  const f1BeatDot = document.getElementById("f1-beat-dot");
  const f1BookmarkBtn = document.getElementById("f1-bookmark-btn");
  const f1BookmarkLabel = document.getElementById("f1-bookmark-label");

  function stopF1Pulse() {
    if (f1Timer) clearInterval(f1Timer);
    if (f1ClearTimer) clearTimeout(f1ClearTimer);
    f1Timer = null;
    f1ClearTimer = null;
    if (f1BeatDot) f1BeatDot.classList.remove("is-beat1", "is-tick");
  }

  function pulseF1Dot() {
    if (!f1BeatDot) return;
    const isBeat1 = f1Beat === 1;
    f1BeatDot.classList.remove("is-beat1", "is-tick");
    void f1BeatDot.offsetWidth;
    f1BeatDot.classList.add(isBeat1 ? "is-beat1" : "is-tick");
    if (f1ClearTimer) clearTimeout(f1ClearTimer);
    f1ClearTimer = setTimeout(() => {
      if (f1BeatDot) f1BeatDot.classList.remove("is-beat1", "is-tick");
    }, 160);
    f1Beat = f1Beat >= 4 ? 1 : f1Beat + 1;
  }

  function startF1Pulse() {
    stopF1Pulse();
    if (!f1Visible || prefersReducedMotion || !f1BeatDot) return;
    const bpm = f1Octave === 0.5 ? 61 : 122;
    const intervalMs = Math.round(60000 / bpm);
    f1Beat = 1;
    pulseF1Dot();
    f1Timer = setInterval(pulseF1Dot, intervalMs);
  }

  function renderFeature1() {
    const info = FEEL_MAP[f1Feel];
    const bpm = f1Octave === 0.5 ? 61 : 122;
    if (feelBadge) feelBadge.textContent = info.badge;
    if (feelNote) feelNote.textContent = `${info.note} · ${bpm} BPM`;
    if (f1BpmText) f1BpmText.textContent = `${bpm} BPM · 4/4`;
    startF1Pulse();
  }

  document.querySelectorAll("[data-feel]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!FEEL_MAP[chip.dataset.feel]) return;
      f1Feel = chip.dataset.feel;
      document.querySelectorAll("[data-feel]").forEach((c) => c.classList.toggle("active", c === chip));
      renderFeature1();
    });
  });

  document.querySelectorAll("[data-octave]").forEach((pill) => {
    pill.addEventListener("click", () => {
      f1Octave = Number(pill.dataset.octave);
      document.querySelectorAll("[data-octave]").forEach((p) => p.classList.toggle("active", p === pill));
      renderFeature1();
    });
  });

  if (f1BookmarkBtn && f1BookmarkLabel) {
    f1BookmarkBtn.addEventListener("click", () => {
      f1Saved = !f1Saved;
      f1BookmarkBtn.classList.toggle("saved", f1Saved);
      f1BookmarkBtn.setAttribute("aria-pressed", String(f1Saved));
      f1BookmarkLabel.textContent = f1Saved ? "Saved for My Studio" : "Save for My Studio";
    });
  }

  /* ---------- Interactive Speed, Cadence Loop & Role Cue Demo (Chapter 2) ---------- */
  const speedReadout = document.getElementById("speed-readout");
  const f2CadenceBeats = Array.from(document.querySelectorAll("#f2-cadence-row .cadence-beat"));
  const f2LoopFill = document.getElementById("f2-loop-fill");
  let f2Speed = 0.75;
  let f2Visible = false;
  let f2StepIdx = 0;
  let f2Timer = null;

  function renderF2CadenceStep(idx) {
    if (!f2CadenceBeats.length) return;
    f2CadenceBeats.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
    if (f2LoopFill) {
      f2LoopFill.style.width = `${Math.round(((idx + 1) / f2CadenceBeats.length) * 100)}%`;
    }
  }

  function stopF2Cadence() {
    if (f2Timer) clearInterval(f2Timer);
    f2Timer = null;
  }

  function startF2Cadence() {
    stopF2Cadence();
    renderF2CadenceStep(f2StepIdx);
    if (!f2Visible || prefersReducedMotion || !f2CadenceBeats.length) return;
    const stepMs = Math.round(375 / f2Speed);
    f2Timer = setInterval(() => {
      f2StepIdx = (f2StepIdx + 1) % f2CadenceBeats.length;
      renderF2CadenceStep(f2StepIdx);
    }, stepMs);
  }

  document.querySelectorAll("[data-speed]").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-speed]").forEach((p) => p.classList.toggle("active", p === pill));
      if (speedReadout) speedReadout.textContent = `Looping muted at ${pill.dataset.speed} speed`;
      const parsed = parseFloat(pill.dataset.speed);
      if (!Number.isNaN(parsed) && parsed > 0) {
        f2Speed = parsed;
        startF2Cadence();
      }
    });
  });

  const f2CueText = document.getElementById("f2-cue-text");
  const F2_CUES = {
    lead: "1–2–3 open side lane · 5–6–7 guide partner across slot.",
    follow: "1–2–3 step fwd into slot · 5–6–7 walk across and pivot."
  };
  document.querySelectorAll("[data-f2-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.dataset.f2Role;
      document.querySelectorAll("[data-f2-role]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active-lead", active && role === "lead");
        b.classList.toggle("active-follow", active && role === "follow");
        b.setAttribute("aria-pressed", String(active));
      });
      if (f2CueText && F2_CUES[role]) f2CueText.textContent = F2_CUES[role];
    });
  });

  /* ---------- Interactive Watch Haptic Mode & Auto-Fade Demo (Chapter 3) ---------- */
  const WATCH_MODES = {
    steps: {
      title: "Slow · Quick · Quick",
      sub: "Buzzes match your dance footwork",
      pips: ["is-beat1", "is-slow", "is-accent", "is-accent"]
    },
    beats: {
      title: "1 · 2 · 3 · 4",
      sub: "Strong Beat 1 pulse + steady beats",
      pips: ["is-beat1", "is-accent", "is-accent", "is-accent"]
    },
    beat1: {
      title: "Beat 1",
      sub: "Single subtle pulse on the downbeat",
      pips: ["is-beat1", "", "", ""]
    }
  };
  const oledDial = document.getElementById("oled-watch-dial");
  const oledBeatNum = document.getElementById("oled-beat-num");
  const oledTitle = document.getElementById("oled-mode-title");
  const oledSub = document.getElementById("oled-mode-sub");
  const oledRhythmBar = document.getElementById("oled-rhythm-bar");
  const oledTapHint = document.getElementById("oled-tap-hint");
  const oledFadeToggle = document.getElementById("oled-fade-toggle");
  const oledFadeLabel = document.getElementById("oled-fade-label");
  let f3Mode = "steps";
  let f3FadeOn = false;
  let f3Visible = false;
  let f3Beat = 1;
  let f3BarCount = 0;
  let f3DancingFree = false;
  let f3Timer = null;

  function renderRhythmBar(modeKey, currentIdx = -1) {
    if (!oledRhythmBar) return;
    const info = WATCH_MODES[modeKey];
    if (!info) return;
    oledRhythmBar.innerHTML = info.pips
      .map((cls, idx) => {
        const cur = idx === currentIdx ? " is-current" : "";
        return `<span class="rhythm-pip${cls ? " " + cls : ""}${cur}"></span>`;
      })
      .join("");
  }

  function stopF3Watch() {
    if (f3Timer) clearInterval(f3Timer);
    f3Timer = null;
  }

  function applyF3IdleText() {
    const info = WATCH_MODES[f3Mode];
    if (oledTitle) oledTitle.textContent = info.title;
    if (oledSub) oledSub.textContent = info.sub;
    if (oledTapHint) oledTapHint.textContent = "Tap on 1";
  }

  function renderF3WatchBeat() {
    if (!oledDial) return;
    if (f3DancingFree) {
      oledDial.classList.remove("pulse-beat1", "pulse-tick", "is-fading");
      oledDial.classList.add("is-dancing-free");
      if (oledBeatNum) {
        oledBeatNum.textContent = "✓";
        oledBeatNum.classList.remove("is-beat1");
      }
      if (oledTitle) oledTitle.textContent = "Dancing free";
      if (oledSub) oledSub.textContent = "Haptics faded out — tap to re-sync";
      if (oledTapHint) oledTapHint.textContent = "Tap to restart";
      renderRhythmBar(f3Mode, -1);
      return;
    }

    oledDial.classList.remove("is-dancing-free", "pulse-beat1", "pulse-tick", "is-fading");
    void oledDial.offsetWidth;

    const isBeat1 = f3Beat === 1;
    if (f3FadeOn && f3BarCount >= 2) {
      oledDial.classList.add("is-fading");
    }

    if (isBeat1) {
      oledDial.classList.add("pulse-beat1");
    } else if (f3Mode === "steps") {
      if (f3Beat >= 3) oledDial.classList.add("pulse-tick");
    } else if (f3Mode === "beats") {
      oledDial.classList.add("pulse-tick");
    }

    if (oledBeatNum) {
      oledBeatNum.textContent = String(f3Beat);
      oledBeatNum.classList.toggle("is-beat1", isBeat1);
    }
    applyF3IdleText();
    renderRhythmBar(f3Mode, f3Beat - 1);
  }

  function startF3Watch(snapToOne = false) {
    stopF3Watch();
    if (snapToOne) {
      f3Beat = 1;
      f3BarCount = 0;
      f3DancingFree = false;
    }
    renderF3WatchBeat();
    if (!f3Visible || prefersReducedMotion || !oledDial) return;

    f3Timer = setInterval(() => {
      if (f3DancingFree) return;
      if (f3Beat >= 4) {
        f3Beat = 1;
        f3BarCount += 1;
        if (f3FadeOn && f3BarCount >= 3) {
          f3DancingFree = true;
          renderF3WatchBeat();
          stopF3Watch();
          return;
        }
      } else {
        f3Beat += 1;
      }
      renderF3WatchBeat();
    }, 540);
  }

  if (oledDial) {
    oledDial.addEventListener("click", () => {
      startF3Watch(true);
    });
  }

  document.querySelectorAll("[data-watch-mode]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.dataset.watchMode;
      if (!WATCH_MODES[key]) return;
      f3Mode = key;
      document.querySelectorAll("[data-watch-mode]").forEach((p) => p.classList.toggle("active", p === pill));
      startF3Watch(true);
    });
  });
  renderRhythmBar("steps", 0);

  if (oledFadeToggle && oledFadeLabel) {
    oledFadeToggle.addEventListener("click", () => {
      f3FadeOn = !f3FadeOn;
      oledFadeToggle.classList.toggle("active", f3FadeOn);
      oledFadeToggle.setAttribute("aria-pressed", String(f3FadeOn));
      oledFadeLabel.textContent = f3FadeOn
        ? "Fades softly after 8 bars (On)"
        : "Fade out after 8 bars (Off)";
      startF3Watch(true);
    });
  }

  /* ---------- Viewport-Gated Below-the-Fold Playback ---------- */
  const ch1El = document.getElementById("the-dance");
  const ch2El = document.getElementById("the-steps");
  const ch3El = document.getElementById("the-beat");
  if ("IntersectionObserver" in window) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vis = entry.isIntersecting;
          if (entry.target === ch1El) {
            f1Visible = vis;
            if (vis) startF1Pulse();
            else stopF1Pulse();
          } else if (entry.target === ch2El) {
            f2Visible = vis;
            if (vis) startF2Cadence();
            else stopF2Cadence();
          } else if (entry.target === ch3El) {
            f3Visible = vis;
            if (vis) startF3Watch(false);
            else stopF3Watch();
          }
        });
      },
      { threshold: 0.2 }
    );
    [ch1El, ch2El, ch3El].forEach((el) => {
      if (el) chapterObserver.observe(el);
    });
  } else {
    f1Visible = true;
    f2Visible = true;
    f3Visible = true;
    startF1Pulse();
    startF2Cadence();
    startF3Watch(false);
  }

  /* ---------- 9 Dances Category Filter ---------- */
  const danceCards = document.querySelectorAll(".dance-card[data-category]");
  document.querySelectorAll("[data-dance-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.danceFilter;
      document.querySelectorAll("[data-dance-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      danceCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* ---------- Mobile Menu Toggle & Scroll-State Header Fallback ---------- */
  const siteHeader = document.getElementById("site-header");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      if (siteHeader) siteHeader.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        if (siteHeader) siteHeader.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (siteHeader && !CSS.supports("container-type", "scroll-state")) {
    let lastY = scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
        if (y === lastY) return;
        siteHeader.classList.toggle("is-hidden", y > lastY && y > siteHeader.offsetHeight);
        lastY = y;
      },
      { passive: true }
    );
  }

  /* ---------- Early Access / Google Play CTA & Native <dialog> Modal ---------- */
  const modal = document.getElementById("waitlist-modal");
  const modalClose = document.getElementById("modal-close-btn");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const platformSelect = document.getElementById("waitlist-platform");
  const waitlistForm = document.getElementById("waitlist-form");
  const formStatus = document.getElementById("waitlist-status");

  if (cfg.GOOGLE_PLAY_URL) {
    const isBeta = cfg.GOOGLE_PLAY_IS_BETA !== false;
    document.querySelectorAll("[data-cta='android']").forEach((el) => {
      if (el.classList.contains("btn-sm")) {
        el.textContent = isBeta ? "Join Beta" : "Get the App";
      } else {
        el.textContent = isBeta ? "Join the beta on Google Play" : "Get it on Google Play";
      }
      if (el.tagName === "A") {
        el.href = cfg.GOOGLE_PLAY_URL;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    });
  }

  const directContactPanel = document.getElementById("direct-contact-panel");
  const directContactAddress = document.getElementById("direct-contact-address");
  const directCopyBtn = document.getElementById("direct-copy-btn");
  const directMailtoLink = document.getElementById("direct-mailto-link");

  function openModal(mode) {
    if (!modal) return;
    const hasGoogleForm = Boolean(cfg.GOOGLE_FORM && cfg.GOOGLE_FORM.actionUrl && cfg.GOOGLE_FORM.entries);
    const hasEndpoint = hasGoogleForm || Boolean(cfg.WAITLIST_ENDPOINT);
    const targetEmail = cfg.CONTACT_EMAIL || "hello@pocketballroom.com";

    if (mode === "ios") {
      modalTitle.textContent = "Join the iOS & Apple Watch Waitlist";
      modalSub.textContent = hasEndpoint
        ? "We’re exploring iPhone and Apple Watch next—leave your email to help us prioritize it."
        : "We’re exploring iPhone and Apple Watch next—reach out to let us know you’re interested.";
      platformSelect.value = "iOS & Apple Watch Waitlist";
    } else if (mode === "studio") {
      modalTitle.textContent = "Bring Pocket Ballroom to Your Studio";
      modalSub.textContent = "Share a dim-floor-friendly Friday social companion with your students.";
      platformSelect.value = "Studio Instructor / Host";
    } else {
      modalTitle.textContent = "Join Android & Wear OS Open Beta";
      modalSub.textContent = "Get our Google Play open beta link as soon as it's approved. The beta shares anonymous usage data (no audio, no location) to improve detection—you can turn it off or delete it anytime in Settings.";
      platformSelect.value = "Android + Wear OS Open Beta";
    }

    if (hasEndpoint) {
      if (waitlistForm) waitlistForm.hidden = false;
      if (directContactPanel) directContactPanel.hidden = true;
    } else {
      if (waitlistForm) waitlistForm.hidden = true;
      if (directContactPanel) directContactPanel.hidden = false;
      if (directContactAddress) directContactAddress.textContent = targetEmail;
      if (directCopyBtn) directCopyBtn.textContent = `Copy ${targetEmail}`;
      if (directMailtoLink) {
        const subject = encodeURIComponent(`[Pocket Ballroom] ${platformSelect.value}`);
        const body = encodeURIComponent(
          `Hi Pocket Ballroom team,\n\nPlease add me to: ${platformSelect.value}\n`
        );
        directMailtoLink.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      }
    }

    if (formStatus) {
      formStatus.className = "form-status";
      formStatus.textContent = "";
    }
    modal.showModal();
  }

  if (directCopyBtn) {
    directCopyBtn.addEventListener("click", async () => {
      const targetEmail = cfg.CONTACT_EMAIL || "hello@pocketballroom.com";
      try {
        await navigator.clipboard.writeText(targetEmail);
        directCopyBtn.textContent = "Copied!";
      } catch (_) {
        directCopyBtn.textContent = targetEmail;
      }
    });
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (trigger.dataset.cta === "android" && cfg.GOOGLE_PLAY_URL) return;
      e.preventDefault();
      openModal(trigger.dataset.openModal);
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.close("cancel"));
  }

  if (modal) {
    modal.addEventListener("close", () => {
      modal.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = modal.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      modal.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      modal.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) modal.close("backdrop");
        pressedOutside = false;
      });
    }
  }

  const submitBtn = document.getElementById("waitlist-submit-btn");

  if (waitlistForm) {
    waitlistForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("waitlist-email").value.trim();
      const platform = platformSelect.value;
      const notesEl = document.getElementById("waitlist-notes");
      const notes = notesEl ? notesEl.value.trim() : "";
      const honeyEl = document.getElementById("waitlist-honey");
      const honey = honeyEl ? honeyEl.value.trim() : "";
      if (!email) return;
      if (honey) {
        formStatus.className = "form-status success";
        formStatus.textContent = "You’re on the list!";
        waitlistForm.reset();
        return;
      }

      const gf = cfg.GOOGLE_FORM;
      if (gf && gf.actionUrl && gf.entries) {
        const originalLabel = submitBtn ? submitBtn.textContent : "Join Waitlist";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending…";
        }
        try {
          const payload = new URLSearchParams();
          if (gf.entries.email) payload.append(gf.entries.email, email);
          if (gf.entries.platform) payload.append(gf.entries.platform, platform);
          if (gf.entries.notes && notes) payload.append(gf.entries.notes, notes);

          await fetch(gf.actionUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: payload.toString()
          });

          formStatus.className = "form-status success";
          formStatus.textContent = `You’re on the list! We’ll reach out at ${email} as soon as it’s ready.`;
          waitlistForm.reset();
          if (platformSelect) platformSelect.value = platform;
          return;
        } catch (_) {
          // Fall through to direct Google Form / email fallback
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        }
      }

      if (cfg.WAITLIST_ENDPOINT) {
        const originalLabel = submitBtn ? submitBtn.textContent : "Join Waitlist";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending…";
        }
        try {
          const res = await fetch(cfg.WAITLIST_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              email,
              interest: platform,
              how_they_plan_to_use: notes || "(not specified)",
              _subject: `[Pocket Ballroom] ${platform}`,
              _replyto: email,
              _template: "table",
              _captcha: "false",
              _honey: honey
            })
          });
          let ok = res.ok;
          if (ok) {
            try {
              const data = await res.json();
              if (data && (data.success === false || data.success === "false")) ok = false;
            } catch (_) {
              // Non-JSON 2xx response is still fine
            }
          }
          if (ok) {
            formStatus.className = "form-status success";
            formStatus.textContent = "You’re on the list! Thanks for sharing how you plan to dance with Pocket Ballroom.";
            waitlistForm.reset();
            return;
          }
        } catch (_) {
          // Fall through to direct contact fallback
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        }
      }

      const targetEmail = cfg.CONTACT_EMAIL || "hello@pocketballroom.com";
      const subject = encodeURIComponent(`[Pocket Ballroom] ${platform}`);
      const body = encodeURIComponent(
        `Hi Pocket Ballroom team,\n\nPlease add me to: ${platform}\nEmail: ${email}${notes ? `\nHow I plan to use it: ${notes}` : ""}\n`
      );
      const mailtoHref = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      const formBtn = gf && gf.viewUrl
        ? `<a href="${gf.viewUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-size:0.82rem;font-weight:600;">Open Google Form →</a>`
        : "";
      formStatus.className = "form-status info";
      formStatus.innerHTML =
        `Couldn’t send directly—submit via form or email <strong>${targetEmail}</strong>: ` +
        `<span style="display:inline-flex;gap:10px;margin-top:8px;flex-wrap:wrap;align-items:center;">` +
        `${formBtn}` +
        `<button type="button" id="copy-contact-email" style="padding:4px 10px;border-radius:999px;border:1px solid currentColor;font-size:0.8rem;font-weight:600;cursor:pointer;">Copy email</button>` +
        `<a href="${mailtoHref}" style="text-decoration:underline;font-size:0.82rem;">Open email draft</a>` +
        `</span>`;
      const copyBtn = document.getElementById("copy-contact-email");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(targetEmail);
            copyBtn.textContent = "Copied!";
          } catch (_) {
            copyBtn.textContent = targetEmail;
          }
        });
      }
    });
  }
})();
