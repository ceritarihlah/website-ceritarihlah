// Logika murni Rencana Umroh (tanpa DOM, tanpa jaringan). Diuji lewat tes/rencana.html.
(function (root) {
  "use strict";
  const DAY = 86400000;
  const STATUSES = ["todo", "ask", "done", "na"];
  const KUNCI = "cr.companion.v1"; // satu-satunya kunci yang dibaca, ditulis, dan dihapus

  // Kelompok tugas sesuai profil
  function groups(katalog, profil) {
    return katalog.groups.map((g) => Object.assign({}, g, {
      tasks: g.tasks.concat(katalog.profileTasks.filter((t) => t.group === g.id && t.profiles.includes(profil)))
    }));
  }
  // Tugas penting tidak boleh "tidak berlaku"
  function status(task, value) {
    return STATUSES.includes(value) && !(task.critical && value === "na") ? value : "todo";
  }
  function progress(tasks, state) {
    const berlaku = tasks.filter((t) => status(t, state[t.id]) !== "na");
    const nilai = (t) => status(t, state[t.id]);
    return {
      done: berlaku.filter((t) => nilai(t) === "done").length,
      total: berlaku.length,
      ask: berlaku.filter((t) => nilai(t) === "ask").length,
      critical: berlaku.filter((t) => t.critical && nilai(t) !== "done").length
    };
  }
  // Tanggal saja (tanpa jam): "YYYY-MM-DD" → milidetik UTC, null kalau tidak valid
  function dateMs(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const d = new Date(s + "T00:00:00.000Z");
    return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === s ? d.valueOf() : null;
  }
  function todayWib(now) {
    return new Date((now || new Date()).getTime() + 7 * 3600000).toISOString().slice(0, 10);
  }
  // mode: "dated" (tanggal dikonfirmasi), "past" (sudah lewat), "relative" (H- saja)
  function timeline(katalog, berangkat, dikonfirmasi, hariIni) {
    const dep = dikonfirmasi ? dateMs(berangkat) : null;
    const now = dateMs(hariIni || todayWib());
    const valid = dep !== null && dep >= now;
    return {
      mode: valid ? "dated" : dep !== null ? "past" : "relative",
      rows: katalog.timeline.map((r) => {
        const due = valid ? dep - r.days * DAY : null;
        return Object.assign({}, r, { date: due === null ? null : new Date(due).toISOString().slice(0, 10), elapsed: due !== null && due < now });
      })
    };
  }

  const kosong = () => ({ stage: "niat", month: "", date: "", confirmed: false, profile: "sendiri", statuses: {} });

  // Yang boleh disimpan: TIDAK termasuk kelompok kesehatan (dipakai daftar izin, bukan sekadar disembunyikan)
  function idAman(katalog, tahap) {
    const prep = katalog.groups.filter((g) => g.id !== "health").flatMap((g) => g.tasks)
      .concat(katalog.profileTasks.filter((t) => t.group !== "health"));
    const perTahap = Object.keys(tahap).flatMap((k) => tahap[k].tugas
      .map((_, i) => ({ id: k + "-" + i, critical: false }))
      .filter((_, i) => !(tahap[k].kesehatan || []).includes(i))); // tugas tahap soal kesehatan juga tidak disimpan
    return prep.concat(perTahap);
  }
  function saring(katalog, tahap, statuses) {
    const hasil = {};
    idAman(katalog, tahap).forEach((t) => {
      if (statuses && Object.prototype.hasOwnProperty.call(statuses, t.id)) hasil[t.id] = status(t, statuses[t.id]);
    });
    return hasil;
  }
  function serialize(katalog, tahap, s) {
    return JSON.stringify({ schemaVersion: 2, stage: s.stage, month: s.month, date: s.date, confirmed: s.confirmed, profile: s.profile, statuses: saring(katalog, tahap, s.statuses) });
  }
  // Data rusak atau versi lain → null (halaman memakai isian awal dan memberi tahu pengguna)
  function restore(katalog, tahap, profil, teks) {
    try {
      const d = JSON.parse(teks);
      if (!d || d.schemaVersion !== 2 || !Object.prototype.hasOwnProperty.call(tahap, d.stage) || !Object.prototype.hasOwnProperty.call(profil, d.profile)) return null;
      const date = dateMs(d.date) !== null ? d.date : "";
      return {
        stage: d.stage, profile: d.profile,
        month: /^\d{4}-(0[1-9]|1[0-2])$/.test(d.month) ? d.month : "",
        date, confirmed: d.confirmed === true && date !== "",
        statuses: saring(katalog, tahap, d.statuses)
      };
    } catch (e) { return null; }
  }

  root.CrModel = { STATUSES, KUNCI, groups, status, progress, dateMs, todayWib, timeline, kosong, saring, serialize, restore };
})(window);
