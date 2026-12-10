/* QA 전용 — supabase-js 를 흉내 내는 최소 가짜 클라이언트.
   실제 서버에 붙지 않고 cloud.js 의 병합·마이그레이션 로직만 검증한다. 배포에는 쓰지 않는다. */
(function () {
  var db = { pets: [], symptom_logs: [], lab_results: [], notes: [] };
  var calls = [];
  var session = null;
  var listeners = [];
  var seq = 0;

  function uid() { seq++; return "00000000-0000-4000-8000-" + String(seq).padStart(12, "0"); }
  function match(row, st) {
    return st.filters.every(function (f) { return String(row[f[0]]) === String(f[1]); });
  }
  function findConflict(table, row, key) {
    var cols = (key || "id").split(",");
    return db[table].find(function (r) {
      return cols.every(function (c) { return r[c] !== undefined && String(r[c]) === String(row[c]); });
    });
  }
  function exec(st) {
    calls.push({ table: st.table, op: st.op, rows: st.rows, conflict: st.conflict, filters: st.filters });
    var table = st.table;
    if (!db[table]) db[table] = [];
    if (st.op === "select") {
      var rows = db[table].filter(function (r) { return match(r, st); });
      if (st.lim) rows = rows.slice(0, st.lim);
      if (st.single) return { data: rows[0] || null, error: null };
      return { data: rows, error: null };
    }
    if (st.op === "insert") {
      var added = (Array.isArray(st.rows) ? st.rows : [st.rows]).map(function (r) {
        var row = Object.assign({}, r);
        if (!row.id) row.id = uid();
        db[table].push(row);
        return row;
      });
      if (st.single) return { data: added[0], error: null };
      return { data: added, error: null };
    }
    if (st.op === "upsert") {
      (Array.isArray(st.rows) ? st.rows : [st.rows]).forEach(function (r) {
        var hit = findConflict(table, r, st.conflict);
        if (hit) Object.assign(hit, r);
        else { var row = Object.assign({}, r); if (!row.id) row.id = uid(); db[table].push(row); }
      });
      return { data: null, error: null };
    }
    if (st.op === "update") {
      db[table].filter(function (r) { return match(r, st); }).forEach(function (r) { Object.assign(r, st.rows); });
      return { data: null, error: null };
    }
    if (st.op === "delete") {
      db[table] = db[table].filter(function (r) { return !match(r, st); });
      return { data: null, error: null };
    }
    return { data: null, error: null };
  }
  function query(table) {
    var st = { table: table, op: "select", filters: [], rows: null, conflict: null, lim: null, single: false };
    var api = {
      select: function () { if (st.op === "insert" || st.op === "upsert") st.selectAfter = true; return api; },
      eq: function (k, v) { st.filters.push([k, v]); return api; },
      order: function () { return api; },
      limit: function (n) { st.lim = n; return api; },
      insert: function (rows) { st.op = "insert"; st.rows = rows; return api; },
      upsert: function (rows, opt) { st.op = "upsert"; st.rows = rows; st.conflict = opt && opt.onConflict; return api; },
      update: function (patch) { st.op = "update"; st.rows = patch; return api; },
      delete: function () { st.op = "delete"; return api; },
      single: function () { st.single = true; return api; },
      then: function (res, rej) { return Promise.resolve().then(function () { return exec(st); }).then(res, rej); }
    };
    return api;
  }

  window.supabase = {
    createClient: function () {
      return {
        auth: {
          getSession: function () { return Promise.resolve({ data: { session: session }, error: null }); },
          onAuthStateChange: function (cb) { listeners.push(cb); return { data: { subscription: { unsubscribe: function () {} } } }; },
          signInWithPassword: function (o) {
            if (String(o.password) === "bad") return Promise.resolve({ data: {}, error: { message: "Invalid login credentials" } });
            session = { user: { id: "u1", email: o.email }, access_token: "mock" };
            listeners.forEach(function (f) { f("SIGNED_IN", session); });
            return Promise.resolve({ data: { session: session, user: session.user }, error: null });
          },
          signUp: function (o) {
            return Promise.resolve({ data: { user: { id: "u1", email: o.email, identities: [] }, session: null }, error: null });
          },
          signOut: function () { session = null; listeners.forEach(function (f) { f("SIGNED_OUT", null); }); return Promise.resolve({ error: null }); },
          resetPasswordForEmail: function () { return Promise.resolve({ data: {}, error: null }); },
          updateUser: function () { return Promise.resolve({ data: {}, error: null }); }
        },
        from: query
      };
    }
  };
  window.__mock = {
    db: db,
    calls: calls,
    seed: function (d) { Object.keys(db).forEach(function (k) { db[k] = (d[k] || []).slice(); }); },
    reset: function () { Object.keys(db).forEach(function (k) { db[k] = []; }); calls.length = 0; seq = 0; session = null; }
  };
})();
