(() => {
  const DATA = window.TOM_HOUCK_EP || {};
  const SONGS = DATA.songs || [];
  const DRIVE = DATA.driveFolder || "";
  const USER_KEY = "tom-houck-ep-user";
  const NAMES = { tom: "Tom", rob: "Rob" };

  const PHASES = [
    {
      id: "pre",
      name: "Pre-production",
      stages: [
        { id: "deposit", label: "Deposit Received", short: "Deposit" },
        { id: "suno", label: "Suno Flat BPM Demo", short: "Suno BPM" },
        { id: "arrange", label: "Arrangement Finalization", short: "Arrange" },
        { id: "click", label: "Click / Guide" },
        { id: "orch", label: "Orchestration", flag: "orch", short: "Orch." },
        { id: "charts", label: "Charts" },
        { id: "finalBounce", label: "Final Bounce" }
      ]
    },
    {
      id: "prod",
      name: "Production",
      stages: [
        { id: "drums", label: "Drums", flag: "drums" },
        { id: "drumEdits", label: "Drum Edits", flag: "drums", by: "Rob Hitchcock" },
        { id: "bass", label: "Bass", flag: "bass" },
        { id: "acoustic", label: "Acoustic", flag: "acoustic" },
        { id: "rhythm", label: "Rhythm Guitars", flag: "rhythm", short: "Rhythm Gtr" },
        { id: "gtrEdits", label: "Guitar Edits", flag: "gtrEdits", by: "Rob Hitchcock" },
        { id: "keys", label: "Keys", flag: "keys" },
        { id: "fiddle", label: "Fiddle", flag: "fiddle" },
        { id: "fiddleEdits", label: "Fiddle Edits", flag: "fiddle", by: "Rob Hitchcock" },
        { id: "eg2", label: "Guitar Solo / EG2", flag: "eg2", short: "EG2" },
        { id: "leadVox", label: "Lead Vocal", flag: "leadVox" },
        { id: "leadEdits", label: "Vocal Edits (lead)", flag: "leadVox", short: "Vox Edits", by: "Rob Hitchcock" },
        { id: "bgVox", label: "BG Vox / Harmonies", flag: "bgVox", short: "BG Vox" },
        { id: "bgEdits", label: "Vocal Edits (BG)", flag: "bgVox", short: "BG Edits", by: "Rob Hitchcock" },
        { id: "deliver", label: "Bounce-in-Place to Mix", short: "Bounce-in-Place" }
      ]
    },
    {
      id: "post",
      name: "Post",
      stages: [
        { id: "mix", label: "Mixing" },
        { id: "atmos", label: "Dolby Atmos (optional)", optional: true, short: "Atmos (opt.)" },
        { id: "master", label: "Mastering" }
      ]
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  const applies = (song, stage) => !stage.flag || Boolean(song.flags && song.flags[stage.flag]);

  const playerOf = (song, stage) => {
    if (stage.by) return stage.by;
    if (!stage.flag) {
      const post = (DATA.postPlayers || {})[stage.id];
      return post == null ? "" : post;
    }
    const v = song.flags[stage.flag];
    return typeof v === "string" ? v : "";
  };

  const isDone = (song, stageId) => {
    const d = song.done;
    if (!d) return false;
    if (Array.isArray(d)) return d.includes(stageId);
    return !!d[stageId];
  };

  const applicable = (song, phase) => phase.stages.filter((st) => applies(song, st));
  const pct = (song, phase) => {
    const list = applicable(song, phase);
    if (!list.length) return 0;
    return Math.round(100 * list.filter((st) => isDone(song, st.id)).length / list.length);
  };

  const demoUrl = (item) => {
    if (!item || !item.url) return "";
    return item.url === "DRIVE" ? DRIVE : item.url;
  };

  const hintOf = (song, stage) => {
    const who = playerOf(song, stage);
    const parts = [stage.label];
    if (who) parts.push(who);
    if (stage.id === "drums" && DATA.drums) {
      const d = DATA.drums;
      if (d.rate) parts.push(d.rate);
      if (d.date) parts.push(d.date);
    }
    if (stage.flag === "fiddle" && !stage.by && DATA.fiddleFirstCall) {
      parts.push("First call: " + DATA.fiddleFirstCall);
    }
    const stageNote = song.stageNotes && song.stageNotes[stage.id];
    if (stageNote) parts.push(stageNote);
    return parts.join(" · ");
  };

  let user = null;
  let phFilter = "all";

  const mk = (kind) => `<span class="mk ${kind}" role="img" aria-hidden="true"></span>`;
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z" fill="currentColor"/></svg>';

  function lyricsPanel(s) {
    if (s.instrumental) {
      return `<p class="ly-empty">This song is an instrumental.</p>`;
    }
    const text = String(s.lyrics || "").trim();
    if (text) {
      return `<div class="ly">${esc(text)}</div>`;
    }
    return `<p class="ly-empty">Lyrics not added yet.</p>`;
  }

  function noteItems(val) {
    if (Array.isArray(val)) return val.map((t) => String(t || "").trim()).filter(Boolean);
    const s = String(val || "").trim();
    return s ? [s] : [];
  }

  function notesPanel(s) {
    const tom = noteItems(s.tomNotes);
    const rob = noteItems(s.robNotes);
    if (!tom.length && !rob.length) return "";
    let tomInner = "";
    if (tom.length === 1) {
      tomInner = `<p>${esc(tom[0])}</p>`;
    } else if (tom.length > 1) {
      const rest = tom.slice(1).map((t) => `<li>${esc(t)}</li>`).join("");
      tomInner = `<p>${esc(tom[0])}</p><ul class="tom-notes">${rest}</ul>`;
    }
    const tomBlock = tomInner
      ? `<div class="notes-block"><h4>Tom’s notes</h4>${tomInner}</div>`
      : "";
    const robBlock = rob.length
      ? `<div class="notes-block"><h4>Rob’s notes</h4><ul class="rob-notes">${rob.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`
      : "";
    return tomBlock + robBlock;
  }

  function grid() {
    const phases = phFilter === "all" ? PHASES : PHASES.filter((p) => p.id === phFilter);
    const btns = ["pre", "prod", "post", "all"].map((id) => {
      const label = id === "all" ? "All" : PHASES.find((p) => p.id === id).name;
      return `<button class="btn" type="button" data-ph="${id}" aria-pressed="${id === phFilter}">${label}</button>`;
    }).join(" ");
    const head1 = phases.map((p) => `<th colspan="${p.stages.length}" class="${p.id} grp">${esc(p.name)}</th>`).join("");
    const head2 = phases.map((p) => p.stages.map((st, i) =>
      `<th class="st ${i ? "" : "grp"} ${st.optional ? "opt" : ""}" title="${esc(st.label)}"><span class="colh">${esc(st.short || st.label)}</span></th>`
    ).join("")).join("");
    const rows = SONGS.map((s) => {
      const cells = phases.map((p) => p.stages.map((st, i) => {
        if (s.cut) return `<td class="na ${i ? "" : "grp"}" title="Cut (Dec 28)">${mk("na")}</td>`;
        if (!applies(s, st)) return `<td class="na ${i ? "" : "grp"}">${mk("na")}</td>`;
        const done = isDone(s, st.id);
        return `<td class="${i ? "" : "grp"} ${st.optional ? "opt" : ""}" title="${esc(hintOf(s, st))}">${mk(done ? "done" : "open")}</td>`;
      }).join("")).join("");
      const marks = [
        s.instrumental ? `<span class="mark inst">Instrumental</span>` : "",
        s.note ? `<span class="mark note">${esc(s.note)}</span>` : ""
      ].join("");
      return `<tr${s.cut ? ' class="is-cut"' : ""}>
        <td class="song">
          <button type="button" data-goto="${s.id}">${esc(s.title)}</button>
          ${marks}
        </td>${cells}
      </tr>`;
    }).join("");
    return `<div class="controls" role="group" aria-label="Show phase columns">${btns}</div>
      <div class="legend">${mk("open")}<span>Open</span>${mk("done")}<span>Done</span>${mk("na")}<span>Not on this song</span></div>
      <div class="grid-shell"><div class="gridwrap" tabindex="0" role="region" aria-label="Song by element table">
        <table id="tbl">
          <caption class="sr">All songs by production element</caption>
          <thead>
            <tr class="ph"><th class="song"></th>${head1}</tr>
            <tr class="st"><th class="song">Song</th>${head2}</tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div></div>`;
  }

  const mixOf = (s) => (s.latestMix && s.latestMix.url) || "";

  function miniPlayer(s) {
    const mix = mixOf(s);
    const url = mix || (s.demos && s.demos.latestUrl);
    const label = mix ? ((s.latestMix.final) ? "Final Pre-Production Demo" : "Latest mix") : "Latest bounce";
    if (!url) {
      return `<div class="mini none" data-mini="${esc(s.id)}">
        <button class="mp-btn" type="button" disabled aria-label="Placeholder player for ${esc(s.title)}">${ICON_PLAY}</button>
        <div class="mp-bar" role="presentation"><i></i></div>
        <span class="mp-t">${label}</span>
      </div>`;
    }
    return `<div class="mini" data-mini="${esc(s.id)}">
      <button class="mp-btn" type="button" aria-label="Play ${mix ? "latest mix" : "latest bounce"} of ${esc(s.title)}" data-play="${esc(s.id)}">${ICON_PLAY}</button>
      <div class="mp-bar" role="presentation"><i></i></div>
      <span class="mp-t">${label}</span>
      <audio data-audio="${esc(s.id)}" src="${esc(url)}" preload="none"></audio>
    </div>`;
  }

  function stageItem(s, st) {
    if (!applies(s, st)) return "";
    const done = isDone(s, st.id);
    const who = playerOf(s, st);
    const whoHtml = who ? ` <span class="who">— ${esc(who)}</span>` : (st.id === "eg2" ? ` <span class="who">— TBA</span>` : "");
    const stageNote = s.stageNotes && s.stageNotes[st.id];
    const noteHtml = stageNote ? ` <span class="who">— ${esc(stageNote)}</span>` : "";
    const title = ` title="${esc(hintOf(s, st))}"`;
    return `<li${title}>${mk(done ? "done" : "open")}<span>${esc(st.label)}${whoHtml}${noteHtml}</span></li>`;
  }

  function demoList(s) {
    const base = (s.demos && s.demos.versions) || [];
    const mix = mixOf(s);
    const mainVer = (s.latestMix && s.latestMix.version) || "A";
    const demoLabel = (ver, file) =>
      versionLabel(s, ver, file).replace(`${s.title} — `, "");
    const versions = mix && s.latestMix.final
      ? [{ label: "Final Pre-Production Demo", url: mix, linkLabel: "Open in Dropbox" }, ...base]
      : mix && (hasB(s) || (s.latestMix && s.latestMix.version))
      ? [{ label: demoLabel(mainVer, s.latestMix.file), url: mix, linkLabel: "Open in Dropbox" },
         ...altsOf(s).map((v) => ({ label: demoLabel(v.ver, v.file), url: v.url, linkLabel: "Open in Dropbox" })), ...base]
      : mix
        ? [{ label: "Latest mix", url: mix, linkLabel: "Open in Dropbox" }, ...base]
        : base;
    const items = versions.map((item) => {
      const url = demoUrl(item);
      const right = url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(item.label === "All versions" ? "Open Drive folder" : (item.linkLabel || "Open"))}</a>`
        : `<span class="muted">${esc(item.note || "Not linked yet")}</span>`;
      return `<li><span>${esc(item.label)}</span>${right}</li>`;
    }).join("");
    return `<ul class="dl">${items}</ul>`;
  }

  function card(s) {
    const bars = PHASES.map((p) => {
      const v = pct(s, p);
      const n = applicable(s, p).length;
      const d = applicable(s, p).filter((st) => isDone(s, st.id)).length;
      return `<div class="barl"><span>${esc(p.name)}</span><span>${d}/${n}</span></div>
        <div class="bar" role="img" aria-label="${esc(p.name)}: ${v}%"><i style="width:${v}%"></i></div>`;
    }).join("");
    const lists = PHASES.map((p) => {
      const items = p.stages.map((st) => stageItem(s, st)).join("");
      return items ? `<div class="ph-lab">${esc(p.name)}</div><ul class="stages">${items}</ul>` : "";
    }).join("");
    const notes = [s.note, s.stageNotes && s.stageNotes.deposit].filter(Boolean);
    const note = notes.map((t) => `<p class="song-note">${esc(t)}</p>`).join("");
    const todo = Array.isArray(s.tomNotesDec28) ? s.tomNotesDec28 : [];
    const todoHtml = todo.length
      ? `<div class="todo-dec28">
        <h4>Tom’s notes (Dec 28)</h4>
        ${s.cut
          ? `<p>${esc(todo.map((x) => typeof x === "string" ? x : x.text).join(" "))}</p>`
          : `<ul>${todo.map((x) => {
              const text = typeof x === "string" ? x : x.text;
              const done = typeof x === "object" && x.done;
              return `<li class="${done ? "is-done" : ""}"><span class="mk ${done ? "done" : "open"}" role="img" aria-label="${done ? "Done" : "To do"}"></span><span>${esc(text)}</span></li>`;
            }).join("")}</ul>`}
      </div>`
      : "";
    const notesHtml = notesPanel(s);
    const notesDetails = notesHtml
      ? `<details class="brk notes">
        <summary>Notes</summary>
        <div class="notes-body">${notesHtml}</div>
      </details>`
      : "";
    return `<article class="card${s.cut ? " is-cut" : ""}" id="song-${s.id}">
      <span class="num" aria-hidden="true">${String(s.n).padStart(2, "0")}</span>
      <h3>${esc(s.title)}</h3>
      <p class="sub">${esc(s.subtitle)}</p>
      ${note}
      ${!s.cut && s.latestMix && s.latestMix.final ? `<p class="card-final"><span class="pl-ver pl-final">Final Pre-Production Demo</span>${s.latestMix.note ? `<span class="card-final-note">${esc(s.latestMix.note)}</span>` : ""}</p>` : ""}
      ${s.cut ? "" : miniPlayer(s)}
      ${todoHtml}
      ${s.cut ? "" : bars}
      <details class="brk lyrics">
        <summary>Lyrics</summary>
        <div class="ly-body">${lyricsPanel(s)}</div>
      </details>
      ${notesDetails}
      <details class="brk">
        <summary>Demos</summary>
        ${demoList(s)}
      </details>
      <details class="brk" data-pipe="${s.id}">
        <summary>Progress</summary>
        ${lists}
      </details>
    </article>`;
  }

  function paintBanner() {
    const el = $("#banner");
    if (!el) return;
    const text = String(DATA.banner || "").trim();
    el.textContent = text;
    el.hidden = !text;
  }

  function paintUpdates() {
    const sec = $("#updates");
    const root = $("#updates-root");
    if (!sec || !root) return;
    const list = (Array.isArray(DATA.updates) ? DATA.updates : [])
      .filter((u) => u && (String(u.text || "").trim() || (Array.isArray(u.items) && u.items.some(Boolean))));
    sec.hidden = !list.length;
    root.innerHTML = list.map((u) => {
      const items = Array.isArray(u.items) ? u.items.filter(Boolean) : [];
      return `<li${items.length ? ' class="update-wide"' : ""}>
          <span class="when">${esc(u.date || "")}</span>
          <div>${u.text ? `<p>${esc(u.text)}</p>` : ""}${items.length ? `<ul class="agenda">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
        </li>`;
    }).join("");
  }

  /* ---------- Arrangement playlist (modeled on the WBA site playlist) ----------
     Lists every song whose latestMix.file is an arrangement version
     ("arr" followed by a number, such as arr2 or arr3), in EP song order.
     One shared <audio> for the playlist; only one audio plays at a time
     across the playlist and the song-card players. */
  const ICON_PREV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h2.6v14H5zM19.5 5v14L8.6 12z" fill="currentColor"/></svg>';
  const ICON_NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 5H19v14h-2.6zM4.5 5v14L15.4 12z" fill="currentColor"/></svg>';
  /* Alternate versions: a song can have a versionB entry ({ url, file, note }),
     a versionC entry, and/or an altVersions list ([{ ver: "D", url, file, note }])
     in data.js. A song with any alternate gets its current latestMix labeled
     "Version A", followed by its alternates in order (B, then C, ...).
     Songs without alternates keep their plain title.
     Each playlist track: { key, song, ver: "" | "A" | "B" | "C" ..., url, file, label, note }.
     note: optional per-track text shown in the playlist's NOTE section
     (latestMix.note for the current/Version A track; versionB.note, versionC.note,
     or altVersions[i].note for alternates). */
  const arrTag = (file) => { const m = String(file || "").match(/\barr\d+/i); return m ? m[0] : ""; };
  const altsOf = (s) => {
    const out = [];
    if (s.versionB && s.versionB.url) out.push({ ver: "B", ...s.versionB });
    if (s.versionC && s.versionC.url) out.push({ ver: "C", ...s.versionC });
    (Array.isArray(s.altVersions) ? s.altVersions : []).forEach((v) => {
      if (v && v.url) out.push({ ...v, ver: String(v.ver || "").toUpperCase() });
    });
    return out;
  };
  const hasB = (s) => altsOf(s).length > 0;
  const versionLabel = (s, ver, file) => {
    const tag = arrTag(file);
    return `${s.title} — Version ${ver}${tag ? ` (${tag})` : ""}`;
  };
  const PL = [];
  SONGS.filter((s) => !s.cut && s.latestMix && s.latestMix.url && (s.latestMix.final || s.latestMix.version || /\barr\d+/i.test(String(s.latestMix.file || "")))).forEach((s) => {
    const alts = altsOf(s);
    const final = Boolean(s.latestMix.final);
    const b = !final && (alts.length > 0 || Boolean(s.latestMix.version));
    const v0 = b ? String(s.latestMix.version || "A") : "";
    PL.push({ key: s.id + (b ? "-" + v0 : ""), song: s, ver: v0, final, first: true, url: s.latestMix.url, file: s.latestMix.file,
      label: b ? versionLabel(s, v0, s.latestMix.file) : s.title, note: String(s.latestMix.note || "").trim() });
    alts.forEach((v) => PL.push({ key: s.id + "-" + v.ver, song: s, ver: v.ver, first: false, url: v.url, file: v.file,
      label: versionLabel(s, v.ver, v.file), note: String(v.note || "").trim() }));
  });
  let plAudio = null;
  let plIdx = -1;
  const plDurs = {};

  const plFmt = (t) => {
    if (!isFinite(t) || t < 0) return "–:––";
    const m = Math.floor(t / 60), sec = Math.floor(t % 60);
    return m + ":" + String(sec).padStart(2, "0");
  };

  function playlistMarkup() {
    const n = PL.length;
    const rows = PL.map((tr, i) => `<li${!tr.first ? ' class="pl-b-row"' : ""}>
          <button type="button" data-plrow="${i}" aria-current="false">
            <span class="i">${tr.first ? String(tr.song.n).padStart(2, "0") : ""}</span>
            <span class="t">${esc(tr.song.title)}${tr.final ? ` <span class="pl-ver pl-final">Final Pre-Production Demo</span>` : ""}${tr.ver ? ` <span class="pl-ver pl-ver-${tr.ver.toLowerCase()}">Version ${tr.ver}</span>` : ""}</span>
            <span class="d"></span>
          </button>
        </li>`).join("");
    return `<p class="kicker" id="playlist-title">Playlist</p>
      <div class="pl" id="pl">
        <div class="pl-deck">
          <div class="pl-info">
            <div class="pl-k">Latest arrangements</div>
            <div class="pl-title" id="pl-title">Press play to start</div>
            <div class="pl-sub" id="pl-sub">${n} track${n === 1 ? "" : "s"} · in EP order</div>
            <div class="pl-note" id="pl-note"><span class="pl-note-k">Note:</span> <span class="pl-note-t empty" id="pl-note-t">—</span></div>
          </div>
          <div class="pl-ctrls">
            <button type="button" class="pl-b" data-pl="prev" aria-label="Previous track">${ICON_PREV}</button>
            <button type="button" class="pl-b big" id="pl-toggle" data-pl="toggle" aria-label="Play">${ICON_PLAY}</button>
            <button type="button" class="pl-b" data-pl="next" aria-label="Next track">${ICON_NEXT}</button>
          </div>
        </div>
        <div class="pl-seek">
          <span id="pl-cur">0:00</span>
          <input type="range" id="pl-range" min="0" max="1000" value="0" step="1" aria-label="Seek">
          <span id="pl-dur">–:––</span>
        </div>
        <ol class="pl-list">${rows}</ol>
      </div>`;
  }

  function plSync() {
    const pl = $("#pl");
    if (!pl || !plAudio) return;
    const playing = plIdx >= 0 && !plAudio.paused && !plAudio.ended;
    const d = plAudio.duration, t = plAudio.currentTime;
    const frac = plIdx >= 0 && isFinite(d) && d > 0 ? t / d : 0;
    const s = plIdx >= 0 ? PL[plIdx] : null;
    if (s && isFinite(d)) plDurs[s.key] = d;
    pl.classList.toggle("playing", playing);
    $("#pl-title").textContent = s ? s.label : "Press play to start";
    $("#pl-sub").textContent = s
      ? `Track ${plIdx + 1} of ${PL.length} · ${s.final ? "Final Pre-Production Demo" : (s.file || "Latest mix")}`
      : `${PL.length} track${PL.length === 1 ? "" : "s"} · in EP order`;
    const noteEl = $("#pl-note-t");
    if (noteEl) {
      const txt = s && s.note ? s.note : "";
      noteEl.textContent = txt || "—";
      noteEl.classList.toggle("empty", !txt);
    }
    const tg = $("#pl-toggle");
    tg.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    tg.setAttribute("aria-label", playing ? "Pause" : "Play");
    $("#pl-cur").textContent = plFmt(plIdx >= 0 ? t : 0);
    $("#pl-dur").textContent = plIdx >= 0 ? plFmt(d) : "–:––";
    const r = $("#pl-range");
    if (r && document.activeElement !== r) {
      r.value = Math.round(frac * 1000);
      r.style.setProperty("--p", (frac * 100).toFixed(2) + "%");
    }
    $$("#pl [data-plrow]").forEach((row) => {
      const i = Number(row.dataset.plrow);
      const on = i === plIdx;
      row.classList.toggle("on", on);
      row.setAttribute("aria-current", on ? "true" : "false");
      const dd = row.querySelector(".d");
      if (dd) dd.innerHTML = on && playing
        ? '<span class="eq" aria-label="Playing"><i></i><i></i><i></i></span>'
        : (plDurs[PL[i].key] ? plFmt(plDurs[PL[i].key]) : "");
    });
  }

  function plPauseCards() {
    $$("audio").forEach((a) => { if (!a.paused) a.pause(); });
  }

  function plPlay(i, fromStart) {
    if (!PL.length || !plAudio) return;
    i = (i + PL.length) % PL.length;
    if (plIdx !== i) {
      plIdx = i;
      plAudio.src = PL[i].url;
      plAudio.currentTime = 0;
    } else if (fromStart) {
      plAudio.currentTime = 0;
    }
    plPauseCards();
    const pr = plAudio.play();
    if (pr && pr.catch) pr.catch(() => plSync());
    plSync();
  }

  function plToggle() {
    if (!plAudio) return;
    if (plIdx >= 0 && !plAudio.paused) { plAudio.pause(); return; }
    plPlay(plIdx < 0 ? 0 : plIdx);
  }

  function plStep(dir) {
    if (!PL.length) return;
    if (dir < 0 && plIdx >= 0 && plAudio.currentTime > 3) { plAudio.currentTime = 0; plSync(); return; }
    const i = plIdx < 0 ? (dir < 0 ? PL.length - 1 : 0) : plIdx + dir;
    plPlay(i, true);
  }

  function setupPlaylist() {
    const sec = $("#playlist");
    if (!sec) return;
    if (!PL.length) { sec.hidden = true; return; }
    sec.innerHTML = playlistMarkup();
    sec.hidden = false;
    plAudio = new Audio();
    plAudio.preload = "none";
    ["play", "pause", "timeupdate", "loadedmetadata", "durationchange", "emptied"].forEach((ev) => plAudio.addEventListener(ev, plSync));
    plAudio.addEventListener("play", plPauseCards);
    plAudio.addEventListener("ended", () => {
      plPlay(plIdx + 1, true);
    });
    sec.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pl]");
      if (b) {
        if (b.dataset.pl === "toggle") plToggle();
        else if (b.dataset.pl === "next") plStep(1);
        else if (b.dataset.pl === "prev") plStep(-1);
        return;
      }
      const row = e.target.closest("[data-plrow]");
      if (row) {
        const i = Number(row.dataset.plrow);
        if (i === plIdx && !plAudio.paused) plAudio.pause();
        else plPlay(i);
      }
    });
    const r = $("#pl-range");
    r.addEventListener("input", () => {
      if (plIdx < 0 || !isFinite(plAudio.duration)) return;
      plAudio.currentTime = (Number(r.value) / 1000) * plAudio.duration;
      r.style.setProperty("--p", (Number(r.value) / 10).toFixed(2) + "%");
    });
    plSync();
  }

  /* ---------- Financials + Production Calendar (bottom of the dashboard) ----------
     Both render from data.js (DATA.financials and DATA.calendar). A section
     stays hidden when its data is missing. */
  const money = (v) => (v == null || v === "") ? "—" : "$" + Number(v).toLocaleString("en-US");

  const finAmt = (v) => (typeof v === "string") ? esc(v) : money(v);
  const plusDue = (v) => (typeof v === "string") ? esc(v) : "+" + money(v);

  function payRow(r, opts = {}) {
    const due = opts.plus ? plusDue(r.due) : finAmt(r.due);
    return `<tr class="ps-row${opts.cls ? " " + opts.cls : ""}">
            <th scope="row" class="txt item">${esc(r.item)}</th>
            <td class="txt detail">${esc(r.who || "")}</td>
            <td class="txt when" data-label="When Due">${esc(r.when || "")}</td>
            <td class="num paid${r.paid ? " has" : ""}" data-label="Paid">${money(r.paid)}</td>
            <td class="num due" data-label="Still Due">${due}</td>
          </tr>`;
  }

  function financialsMarkup(F) {
    const cols = F.columns || ["Line Item", "Who / Details", "When Due", "Paid", "Still Due"];
    const colHead = (cls) => `<tr class="ps-cols ${cls}"><th scope="col" class="txt">${esc(cols[0])}</th><th scope="col" class="txt">${esc(cols[1])}</th><th scope="col" class="txt">${esc(cols[2])}</th><th scope="col" class="num">${esc(cols[3])}</th><th scope="col" class="num">${esc(cols[4])}</th></tr>`;
    let body = "";

    const C = F.confirmed;
    if (C) {
      const tt = C.total || {};
      body += `<tr class="ps-sec confirmed"><th scope="rowgroup" colspan="5">${esc(C.title)}</th></tr>`
        + colHead("confirmed")
        + (C.rows || []).map((r) => payRow(r)).join("")
        + `<tr class="ps-total">
            <th scope="row" class="txt" colspan="2">${esc(tt.label || "Confirmed 6-Song Total")}<span class="ps-total-note">Total ${money(tt.total)}</span></th>
            <td class="txt when"></td>
            <td class="num paid has" data-label="Paid">${money(tt.paid)}</td>
            <td class="num due" data-label="Still Due">${money(tt.due)}</td>
          </tr>`;
    }

    if (Array.isArray(F.cut) && F.cut.length) {
      body += `<tr class="ps-sec cuts"><th scope="rowgroup" colspan="5">Cut Songs</th></tr>`
        + colHead("cuts")
        + F.cut.map((r) => payRow(r, { cls: "cut" })).join("");
    }

    const P = F.possibleCuts;
    if (P) {
      body += `<tr class="ps-sec cuts"><th scope="rowgroup" colspan="5">${esc(P.title)}${P.badge ? ` <span class="pill cut">${esc(P.badge)}</span>` : ""}</th></tr>`
        + colHead("cuts");
      (P.groups || []).forEach((g) => {
        body += `<tr class="ps-sub"><th scope="rowgroup" colspan="5">${esc(g.title)}${P.badge ? ` <span class="pill cut">${esc(P.badge)}</span>` : ""}</th></tr>`
          + (g.rows || []).map((r) => payRow(r, { cls: "cut", plus: true })).join("");
        const s = g.subtotal || {};
        body += `<tr class="ps-subtotal cut">
            <th scope="row" class="txt" colspan="2">${esc(s.label || "Subtotal if kept")}${s.note ? `<span class="ps-total-note">${esc(s.note)}</span>` : ""}</th>
            <td class="txt when"></td>
            <td class="num paid" data-label="Paid">${money(s.paid)}</td>
            <td class="num due" data-label="Still Due">${plusDue(s.due)}</td>
          </tr>`;
      });
      if (P.both) {
        const s = P.both;
        body += `<tr class="ps-both cut">
            <th scope="row" class="txt" colspan="2">${esc(s.label)}${s.note ? `<span class="ps-total-note">${esc(s.note)}</span>` : ""}</th>
            <td class="txt when"></td>
            <td class="num paid" data-label="Paid">${money(s.paid)}</td>
            <td class="num due" data-label="Still Due">${plusDue(s.due)}</td>
          </tr>`;
      }
    }

    return `<p class="kicker" id="financials-title">Financials</p>
      <h2 class="sec-title">${esc(F.title || "Payment Schedule & Financials")}</h2>
      <div class="fin-block ledger-block">
        <table class="ledger paysched">
          <caption class="sr">${esc(F.title || "Payment Schedule & Financials")}</caption>
          <tbody>${body}</tbody>
        </table>
      </div>`;
  }

  function paintFinancials() {
    const sec = $("#financials");
    if (!sec) return;
    const F = DATA.financials;
    if (!F) { sec.hidden = true; return; }
    sec.innerHTML = financialsMarkup(F);
    sec.hidden = false;
  }

  const CAL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const CAL_DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const isoDay = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const parseIso = (s) => { const [y, m, d] = String(s).split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const toIso = (dt) => isoDay(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
  const addDays = (s, n) => { const dt = parseIso(s); dt.setUTCDate(dt.getUTCDate() + n); return toIso(dt); };

  function calendarMarkup(C) {
    const ms = (C.milestones || []).filter(Boolean);
    // Map each date to the milestone indexes that mark it.
    const marks = {};
    const add = (day, i) => { (marks[day] = marks[day] || []).push(i); };
    ms.forEach((m, i) => {
      if (m.kind === "week") {
        (m.weeks || []).forEach((w) => {
          const start = addDays(w, -((parseIso(w).getUTCDay() + 6) % 7)); // weeks run Monday–Sunday
          for (let k = 0; k < 7; k++) {
            const day = addDays(start, k);
            if (!(m.except || []).includes(day)) add(day, i);
          }
        });
      } else if (m.from) {
        let d = m.from;
        const end = m.to || m.from;
        let guard = 0;
        while (d <= end && guard++ < 400) { if (!(m.except || []).includes(d)) add(d, i); d = addDays(d, 1); }
      }
    });

    const black = {};
    (C.blackouts || []).forEach((b) => {
      let d = b.from;
      const end = b.to || b.from;
      let guard = 0;
      while (d <= end && guard++ < 400) { black[d] = b.reason || "tour/travel"; d = addDays(d, 1); }
    });

    const studio = {};
    (C.studioBlackouts || []).forEach((b) => { if (b && b.date) studio[b.date] = b.label || "Stormy Cooper Media unavailable"; });

    const half = {};
    (C.halfDays || []).forEach((h) => { if (h && h.date) half[h.date] = h; });

    const months = (C.months || []).map((mo) => {
      const y = mo.year, m = mo.month;
      const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
      const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
      let cells = "";
      for (let k = 0; k < first; k++) cells += `<td class="cal-empty"></td>`;
      for (let d = 1; d <= days; d++) {
        const key = isoDay(y, m, d);
        const hit = marks[key] || [];
        const statuses = [...new Set(hit.map((i) => ms[i].status === "confirmed" ? "confirmed" : "proposed"))];
        const cls = ["cal-day"];
        if (statuses.includes("confirmed")) cls.push("confirmed");
        if (statuses.includes("proposed")) cls.push("proposed");
        if (hit.some((i) => ms[i].kind === "booked")) cls.push("bk");
        const isBlack = Object.prototype.hasOwnProperty.call(black, key);
        if (isBlack) cls.push("blackout");
        const studioBlack = !isBlack && Object.prototype.hasOwnProperty.call(studio, key) ? studio[key] : "";
        if (studioBlack) cls.push("studio-blackout");
        const halfDay = !isBlack && !studioBlack && Object.prototype.hasOwnProperty.call(half, key) ? half[key] : null;
        if (halfDay) cls.push("half-pm");
        const dow = (first + d - 1) % 7;
        if (dow === 0 || dow === 6) cls.push("we");
        const labels = hit.map((i) => `${ms[i].when} (${ms[i].status === "confirmed" ? "Confirmed" : "Proposed"})`).join("; ");
        const corner = !isBlack && !studioBlack && !halfDay && statuses.includes("confirmed") && statuses.includes("proposed")
          ? `<span class="cal-corner" aria-hidden="true" title="Also proposed"></span>` : "";
        const blackTitle = isBlack ? (key === "2027-01-31" ? "Rob unavailable" : `Rob unavailable (${black[key]})`) : (halfDay ? (halfDay.title || "Rob available afternoon only (half day)") : "");
        const studioTag = studioBlack ? `<span class="cal-studio" aria-hidden="true">Studio</span>` : "";
        const dayTitle = studioBlack ? [studioBlack, labels].filter(Boolean).join("; ") : (blackTitle || labels);
        const dayText = [blackTitle || studioBlack, labels].filter(Boolean).join("; ");
        const pmTag = halfDay ? `<span class="cal-pm" aria-hidden="true">PM</span>` : "";
        const dots = hit.length ? `<span class="cal-dots" aria-hidden="true">${hit.map((i) => `<i class="dot ${esc(ms[i].kind)}">${i + 1}</i>`).join("")}</span>` : "";
        cells += `<td class="${cls.join(" ")}"${dayTitle ? ` title="${esc(dayTitle)}"` : ""}><span class="cal-n">${d}</span>${corner}${pmTag}${studioTag}${dots}${dayText ? `<span class="sr"> — ${esc(dayText)}</span>` : ""}</td>`;
        if ((first + d) % 7 === 0 && d !== days) cells += `</tr><tr>`;
      }
      const tail = (first + days) % 7;
      if (tail) for (let k = tail; k < 7; k++) cells += `<td class="cal-empty"></td>`;
      return `<div class="cal-month">
          <table class="cal-tbl">
            <caption>${CAL_MONTHS[m - 1]} ${y}</caption>
            <thead><tr>${CAL_DOW.map((w) => `<th scope="col"><abbr title="${w}">${w}</abbr></th>`).join("")}</tr></thead>
            <tbody><tr>${cells}</tr></tbody>
          </table>
        </div>`;
    }).join("");

    const statusOf = (m) => (m.status === "confirmed" ? "confirmed" : "proposed");
    const list = ms.map((m, i) => `<li class="${esc(m.kind)} ${statusOf(m)}">
          <span class="cal-key ${statusOf(m)}" aria-hidden="true">${i + 1}</span>
          <div><p class="cal-when">${esc(m.when)} <span class="cal-pill ${statusOf(m)}">${statusOf(m) === "confirmed" ? "Confirmed" : "Proposed"}</span></p><p class="cal-what">${esc(m.what)}</p></div>
        </li>`).join("");
    const legend = `<ul class="cal-legend" aria-label="Calendar legend">
          <li><span class="cal-swatch confirmed" aria-hidden="true"></span>Solid = Confirmed / Set</li>
          <li><span class="cal-swatch proposed" aria-hidden="true"></span>Checkered = Proposed / Possible</li>
          <li><span class="cal-swatch confirmed overlap" aria-hidden="true"><i class="cal-corner"></i></span>Solid with checkered corner = Confirmed, with proposed sessions too</li>
          <li><span class="cal-swatch blackout" aria-hidden="true"></span>Blacked Out = Rob Unavailable</li>
          ${Object.keys(studio).length ? `<li><span class="cal-swatch studio-blackout" aria-hidden="true"></span>Stormy Cooper Unavailable</li>` : ""}
          <li><span class="cal-swatch half-pm" aria-hidden="true"></span>Half-Dark = Half Day (PM Only)</li>
        </ul>`;

    return `<p class="kicker" id="calendar-title">Production calendar</p>
      <h2 class="sec-title">${esc(C.title || "January – February 2027 Production Calendar")}</h2>
      ${legend}
      ${C.pace && Array.isArray(C.pace.items) ? `<div class="cal-pace"><h3 class="fin-h">${esc(C.pace.title || "Project pace")}</h3><ul>${C.pace.items.map((x) => `<li><strong>${esc(x.when)}</strong> — ${esc(x.what)}</li>`).join("")}</ul></div>` : ""}
      <div class="cal-layout">
        <div class="cal-grids">${months}</div>
        <div class="cal-side">
          <h3 class="fin-h">Milestones</h3>
          <ol class="cal-list">${list}</ol>
          ${C.blackoutNote ? `<div class="cal-blackout-note"><span class="cal-key blackout" aria-hidden="true"></span><div><p class="cal-when">${esc(C.blackoutNote.when)}</p><p class="cal-what">${esc(C.blackoutNote.what)}</p></div></div>` : ""}
          ${C.blackoutNote && C.blackoutNote.studio ? `<div class="cal-blackout-note"><span class="cal-key studio-blackout" aria-hidden="true"></span><div><p class="cal-what">${esc(C.blackoutNote.studio)}</p></div></div>` : ""}
        </div>
      </div>`;
  }

  function paintCalendar() {
    const sec = $("#calendar");
    if (!sec) return;
    const C = DATA.calendar;
    if (!C) { sec.hidden = true; return; }
    sec.innerHTML = calendarMarkup(C);
    sec.hidden = false;
  }

  function paint() {
    paintBanner();
    paintUpdates();
    $("#grid-root").innerHTML = grid();
    $("#cards").innerHTML = SONGS.map(card).join("");
    paintFinancials();
    paintCalendar();
    bind();
    syncGridFade();
  }

  function syncGridFade() {
    const wrap = document.querySelector(".gridwrap");
    const shell = document.querySelector(".grid-shell");
    if (!wrap || !shell) return;
    const update = () => {
      const overflow = wrap.scrollWidth > wrap.clientWidth + 16;
      const atEnd = wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 4;
      shell.classList.toggle("overflows", overflow && !atEnd);
    };
    update();
    wrap.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  function bind() {
    $$("[data-ph]").forEach((b) => b.addEventListener("click", () => {
      phFilter = b.dataset.ph;
      paint();
      document.getElementById("grid-title").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    $$("[data-goto]").forEach((b) => b.addEventListener("click", () => {
      const el = document.getElementById("song-" + b.dataset.goto);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    $$("[data-play]").forEach((btn) => {
      const id = btn.dataset.play;
      const root = btn.closest("[data-mini]");
      const audio = root && root.querySelector("audio");
      const bar = root && root.querySelector(".mp-bar i");
      if (!audio) return;
      btn.addEventListener("click", () => {
        if (audio.paused) {
          $$("audio").forEach((a) => { if (a !== audio) { a.pause(); } });
          if (plAudio && !plAudio.paused) plAudio.pause();
          audio.play();
        } else {
          audio.pause();
        }
      });
      audio.addEventListener("play", () => {
        $$("[data-play]").forEach((b) => { b.innerHTML = ICON_PLAY; });
        btn.innerHTML = ICON_PAUSE;
      });
      audio.addEventListener("pause", () => { btn.innerHTML = ICON_PLAY; });
      audio.addEventListener("ended", () => {
        btn.innerHTML = ICON_PLAY;
        if (bar) bar.style.width = "0%";
      });
      audio.addEventListener("timeupdate", () => {
        if (bar && audio.duration) bar.style.width = (100 * audio.currentTime / audio.duration) + "%";
      });
    });
  }

  function loadUser() {
    try {
      const raw = JSON.parse(localStorage.getItem(USER_KEY) || "null");
      if (raw && raw.u && Date.now() < raw.exp) return raw.u;
    } catch {}
    return null;
  }
  function saveUser(u) {
    localStorage.setItem(USER_KEY, JSON.stringify({ u, exp: Date.now() + 1000 * 60 * 60 * 24 * 14 }));
  }

  function gate() {
    const splash = $("#splash");
    const app = $("#app");
    if (user) {
      splash.hidden = true;
      app.hidden = false;
      document.body.classList.remove("locked");
      $("#who").textContent = user;
      return true;
    }
    splash.hidden = false;
    app.hidden = true;
    document.body.classList.add("locked");
    $("#code").focus();
    return false;
  }

  $("#enter").addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = String($("#code").value || "").trim().toLowerCase();
    const found = NAMES[raw];
    const err = $("#gate-err");
    if (!found) {
      err.textContent = "That name isn’t recognized.";
      $("#code").select();
      return;
    }
    user = found;
    saveUser(user);
    err.textContent = "";
    paint();
    gate();
  });
  $("#signout").addEventListener("click", () => {
    localStorage.removeItem(USER_KEY);
    user = null;
    $("#code").value = "";
    gate();
  });

  const params = new URLSearchParams(location.search);
  if (params.get("preview") === "1" || params.get("user") || params.get("shot")) {
    const want = (params.get("user") || "Rob").trim().toLowerCase();
    user = NAMES[want] || "Rob";
    saveUser(user);
  } else {
    user = loadUser();
  }

  if (gate()) paint();
  setupPlaylist();

  if (params.get("shot") === "card" || params.get("shot") === "lyrics" || params.get("shot") === "notes") {
    document.body.classList.add("card-shot");
    const cardEl = document.getElementById("song-taste-of-forever");
    if (cardEl) {
      const ly = cardEl.querySelector("details.lyrics");
      if (ly) ly.open = true;
      const notesEl = cardEl.querySelector("details.notes");
      if (notesEl) notesEl.open = true;
    }
  }
})();
