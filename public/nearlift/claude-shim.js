/*
 * NearLift runtime shim.
 *
 * The design was first built as a Claude artifact, which gave the page a
 * `window.claude.use(name)` API for AI calls, downloads, a shared database and
 * the viewer's identity. This file provides the same API on top of this
 * Next.js app, so the page script (app.js) runs unchanged:
 *
 *   sample    -> POST /api/sample            (Claude, called server-side)
 *   downloads -> a normal browser file download
 *   db        -> /api/tickets                (request inbox)
 *   user      -> anonymous id in localStorage; admin check via /api/admin
 */
(function () {
  "use strict";

  function apiError(code, message) {
    var e = new Error(message || code);
    e.code = code;
    return e;
  }

  async function postJSON(url, body) {
    var res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch (e) {
      throw apiError("network", "Couldn't reach the server. Check your connection and try again.");
    }
    var data = null;
    try { data = await res.json(); } catch (e) { /* non-JSON error page */ }
    if (!res.ok) {
      throw apiError((data && data.code) || "server_error", (data && data.message) || "Something went wrong. Please try again.");
    }
    return data;
  }

  // ---- sample: ask Claude for JSON ----
  var sample = {
    json: async function (prompt, opts) {
      var data = await postJSON("/api/sample", { prompt: String(prompt), modelTier: opts && opts.modelTier });
      return data.json;
    },
  };

  // ---- downloads: save a file in the browser ----
  var MIME = {
    csv: "text/csv;charset=utf-8",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    json: "application/json",
    txt: "text/plain;charset=utf-8",
  };
  var downloads = {
    save: async function (file) {
      var name = (file && file.filename) || "download";
      var ext = name.split(".").pop().toLowerCase();
      var blob = file.data instanceof Blob ? file.data : new Blob([file.data], { type: MIME[ext] || "application/octet-stream" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    },
  };

  // ---- user: anonymous visitor id + admin flag ----
  function visitorId() {
    var key = "nl_uid";
    try {
      var id = localStorage.getItem(key);
      if (!id) {
        id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2)).replace(/[^a-zA-Z0-9-]/g, "");
        localStorage.setItem(key, id);
      }
      return id;
    } catch (e) {
      return "anon-" + Math.random().toString(36).slice(2);
    }
  }
  var adminCheck = null;
  var user = {
    id: async function () { return visitorId(); },
    canEdit: function () {
      if (!adminCheck) {
        adminCheck = fetch("/api/admin", { credentials: "same-origin" })
          .then(function (r) { return r.ok ? r.json() : { admin: false }; })
          .then(function (d) { return !!d.admin; })
          .catch(function () { return false; });
      }
      return adminCheck;
    },
  };

  // ---- db: the small subset of the document API the page uses ----
  function snapshot(id, data) {
    return { id: id, exists: data != null, data: function () { return data || {}; } };
  }
  function docRef(path) {
    var parts = String(path).split("/");
    if (parts.length !== 2 || parts[0] !== "tickets") throw apiError("bad_path", "Unsupported path: " + path);
    var id = parts[1];
    var url = "/api/tickets/" + encodeURIComponent(id) + "?uid=" + encodeURIComponent(visitorId());
    return {
      id: id,
      get: async function () {
        var res = await fetch(url, { credentials: "same-origin" });
        if (res.status === 404) return snapshot(id, null);
        if (!res.ok) throw apiError("db_error", "Couldn't load the request.");
        return snapshot(id, (await res.json()).data);
      },
      set: async function (data) {
        var res = await fetch(url, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(data), credentials: "same-origin" });
        if (!res.ok) throw apiError("db_error", "Couldn't save the request.");
      },
      update: async function (patch) {
        var res = await fetch(url, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(patch), credentials: "same-origin" });
        if (!res.ok) throw apiError("db_error", "Couldn't update the request.");
      },
    };
  }
  var db = {
    doc: docRef,
    collection: function (name) {
      if (name !== "tickets") throw apiError("bad_path", "Unsupported collection: " + name);
      return {
        get: async function () {
          var res = await fetch("/api/tickets", { credentials: "same-origin" });
          if (!res.ok) throw apiError("not_granted", "Admin access needed.");
          var list = (await res.json()).docs || [];
          return { docs: list.map(function (d) { return snapshot(d.id, d.data); }) };
        },
      };
    },
  };

  var caps = { sample: sample, downloads: downloads, user: user, db: db };
  window.claude = window.claude || {};
  window.claude.use = async function (name) {
    if (!caps[name]) throw apiError("unknown_capability", "Unknown capability: " + name);
    return caps[name];
  };

  // Load the page script only after the API above exists.
  var s = document.createElement("script");
  s.src = "/nearlift/app.js";
  document.body.appendChild(s);
})();
