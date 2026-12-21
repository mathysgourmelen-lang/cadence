"use strict";
const electron = require("electron");
const node_path = require("node:path");
const node_fs = require("node:fs");
const promises = require("node:fs/promises");
const node_events = require("node:events");
const node_crypto = require("node:crypto");
const node_http = require("node:http");
const node_stream = require("node:stream");
const accountKey = (platform, id) => `${platform}:${id}`;
function normalizeAppearance(mode) {
  if (["scope","splitflap","eclipse","radar"].includes(mode)) return "midnight";
  if (mode === "vinyl") return "newyork";
  return mode ?? DEFAULT_SETTINGS.appearance;
}
const DEFAULT_SETTINGS = {
  appearance: "system",
  launchAtLogin: false,
  keepAwake: true,
  instagramLeadMinutes: 10,
  missedPolicy: "post",
  defaultTimes: ["09:00", "12:30", "18:00", "21:00"],
  youtubeDefaultPrivacy: "public",
  youtubeDefaultCategory: "22",
  youtubeDefaultMode: "native",
  youtubeMadeForKids: false,
  instagramShareToFeed: true,
  graphApiVersion: "v24.0",
  snippets: [],
  paused: false,
  notifications: true,
  libraryFolder: null,
  libraryColumns: 5
};
const DEFAULT_ACCOUNTS = {
  instagram: [],
  youtube: [],
  youtubeQuotaUsedToday: 0
};
const EMPTY_INSIGHTS = { accounts: {}, errors: {}, history: [], refreshing: false };
const EMPTY_ANALYTICS = { instagram: {}, youtube: {}, errors: {}, refreshing: false };
function migrateV1(raw, secrets) {
  const oldIg = raw.accounts?.instagram ?? {};
  const oldYt = raw.accounts?.youtube ?? {};
  const igId = oldIg.connected ? oldIg.igUserId : void 0;
  const ytId = oldYt.connected ? oldYt.channelId ?? "channel" : void 0;
  const accounts = {
    instagram: igId ? [{ id: igId, username: oldIg.username ?? "", pageName: oldIg.pageName, profilePictureUrl: oldIg.profilePictureUrl, connectedAt: oldIg.connectedAt, problem: oldIg.problem }] : [],
    youtube: ytId ? [{ id: ytId, channelTitle: oldYt.channelTitle ?? "YouTube channel", thumbnailUrl: oldYt.thumbnailUrl, connectedAt: oldYt.connectedAt, problem: oldYt.problem }] : [],
    instagramAppId: oldIg.appId,
    youtubeClientId: oldYt.clientId,
    youtubeHasSecret: !!oldYt.hasSecret,
    youtubeQuotaUsedToday: 0
  };
  const posts = Array.isArray(raw.posts) ? raw.posts : [];
  for (const p of posts) {
    if (p.instagram && !p.instagram.accountId && igId) p.instagram.accountId = igId;
    if (p.youtube && !p.youtube.accountId && ytId) p.youtube.accountId = ytId;
  }
  const history = Array.isArray(raw.insights?.history) ? raw.insights.history.map((h) => {
    const values = {};
    if (igId && typeof h.instagram === "number") values[accountKey("instagram", igId)] = h.instagram;
    if (ytId && typeof h.youtube === "number") values[accountKey("youtube", ytId)] = h.youtube;
    return { day: h.day, values };
  }) : [];
  const out = {};
  const si = secrets?.instagram;
  if (si) out.instagram = { appSecret: si.appSecret, accounts: igId && si.accessToken ? { [igId]: { accessToken: si.accessToken, userToken: si.userToken } } : {} };
  const sy = secrets?.youtube;
  if (sy) {
    out.youtube = {
      clientSecret: sy.clientSecret,
      accounts: ytId && sy.refreshToken ? { [ytId]: { refreshToken: sy.refreshToken, accessToken: sy.accessToken, accessTokenExpiresAt: sy.accessTokenExpiresAt } } : {}
    };
  }
  return { state: { posts, accounts, insights: { ...EMPTY_INSIGHTS, history } }, secrets: out };
}
function pacificDay(d = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}
class Store extends node_events.EventEmitter {
  constructor(dataDir, cipher) {
    super();
    this.cipher = cipher;
    this.dataDir = dataDir;
    this.libraryDir = node_path.join(dataDir, "library");
    this.statePath = node_path.join(dataDir, "state.json");
    this.secretsPath = node_path.join(dataDir, "secrets.bin");
    node_fs.mkdirSync(this.libraryDir, { recursive: true });
    const loaded = this.loadState();
    this.state = loaded.state;
    this.secrets = this.loadSecrets();
    if (loaded.v1) {
      const m = migrateV1(loaded.v1, this.secrets);
      Object.assign(this.state, m.state);
      this.secrets = m.secrets;
      this.persist();
      this.persistSecrets();
    }
  }
  cipher;
  dataDir;
  libraryDir;
  statePath;
  secretsPath;
  state;
  secrets;
  writeChain = Promise.resolve();
  loadState() {
    const fresh = {
      schema: 2,
      posts: [],
      settings: { ...DEFAULT_SETTINGS },
      accounts: structuredClone(DEFAULT_ACCOUNTS),
      quota: { day: pacificDay(), used: 0 }
    };
    if (!node_fs.existsSync(this.statePath)) return { state: fresh };
    try {
      const raw = JSON.parse(node_fs.readFileSync(this.statePath, "utf8"));
      const isV1 = raw.schema !== 2 && raw.accounts && !Array.isArray(raw.accounts.instagram);
      const state = {
        schema: 2,
        posts: Array.isArray(raw.posts) ? raw.posts : [],
        settings: { ...DEFAULT_SETTINGS, ...raw.settings ?? {}, appearance: normalizeAppearance(raw.settings?.appearance) },
        accounts: {
          ...DEFAULT_ACCOUNTS,
          ...isV1 ? {} : raw.accounts ?? {},
          instagram: !isV1 && Array.isArray(raw.accounts?.instagram) ? raw.accounts.instagram : [],
          youtube: !isV1 && Array.isArray(raw.accounts?.youtube) ? raw.accounts.youtube : []
        },
        quota: raw.quota ?? fresh.quota,
        insights: !isV1 && raw.insights ? { ...EMPTY_INSIGHTS, ...raw.insights, refreshing: false } : void 0,
        analytics: !isV1 && raw.analytics ? { ...EMPTY_ANALYTICS, ...raw.analytics, refreshing: false } : void 0,
        replayFiles: raw.replayFiles && typeof raw.replayFiles === "object" ? raw.replayFiles : void 0
      };
      if (isV1) {
        try {
          node_fs.copyFileSync(this.statePath, `${this.statePath}.v1-backup`);
        } catch {
        }
      }
      return { state, v1: isV1 ? raw : void 0 };
    } catch (err) {
      const backup = `${this.statePath}.corrupt-${Date.now()}`;
      try {
        node_fs.copyFileSync(this.statePath, backup);
      } catch {
      }
      console.error("state.json unreadable, backed up to", backup, err);
      return { state: fresh };
    }
  }
  loadSecrets() {
    if (!node_fs.existsSync(this.secretsPath)) return {};
    try {
      return JSON.parse(this.cipher.decrypt(node_fs.readFileSync(this.secretsPath)));
    } catch (err) {
      throw new Error("Stored connections could not be opened.", { cause: err });
    }
  }
  // ---------- reads ----------
  get posts() {
    return this.state.posts;
  }
  get settings() {
    return this.state.settings;
  }
  get accounts() {
    this.rollQuotaDay();
    return { ...this.state.accounts, youtubeQuotaUsedToday: this.state.quota.used };
  }
  get insights() {
    return this.state.insights ?? EMPTY_INSIGHTS;
  }
  get analytics() {
    return this.state.analytics ?? EMPTY_ANALYTICS;
  }
  igAccount(id) {
    return id ? this.state.accounts.instagram.find((a) => a.id === id) : void 0;
  }
  ytAccount(id) {
    return id ? this.state.accounts.youtube.find((a) => a.id === id) : void 0;
  }
  getPost(id) {
    return this.state.posts.find((p) => p.id === id);
  }
  getSecrets() {
    return this.secrets;
  }
  // ---------- writes ----------
  upsertPost(post) {
    const i = this.state.posts.findIndex((p) => p.id === post.id);
    post.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    if (i >= 0) this.state.posts[i] = post;
    else this.state.posts.push(post);
    this.persist();
  }
  /** Applies a mutation to a post and saves. Returns the updated post. */
  updatePost(id, fn) {
    const p = this.getPost(id);
    if (!p) return void 0;
    fn(p);
    p.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.persist();
    return p;
  }
  deletePost(id) {
    const i = this.state.posts.findIndex((p) => p.id === id);
    if (i < 0) return void 0;
    const [removed] = this.state.posts.splice(i, 1);
    this.persist();
    return removed;
  }
  setSettings(patch) {
    this.state.settings = { ...this.state.settings, ...patch };
    this.state.settings.appearance = normalizeAppearance(this.state.settings.appearance);
    this.persist();
    return this.state.settings;
  }
  setAccounts(patch) {
    this.state.accounts = { ...this.state.accounts, ...patch };
    this.persist();
  }
  /** Adds or replaces one Instagram account. */
  upsertIgAccount(a) {
    const list = this.state.accounts.instagram.filter((x) => x.id !== a.id);
    const i = this.state.accounts.instagram.findIndex((x) => x.id === a.id);
    list.splice(i < 0 ? list.length : i, 0, a);
    this.setAccounts({ instagram: list });
  }
  upsertYtAccount(a) {
    const list = this.state.accounts.youtube.filter((x) => x.id !== a.id);
    const i = this.state.accounts.youtube.findIndex((x) => x.id === a.id);
    list.splice(i < 0 ? list.length : i, 0, a);
    this.setAccounts({ youtube: list });
  }
  patchIgAccount(id, patch) {
    const a = this.igAccount(id);
    if (a) this.upsertIgAccount({ ...a, ...patch });
  }
  patchYtAccount(id, patch) {
    const a = this.ytAccount(id);
    if (a) this.upsertYtAccount({ ...a, ...patch });
  }
  igSecret(id) {
    return id ? this.secrets.instagram?.accounts?.[id] : void 0;
  }
  ytSecret(id) {
    return id ? this.secrets.youtube?.accounts?.[id] : void 0;
  }
  setIgSecret(id, secret) {
    const cur = this.secrets.instagram ?? { accounts: {} };
    const accounts = { ...cur.accounts };
    if (secret) accounts[id] = secret;
    else delete accounts[id];
    this.setSecrets({ instagram: { ...cur, accounts } });
  }
  setYtSecret(id, secret) {
    const cur = this.secrets.youtube ?? { accounts: {} };
    const accounts = { ...cur.accounts };
    if (secret) accounts[id] = secret;
    else delete accounts[id];
    this.setSecrets({ youtube: { ...cur, accounts } });
  }
  setInsights(patch) {
    this.state.insights = { ...this.insights, ...patch };
    for (const k of Object.keys(patch)) if (patch[k] === void 0) delete this.state.insights[k];
    this.persist();
    return this.state.insights;
  }
  get replayFiles() {
    return this.state.replayFiles ?? {};
  }
  setReplayFile(videoId, file) {
    const next = { ...this.replayFiles };
    if (file) next[videoId] = file;
    else delete next[videoId];
    this.state.replayFiles = next;
    this.persist();
  }
  setAnalytics(patch) {
    this.state.analytics = { ...this.analytics, ...patch };
    for (const k of Object.keys(patch)) if (patch[k] === void 0) delete this.state.analytics[k];
    this.persist();
    return this.state.analytics;
  }
  setSecrets(patch) {
    this.secrets = { ...this.secrets, ...patch };
    for (const k of Object.keys(patch)) if (patch[k] === void 0) delete this.secrets[k];
    this.persistSecrets();
  }
  rollQuotaDay() {
    const today = pacificDay();
    if (this.state.quota.day !== today) this.state.quota = { day: today, used: 0 };
  }
  addQuota(units) {
    this.rollQuotaDay();
    this.state.quota.used += units;
    this.persist();
  }
  quotaUsed() {
    this.rollQuotaDay();
    return this.state.quota.used;
  }
  persist() {
    const data = JSON.stringify(this.state, null, 2);
    this.queueWrite(this.statePath, data);
    this.emit("change");
  }
  persistSecrets() {
    this.queueWrite(this.secretsPath, this.cipher.encrypt(JSON.stringify(this.secrets)));
  }
  queueWrite(path2, data) {
    this.writeChain = this.writeChain.then(async () => {
      await promises.mkdir(this.dataDir, { recursive: true });
      const tmp = `${path2}.tmp-${process.pid}`;
      await promises.writeFile(tmp, data, { mode: 384 });
      await promises.rename(tmp, path2);
    }).catch((err) => console.error("Failed to save", path2, err));
  }
  /** Resolves once all pending writes are on disk. */
  flush() {
    return this.writeChain;
  }
}
class ApiError extends Error {
  constructor(message, opts) {
    super(message);
    this.opts = opts;
    this.name = "ApiError";
  }
  opts;
  get retriable() {
    return this.opts.retriable;
  }
}
async function fetchWithTimeout(url, init = {}) {
  const { timeoutMs = 6e4, ...rest } = init;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...rest, signal: ctrl.signal });
  } catch (err) {
    const msg = err?.name === "AbortError" ? "The request timed out." : `Network error: ${err?.message ?? err}`;
    throw new ApiError(msg, { retriable: true });
  } finally {
    clearTimeout(timer);
  }
}
async function readJson(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { _text: text.slice(0, 500) };
  }
}
function fileBody(filePath, start, end, onBytes, chunkSize = 1024 * 1024) {
  return {
    async *[Symbol.asyncIterator]() {
      const fh = await promises.open(filePath, "r");
      try {
        let pos = start;
        let sent = 0;
        while (pos < end) {
          const len = Math.min(chunkSize, end - pos);
          const buf = Buffer.alloc(len);
          const { bytesRead } = await fh.read(buf, 0, len, pos);
          if (bytesRead <= 0) throw new Error("The video file ended unexpectedly. Was it changed or moved?");
          pos += bytesRead;
          sent += bytesRead;
          yield bytesRead === len ? buf : buf.subarray(0, bytesRead);
          onBytes?.(sent);
        }
      } finally {
        await fh.close();
      }
    }
  };
}
function publishTokens(creds, start = 0) {
  const all = [...new Set([creds.userToken, creds.accessToken].filter((t) => !!t))];
  const k = all.length ? start % all.length : 0;
  return [...all.slice(k), ...all.slice(0, k)];
}
function publishTokenCount(creds) {
  return publishTokens(creds).length;
}
function needsNewContainer(err) {
  if (!(err instanceof ApiError)) return false;
  return err.opts.code === "ProcessingFailedError" || err.opts.code === "container_used" || /request processing failed|not in the status to upload/i.test(err.message);
}
function ruploadMessage(info) {
  const raw = String(info?.message ?? "");
  try {
    const inner = JSON.parse(raw);
    const m = inner?.error?.message ?? inner?.message;
    if (m) return String(m);
  } catch {
  }
  return raw || info?.type || "unknown error";
}
const BUFFER_UPLOAD_MAX = 512 * 1024 * 1024;
const DEFAULT_IG_ENDPOINTS = {
  graph: "https://graph.facebook.com",
  rupload: "https://rupload.facebook.com"
};
const TRANSIENT_CODES = /* @__PURE__ */ new Set([1, 2, 4, 17, 32, 341, 368, 613, 80001, 80002]);
function graphError(status, body, context) {
  const e = body?.error ?? {};
  const code = e.code;
  const sub = e.error_subcode;
  const userMsg = e.error_user_msg || e.error_user_title;
  const message = e.message || body?._text || `HTTP ${status}`;
  if (code === 190 || code === 102 || sub === 463 || sub === 460 || sub === 467) {
    return new ApiError(`Instagram sign-in expired or was revoked. Reconnect Instagram in Accounts. (${message})`, {
      status,
      retriable: false,
      authError: true,
      code,
      raw: body
    });
  }
  if (code === 10 || code === 200 || code !== void 0 && code >= 200 && code < 300) {
    return new ApiError(`Instagram permission missing: ${userMsg || message}. Reconnect and grant all requested permissions.`, {
      status,
      retriable: false,
      authError: true,
      code,
      raw: body
    });
  }
  if (code === 9 || sub === 2207042) {
    return new ApiError("Instagram's daily publishing limit was reached. Cadence will try again in an hour.", {
      status,
      retriable: true,
      retryAfter: new Date(Date.now() + 60 * 60 * 1e3),
      code,
      raw: body
    });
  }
  if (sub === 2207027) {
    return new ApiError("Instagram is still processing the video.", { status, retriable: true, code, raw: body });
  }
  const retriable = status >= 500 || status === 429 || e.is_transient === true || code !== void 0 && TRANSIENT_CODES.has(code);
  return new ApiError(`${context}: ${userMsg || message}`, { status, retriable, code: sub ?? code, raw: body });
}
class InstagramClient {
  constructor(version, endpoints = DEFAULT_IG_ENDPOINTS) {
    this.version = version;
    this.endpoints = endpoints;
  }
  version;
  endpoints;
  url(path2, params = {}) {
    const u = new URL(`${this.endpoints.graph}/${this.version}/${path2.replace(/^\//, "")}`);
    for (const [k, v] of Object.entries(params)) if (v !== void 0 && v !== "") u.searchParams.set(k, String(v));
    return u.toString();
  }
  async get(path2, params, context) {
    const res = await fetchWithTimeout(this.url(path2, params), { method: "GET" });
    const body = await readJson(res);
    if (!res.ok || body?.error) throw graphError(res.status, body, context);
    return body;
  }
  async post(path2, params, context) {
    const form = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v !== void 0 && v !== "") form.set(k, String(v));
    const res = await fetchWithTimeout(this.url(path2), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString()
    });
    const body = await readJson(res);
    if (!res.ok || body?.error) throw graphError(res.status, body, context);
    return body;
  }
  // ---------- Connecting ----------
  /** Exchanges a short-lived user token (from Graph API Explorer) for a long-lived one. */
  async exchangeToken(appId, appSecret, shortToken) {
    const body = await this.get(
      "oauth/access_token",
      { grant_type: "fb_exchange_token", client_id: appId, client_secret: appSecret, fb_exchange_token: shortToken },
      "Could not verify the token"
    );
    if (!body.access_token) throw new ApiError("Meta did not return a long-lived token.", { retriable: false, raw: body });
    return body.access_token;
  }
  /** Lists Facebook Pages the user manages that have an Instagram professional account linked. */
  /** Names of the Pages seen by the last listInstagramAccounts call (to explain an empty result). */
  lastPageNames = [];
  async listInstagramAccounts(userToken) {
    const out = [];
    this.lastPageNames = [];
    let next = this.url("me/accounts", {
      fields: "id,name,access_token,instagram_business_account{id,username,profile_picture_url}",
      limit: 100,
      access_token: userToken
    });
    let pages = 0;
    while (next && pages++ < 10) {
      const res = await fetchWithTimeout(next, { method: "GET" });
      const body = await readJson(res);
      if (!res.ok || body?.error) throw graphError(res.status, body, "Could not list your Facebook Pages");
      for (const p of body.data ?? []) {
        if (p.name) this.lastPageNames.push(p.name);
        const ig = p.instagram_business_account;
        if (ig?.id && p.access_token) {
          out.push({
            pageId: p.id,
            pageName: p.name,
            igUserId: ig.id,
            username: ig.username ?? "",
            profilePictureUrl: ig.profile_picture_url,
            pageToken: p.access_token
          });
        }
      }
      next = body.paging?.next;
    }
    return out;
  }
  async getProfile(creds) {
    const body = await this.get(creds.igUserId, { fields: "username,profile_picture_url", access_token: creds.accessToken }, "Could not read the Instagram account");
    return { username: body.username, profilePictureUrl: body.profile_picture_url };
  }
  async publishingLimit(creds) {
    const body = await this.get(
      `${creds.igUserId}/content_publishing_limit`,
      { fields: "config,quota_usage", access_token: creds.accessToken },
      "Could not read the publishing limit"
    );
    const d = body.data?.[0] ?? {};
    return { used: d.quota_usage ?? 0, total: d.config?.quota_total ?? 100 };
  }
  // ---------- Publishing ----------
  async createReelContainer(creds, opts, tokenStart = 0) {
    const tokens = publishTokens(creds, tokenStart);
    let body;
    for (let i = 0; i < tokens.length; i++) {
      try {
        body = await this.post(
          `${creds.igUserId}/media`,
          {
            media_type: "REELS",
            upload_type: "resumable",
            caption: opts.caption,
            share_to_feed: opts.shareToFeed,
            thumb_offset: opts.coverOffsetMs != null ? Math.max(0, Math.round(opts.coverOffsetMs)) : void 0,
            access_token: tokens[i]
          },
          "Instagram rejected the post"
        );
        break;
      } catch (err) {
        if (i < tokens.length - 1 && err instanceof ApiError && err.opts.authError) continue;
        throw err;
      }
    }
    if (!body?.id) throw new ApiError("Instagram did not return a container id.", { retriable: true, raw: body });
    const uploadUri = body.uri || `${this.endpoints.rupload}/ig-api-upload/${this.version}/${body.id}`;
    return { id: String(body.id), uploadUri };
  }
  async uploadVideo(creds, uploadUri, filePath, size, onProgress, tokenStart = 0) {
    const tokens = publishTokens(creds, tokenStart);
    let lastErr;
    for (let i = 0; i < tokens.length; i++) {
      try {
        await this.uploadOnce(tokens[i], uploadUri, filePath, size, onProgress);
        return;
      } catch (err) {
        lastErr = err;
        if (!(err instanceof ApiError) || i === tokens.length - 1 || !err.opts.authError) throw err;
      }
    }
    throw lastErr;
  }
  async uploadOnce(token, uploadUri, filePath, size, onProgress) {
    let body;
    if (size <= BUFFER_UPLOAD_MAX) {
      const buf = await promises.readFile(filePath);
      if (buf.length !== size) throw new ApiError("The video file changed size since it was added. Add it again.", { retriable: false });
      body = buf;
    } else {
      body = fileBody(filePath, 0, size, (sent) => onProgress?.(sent / size));
    }
    const res = await fetchWithTimeout(uploadUri, {
      method: "POST",
      timeoutMs: 60 * 60 * 1e3,
      headers: {
        Authorization: `OAuth ${token}`,
        offset: "0",
        file_size: String(size),
        "Content-Type": "application/octet-stream",
        "Content-Length": String(size)
      },
      body,
      duplex: "half"
    });
    const json = await readJson(res);
    if (!res.ok || json?.success === false || json?.error || json?.debug_info) {
      const info = json?.debug_info;
      if (info) {
        const msg = ruploadMessage(info);
        const unauthorized = /unauthori[sz]ed|permission|token/i.test(msg);
        const used = /not in the status to upload/i.test(msg);
        throw new ApiError(`Instagram upload failed: ${msg}`, {
          status: res.status,
          // Meta's upload host fails now and then ("Request processing failed"); a new container usually works.
          retriable: unauthorized ? info.retriable !== false : true,
          code: used ? "container_used" : info.type,
          authError: unauthorized || void 0,
          raw: json
        });
      }
      throw graphError(res.status, json, "Instagram upload failed");
    }
    onProgress?.(1);
  }
  async containerStatus(creds, containerId) {
    const body = await this.get(containerId, { fields: "status_code,status", access_token: creds.accessToken }, "Could not check the upload status");
    return { statusCode: body.status_code, status: body.status };
  }
  async publish(creds, containerId) {
    const body = await this.post(
      `${creds.igUserId}/media_publish`,
      { creation_id: containerId, access_token: creds.accessToken },
      "Instagram could not publish the reel"
    );
    if (!body.id) throw new ApiError("Instagram did not return the published media id.", { retriable: false, raw: body });
    return String(body.id);
  }
  async permalink(creds, mediaId) {
    try {
      const body = await this.get(mediaId, { fields: "permalink", access_token: creds.accessToken }, "Could not read the permalink");
      return body.permalink;
    } catch {
      return void 0;
    }
  }
  /** Used after a crash during publishing: finds a recent reel to avoid posting twice. */
  async recentMedia(creds, limit = 5) {
    const body = await this.get(
      `${creds.igUserId}/media`,
      { fields: "id,permalink,timestamp,caption", limit, access_token: creds.accessToken },
      "Could not list recent media"
    );
    return body.data ?? [];
  }
  // ---------- Stats ----------
  async accountStats(creds) {
    const body = await this.get(
      creds.igUserId,
      { fields: "followers_count,media_count", access_token: creds.accessToken },
      "Could not read the Instagram account"
    );
    return { followers: body.followers_count, mediaCount: body.media_count };
  }
  /**
   * One page of the account's posts. With `insights`, each post carries its view count
   * (needs the instagram_manage_insights permission).
   */
  async mediaPage(creds, opts) {
    const fields = ["id", "caption", "media_type", "media_product_type", "timestamp", "permalink", "thumbnail_url", "media_url", "like_count", "comments_count"];
    if (opts.insights) fields.push("insights.metric(views)");
    const body = await this.get(
      `${creds.igUserId}/media`,
      { fields: fields.join(","), limit: opts.limit ?? 50, after: opts.after, access_token: creds.accessToken },
      "Could not list your Instagram posts"
    );
    const items = (body.data ?? []).map((m) => ({
      id: m.id,
      caption: m.caption,
      mediaType: m.media_type,
      productType: m.media_product_type,
      timestamp: m.timestamp,
      permalink: m.permalink,
      thumbnailUrl: m.thumbnail_url ?? (m.media_type === "VIDEO" ? void 0 : m.media_url),
      mediaUrl: m.media_type === "VIDEO" ? m.media_url : void 0,
      likes: m.like_count,
      comments: m.comments_count,
      views: opts.insights ? insightValue(m.insights) : void 0
    }));
    return { items, after: body.paging?.next ? body.paging?.cursors?.after : void 0 };
  }
  /** Several insight metrics of one post, as { metric: value }. */
  async mediaInsights(creds, mediaId, metrics) {
    const body = await this.get(`${mediaId}/insights`, { metric: metrics.join(","), access_token: creds.accessToken }, "Could not read post insights");
    const out = {};
    for (const d of body.data ?? []) out[d.name] = insightValue({ data: [d] });
    return out;
  }
  /** Views of a single post. */
  async mediaViews(creds, mediaId) {
    const body = await this.get(`${mediaId}/insights`, { metric: "views", access_token: creds.accessToken }, "Could not read post views");
    return insightValue(body);
  }
}
function insightValue(insights) {
  const d = insights?.data?.[0];
  if (!d) return null;
  const v = d.total_value?.value ?? d.values?.[0]?.value;
  return typeof v === "number" ? v : null;
}
const THUMB_MAX_BYTES = 2 * 1024 * 1024;
const YT_SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtube.readonly",
  // Posting the comments you add to a Short once it goes live.
  "https://www.googleapis.com/auth/youtube.force-ssl",
  // Watch time, retention and traffic sources for the Analytics tab.
  "https://www.googleapis.com/auth/yt-analytics.readonly"
];
const DEFAULT_YT_ENDPOINTS = {
  auth: "https://accounts.google.com/o/oauth2/v2/auth",
  token: "https://oauth2.googleapis.com/token",
  api: "https://www.googleapis.com/youtube/v3",
  upload: "https://www.googleapis.com/upload/youtube/v3",
  analytics: "https://youtubeanalytics.googleapis.com/v2"
};
function canComment(scope) {
  return !scope || scope.includes("youtube.force-ssl");
}
const UPLOAD_QUOTA_COST = 1;
const CHUNK = 8 * 1024 * 1024;
function nextPacificMidnight(from = /* @__PURE__ */ new Date()) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  const parts = Object.fromEntries(fmt.formatToParts(from).map((p) => [p.type, p.value]));
  const h = Number(parts.hour) % 24;
  const secondsIntoDay = h * 3600 + Number(parts.minute) * 60 + Number(parts.second);
  return new Date(from.getTime() + (86400 - secondsIntoDay) * 1e3 + 6e4);
}
function googleError(status, body, context) {
  const err = body?.error;
  const reason = err?.errors?.[0]?.reason ?? (typeof err === "string" ? err : void 0);
  const message = err?.message || body?.error_description || body?._text || `HTTP ${status}`;
  if (reason === "invalid_grant" || reason === "unauthorized_client" || reason === "invalid_client") {
    return new ApiError(
      `YouTube sign-in expired or was revoked. Reconnect YouTube in Accounts. (${body?.error_description || reason})`,
      { status, retriable: false, authError: true, code: reason, raw: body }
    );
  }
  if (reason === "quotaExceeded" || reason === "dailyLimitExceeded") {
    return new ApiError("YouTube's daily API quota is used up. Cadence will retry after it resets at midnight Pacific time.", {
      status,
      retriable: true,
      retryAfter: nextPacificMidnight(),
      code: reason,
      raw: body
    });
  }
  if (reason === "uploadLimitExceeded") {
    return new ApiError("YouTube says this channel has hit its upload limit for now. Cadence will retry in a few hours.", {
      status,
      retriable: true,
      retryAfter: new Date(Date.now() + 6 * 3600 * 1e3),
      code: reason,
      raw: body
    });
  }
  if (reason === "rateLimitExceeded" || reason === "userRateLimitExceeded") {
    return new ApiError("YouTube is rate limiting requests. Retrying shortly.", { status, retriable: true, code: reason, raw: body });
  }
  if (status === 401) {
    return new ApiError(`YouTube sign-in is no longer valid. Reconnect YouTube in Accounts. (${message})`, {
      status,
      retriable: false,
      authError: true,
      code: reason,
      raw: body
    });
  }
  if (reason === "youtubeSignupRequired") {
    return new ApiError("This Google account has no YouTube channel yet. Create one at youtube.com, then reconnect.", {
      status,
      retriable: false,
      code: reason,
      raw: body
    });
  }
  if (status === 403 && /has not been used|is disabled|accessNotConfigured/i.test(message + (reason ?? ""))) {
    const analytics = /youtubeanalytics|YouTube Analytics/i.test(message);
    return new ApiError(
      analytics ? "The YouTube Analytics API is not enabled in your Google Cloud project. Enable it (Setup Guide, step 3.1), wait a few minutes, then refresh." : "The YouTube Data API v3 is not enabled in your Google Cloud project. Enable it, wait a few minutes, then retry.",
      { status, retriable: false, code: reason, raw: body }
    );
  }
  const retriable = status >= 500 || status === 429 || status === 408;
  return new ApiError(`${context}: ${message}`, { status, retriable, code: reason, raw: body });
}
function pkcePair() {
  const verifier = node_crypto.randomBytes(48).toString("base64url");
  const challenge = node_crypto.createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}
const SUCCESS_PAGE = `<!doctype html><meta charset="utf-8"><title>Cadence</title>
<body style="font-family:-apple-system,system-ui,sans-serif;background:#0b0b10;color:#f4f4f6;display:grid;place-items:center;height:100vh;margin:0">
<div style="text-align:center"><div style="font-size:44px">✓</div><h2 style="margin:8px 0">YouTube connected</h2>
<p style="opacity:.7">You can close this tab and go back to Cadence.</p></div></body>`;
const FAIL_PAGE = (msg) => `<!doctype html><meta charset="utf-8"><title>Cadence</title>
<body style="font-family:-apple-system,system-ui,sans-serif;background:#0b0b10;color:#f4f4f6;display:grid;place-items:center;height:100vh;margin:0">
<div style="text-align:center"><h2>Connection failed</h2><p style="opacity:.7">${msg.replace(/[<>&]/g, "")}</p></div></body>`;
class YouTubeClient {
  constructor(endpoints = DEFAULT_YT_ENDPOINTS) {
    this.endpoints = endpoints;
  }
  endpoints;
  /**
   * Runs the OAuth loopback flow. `openBrowser` opens the consent URL in the user's browser.
   * Resolves with a refresh token once the user approves.
   */
  async authorize(clientId, clientSecret, openBrowser, timeoutMs = 5 * 60 * 1e3) {
    const { verifier, challenge } = pkcePair();
    const state = node_crypto.randomBytes(16).toString("hex");
    let server;
    const code = await new Promise((resolve, reject) => {
      let redirectUri = "";
      const timer = setTimeout(() => {
        reject(new ApiError("Google sign-in timed out. Try again.", { retriable: false }));
      }, timeoutMs);
      server = node_http.createServer((req, res2) => {
        const u = new URL(req.url ?? "/", "http://127.0.0.1");
        if (u.pathname !== "/") {
          res2.writeHead(404).end();
          return;
        }
        const err = u.searchParams.get("error");
        const gotState = u.searchParams.get("state");
        const gotCode = u.searchParams.get("code");
        if (err) {
          res2.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(FAIL_PAGE(err));
          clearTimeout(timer);
          reject(new ApiError(err === "access_denied" ? "Google sign-in was cancelled." : `Google sign-in failed: ${err}`, { retriable: false }));
          return;
        }
        if (!gotCode || gotState !== state) {
          res2.writeHead(400, { "Content-Type": "text/html; charset=utf-8" }).end(FAIL_PAGE("Invalid response from Google."));
          return;
        }
        res2.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(SUCCESS_PAGE);
        clearTimeout(timer);
        resolve({ code: gotCode, redirectUri });
      });
      server.on("error", (e) => {
        clearTimeout(timer);
        reject(new ApiError(`Could not start the sign-in listener: ${e.message}`, { retriable: false }));
      });
      server.listen(0, "127.0.0.1", () => {
        const port = server.address().port;
        redirectUri = `http://127.0.0.1:${port}`;
        const u = new URL(this.endpoints.auth);
        u.searchParams.set("client_id", clientId);
        u.searchParams.set("redirect_uri", redirectUri);
        u.searchParams.set("response_type", "code");
        u.searchParams.set("scope", YT_SCOPES.join(" "));
        u.searchParams.set("access_type", "offline");
        u.searchParams.set("prompt", "select_account consent");
        u.searchParams.set("include_granted_scopes", "true");
        u.searchParams.set("code_challenge", challenge);
        u.searchParams.set("code_challenge_method", "S256");
        u.searchParams.set("state", state);
        openBrowser(u.toString());
      });
    }).finally(() => {
      server?.close();
      server?.closeAllConnections?.();
    });
    const res = await fetchWithTimeout(this.endpoints.token, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: code.code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: code.redirectUri,
        grant_type: "authorization_code",
        code_verifier: verifier
      }).toString()
    });
    const body = await readJson(res);
    if (!res.ok || body.error) throw googleError(res.status, body, "Google sign-in failed");
    if (!body.refresh_token) {
      throw new ApiError(
        "Google did not return a refresh token. Remove Cadence from myaccount.google.com/permissions and connect again.",
        { retriable: false, raw: body }
      );
    }
    const granted = String(body.scope ?? "");
    if (granted && !granted.includes("youtube.upload")) {
      throw new ApiError('You need to tick the "Manage your YouTube videos" permission on the Google screen. Connect again.', {
        retriable: false
      });
    }
    return {
      clientId,
      clientSecret,
      refreshToken: body.refresh_token,
      accessToken: body.access_token,
      accessTokenExpiresAt: Date.now() + (Number(body.expires_in) || 3600) * 1e3,
      scope: granted || void 0
    };
  }
  /** Returns a valid access token, refreshing it when needed. Mutates `tokens`. */
  async accessToken(tokens) {
    if (tokens.accessToken && tokens.accessTokenExpiresAt && tokens.accessTokenExpiresAt - Date.now() > 12e4) return tokens.accessToken;
    const res = await fetchWithTimeout(this.endpoints.token, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: tokens.clientId,
        client_secret: tokens.clientSecret,
        refresh_token: tokens.refreshToken,
        grant_type: "refresh_token"
      }).toString()
    });
    const body = await readJson(res);
    if (!res.ok || body.error) throw googleError(res.status, body, "Could not refresh the YouTube sign-in");
    tokens.accessToken = body.access_token;
    tokens.accessTokenExpiresAt = Date.now() + (Number(body.expires_in) || 3600) * 1e3;
    return tokens.accessToken;
  }
  async channel(tokens) {
    const token = await this.accessToken(tokens);
    const res = await fetchWithTimeout(`${this.endpoints.api}/channels?part=snippet&mine=true`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const body = await readJson(res);
    if (!res.ok) throw googleError(res.status, body, "Could not read your YouTube channel");
    const ch = body.items?.[0];
    if (!ch) throw new ApiError("This Google account has no YouTube channel. Create one at youtube.com, then connect again.", { retriable: false });
    return { id: ch.id, title: ch.snippet?.title ?? "YouTube channel", thumbnailUrl: ch.snippet?.thumbnails?.default?.url };
  }
  async apiGet(tokens, path2, params, context) {
    const token = await this.accessToken(tokens);
    const u = new URL(`${this.endpoints.api}/${path2}`);
    for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
    const res = await fetchWithTimeout(u.toString(), { headers: { Authorization: `Bearer ${token}` } });
    const body = await readJson(res);
    if (!res.ok) throw googleError(res.status, body, context);
    return body;
  }
  /**
   * Runs a YouTube Analytics report and returns rows as objects keyed by column name.
   * https://developers.google.com/youtube/analytics/reference/reports/query
   */
  async analyticsReport(tokens, params) {
    const token = await this.accessToken(tokens);
    const u = new URL(`${this.endpoints.analytics ?? DEFAULT_YT_ENDPOINTS.analytics}/reports`);
    u.searchParams.set("ids", "channel==MINE");
    for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
    const res = await fetchWithTimeout(u.toString(), { headers: { Authorization: `Bearer ${token}` } });
    const body = await readJson(res);
    if (!res.ok) {
      const reason = body?.error?.errors?.[0]?.reason;
      if (res.status === 403 && (reason === "insufficientPermissions" || /insufficient|scope/i.test(body?.error?.message ?? ""))) {
        throw new ApiError("Cadence needs permission to read your YouTube analytics. Disconnect and reconnect YouTube in Accounts, and tick every box on the Google screen.", {
          status: 403,
          retriable: false,
          code: "analyticsScope",
          raw: body
        });
      }
      throw googleError(res.status, body, "Could not read YouTube analytics");
    }
    const cols = (body.columnHeaders ?? []).map((c) => c.name);
    return (body.rows ?? []).map((r) => Object.fromEntries(cols.map((c, i) => [c, r[i]])));
  }
  /** Lifetime channel totals and the playlist that holds every upload. */
  async channelStats(tokens) {
    const body = await this.apiGet(tokens, "channels", { part: "statistics,contentDetails", mine: "true" }, "Could not read channel stats");
    const ch = body.items?.[0];
    if (!ch) throw new ApiError("This Google account has no YouTube channel.", { retriable: false });
    const st = ch.statistics ?? {};
    return {
      views: Number(st.viewCount ?? 0),
      subscribers: st.hiddenSubscriberCount ? void 0 : Number(st.subscriberCount ?? 0),
      videoCount: Number(st.videoCount ?? 0),
      uploadsPlaylist: ch.contentDetails?.relatedPlaylists?.uploads
    };
  }
  /** Video ids of the most recent uploads, newest first. */
  async uploadIds(tokens, playlistId, max = 200) {
    const ids = [];
    let pageToken;
    do {
      const body = await this.apiGet(
        tokens,
        "playlistItems",
        { part: "contentDetails", playlistId, maxResults: "50", pageToken },
        "Could not list your uploads"
      );
      for (const it of body.items ?? []) if (it.contentDetails?.videoId) ids.push(it.contentDetails.videoId);
      pageToken = body.nextPageToken;
    } while (pageToken && ids.length < max);
    return ids.slice(0, max);
  }
  async videoStats(tokens, ids) {
    const out = [];
    for (let i = 0; i < ids.length; i += 50) {
      const body = await this.apiGet(tokens, "videos", { part: "snippet,statistics,contentDetails", id: ids.slice(i, i + 50).join(","), maxResults: "50" }, "Could not read video stats");
      for (const v of body.items ?? []) {
        const st = v.statistics ?? {};
        out.push({
          id: v.id,
          title: v.snippet?.title ?? "",
          publishedAt: v.snippet?.publishedAt,
          thumbnailUrl: v.snippet?.thumbnails?.medium?.url ?? v.snippet?.thumbnails?.default?.url,
          durationSec: parseIsoDuration(v.contentDetails?.duration),
          views: Number(st.viewCount ?? 0),
          likes: st.likeCount != null ? Number(st.likeCount) : void 0,
          comments: st.commentCount != null ? Number(st.commentCount) : void 0
        });
      }
    }
    return out;
  }
  static buildResource(meta) {
    const status = {
      privacyStatus: meta.publishAt ? "private" : meta.privacy,
      selfDeclaredMadeForKids: meta.madeForKids,
      embeddable: true
    };
    if (meta.publishAt) status.publishAt = new Date(meta.publishAt).toISOString();
    const tags = meta.tags.map((t) => t.trim()).filter(Boolean);
    return {
      snippet: {
        title: meta.title.trim(),
        description: meta.description,
        categoryId: meta.categoryId || "22",
        ...tags.length ? { tags } : {}
      },
      status
    };
  }
  /** Sets a custom thumbnail (JPEG or PNG, at most 2 MB) on an uploaded video. */
  async setThumbnail(tokens, videoId, imagePath) {
    if (!/^[\w-]{6,20}$/.test(videoId)) throw new ApiError("Unknown video.", { retriable: false });
    const buf = await promises.readFile(imagePath);
    if (buf.length > THUMB_MAX_BYTES) throw new ApiError("The thumbnail is larger than 2 MB.", { retriable: false });
    const type = /\.png$/i.test(imagePath) ? "image/png" : "image/jpeg";
    const token = await this.accessToken(tokens);
    const res = await fetchWithTimeout(`${this.endpoints.upload}/thumbnails/set?videoId=${encodeURIComponent(videoId)}&uploadType=media`, {
      method: "POST",
      timeoutMs: 2 * 60 * 1e3,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": type, "Content-Length": String(buf.length) },
      body: new Uint8Array(buf)
    });
    const body = await readJson(res);
    if (res.ok) return;
    const reason = body?.error?.errors?.[0]?.reason;
    if (res.status === 403 && (reason === "forbidden" || /permission|verif/i.test(body?.error?.message ?? ""))) {
      throw new ApiError(
        "YouTube only allows custom thumbnails on verified channels. Verify your channel with a phone number at youtube.com/verify, then set the thumbnail in YouTube Studio.",
        { status: 403, retriable: false, code: "thumbnail_not_allowed", raw: body }
      );
    }
    throw googleError(res.status, body, "YouTube did not accept the thumbnail");
  }
  /**
   * Posts a top-level comment from the channel under one of its videos and returns the comment id.
   * https://developers.google.com/youtube/v3/docs/commentThreads/insert (50 quota units)
   */
  async postComment(tokens, videoId, text) {
    if (!/^[\w-]{6,20}$/.test(videoId)) throw new ApiError("Unknown video.", { retriable: false });
    const token = await this.accessToken(tokens);
    const res = await fetchWithTimeout(`${this.endpoints.api}/commentThreads?part=snippet`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ snippet: { videoId, topLevelComment: { snippet: { textOriginal: text } } } })
    });
    const body = await readJson(res);
    if (res.ok) return String(body?.id ?? "");
    const reason = body?.error?.errors?.[0]?.reason;
    const message = body?.error?.message ?? "";
    if (res.status === 403 && (reason === "insufficientPermissions" || /insufficient.*scope|ACCESS_TOKEN_SCOPE/i.test(message))) {
      throw new ApiError("Cadence needs permission to post comments. Disconnect and reconnect this channel in Accounts, and tick every box on the Google screen.", {
        status: 403,
        retriable: false,
        code: "commentScope",
        raw: body
      });
    }
    if (reason === "commentsDisabled") {
      throw new ApiError("Comments are turned off on this Short (Shorts made for kids never allow comments).", { status: res.status, retriable: false, code: reason, raw: body });
    }
    if (reason === "videoNotFound" || reason === "processingFailure" || reason === "forbidden") {
      throw new ApiError(`YouTube isn't taking comments on this Short yet (${reason}).`, { status: res.status, retriable: true, code: reason, raw: body });
    }
    throw googleError(res.status, body, "YouTube did not accept the comment");
  }
  /** Starts a resumable upload session and returns its upload URL. */
  async startUpload(tokens, meta, size, mimeType) {
    const token = await this.accessToken(tokens);
    const res = await fetchWithTimeout(`${this.endpoints.upload}/videos?uploadType=resumable&part=snippet,status&notifySubscribers=true`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": String(size),
        "X-Upload-Content-Type": mimeType
      },
      body: JSON.stringify(YouTubeClient.buildResource(meta))
    });
    if (!res.ok) throw googleError(res.status, await readJson(res), "YouTube rejected the upload");
    await res.arrayBuffer().catch(() => void 0);
    const location = res.headers.get("location");
    if (!location) throw new ApiError("YouTube did not return an upload URL.", { retriable: true });
    return location;
  }
  /**
   * Asks the upload session how many bytes it already has.
   * Returns { done: video } if the upload already completed, or { offset }.
   * Throws a non-retriable error with code 'session_expired' if the session is gone.
   */
  async queryUpload(tokens, uploadUrl, size) {
    const token = await this.accessToken(tokens);
    const res = await fetchWithTimeout(uploadUrl, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}`, "Content-Length": "0", "Content-Range": `bytes */${size}` }
    });
    if (res.status === 200 || res.status === 201) return { offset: size, video: await readJson(res) };
    if (res.status === 308) {
      await res.arrayBuffer().catch(() => void 0);
      const range2 = res.headers.get("range");
      const m = range2?.match(/bytes=0-(\d+)/);
      return { offset: m ? Number(m[1]) + 1 : 0 };
    }
    const body = await readJson(res);
    if (res.status === 404 || res.status === 410) {
      throw new ApiError("The YouTube upload session expired. Starting a fresh upload.", { status: res.status, retriable: true, code: "session_expired" });
    }
    throw googleError(res.status, body, "Could not resume the YouTube upload");
  }
  /** Uploads (or resumes) the file. Returns the created video resource. */
  async uploadFile(tokens, uploadUrl, filePath, size, onProgress, startOffset = 0) {
    const fh = await promises.open(filePath, "r");
    try {
      let offset = startOffset;
      let stalls = 0;
      onProgress?.(offset / size);
      while (offset < size) {
        const len = Math.min(CHUNK, size - offset);
        const buf = Buffer.alloc(len);
        const { bytesRead } = await fh.read(buf, 0, len, offset);
        if (bytesRead !== len) throw new ApiError("The video file changed while uploading.", { retriable: false });
        const token = await this.accessToken(tokens);
        const res = await fetchWithTimeout(uploadUrl, {
          method: "PUT",
          timeoutMs: 10 * 60 * 1e3,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Length": String(len),
            "Content-Range": `bytes ${offset}-${offset + len - 1}/${size}`
          },
          body: buf
        });
        if (res.status === 200 || res.status === 201) {
          onProgress?.(1);
          return await readJson(res);
        }
        if (res.status === 308) {
          await res.arrayBuffer().catch(() => void 0);
          const range2 = res.headers.get("range");
          const m = range2?.match(/bytes=0-(\d+)/);
          const newOffset = m ? Number(m[1]) + 1 : 0;
          stalls = newOffset <= offset ? stalls + 1 : 0;
          if (stalls >= 5) throw new ApiError("YouTube stopped accepting upload data. Retrying later.", { retriable: true });
          offset = newOffset;
          onProgress?.(offset / size);
          continue;
        }
        const body = await readJson(res);
        if (res.status === 404 || res.status === 410) {
          throw new ApiError("The YouTube upload session expired. Starting a fresh upload.", { status: res.status, retriable: true, code: "session_expired" });
        }
        throw googleError(res.status, body, "YouTube upload failed");
      }
      const q = await this.queryUpload(tokens, uploadUrl, size);
      if (q.video) return q.video;
      throw new ApiError("YouTube did not confirm the upload. Retrying.", { retriable: true });
    } finally {
      await fh.close();
    }
  }
}
function parseIsoDuration(d) {
  const m = d && /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/.exec(d);
  if (!m) return void 0;
  return Number(m[1] ?? 0) * 86400 + Number(m[2] ?? 0) * 3600 + Number(m[3] ?? 0) * 60 + Number(m[4] ?? 0);
}
const IG_LIMITS = {
  minDurationSec: 3,
  maxDurationSec: 15 * 60,
  maxSizeBytes: 300 * 1024 * 1024,
  maxWidth: 1920,
  minFps: 23,
  maxFps: 60,
  maxAudioSampleRate: 48e3,
  maxCaptionChars: 2200,
  maxHashtags: 30,
  maxMentions: 20,
  maxBitrate: 25e6
};
const YT_LIMITS = {
  maxShortDurationSec: 180,
  maxTitleChars: 100,
  maxDescriptionBytes: 5e3,
  maxTagsChars: 500,
  maxSizeBytes: 256 * 1024 * 1024 * 1024
};
const IG_VIDEO_CODECS = ["avc1", "avc3", "hvc1", "hev1"];
const YT_VIDEO_CODECS = ["avc1", "avc3", "hvc1", "hev1", "vp09", "av01", "mp4v", "apcn", "apch", "apcs", "apco", "ap4h"];
function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}
function formatDuration(sec) {
  const s = Math.round(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}:${String(r).padStart(2, "0")}` : `${r}s`;
}
function aspectLabel(w, h) {
  if (!w || !h) return "unknown";
  const r = w / h;
  const known = [
    [9 / 16, "9:16"],
    [3 / 4, "3:4"],
    [4 / 5, "4:5"],
    [1, "1:1"],
    [16 / 9, "16:9"],
    [4 / 3, "4:3"]
  ];
  for (const [v, label] of known) if (Math.abs(r - v) < 0.012) return label;
  return r < 1 ? `${(w / h).toFixed(2)}:1 (vertical)` : `${(w / h).toFixed(2)}:1`;
}
function countHashtags(text) {
  return (text.match(/(^|[^\p{L}\p{N}_&/])#[\p{L}\p{N}_]+/gu) || []).length;
}
function countMentions(text) {
  return (text.match(/(^|[^\p{L}\p{N}_./])@[A-Za-z0-9_.]+/gu) || []).length;
}
function utf8Bytes(text) {
  return new TextEncoder().encode(text).length;
}
function charCount(text) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(void 0, { granularity: "grapheme" });
    let n = 0;
    for (const _ of seg.segment(text)) n++;
    return n;
  }
  return Array.from(text).length;
}
function check(id, label, severity, detail) {
  return { id, label, severity, detail };
}
function validateInstagram(media, caption) {
  const checks = [];
  const d = media.durationSec;
  if (d < IG_LIMITS.minDurationSec) checks.push(check("duration", "Duration", "error", `${d.toFixed(1)}s is shorter than 3 seconds.`));
  else if (d > IG_LIMITS.maxDurationSec) checks.push(check("duration", "Duration", "error", `${formatDuration(d)} is longer than 15 minutes.`));
  else if (d > 90)
    checks.push(check("duration", "Duration", "ok", `${formatDuration(d)}. Reels over 90 seconds may not be recommended to non-followers.`));
  else checks.push(check("duration", "Duration", "ok", formatDuration(d)));
  if (media.sizeBytes > IG_LIMITS.maxSizeBytes)
    checks.push(check("size", "File size", "error", `${formatBytes(media.sizeBytes)} is over the 300 MB limit. Export at a lower bitrate.`));
  else checks.push(check("size", "File size", "ok", formatBytes(media.sizeBytes)));
  const ratio = media.width / media.height;
  const label = aspectLabel(media.width, media.height);
  if (!media.width || !media.height) checks.push(check("aspect", "Aspect ratio", "error", "Could not read the video size."));
  else if (ratio < 0.01 || ratio > 10) checks.push(check("aspect", "Aspect ratio", "error", `${label} is outside what Instagram accepts.`));
  else if (Math.abs(ratio - 9 / 16) < 0.012) checks.push(check("aspect", "Aspect ratio", "ok", `${label}, ${media.width}×${media.height}`));
  else
    checks.push(
      check("aspect", "Aspect ratio", "warn", `${label} (${media.width}×${media.height}). Reels display best at 9:16, otherwise Instagram adds bars or crops.`)
    );
  const longSide = Math.max(media.width, media.height);
  if (media.width > IG_LIMITS.maxWidth)
    checks.push(check("resolution", "Resolution", "error", `Width is ${media.width}px. Instagram allows at most 1920px wide.`));
  else if (longSide < 960) checks.push(check("resolution", "Resolution", "warn", `${media.width}×${media.height} is low. 1080×1920 is recommended.`));
  else checks.push(check("resolution", "Resolution", "ok", `${media.width}×${media.height}`));
  if (!media.videoCodec) checks.push(check("vcodec", "Video codec", "error", "No video track found."));
  else if (!IG_VIDEO_CODECS.includes(media.videoCodec))
    checks.push(check("vcodec", "Video codec", "error", `${codecName(media.videoCodec)} is not supported. Export as H.264 or HEVC.`));
  else checks.push(check("vcodec", "Video codec", "ok", codecName(media.videoCodec)));
  if (!media.audioCodec) checks.push(check("acodec", "Audio", "ok", "No audio track (silent video)."));
  else if (media.audioCodec !== "mp4a")
    checks.push(check("acodec", "Audio", "error", `${codecName(media.audioCodec)} audio is not supported. Export with AAC audio.`));
  else if ((media.audioSampleRate ?? 0) > IG_LIMITS.maxAudioSampleRate)
    checks.push(check("acodec", "Audio", "error", `AAC at ${media.audioSampleRate} Hz. Instagram allows at most 48 kHz.`));
  else if ((media.audioChannels ?? 2) > 2) checks.push(check("acodec", "Audio", "error", `${media.audioChannels} channels. Use mono or stereo.`));
  else checks.push(check("acodec", "Audio", "ok", `AAC${media.audioSampleRate ? `, ${media.audioSampleRate / 1e3} kHz` : ""}`));
  if (media.fps == null) checks.push(check("fps", "Frame rate", "warn", "Could not read the frame rate."));
  else if (media.fps < IG_LIMITS.minFps - 0.5 || media.fps > IG_LIMITS.maxFps + 0.5)
    checks.push(check("fps", "Frame rate", "error", `${media.fps.toFixed(2)} fps. Instagram needs 23 to 60 fps.`));
  else checks.push(check("fps", "Frame rate", "ok", `${roundFps(media.fps)} fps`));
  if (media.bitrate > IG_LIMITS.maxBitrate * 1.05)
    checks.push(check("bitrate", "Bitrate", "warn", `${(media.bitrate / 1e6).toFixed(1)} Mbps is above the 25 Mbps Instagram recommends. It may be rejected.`));
  if (media.isFragmented) checks.push(check("fragmented", "File structure", "warn", "This is a fragmented MP4. Re-export it as a regular MP4 if Instagram rejects it."));
  else if (!media.fastStart || media.hasEditList)
    checks.push(
      check(
        "faststart",
        "File structure",
        "warn",
        [!media.fastStart ? "the index (moov) is at the end of the file" : "", media.hasEditList ? "the file contains an edit list" : ""].filter(Boolean).join(" and ").replace(/^./, (c) => c.toUpperCase()) + '. Instagram usually accepts this, but if it fails, export with "Optimize for network use" / Fast Start.'
      )
    );
  checks.push(...validateInstagramCaption(caption));
  return { platform: "instagram", checks, canPost: !checks.some((c) => c.severity === "error") };
}
function validateInstagramCaption(caption) {
  const out = [];
  const chars = charCount(caption);
  const tags = countHashtags(caption);
  const mentions = countMentions(caption);
  if (chars > IG_LIMITS.maxCaptionChars) out.push(check("caption", "Caption", "error", `${chars} characters. The limit is 2,200.`));
  else out.push(check("caption", "Caption", caption.trim() ? "ok" : "warn", caption.trim() ? `${chars} / 2,200 characters` : "The caption is empty."));
  if (tags > IG_LIMITS.maxHashtags) out.push(check("hashtags", "Hashtags", "error", `${tags} hashtags. Instagram allows at most 30.`));
  if (mentions > IG_LIMITS.maxMentions) out.push(check("mentions", "Mentions", "error", `${mentions} @mentions. Instagram allows at most 20.`));
  return out;
}
function validateYouTube(media, title, description, tags) {
  const checks = [];
  const d = media.durationSec;
  const vertical = media.height >= media.width;
  if (d > YT_LIMITS.maxShortDurationSec)
    checks.push(check("duration", "Shorts length", "warn", `${formatDuration(d)} is longer than 3 minutes, so YouTube will post it as a regular video, not a Short.`));
  else checks.push(check("duration", "Shorts length", "ok", `${formatDuration(d)} (Shorts can be up to 3:00)`));
  if (!media.width || !media.height) checks.push(check("aspect", "Aspect ratio", "error", "Could not read the video size."));
  else if (!vertical)
    checks.push(check("aspect", "Aspect ratio", "warn", `${aspectLabel(media.width, media.height)} is horizontal, so it will be a regular video, not a Short. Use 9:16 or 1:1.`));
  else checks.push(check("aspect", "Aspect ratio", "ok", `${aspectLabel(media.width, media.height)}, ${media.width}×${media.height}`));
  if (!media.videoCodec) checks.push(check("vcodec", "Video codec", "error", "No video track found."));
  else if (!YT_VIDEO_CODECS.includes(media.videoCodec))
    checks.push(check("vcodec", "Video codec", "warn", `${codecName(media.videoCodec)} may not be supported. H.264 is safest.`));
  else checks.push(check("vcodec", "Video codec", "ok", codecName(media.videoCodec)));
  if (media.sizeBytes > YT_LIMITS.maxSizeBytes) checks.push(check("size", "File size", "error", "Over 256 GB."));
  checks.push(...validateYouTubeText(title, description, tags));
  return { platform: "youtube", checks, canPost: !checks.some((c) => c.severity === "error") };
}
function validateYouTubeText(title, description, tags) {
  const out = [];
  const t = title.trim();
  const titleChars = charCount(t);
  if (!t) out.push(check("title", "Title", "error", "YouTube needs a title."));
  else if (titleChars > YT_LIMITS.maxTitleChars) out.push(check("title", "Title", "error", `${titleChars} characters. The limit is 100.`));
  else if (/[<>]/.test(t)) out.push(check("title", "Title", "error", "YouTube does not allow < or > in titles."));
  else out.push(check("title", "Title", "ok", `${titleChars} / 100 characters`));
  const bytes = utf8Bytes(description);
  if (bytes > YT_LIMITS.maxDescriptionBytes) out.push(check("description", "Description", "error", `${bytes} bytes. The limit is 5,000 bytes.`));
  else if (/[<>]/.test(description)) out.push(check("description", "Description", "error", "YouTube does not allow < or > in descriptions."));
  else out.push(check("description", "Description", "ok", description ? `${bytes} / 5,000 bytes` : "Empty (optional)"));
  const tagChars = tagsLength(tags);
  if (tagChars > YT_LIMITS.maxTagsChars) out.push(check("tags", "Tags", "error", `Tags total ${tagChars} characters. The limit is 500.`));
  else if (tags.some((x) => /[<>]/.test(x))) out.push(check("tags", "Tags", "error", "Tags cannot contain < or >."));
  return out;
}
function tagsLength(tags) {
  const clean = tags.map((t) => t.trim()).filter(Boolean);
  if (!clean.length) return 0;
  return clean.reduce((n, t) => n + charCount(t) + (t.includes(" ") ? 2 : 0), 0) + (clean.length - 1);
}
function codecName(fourcc) {
  const names = {
    avc1: "H.264",
    avc3: "H.264",
    hvc1: "HEVC (H.265)",
    hev1: "HEVC (H.265)",
    vp09: "VP9",
    av01: "AV1",
    mp4v: "MPEG-4 Part 2",
    mp4a: "AAC",
    "ac-3": "Dolby AC-3",
    "ec-3": "Dolby E-AC-3",
    alac: "Apple Lossless",
    Opus: "Opus",
    lpcm: "PCM",
    sowt: "PCM",
    twos: "PCM",
    apcn: "ProRes 422",
    apch: "ProRes 422 HQ",
    apcs: "ProRes 422 LT",
    apco: "ProRes 422 Proxy",
    ap4h: "ProRes 4444"
  };
  return names[fourcc] ?? fourcc;
}
function roundFps(fps) {
  const r = Math.round(fps * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(2);
}
const MAX_ATTEMPTS = 6;
const FLAKY_UPLOAD_ATTEMPTS = 24;
const FLAKY_UPLOAD_MAX_WAIT_MS = 10 * 60 * 1e3;
const CONTAINER_MAX_AGE_MS = 23 * 3600 * 1e3;
const MISSED_AFTER_MS = 5 * 60 * 1e3;
function backoffMs(attempt) {
  return Math.min(3e4 * 2 ** Math.max(0, attempt - 1), 30 * 60 * 1e3);
}
function youtubeUsesPublishAt(t) {
  return t.mode === "native" && t.privacy === "public";
}
class Scheduler {
  constructor(deps) {
    this.deps = deps;
    this.store = deps.store;
    this.now = deps.now ?? (() => Date.now());
    this.pollMs = deps.pollIntervalMs ?? 1e4;
    this.processingTimeoutMs = deps.processingTimeoutMs ?? 30 * 60 * 1e3;
    this.maxConcurrent = deps.maxConcurrent ?? 2;
    this.sleep = deps.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  }
  deps;
  store;
  now;
  running = /* @__PURE__ */ new Map();
  timer;
  ticking = false;
  pollMs;
  processingTimeoutMs;
  maxConcurrent;
  sleep;
  start() {
    this.recoverMissed();
    this.timer = setInterval(() => void this.tick(), this.deps.tickMs ?? 5e3);
    void this.tick();
  }
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = void 0;
  }
  /** Waits for all running jobs (used by tests and on quit). */
  async idle() {
    while (this.running.size) await Promise.allSettled([...this.running.values()]);
  }
  isBusy() {
    return this.running.size > 0;
  }
  /** True when the Mac should stay awake: work is running or due soon. */
  needsAwake(withinMs = 20 * 60 * 1e3) {
    if (this.running.size) return true;
    const now = this.now();
    const lead = this.store.settings.instagramLeadMinutes * 6e4;
    return this.store.posts.some((p) => {
      const at = p.scheduledAt ? Date.parse(p.scheduledAt) : now;
      const ig = p.instagram.enabled && ["scheduled", "ready", "uploading", "processing", "publishing"].includes(p.instagram.state);
      const yt = p.youtube.enabled && ["scheduled", "uploading"].includes(p.youtube.state);
      const comments = p.youtube.enabled && (p.youtube.comments ?? []).some((c) => c.state === "pending") && (p.youtube.state === "published" || p.youtube.state === "scheduled_remote" && at - now < withinMs);
      return ig && at - lead - now < withinMs || yt && (youtubeUsesPublishAt(p.youtube) || at - now < withinMs) || comments;
    });
  }
  /**
   * Called at startup and when the Mac wakes. Posts whose time passed while the app
   * was not running are marked "missed" if the user asked to confirm them.
   */
  recoverMissed() {
    if (this.store.settings.missedPolicy !== "ask") return;
    const now = this.now();
    for (const p of this.store.posts) {
      if (!p.scheduledAt) continue;
      const late = now - Date.parse(p.scheduledAt) > MISSED_AFTER_MS;
      if (!late) continue;
      this.store.updatePost(p.id, (post) => {
        if (post.instagram.enabled && (post.instagram.state === "scheduled" || post.instagram.state === "ready") && !this.running.has(key(post.id, "instagram"))) {
          post.instagram.state = "missed";
          addLog(post.instagram, "The Mac was off or asleep at posting time. Waiting for you to confirm.");
        }
        const yt = post.youtube;
        if (yt.enabled && yt.state === "scheduled" && !this.running.has(key(post.id, "youtube"))) {
          yt.state = "missed";
          addLog(yt, "The Mac was off or asleep at posting time. Waiting for you to confirm.");
        }
      });
    }
  }
  kick() {
    setTimeout(() => void this.tick(), 0);
  }
  async tick() {
    if (this.ticking) return;
    this.ticking = true;
    try {
      if (this.store.settings.paused) return;
      const now = this.now();
      const posts = [...this.store.posts].sort((a, b) => (a.scheduledAt ?? "").localeCompare(b.scheduledAt ?? ""));
      for (const post of posts) {
        this.consider(post, "instagram", now);
        this.consider(post, "youtube", now);
      }
    } finally {
      this.ticking = false;
    }
  }
  consider(post, platform, now) {
    const k = key(post.id, platform);
    if (this.running.has(k)) return;
    const t = platform === "instagram" ? post.instagram : post.youtube;
    if (!t.enabled) return;
    if (t.nextAttemptAt && Date.parse(t.nextAttemptAt) > now) return;
    const job = platform === "instagram" ? this.nextInstagramJob(post, now) : this.nextYouTubeJob(post, now);
    if (!job) return;
    const urgent = platform === "instagram" && (post.instagram.state === "ready" || post.instagram.state === "publishing");
    if (!urgent && this.uploadingCount() >= this.maxConcurrent) return;
    const p = job().catch((err) => console.error("job crashed", k, err)).finally(() => {
      this.running.delete(k);
      this.kick();
    });
    this.running.set(k, p);
  }
  uploadingCount() {
    let n = 0;
    for (const k of this.running.keys()) {
      const [id, platform] = k.split(":");
      const post = this.store.getPost(id);
      const t = post && (platform === "instagram" ? post.instagram : post.youtube);
      if (t && (t.state === "uploading" || t.state === "processing")) n++;
    }
    return n;
  }
  // ---------------- Instagram ----------------
  nextInstagramJob(post, now) {
    const t = post.instagram;
    const at = post.scheduledAt ? Date.parse(post.scheduledAt) : now;
    const lead = Math.max(1, this.store.settings.instagramLeadMinutes) * 6e4;
    switch (t.state) {
      case "scheduled":
        return now >= at - lead ? () => this.igPrepare(post.id) : null;
      case "uploading":
        return () => this.igPrepare(post.id);
      case "processing":
        return () => this.igWaitProcessing(post.id);
      case "ready": {
        if (t.containerCreatedAt && now - Date.parse(t.containerCreatedAt) > CONTAINER_MAX_AGE_MS) {
          return async () => {
            this.store.updatePost(post.id, (p) => {
              p.instagram.state = "scheduled";
              p.instagram.containerId = void 0;
              addLog(p.instagram, "The uploaded video expired on Instagram's side before posting time. Uploading again.");
            });
          };
        }
        return now >= at ? () => this.igPublish(post.id) : null;
      }
      case "publishing":
        return () => this.igVerifyThenPublish(post.id);
      default:
        return null;
    }
  }
  igCreds(postId) {
    const id = this.store.getPost(postId)?.instagram.accountId;
    const acc = this.store.igAccount(id);
    const sec = this.store.igSecret(id);
    if (!acc || !sec?.accessToken) {
      throw new ApiError("The Instagram account for this post is not connected. Connect it in Accounts (or pick another account in the post), then retry.", {
        retriable: false,
        authError: true
      });
    }
    return { igUserId: acc.id, accessToken: sec.accessToken, userToken: sec.userToken };
  }
  async igPrepare(postId) {
    const post = this.store.getPost(postId);
    if (!post) return;
    try {
      const creds = this.igCreds(postId);
      const file = post.video.libraryPath;
      if (!node_fs.existsSync(file)) throw new ApiError(`The video file is missing: ${post.video.fileName}`, { retriable: false });
      const v = validateInstagram(post.video.media, post.instagram.caption);
      if (!v.canPost) {
        const errs = v.checks.filter((c) => c.severity === "error").map((c) => `${c.label}: ${c.detail}`);
        throw new ApiError(`This video can't be posted to Instagram. ${errs.join(" ")}`, { retriable: false });
      }
      this.setIg(postId, (t) => {
        t.state = "uploading";
        t.progress = 0;
        t.error = void 0;
        addLog(t, "Creating the reel on Instagram.");
      });
      const tries = Math.max(1, publishTokenCount(creds));
      const first = post.instagram.attempts ?? 0;
      for (let k = 0; k < tries; k++) {
        const tokenStart = first + k;
        const container = await this.deps.instagram().createReelContainer(
          creds,
          {
            caption: post.instagram.caption,
            shareToFeed: post.instagram.shareToFeed,
            coverOffsetMs: post.instagram.coverOffsetMs
          },
          tokenStart
        );
        if (!this.stillActive(postId, "instagram")) return;
        this.setIg(postId, (t) => {
          t.containerId = container.id;
          t.containerCreatedAt = new Date(this.now()).toISOString();
          addLog(t, "Uploading the video.");
        });
        let lastEmit = 0;
        try {
          await this.deps.instagram().uploadVideo(
            creds,
            container.uploadUri,
            file,
            post.video.sizeBytes,
            (f) => {
              const n = this.now();
              if (n - lastEmit > 250 || f >= 1) {
                lastEmit = n;
                this.deps.onProgress?.(postId, "instagram", f);
              }
            },
            tokenStart
          );
          break;
        } catch (err) {
          if (k === tries - 1 || !needsNewContainer(err) || !this.stillActive(postId, "instagram")) throw err;
          const msg = err.message;
          this.setIg(postId, (t) => {
            t.containerId = void 0;
            t.progress = 0;
            addLog(t, `${msg} Trying again with a new upload.`, "error");
          });
        }
      }
      if (!this.stillActive(postId, "instagram")) return;
      this.setIg(postId, (t) => {
        t.state = "processing";
        t.progress = 1;
        addLog(t, "Upload complete. Instagram is processing the video.");
      });
      await this.igWaitProcessing(postId);
    } catch (err) {
      this.fail(postId, "instagram", err, "scheduled");
    }
  }
  async igWaitProcessing(postId) {
    try {
      const creds = this.igCreds(postId);
      const start = this.now();
      for (; ; ) {
        const post = this.store.getPost(postId);
        if (!post || post.instagram.state !== "processing") return;
        const id = post.instagram.containerId;
        if (!id) {
          this.setIg(postId, (t) => t.state = "scheduled");
          return;
        }
        const st = await this.deps.instagram().containerStatus(creds, id);
        if (st.statusCode === "FINISHED") {
          this.setIg(postId, (t) => {
            t.state = "ready";
            t.attempts = 0;
            t.nextAttemptAt = void 0;
            addLog(t, "Instagram finished processing. Ready to post.");
          });
          const p = this.store.getPost(postId);
          const at = p?.scheduledAt ? Date.parse(p.scheduledAt) : this.now();
          if (p && this.now() >= at) await this.igPublish(postId);
          return;
        }
        if (st.statusCode === "PUBLISHED") {
          this.setIg(postId, (t) => markPublished(t, this.now()));
          return;
        }
        if (st.statusCode === "ERROR") {
          throw new ApiError(`Instagram could not process this video${st.status ? ` (${st.status})` : ""}. Check the format: H.264, AAC audio, 23–60 fps.`, {
            retriable: false
          });
        }
        if (st.statusCode === "EXPIRED") {
          this.setIg(postId, (t) => {
            t.state = "scheduled";
            t.containerId = void 0;
            addLog(t, "The upload expired on Instagram. Uploading again.");
          });
          return;
        }
        if (this.now() - start > this.processingTimeoutMs) {
          throw new ApiError("Instagram is taking unusually long to process the video. Uploading again.", { retriable: true, code: "processing_timeout" });
        }
        await this.sleep(this.pollMs);
      }
    } catch (err) {
      const restart = err instanceof ApiError && err.opts.code === "processing_timeout";
      this.fail(postId, "instagram", err, restart ? "scheduled" : "processing");
    }
  }
  async igPublish(postId) {
    const post = this.store.getPost(postId);
    if (!post || !post.instagram.containerId) return;
    try {
      const creds = this.igCreds(postId);
      this.setIg(postId, (t) => {
        t.state = "publishing";
        addLog(t, "Publishing the reel.");
      });
      await this.store.flush();
      const mediaId = await this.deps.instagram().publish(creds, post.instagram.containerId);
      const permalink = await this.deps.instagram().permalink(creds, mediaId);
      this.setIg(postId, (t) => {
        markPublished(t, this.now());
        t.mediaId = mediaId;
        t.url = permalink;
        addLog(t, "Published on Instagram.");
      });
      this.deps.notify?.("Reel published", `${post.video.fileName} is live on Instagram.`, postId);
    } catch (err) {
      if (err instanceof ApiError && err.opts.code === 2207027) {
        this.setIg(postId, (t) => t.state = "processing");
        return;
      }
      this.fail(postId, "instagram", err, "publishing");
    }
  }
  async igVerifyThenPublish(postId) {
    const post = this.store.getPost(postId);
    if (!post) return;
    try {
      const creds = this.igCreds(postId);
      const id = post.instagram.containerId;
      if (!id) {
        this.setIg(postId, (t) => t.state = "scheduled");
        return;
      }
      const st = await this.deps.instagram().containerStatus(creds, id);
      if (st.statusCode === "PUBLISHED") {
        let url;
        let mediaId;
        try {
          const recent = await this.deps.instagram().recentMedia(creds, 5);
          const match = recent.find((m) => (m.caption ?? "") === post.instagram.caption) ?? recent[0];
          url = match?.permalink;
          mediaId = match?.id;
        } catch {
        }
        this.setIg(postId, (t) => {
          markPublished(t, this.now());
          t.url = url;
          t.mediaId = mediaId;
          addLog(t, "Confirmed published on Instagram.");
        });
        return;
      }
      if (st.statusCode === "FINISHED") {
        this.setIg(postId, (t) => t.state = "ready");
        await this.igPublish(postId);
        return;
      }
      this.setIg(postId, (t) => {
        t.state = "scheduled";
        t.containerId = void 0;
      });
    } catch (err) {
      this.fail(postId, "instagram", err, "publishing");
    }
  }
  setIg(postId, fn) {
    this.store.updatePost(postId, (p) => fn(p.instagram));
  }
  // ---------------- YouTube ----------------
  nextYouTubeJob(post, now) {
    const t = post.youtube;
    const at = post.scheduledAt ? Date.parse(post.scheduledAt) : now;
    switch (t.state) {
      case "scheduled":
        if (youtubeUsesPublishAt(t) || now >= at) return () => this.ytUpload(post.id);
        return null;
      case "uploading":
        return () => this.ytUpload(post.id);
      case "scheduled_remote":
        return now >= at ? async () => {
          this.store.updatePost(post.id, (p) => {
            markPublished(p.youtube, at);
            addLog(p.youtube, "YouTube published the Short at its scheduled time.");
          });
        } : null;
      case "published":
        return nextCommentAt(t, now) != null && nextCommentAt(t, now) <= now ? () => this.ytComments(post.id) : null;
      default:
        return null;
    }
  }
  /** Posts the Short's waiting comments, oldest first, one at a time. */
  async ytComments(postId) {
    const post = this.store.getPost(postId);
    const videoId = post?.youtube.videoId;
    if (!post || !videoId || !this.deps.youtube.postComment) return;
    let tokens;
    try {
      tokens = this.ytTokens(postId);
    } catch (err) {
      this.failComments(postId, err);
      return;
    }
    try {
      for (; ; ) {
        const now = this.now();
        const p = this.store.getPost(postId);
        const i = p?.youtube.comments?.findIndex((c) => c.state === "pending" && (!c.nextAttemptAt || Date.parse(c.nextAttemptAt) <= now)) ?? -1;
        if (!p || i < 0 || p.youtube.state !== "published") return;
        const text = p.youtube.comments[i].text;
        try {
          const id = await this.deps.youtube.postComment(tokens, videoId, text);
          this.setYt(postId, (y) => {
            const c = y.comments?.[i];
            if (!c || c.text !== text) return;
            c.state = "posted";
            c.commentId = id || void 0;
            c.postedAt = new Date(this.now()).toISOString();
            c.error = void 0;
            c.nextAttemptAt = void 0;
            addLog(y, `Comment posted: "${preview(text)}"`);
          });
        } catch (err) {
          const e = err instanceof ApiError ? err : new ApiError(err?.message ?? String(err), { retriable: true });
          this.setYt(postId, (y) => {
            const c = y.comments?.[i];
            if (!c || c.text !== text) return;
            c.attempts = (c.attempts ?? 0) + 1;
            c.error = e.message;
            if (e.retriable && c.attempts < MAX_ATTEMPTS) {
              const wait = Math.max(backoffMs(c.attempts), e.opts.retryAfter ? e.opts.retryAfter.getTime() - this.now() : 0);
              c.nextAttemptAt = new Date(this.now() + wait).toISOString();
              addLog(y, `Comment not posted yet: ${e.message} Retrying ${wait >= 36e5 ? "later" : `in ${Math.round(wait / 6e4) || 1} min`}.`, "error");
            } else {
              c.state = "failed";
              c.nextAttemptAt = void 0;
              addLog(y, `Comment not posted: ${e.message}`, "error");
            }
          });
          if (e.opts.authError || e.opts.code === "commentScope" || e.opts.code === "commentsDisabled") {
            this.failComments(postId, e);
            if (e.opts.authError) {
              const channel = this.store.getPost(postId)?.youtube.accountId;
              if (channel && this.store.ytAccount(channel)) this.store.patchYtAccount(channel, { problem: e.message });
            }
            return;
          }
          if (e.retriable) {
            const wait = this.store.getPost(postId)?.youtube.comments?.[i]?.nextAttemptAt;
            if (wait) this.setYt(postId, (y) => y.comments?.forEach((c, j) => j > i && c.state === "pending" && (c.nextAttemptAt = wait)));
            return;
          }
        }
      }
    } finally {
      const channel = this.store.getPost(postId)?.youtube.accountId;
      if (tokens && channel) saveYtTokens(this.store, channel, tokens);
    }
  }
  /** Marks every waiting comment as failed with the same reason. */
  failComments(postId, err) {
    const msg = err?.message ?? String(err);
    let n = 0;
    this.setYt(postId, (y) => {
      for (const c of y.comments ?? []) {
        if (c.state !== "pending") continue;
        c.state = "failed";
        c.error = msg;
        c.nextAttemptAt = void 0;
        n++;
      }
      if (n) addLog(y, `${n === 1 ? "A comment" : `${n} comments`} couldn't be posted: ${msg}`, "error");
    });
    const post = this.store.getPost(postId);
    if (n && post) this.deps.notify?.("Comments not posted", `${post.video.fileName}: ${msg}`, postId);
  }
  ytTokens(postId) {
    const id = this.store.getPost(postId)?.youtube.accountId;
    const tokens = ytTokensFor(this.store, id);
    if (!tokens) {
      throw new ApiError("The YouTube channel for this post is not connected. Connect it in Accounts (or pick another channel in the post), then retry.", {
        retriable: false,
        authError: true
      });
    }
    return tokens;
  }
  async ytUpload(postId) {
    const post = this.store.getPost(postId);
    if (!post) return;
    let tokens;
    try {
      tokens = this.ytTokens(postId);
      const t = post.youtube;
      const file = post.video.libraryPath;
      if (!node_fs.existsSync(file)) throw new ApiError(`The video file is missing: ${post.video.fileName}`, { retriable: false });
      const v = validateYouTube(post.video.media, t.title, t.description, t.tags);
      if (!v.canPost) {
        const errs = v.checks.filter((c) => c.severity === "error").map((c) => `${c.label}: ${c.detail}`);
        throw new ApiError(`This video can't be posted to YouTube. ${errs.join(" ")}`, { retriable: false });
      }
      const now = this.now();
      const at = post.scheduledAt ? Date.parse(post.scheduledAt) : now;
      const publishAt = youtubeUsesPublishAt(t) && at - now > 2 * 6e4 ? new Date(at).toISOString() : void 0;
      const mime = /\.mov$/i.test(file) || post.video.media.isQuickTime ? "video/quicktime" : "video/mp4";
      this.setYt(postId, (y) => {
        y.state = "uploading";
        y.error = void 0;
        y.progress = y.progress ?? 0;
      });
      let uploadUrl = t.uploadUrl;
      let offset = 0;
      if (uploadUrl) {
        try {
          const q = await this.deps.youtube.queryUpload(tokens, uploadUrl, post.video.sizeBytes);
          if (q.video) {
            this.ytDone(postId, q.video, publishAt);
            await this.ytThumbnail(postId, tokens, q.video?.id);
            return;
          }
          offset = q.offset;
          this.setYt(postId, (y) => addLog(y, `Resuming the upload at ${Math.round(offset / post.video.sizeBytes * 100)}%.`));
        } catch (err) {
          if (err instanceof ApiError && err.opts.code === "session_expired") uploadUrl = void 0;
          else throw err;
        }
      }
      if (!uploadUrl) {
        uploadUrl = await this.deps.youtube.startUpload(
          tokens,
          {
            title: t.title,
            description: t.description,
            tags: t.tags,
            categoryId: t.categoryId,
            privacy: t.privacy,
            madeForKids: t.madeForKids,
            publishAt
          },
          post.video.sizeBytes,
          mime
        );
        this.store.addQuota(UPLOAD_QUOTA_COST);
        const u = uploadUrl;
        this.setYt(postId, (y) => {
          y.uploadUrl = u;
          addLog(y, publishAt ? `Uploading. YouTube will publish it at ${new Date(publishAt).toLocaleString()}.` : "Uploading the Short.");
        });
      }
      let lastEmit = 0;
      const video = await this.deps.youtube.uploadFile(
        tokens,
        uploadUrl,
        file,
        post.video.sizeBytes,
        (f) => {
          const n = this.now();
          if (n - lastEmit > 250 || f >= 1) {
            lastEmit = n;
            this.deps.onProgress?.(postId, "youtube", f);
          }
        },
        offset
      );
      this.ytDone(postId, video, publishAt);
      await this.ytThumbnail(postId, tokens, video?.id);
    } catch (err) {
      if (err instanceof ApiError && err.opts.code === "session_expired") {
        this.setYt(postId, (y) => y.uploadUrl = void 0);
      }
      const p = this.store.getPost(postId);
      this.fail(postId, "youtube", err, p?.youtube.uploadUrl ? "uploading" : "scheduled");
    } finally {
      const channel = this.store.getPost(postId)?.youtube.accountId;
      if (tokens && channel) saveYtTokens(this.store, channel, tokens);
    }
  }
  /** Sets the custom thumbnail. A failure here never fails the post: the video is already up. */
  async ytThumbnail(postId, tokens, videoId) {
    const path2 = this.store.getPost(postId)?.youtube.thumbnailPath;
    if (!path2 || !videoId || !this.deps.youtube.setThumbnail) return;
    try {
      if (!node_fs.existsSync(path2)) throw new Error("the image file is missing");
      await this.deps.youtube.setThumbnail(tokens, videoId, path2);
      this.setYt(postId, (y) => addLog(y, "Custom thumbnail set."));
    } catch (err) {
      const msg = err?.message ?? String(err);
      this.setYt(postId, (y) => addLog(y, `The video is up, but the thumbnail wasn't set: ${msg}`, "error"));
    }
  }
  ytDone(postId, video, publishAt) {
    const id = video?.id;
    const post = this.store.getPost(postId);
    this.setYt(postId, (y) => {
      y.videoId = id;
      y.url = id ? `https://www.youtube.com/shorts/${id}` : void 0;
      y.uploadUrl = void 0;
      y.progress = 1;
      y.attempts = 0;
      y.nextAttemptAt = void 0;
      const locked = video?.status?.privacyStatus === "private" && !publishAt && y.privacy !== "private";
      if (publishAt) {
        y.state = "scheduled_remote";
        addLog(y, "Uploaded. YouTube will publish it at the scheduled time.");
      } else {
        markPublished(y, this.now());
        addLog(y, "Uploaded to YouTube.");
      }
      if (locked) {
        addLog(
          y,
          "YouTube kept this video private. That happens until your Google Cloud project passes YouTube's API audit (see the setup guide).",
          "error"
        );
      }
    });
    if (post) {
      this.deps.notify?.(
        publishAt ? "Short scheduled on YouTube" : "Short uploaded",
        publishAt ? `${post.video.fileName} will go live at ${new Date(publishAt).toLocaleString()}.` : `${post.video.fileName} is on YouTube.`,
        postId
      );
    }
  }
  setYt(postId, fn) {
    this.store.updatePost(postId, (p) => fn(p.youtube));
  }
  // ---------------- shared ----------------
  stillActive(postId, platform) {
    const p = this.store.getPost(postId);
    if (!p) return false;
    const t = platform === "instagram" ? p.instagram : p.youtube;
    return t.enabled && t.state !== "canceled";
  }
  fail(postId, platform, err, retryState) {
    const e = err instanceof ApiError ? err : new ApiError(err?.message ?? String(err), { retriable: true });
    const post = this.store.getPost(postId);
    if (!post) return;
    const now = this.now();
    let gaveUp = false;
    this.store.updatePost(postId, (p) => {
      const t = platform === "instagram" ? p.instagram : p.youtube;
      if (t.state === "canceled") return;
      t.attempts = (t.attempts ?? 0) + 1;
      t.progress = void 0;
      t.error = e.message;
      const flaky = platform === "instagram" && needsNewContainer(e);
      const limit = flaky ? FLAKY_UPLOAD_ATTEMPTS : MAX_ATTEMPTS;
      if (e.retriable && t.attempts < limit) {
        const backoff = flaky ? Math.min(backoffMs(t.attempts), FLAKY_UPLOAD_MAX_WAIT_MS) : backoffMs(t.attempts);
        const wait = Math.max(backoff, e.opts.retryAfter ? e.opts.retryAfter.getTime() - now : 0);
        t.state = retryState;
        t.nextAttemptAt = new Date(now + wait).toISOString();
        addLog(t, `${e.message} Retrying ${wait >= 36e5 ? "later" : `in ${Math.round(wait / 6e4) || 1} min`}.`, "error");
      } else {
        t.state = "failed";
        t.nextAttemptAt = void 0;
        addLog(t, e.message, "error");
        gaveUp = true;
      }
    });
    if (e.opts.authError) {
      const id = platform === "instagram" ? post.instagram.accountId : post.youtube.accountId;
      if (id && platform === "instagram" && this.store.igAccount(id)) this.store.patchIgAccount(id, { problem: e.message });
      if (id && platform === "youtube" && this.store.ytAccount(id)) this.store.patchYtAccount(id, { problem: e.message });
    }
    if (gaveUp) {
      this.deps.notify?.(
        platform === "instagram" ? "Instagram post failed" : "YouTube upload failed",
        `${post.video.fileName}: ${e.message}`,
        postId
      );
    }
  }
}
const COMMENT_DELAY_MS = 6e4;
function nextCommentAt(t, now) {
  if (t.state !== "published" || !t.videoId) return null;
  const pending = (t.comments ?? []).filter((c) => c.state === "pending");
  if (!pending.length) return null;
  const live = (t.publishedAt ? Date.parse(t.publishedAt) : now) + COMMENT_DELAY_MS;
  return Math.max(live, ...pending.map((c) => c.nextAttemptAt ? Date.parse(c.nextAttemptAt) : 0).slice(0, 1));
}
function preview(text) {
  const one = text.replace(/\s+/g, " ").trim();
  return one.length > 60 ? `${one.slice(0, 57)}...` : one;
}
function key(postId, platform) {
  return `${postId}:${platform}`;
}
function addLog(t, message, level = "info") {
  t.log = [...t.log ?? [], { at: (/* @__PURE__ */ new Date()).toISOString(), message, level }].slice(-60);
}
function markPublished(t, at) {
  t.state = "published";
  t.publishedAt = new Date(at).toISOString();
  t.error = void 0;
  t.nextAttemptAt = void 0;
  t.progress = void 0;
}
function ytTokensFor(store2, channelId) {
  const clientId = store2.accounts.youtubeClientId;
  const clientSecret = store2.getSecrets().youtube?.clientSecret;
  const sec = store2.ytSecret(channelId);
  if (!channelId || !store2.ytAccount(channelId) || !clientId || !clientSecret || !sec?.refreshToken) return null;
  return { clientId, clientSecret, refreshToken: sec.refreshToken, accessToken: sec.accessToken, accessTokenExpiresAt: sec.accessTokenExpiresAt };
}
function saveYtTokens(store2, channelId, tokens) {
  const sec = store2.ytSecret(channelId);
  if (sec && (sec.accessToken !== tokens.accessToken || sec.accessTokenExpiresAt !== tokens.accessTokenExpiresAt)) {
    store2.setYtSecret(channelId, { ...sec, accessToken: tokens.accessToken, accessTokenExpiresAt: tokens.accessTokenExpiresAt });
  }
}
const THUMB_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "heic", "gif", "bmp", "tiff"];
const MAX_EDGE = 1920;
async function prepareThumbnail(libraryDir, sourcePath) {
  const ext = node_path.extname(sourcePath).slice(1).toLowerCase();
  if (!THUMB_EXTENSIONS.includes(ext)) throw new Error(`${node_path.basename(sourcePath)} is not an image. Use a PNG or JPEG.`);
  const st = await promises.stat(sourcePath);
  if (!st.isFile()) throw new Error(`${node_path.basename(sourcePath)} is not a file.`);
  if (st.size > 60 * 1024 * 1024) throw new Error("That image is too large.");
  let img = electron.nativeImage.createFromBuffer(await promises.readFile(sourcePath));
  if (img.isEmpty()) img = electron.nativeImage.createFromPath(sourcePath);
  if (img.isEmpty()) throw new Error(`Cadence couldn't read ${node_path.basename(sourcePath)}. Export it as a PNG or JPEG and try again.`);
  const { width, height } = img.getSize();
  if (width < 120 || height < 90) throw new Error("That image is too small for a thumbnail. Use at least 640 pixels wide.");
  const id = node_crypto.randomUUID();
  const direct = (ext === "png" || ext === "jpg" || ext === "jpeg") && st.size <= THUMB_MAX_BYTES && Math.max(width, height) <= 4096;
  if (direct) {
    const out2 = node_path.join(libraryDir, `${id}.ytthumb.${ext === "png" ? "png" : "jpg"}`);
    await promises.copyFile(sourcePath, out2);
    return { path: out2, width, height, sizeBytes: st.size };
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
  const sized = scale < 1 ? img.resize({ width: Math.round(width * scale), height: Math.round(height * scale), quality: "best" }) : img;
  let jpeg = Buffer.alloc(0);
  for (const q of [92, 85, 78, 70, 60, 50]) {
    jpeg = sized.toJPEG(q);
    if (jpeg.length <= THUMB_MAX_BYTES) break;
  }
  if (!jpeg.length || jpeg.length > THUMB_MAX_BYTES) throw new Error("Cadence couldn't make that image small enough (YouTube allows 2 MB).");
  const out = node_path.join(libraryDir, `${id}.ytthumb.jpg`);
  await promises.writeFile(out, jpeg);
  const s = sized.getSize();
  return { path: out, width: s.width, height: s.height, sizeBytes: jpeg.length };
}
class ProbeError extends Error {
}
function readBoxes(buf, start, end) {
  const boxes = [];
  let off = start;
  while (off + 8 <= end) {
    let size = buf.readUInt32BE(off);
    const type = buf.toString("latin1", off + 4, off + 8);
    let headerSize = 8;
    if (size === 1) {
      if (off + 16 > end) break;
      size = Number(buf.readBigUInt64BE(off + 8));
      headerSize = 16;
    } else if (size === 0) {
      size = end - off;
    }
    if (size < headerSize || off + size > end) break;
    boxes.push({ type, start: off, headerSize, size });
    off += size;
  }
  return boxes;
}
function child(buf, parent, type) {
  return readBoxes(buf, parent.start + parent.headerSize, parent.start + parent.size).find((b) => b.type === type);
}
function children(buf, parent, type) {
  return readBoxes(buf, parent.start + parent.headerSize, parent.start + parent.size).filter((b) => b.type === type);
}
function path(buf, parent, ...types) {
  let cur = parent;
  for (const t of types) {
    if (!cur) return void 0;
    cur = child(buf, cur, t);
  }
  return cur;
}
function parseTrack(buf, trak) {
  const info = {
    trackId: 0,
    handler: "",
    width: 0,
    height: 0,
    rotation: 0,
    timescale: 0,
    duration: 0,
    codec: null,
    sampleCount: 0,
    sttsDuration: 0,
    sampleRate: null,
    channels: null,
    hasEditList: false
  };
  const tkhd = child(buf, trak, "tkhd");
  if (tkhd) {
    const p = tkhd.start + tkhd.headerSize;
    const version = buf.readUInt8(p);
    info.trackId = buf.readUInt32BE(p + 4 + (version === 1 ? 16 : 8));
    let q = p + 4 + (version === 1 ? 32 : 20);
    q += 8 + 2 + 2 + 2 + 2;
    const a = buf.readInt32BE(q) / 65536;
    const b = buf.readInt32BE(q + 4) / 65536;
    q += 36;
    info.width = Math.round(buf.readUInt32BE(q) / 65536);
    info.height = Math.round(buf.readUInt32BE(q + 4) / 65536);
    let deg = Math.round(Math.atan2(b, a) * 180 / Math.PI);
    deg = (deg % 360 + 360) % 360;
    const snapped = Math.round(deg / 90) * 90 % 360;
    info.rotation = snapped;
  }
  const elst = path(buf, trak, "edts", "elst");
  if (elst) {
    const p = elst.start + elst.headerSize;
    const version = buf.readUInt8(p);
    const count = buf.readUInt32BE(p + 4);
    let firstMediaTime = 0;
    if (count > 0) {
      const e = p + 8;
      firstMediaTime = version === 1 ? Number(buf.readBigInt64BE(e + 8)) : buf.readInt32BE(e + 4);
    }
    info.hasEditList = count > 1 || firstMediaTime === -1;
  }
  const mdia = child(buf, trak, "mdia");
  if (!mdia) return info;
  const mdhd = child(buf, mdia, "mdhd");
  if (mdhd) {
    const p = mdhd.start + mdhd.headerSize;
    const version = buf.readUInt8(p);
    if (version === 1) {
      info.timescale = buf.readUInt32BE(p + 4 + 16);
      info.duration = Number(buf.readBigUInt64BE(p + 4 + 20));
    } else {
      info.timescale = buf.readUInt32BE(p + 4 + 8);
      info.duration = buf.readUInt32BE(p + 4 + 12);
    }
  }
  const hdlr = child(buf, mdia, "hdlr");
  if (hdlr) info.handler = buf.toString("latin1", hdlr.start + hdlr.headerSize + 8, hdlr.start + hdlr.headerSize + 12);
  const stbl = path(buf, mdia, "minf", "stbl");
  if (!stbl) return info;
  const stts = child(buf, stbl, "stts");
  if (stts) {
    const p = stts.start + stts.headerSize;
    const count = buf.readUInt32BE(p + 4);
    let samples = 0;
    let dur = 0;
    for (let i = 0; i < count; i++) {
      const e = p + 8 + i * 8;
      if (e + 8 > stts.start + stts.size) break;
      const c = buf.readUInt32BE(e);
      const d = buf.readUInt32BE(e + 4);
      samples += c;
      dur += c * d;
    }
    info.sampleCount = samples;
    info.sttsDuration = dur;
  }
  const stsd = child(buf, stbl, "stsd");
  if (stsd) {
    const p = stsd.start + stsd.headerSize + 8;
    const entries = readBoxes(buf, p, stsd.start + stsd.size);
    const entry = entries[0];
    if (entry) {
      info.codec = entry.type;
      const e = entry.start + entry.headerSize + 8;
      if (info.handler === "vide") {
        if (!info.width || !info.height) {
          info.width = buf.readUInt16BE(e + 16);
          info.height = buf.readUInt16BE(e + 18);
        }
      } else if (info.handler === "soun") {
        const version = buf.readUInt16BE(e);
        let childStart = e + 20;
        if (version === 2) {
          info.sampleRate = Math.round(buf.readDoubleBE(e + 24));
          info.channels = buf.readUInt32BE(e + 32);
          childStart = e + 56;
        } else {
          info.channels = buf.readUInt16BE(e + 8);
          info.sampleRate = buf.readUInt32BE(e + 16) >>> 16;
          if (version === 1) childStart = e + 36;
        }
        if (entry.type === "mp4a") {
          const esds = readBoxes(buf, childStart, entry.start + entry.size).find((b) => b.type === "esds");
          const oti = esds ? readObjectType(buf, esds) : null;
          if (oti === 105 || oti === 107) info.codec = "mp3 ";
        }
      }
    }
  }
  return info;
}
function readObjectType(buf, esds) {
  const end = esds.start + esds.size;
  let p = esds.start + esds.headerSize + 4;
  const readLen = () => {
    let len = 0;
    for (let i = 0; i < 4 && p < end; i++) {
      const byte = buf.readUInt8(p++);
      len = len << 7 | byte & 127;
      if (!(byte & 128)) break;
    }
    return len;
  };
  if (p >= end || buf.readUInt8(p++) !== 3) return null;
  readLen();
  p += 2;
  const flags = buf.readUInt8(p++);
  if (flags & 128) p += 2;
  if (flags & 64) p += 1 + buf.readUInt8(p);
  if (flags & 32) p += 2;
  if (p >= end || buf.readUInt8(p++) !== 4) return null;
  readLen();
  return p < end ? buf.readUInt8(p) : null;
}
async function probeMp4(filePath) {
  const st = await promises.stat(filePath);
  const fileSize = st.size;
  const fh = await promises.open(filePath, "r");
  try {
    const header = Buffer.alloc(16);
    let off = 0;
    let moovOff = -1;
    let moovSize = 0;
    let firstMdat = -1;
    let brand = "";
    let hasMoof = false;
    const moofs = [];
    let guard = 0;
    while (off + 8 <= fileSize && guard++ < 1e5) {
      const { bytesRead } = await fh.read(header, 0, 16, off);
      if (bytesRead < 8) break;
      let size = header.readUInt32BE(0);
      const type = header.toString("latin1", 4, 8);
      if (size === 1) {
        if (bytesRead < 16) break;
        size = Number(header.readBigUInt64BE(8));
      } else if (size === 0) size = fileSize - off;
      if (size < 8) throw new ProbeError("This file is damaged or is not an MP4/MOV video.");
      if (type === "ftyp") {
        const b = Buffer.alloc(4);
        await fh.read(b, 0, 4, off + 8);
        brand = b.toString("latin1");
      } else if (type === "moov") {
        moovOff = off;
        moovSize = size;
      } else if (type === "mdat" && firstMdat < 0) firstMdat = off;
      else if (type === "moof") {
        hasMoof = true;
        if (moofs.length < 5e4 && size < 16 * 1024 * 1024) moofs.push({ off, size });
      }
      if (off === 0 && !/^[\x20-\x7e]{4}$/.test(type)) throw new ProbeError("This is not an MP4/MOV video file.");
      off += size;
    }
    if (moovOff < 0) throw new ProbeError("This file has no video index (moov atom). It may be incomplete or still being exported.");
    if (moovSize > 512 * 1024 * 1024) throw new ProbeError("The video index is unexpectedly large.");
    const moov = Buffer.alloc(moovSize);
    await fh.read(moov, 0, moovSize, moovOff);
    const root = { type: "moov", start: 0, headerSize: moov.readUInt32BE(0) === 1 ? 16 : 8, size: moovSize };
    let movieDuration = 0;
    const mvhd = child(moov, root, "mvhd");
    if (mvhd) {
      const p = mvhd.start + mvhd.headerSize;
      const version = moov.readUInt8(p);
      const timescale = version === 1 ? moov.readUInt32BE(p + 20) : moov.readUInt32BE(p + 12);
      const duration = version === 1 ? Number(moov.readBigUInt64BE(p + 24)) : moov.readUInt32BE(p + 16);
      if (timescale > 0) movieDuration = duration / timescale;
    }
    const tracks = children(moov, root, "trak").map((t) => parseTrack(moov, t));
    const video = tracks.find((t) => t.handler === "vide");
    const audio = tracks.find((t) => t.handler === "soun");
    let durationSec = movieDuration;
    if (!durationSec && video && video.timescale) durationSec = (video.duration || video.sttsDuration) / video.timescale;
    if (video && video.timescale && video.sampleCount === 0 && moofs.length) {
      const trex = readTrexDefault(moov, root, video.trackId);
      let samples = 0;
      let dur = 0;
      for (const mf of moofs) {
        const b = Buffer.alloc(mf.size);
        await fh.read(b, 0, mf.size, mf.off);
        const r = sumFragment(b, video.trackId, trex);
        samples += r.samples;
        dur += r.duration;
      }
      video.sampleCount = samples;
      video.sttsDuration = dur;
      if (!durationSec && dur) durationSec = dur / video.timescale;
    }
    let fps = null;
    if (video && video.timescale && video.sampleCount > 1 && video.sttsDuration > 0) {
      fps = video.sampleCount / (video.sttsDuration / video.timescale);
    }
    const rotation = video?.rotation ?? 0;
    const swap = rotation === 90 || rotation === 270;
    const width = video ? swap ? video.height : video.width : 0;
    const height = video ? swap ? video.width : video.height : 0;
    return {
      brand,
      isQuickTime: brand === "qt  ",
      durationSec,
      width,
      height,
      rotation,
      videoCodec: video?.codec ?? null,
      audioCodec: audio?.codec ?? null,
      audioSampleRate: audio?.sampleRate ?? null,
      audioChannels: audio?.channels ?? null,
      fps,
      bitrate: durationSec > 0 ? Math.round(fileSize * 8 / durationSec) : 0,
      fastStart: firstMdat < 0 || moovOff < firstMdat,
      hasEditList: video?.hasEditList ?? false,
      isFragmented: hasMoof || !!child(moov, root, "mvex"),
      sizeBytes: fileSize
    };
  } finally {
    await fh.close();
  }
}
function readTrexDefault(buf, root, trackId) {
  const mvex = child(buf, root, "mvex");
  if (!mvex) return 0;
  for (const trex of children(buf, mvex, "trex")) {
    const p = trex.start + trex.headerSize;
    if (buf.readUInt32BE(p + 4) === trackId) return buf.readUInt32BE(p + 12);
  }
  return 0;
}
function sumFragment(buf, trackId, trexDuration) {
  const moof = { start: 0, headerSize: buf.readUInt32BE(0) === 1 ? 16 : 8, size: buf.length };
  let samples = 0;
  let duration = 0;
  for (const traf of children(buf, moof, "traf")) {
    const tfhd = child(buf, traf, "tfhd");
    if (!tfhd) continue;
    let p = tfhd.start + tfhd.headerSize;
    const flags = buf.readUInt32BE(p) & 16777215;
    if (buf.readUInt32BE(p + 4) !== trackId) continue;
    p += 8;
    if (flags & 1) p += 8;
    if (flags & 2) p += 4;
    const defaultDuration = flags & 8 ? buf.readUInt32BE(p) : trexDuration;
    for (const trun of children(buf, traf, "trun")) {
      let q = trun.start + trun.headerSize;
      const tf = buf.readUInt32BE(q) & 16777215;
      const count = buf.readUInt32BE(q + 4);
      q += 8;
      if (tf & 1) q += 4;
      if (tf & 4) q += 4;
      const per = (tf & 256 ? 4 : 0) + (tf & 512 ? 4 : 0) + (tf & 1024 ? 4 : 0) + (tf & 2048 ? 4 : 0);
      samples += count;
      if (tf & 256) {
        for (let i = 0; i < count && q + 4 <= trun.start + trun.size; i++, q += per) duration += buf.readUInt32BE(q);
      } else duration += count * defaultDuration;
    }
  }
  return { samples, duration };
}
const VIDEO_EXTENSIONS = [".mp4", ".mov", ".m4v"];
async function importVideo(libraryDir, sourcePath) {
  const ext = node_path.extname(sourcePath).toLowerCase();
  if (!VIDEO_EXTENSIONS.includes(ext)) {
    return { ok: false, error: `${node_path.basename(sourcePath)} is not an MP4 or MOV video.` };
  }
  try {
    const st = await promises.stat(sourcePath);
    if (!st.isFile()) return { ok: false, error: `${node_path.basename(sourcePath)} is not a file.` };
    const media = await probeMp4(sourcePath);
    const id = node_crypto.randomUUID();
    const libraryPath = node_path.join(libraryDir, `${id}${ext}`);
    await promises.copyFile(sourcePath, libraryPath, promises.constants.COPYFILE_FICLONE);
    return {
      ok: true,
      video: { fileName: node_path.basename(sourcePath), originalPath: sourcePath, libraryPath, sizeBytes: st.size, sourceModifiedAt: st.mtimeMs, media }
    };
  } catch (err) {
    const msg = err instanceof ProbeError ? err.message : `Could not read ${node_path.basename(sourcePath)}: ${err.message}`;
    return { ok: false, error: msg };
  }
}
async function saveThumbnail(libraryDir, videoPath, dataUrl) {
  const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(dataUrl);
  if (!m) return void 0;
  if (!isInside(libraryDir, videoPath)) return void 0;
  const out = videoPath.replace(/\.[^.]+$/, "") + `.thumb.${m[1] === "jpeg" ? "jpg" : m[1]}`;
  await promises.writeFile(out, Buffer.from(m[2], "base64"));
  return out;
}
function isInside(dir, p) {
  const d = node_path.resolve(dir) + node_path.sep;
  return node_path.resolve(p).startsWith(d);
}
async function cleanLibrary(libraryDir, posts, minAgeMs = 24 * 3600 * 1e3) {
  const keep = /* @__PURE__ */ new Set();
  for (const p of posts) {
    keep.add(node_path.resolve(p.video.libraryPath));
    if (p.video.thumbnailPath) keep.add(node_path.resolve(p.video.thumbnailPath));
    if (p.youtube.thumbnailPath) keep.add(node_path.resolve(p.youtube.thumbnailPath));
  }
  let removed = 0;
  for (const name of await promises.readdir(libraryDir).catch(() => [])) {
    const full = node_path.resolve(node_path.join(libraryDir, name));
    if (keep.has(full)) continue;
    try {
      const st = await promises.stat(full);
      if (Date.now() - st.mtimeMs > minAgeMs) {
        await promises.unlink(full);
        removed++;
      }
    } catch {
    }
  }
  return removed;
}
const MIME = {
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};
async function serveLibraryFile(libraryDir, request) {
  const url = new URL(request.url);
  const name = decodeURIComponent(url.pathname.replace(/^\//, ""));
  if (!name || name.includes("/") || name.includes("\\") || name.startsWith(".")) return new Response("Forbidden", { status: 403 });
  const filePath = node_path.join(libraryDir, name);
  if (!isInside(libraryDir, filePath)) return new Response("Forbidden", { status: 403 });
  return serveFile(filePath, request);
}
async function serveFile(filePath, request) {
  let size;
  try {
    size = (await promises.stat(filePath)).size;
  } catch {
    return new Response("Not found", { status: 404 });
  }
  const type = MIME[node_path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
  const range2 = request.headers.get("range");
  const m = range2 && /bytes=(\d*)-(\d*)/.exec(range2);
  if (m && (m[1] || m[2])) {
    let start;
    let end;
    if (m[1]) {
      start = Number(m[1]);
      end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    } else {
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    }
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    const stream2 = node_stream.Readable.toWeb(node_fs.createReadStream(filePath, { start, end }));
    return new Response(stream2, {
      status: 206,
      headers: {
        "Content-Type": type,
        "Content-Length": String(end - start + 1),
        "Content-Range": `bytes ${start}-${end}/${size}`,
        "Accept-Ranges": "bytes",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
  const stream = node_stream.Readable.toWeb(node_fs.createReadStream(filePath));
  return new Response(stream, {
    status: 200,
    headers: { "Content-Type": type, "Content-Length": String(size), "Accept-Ranges": "bytes", "Access-Control-Allow-Origin": "*" }
  });
}
const DURATION_SLACK = 1.05;
const words = (s) => new Set(s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").split(" ").filter((w) => w.length > 2));
function knownReplayFile(store2, videoId) {
  const post = store2.posts.find((p) => p.youtube.videoId === videoId && node_fs.existsSync(p.video.libraryPath));
  if (post) return { path: post.video.libraryPath, source: "cadence" };
  const saved = store2.replayFiles[videoId];
  if (saved && node_fs.existsSync(saved.path)) return saved;
  return null;
}
async function findReplayFile(store2, folderLib2, videoId, durationSec, title) {
  const known = knownReplayFile(store2, videoId);
  if (known) return { found: true, name: node_path.basename(known.path), source: known.source };
  const folder = store2.settings.libraryFolder;
  if (!durationSec || !folder) return { found: false };
  const listing = await folderLib2.list(folder);
  const same = listing.videos.filter((v) => v.media && Math.abs(v.media.durationSec - durationSec) <= DURATION_SLACK);
  let match = same.length === 1 ? same[0] : void 0;
  if (!match && same.length > 1 && title) {
    const t = words(title);
    const scored = same.map((v) => ({ v, s: [...words(v.name)].filter((w) => t.has(w)).length })).sort((a, b) => b.s - a.s);
    if (scored[0].s > 0 && scored[0].s > scored[1].s) match = scored[0].v;
  }
  if (!match) return { found: false, candidates: same.length };
  store2.setReplayFile(videoId, { path: match.path, source: "folder" });
  return { found: true, name: match.name, source: "folder" };
}
const MAX_FOLDER_VIDEOS = 2e3;
const MAX_DEPTH = 4;
const PACKAGE_EXT = [".app", ".photoslibrary", ".fcpbundle", ".imovielibrary", ".tvlibrary", ".musiclibrary", ".lrlibrary", ".prproj", ".dvr"];
const SKIP_DIRS = /* @__PURE__ */ new Set(["node_modules", "$RECYCLE.BIN", "System Volume Information"]);
async function pool$1(items, limit, fn) {
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) await fn(items[i++]);
  });
  await Promise.all(workers);
}
class FolderLibrary {
  constructor(thumbsDir, onChange) {
    this.thumbsDir = thumbsDir;
    this.onChange = onChange;
  }
  thumbsDir;
  onChange;
  cache = /* @__PURE__ */ new Map();
  watcher = null;
  watching = null;
  debounce = null;
  /** Finds video files under `folder`, newest first. */
  async scan(folder) {
    const files = [];
    let truncated = false;
    const walk = async (dir, depth) => {
      if (truncated) return;
      let entries;
      try {
        entries = await promises.readdir(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const e of entries) {
        if (e.name.startsWith(".")) continue;
        const full = node_path.join(dir, e.name);
        if (e.isDirectory()) {
          if (depth >= MAX_DEPTH || SKIP_DIRS.has(e.name) || PACKAGE_EXT.includes(node_path.extname(e.name).toLowerCase())) continue;
          await walk(full, depth + 1);
        } else if (e.isFile() && VIDEO_EXTENSIONS.includes(node_path.extname(e.name).toLowerCase())) {
          try {
            const st = await promises.stat(full);
            if (files.length >= MAX_FOLDER_VIDEOS) {
              truncated = true;
              return;
            }
            files.push({ path: full, size: st.size, mtimeMs: st.mtimeMs });
          } catch {
          }
        }
        if (truncated) return;
      }
    };
    await walk(folder, 0);
    files.sort((a, b) => b.mtimeMs - a.mtimeMs);
    return { files, truncated };
  }
  async list(folder) {
    const scannedAt = (/* @__PURE__ */ new Date()).toISOString();
    if (!folder) return { folder: null, exists: false, videos: [], truncated: false, scannedAt };
    try {
      if (!(await promises.stat(folder)).isDirectory()) throw new Error("not a folder");
    } catch {
      return { folder, exists: false, videos: [], truncated: false, scannedAt };
    }
    const { files, truncated } = await this.scan(folder);
    const videos = files.map((f) => ({
      path: f.path,
      relPath: node_path.relative(folder, f.path),
      name: f.path.split(node_path.sep).pop() ?? f.path,
      sizeBytes: f.size,
      mtimeMs: f.mtimeMs
    }));
    await pool$1(videos, 6, async (v) => {
      const key2 = `${v.sizeBytes}:${v.mtimeMs}`;
      let entry = this.cache.get(v.path);
      if (!entry || entry.key !== key2) {
        try {
          entry = { key: key2, media: await probeMp4(v.path) };
        } catch (err) {
          entry = { key: key2, error: err instanceof ProbeError ? err.message : "Could not read this file." };
        }
        this.cache.set(v.path, entry);
      }
      v.media = entry.media;
      v.error = entry.error;
      const thumb = this.thumbName(v.path, v.sizeBytes, v.mtimeMs);
      try {
        await promises.access(node_path.join(this.thumbsDir, thumb));
        v.thumbUrl = `cadence-media://thumbs/${thumb}`;
      } catch {
      }
    });
    return { folder, exists: true, videos, truncated, scannedAt };
  }
  thumbName(path2, size, mtimeMs) {
    return node_crypto.createHash("sha1").update(`${path2}|${size}|${mtimeMs}`).digest("hex").slice(0, 24) + ".jpg";
  }
  /** Saves a thumbnail the UI rendered from the video. Returns its URL. */
  async saveThumb(folder, path2, dataUrl) {
    if (!folder || !isInside(folder, path2)) return void 0;
    const m = /^data:image\/jpeg;base64,(.+)$/.exec(dataUrl);
    if (!m) return void 0;
    const st = await promises.stat(path2);
    const name = this.thumbName(path2, st.size, st.mtimeMs);
    await promises.mkdir(this.thumbsDir, { recursive: true });
    await promises.writeFile(node_path.join(this.thumbsDir, name), Buffer.from(m[1], "base64"));
    return `cadence-media://thumbs/${name}`;
  }
  /** Watches the folder and calls onChange (debounced) when videos are added, removed or changed. */
  watch(folder) {
    if (folder === this.watching) return;
    this.watcher?.close();
    this.watcher = null;
    this.watching = folder;
    if (!folder) return;
    try {
      this.watcher = node_fs.watch(folder, { recursive: true, persistent: false }, (_ev, file) => {
        if (file && typeof file === "string") {
          const base = file.split(/[\\/]/).pop() ?? "";
          const ext = node_path.extname(base).toLowerCase();
          if (base.startsWith(".") || ext && !VIDEO_EXTENSIONS.includes(ext)) return;
        }
        if (this.debounce) clearTimeout(this.debounce);
        this.debounce = setTimeout(() => this.onChange(), 800);
      });
      this.watcher.on("error", () => {
        this.watcher?.close();
        this.watcher = null;
      });
    } catch {
      this.watcher = null;
    }
  }
  close() {
    this.watch(null);
    if (this.debounce) clearTimeout(this.debounce);
  }
  /**
   * Serves cadence-media://folder/<encoded relative path> (videos inside the chosen folder)
   * and cadence-media://thumbs/<name> (cached thumbnails).
   */
  async serve(folder, host, request) {
    const url = new URL(request.url);
    const name = decodeURIComponent(url.pathname.replace(/^\//, ""));
    if (host === "thumbs") {
      if (!/^[a-f0-9]{24}\.jpg$/.test(name)) return new Response("Forbidden", { status: 403 });
      return serveFile(node_path.join(this.thumbsDir, name), request);
    }
    if (!folder || !name) return new Response("Forbidden", { status: 403 });
    const full = node_path.resolve(folder, name);
    if (!isInside(folder, full) || !VIDEO_EXTENSIONS.includes(node_path.extname(full).toLowerCase())) return new Response("Forbidden", { status: 403 });
    return serveFile(full, request);
  }
}
const IG_MAX_POSTS = 1e3;
const IG_PER_POST_FALLBACK = 300;
const YT_MAX_VIDEOS = 200;
const TOP_N = 12;
const RECENT_N = 24;
function isPermissionError(err) {
  return err instanceof ApiError && !!err.opts.authError && /permission/i.test(err.message);
}
function captionTitle$1(caption) {
  const line = (caption ?? "").split("\n").find((l) => l.trim()) ?? "";
  return line.trim().slice(0, 120) || "Untitled post";
}
function timingOf(items) {
  return items.filter((m) => m.publishedAt && m.views != null).map((m) => [new Date(m.publishedAt).toISOString(), m.views]);
}
function rank(items) {
  const top = items.filter((m) => m.views != null).sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, TOP_N);
  const recent = [...items].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "")).slice(0, RECENT_N);
  return { top, recent };
}
async function instagramInsights(client, creds, posts) {
  const ours = new Set(posts.map((p) => p.instagram.mediaId).filter(Boolean));
  const acct = await client.accountStats(creds);
  const items = [];
  let mode = "expand";
  let after;
  let note;
  for (let page = 0; page < IG_MAX_POSTS / 50; page++) {
    let res;
    if (mode === "expand") {
      try {
        res = await client.mediaPage(creds, { after, insights: true });
      } catch (err) {
        if (err instanceof ApiError && err.opts.authError && !isPermissionError(err)) throw err;
        mode = isPermissionError(err) ? "none" : "perPost";
        res = await client.mediaPage(creds, { after, insights: false });
      }
    } else {
      res = await client.mediaPage(creds, { after, insights: false });
    }
    if (mode === "perPost") {
      const need = res.items.filter((m) => m.views === void 0);
      let done = items.length;
      for (const m of need) {
        if (done++ >= IG_PER_POST_FALLBACK) {
          m.views = null;
          continue;
        }
        try {
          m.views = await client.mediaViews(creds, m.id);
        } catch (err) {
          if (isPermissionError(err)) {
            mode = "none";
            break;
          }
          if (err instanceof ApiError && err.opts.authError) throw err;
          m.views = null;
        }
      }
    }
    items.push(...res.items);
    after = res.after;
    if (!after) break;
  }
  if (mode === "none") {
    note = "Instagram did not allow Cadence to read views. Reconnect Instagram in Accounts and make sure the instagram_manage_insights permission is ticked when you generate the token.";
    for (const m of items) m.views = null;
  } else if (after) {
    note = `Views are summed over your latest ${items.length} posts.`;
  }
  const stats = items.map((m) => ({
    id: m.id,
    title: captionTitle$1(m.caption),
    url: m.permalink,
    thumbnailUrl: m.thumbnailUrl,
    publishedAt: m.timestamp,
    views: m.views ?? null,
    likes: m.likes,
    comments: m.comments,
    viaCadence: ours.has(m.id) || void 0
  }));
  const counted = stats.filter((m) => m.views != null);
  return {
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
    totalViews: mode === "none" ? null : counted.reduce((n, m) => n + (m.views ?? 0), 0),
    followers: acct.followers,
    postCount: acct.mediaCount,
    countedPosts: counted.length,
    note,
    timing: timingOf(counted),
    ...rank(stats)
  };
}
async function youtubeInsights(client, tokens, posts) {
  const ours = new Set(posts.map((p) => p.youtube.videoId).filter(Boolean));
  const ch = await client.channelStats(tokens);
  const ids = ch.uploadsPlaylist ? await client.uploadIds(tokens, ch.uploadsPlaylist, YT_MAX_VIDEOS) : [];
  const vids = await client.videoStats(tokens, ids);
  const stats = vids.map((v) => ({
    id: v.id,
    title: v.title || "Untitled video",
    url: `https://www.youtube.com/shorts/${v.id}`,
    thumbnailUrl: v.thumbnailUrl,
    publishedAt: v.publishedAt,
    views: v.views,
    likes: v.likes,
    comments: v.comments,
    viaCadence: ours.has(v.id) || void 0
  }));
  return {
    fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
    // YouTube's own lifetime total for the channel (it can lag a little behind per-video counts).
    totalViews: ch.views,
    followers: ch.subscribers,
    postCount: ch.videoCount,
    countedPosts: ch.videoCount,
    note: ch.videoCount > YT_MAX_VIDEOS ? `Top videos are picked from your latest ${YT_MAX_VIDEOS} uploads. The total covers every video.` : void 0,
    timing: timingOf(stats),
    ...rank(stats)
  };
}
function localDay(d = /* @__PURE__ */ new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function recordHistory(history, patch, now = /* @__PURE__ */ new Date()) {
  const day = localDay(now);
  const out = history.filter((p) => p.day !== day);
  const prev = history.find((p) => p.day === day);
  const values = { ...prev?.values ?? {} };
  for (const [k, v] of Object.entries(patch)) if (v != null) values[k] = v;
  out.push({ day, values });
  out.sort((a, b) => a.day.localeCompare(b.day));
  return out.slice(-400);
}
const MAX_MOOV = 8 * 1024 * 1024;
const MAX_FULL = 80 * 1024 * 1024;
async function range(f, url, start, len, signal) {
  const res = await f(url, { headers: { Range: `bytes=${start}-${start + len - 1}` }, signal });
  if (res.status !== 206 && res.status !== 200) throw new Error(`HTTP ${res.status}`);
  if (res.status === 200) {
    const size = Number(res.headers.get("content-length") ?? 0);
    if (size > MAX_FULL) {
      await res.body?.cancel();
      throw new Error("File too large to read without range support");
    }
    return { buf: Buffer.from(await res.arrayBuffer()), full: true };
  }
  return { buf: Buffer.from(await res.arrayBuffer()), full: false };
}
function mvhdDuration(buf, at) {
  const version = buf.readUInt8(at);
  const timescale = version === 1 ? buf.readUInt32BE(at + 20) : buf.readUInt32BE(at + 12);
  const duration = version === 1 ? Number(buf.readBigUInt64BE(at + 24)) : buf.readUInt32BE(at + 16);
  if (!timescale || !duration) return null;
  return duration / timescale;
}
function durationInMoov(buf, start, end) {
  let p = start + 8;
  while (p + 8 <= end) {
    const size = buf.readUInt32BE(p);
    const type = buf.toString("latin1", p + 4, p + 8);
    if (type === "mvhd") return mvhdDuration(buf, p + 8);
    if (size < 8) break;
    p += size;
  }
  return null;
}
function durationInFile(buf) {
  let p = 0;
  while (p + 8 <= buf.length) {
    let size = buf.readUInt32BE(p);
    const type = buf.toString("latin1", p + 4, p + 8);
    if (size === 1 && p + 16 <= buf.length) size = Number(buf.readBigUInt64BE(p + 8));
    if (size === 0) size = buf.length - p;
    if (type === "moov") return durationInMoov(buf, p, Math.min(buf.length, p + size));
    if (size < 8) break;
    p += size;
  }
  return null;
}
async function remoteMp4Duration(url, f = fetch, timeoutMs = 15e3) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    let off = 0;
    for (let i = 0; i < 24; i++) {
      const head = await range(f, url, off, 16, ctrl.signal);
      if (head.full) return durationInFile(head.buf);
      if (head.buf.length < 8) return null;
      let size = head.buf.readUInt32BE(0);
      const type = head.buf.toString("latin1", 4, 8);
      if (size === 1 && head.buf.length >= 16) size = Number(head.buf.readBigUInt64BE(8));
      if (size < 8) return null;
      if (type === "moov") {
        if (size > MAX_MOOV) return null;
        const moov = await range(f, url, off, size, ctrl.signal);
        return moov.full ? durationInFile(moov.buf) : durationInMoov(moov.buf, 0, moov.buf.length);
      }
      off += size;
    }
    return null;
  } finally {
    clearTimeout(timer);
  }
}
const IG_ANALYTICS_REELS = 50;
const YT_ANALYTICS_VIDEOS = 50;
const REEL_METRICS = ["views", "reach", "ig_reels_avg_watch_time", "ig_reels_video_view_total_time", "reels_skip_rate", "likes", "comments", "shares", "saved"];
const OPTIONAL_REEL_METRICS = ["reels_skip_rate", "ig_reels_video_view_total_time", "views"];
function captionTitle(caption) {
  const line = (caption ?? "").split("\n").find((l) => l.trim()) ?? "";
  return line.trim().slice(0, 120) || "Untitled reel";
}
async function pool(items, limit, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    })
  );
}
const msToSec = (v) => v == null ? null : Math.round(v / 100) / 10;
function percent(v) {
  if (v == null) return null;
  return v <= 1 && v > 0 ? v * 100 : v;
}
function isMetricError(err) {
  return err instanceof ApiError && !err.opts.authError && (err.opts.code === 100 || err.opts.status === 400);
}
async function instagramAnalytics(client, creds, posts, knownDurations = /* @__PURE__ */ new Map(), probeDuration = remoteMp4Duration) {
  const reels = [];
  let after;
  for (let page = 0; page < 6 && reels.length < IG_ANALYTICS_REELS; page++) {
    const res = await client.mediaPage(creds, { after, insights: false });
    reels.push(...res.items.filter((m) => m.productType === "REELS" || m.mediaType === "VIDEO" && m.productType !== "STORY"));
    after = res.after;
    if (!after) break;
  }
  const byMedia = new Map(posts.filter((p) => p.instagram.mediaId).map((p) => [p.instagram.mediaId, p]));
  let metrics = [...REEL_METRICS];
  const unavailable = /* @__PURE__ */ new Set();
  const fetchOne = async (id) => {
    for (; ; ) {
      try {
        return await client.mediaInsights(creds, id, metrics);
      } catch (err) {
        const drop = OPTIONAL_REEL_METRICS.find((m) => metrics.includes(m));
        if (!isMetricError(err) || !drop) throw err;
        metrics = metrics.filter((m) => m !== drop);
        unavailable.add(drop);
      }
    }
  };
  const values = /* @__PURE__ */ new Map();
  const list = reels.slice(0, IG_ANALYTICS_REELS);
  if (list.length) values.set(list[0].id, await fetchOne(list[0].id));
  await pool(list.slice(1), 4, async (m) => {
    try {
      values.set(m.id, await client.mediaInsights(creds, m.id, metrics));
    } catch (err) {
      if (err instanceof ApiError && err.opts.authError) throw err;
    }
  });
  const durations = /* @__PURE__ */ new Map();
  for (const m of list) {
    const d = byMedia.get(m.id)?.video.media.durationSec ?? knownDurations.get(m.id);
    if (d) durations.set(m.id, d);
  }
  await pool(
    list.filter((m) => !durations.has(m.id) && m.mediaUrl),
    4,
    async (m) => {
      try {
        const d = await probeDuration(m.mediaUrl);
        if (d) durations.set(m.id, Math.round(d * 10) / 10);
      } catch {
      }
    }
  );
  const out = list.map((m) => {
    const v = values.get(m.id) ?? {};
    const post = byMedia.get(m.id);
    return {
      id: m.id,
      title: captionTitle(m.caption),
      url: m.permalink,
      thumbnailUrl: m.thumbnailUrl,
      publishedAt: m.timestamp,
      views: v.views ?? null,
      reach: v.reach ?? null,
      avgWatchSec: msToSec(v.ig_reels_avg_watch_time),
      totalWatchSec: msToSec(v.ig_reels_video_view_total_time),
      skipRate: percent(v.reels_skip_rate),
      likes: v.likes ?? m.likes ?? null,
      comments: v.comments ?? m.comments ?? null,
      shares: v.shares ?? null,
      saves: v.saved ?? null,
      durationSec: durations.get(m.id),
      viaCadence: post ? true : void 0
    };
  });
  return { reels: out, unavailable: [...unavailable] };
}
function ymd(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const num = (v) => v == null || v === "" ? null : Number(v);
const VIDEO_METRICS = ["views", "engagedViews", "estimatedMinutesWatched", "averageViewDuration", "averageViewPercentage", "likes", "comments", "shares", "subscribersGained"];
async function youtubeAnalytics(client, tokens, posts, now = /* @__PURE__ */ new Date()) {
  const ch = await client.channelStats(tokens);
  const ids = ch.uploadsPlaylist ? await client.uploadIds(tokens, ch.uploadsPlaylist, YT_ANALYTICS_VIDEOS) : [];
  const info = await client.videoStats(tokens, ids);
  const ours = new Set(posts.map((p) => p.youtube.videoId).filter(Boolean));
  const endDate = ymd(now);
  const earliest = info.reduce((min, v) => v.publishedAt && v.publishedAt < min ? v.publishedAt : min, endDate);
  const startDate = earliest.slice(0, 10);
  let rows = [];
  if (ids.length) {
    let metrics = [...VIDEO_METRICS];
    const query = () => client.analyticsReport(tokens, {
      startDate,
      endDate,
      dimensions: "video",
      filters: `video==${ids.join(",")}`,
      metrics: metrics.join(","),
      sort: "-views",
      maxResults: String(YT_ANALYTICS_VIDEOS)
    });
    try {
      rows = await query();
    } catch (err) {
      if (!(err instanceof ApiError) || err.opts.status !== 400) throw err;
      metrics = metrics.filter((m) => m !== "engagedViews");
      rows = await query();
    }
  }
  const byId = new Map(rows.map((r) => [String(r.video), r]));
  const videos = info.map((v) => {
    const r = byId.get(v.id) ?? {};
    return {
      id: v.id,
      title: v.title || "Untitled video",
      url: `https://www.youtube.com/shorts/${v.id}`,
      thumbnailUrl: v.thumbnailUrl,
      publishedAt: v.publishedAt,
      durationSec: v.durationSec,
      views: num(r.views) ?? v.views,
      engagedViews: num(r.engagedViews),
      avgViewSec: num(r.averageViewDuration),
      avgViewPct: num(r.averageViewPercentage),
      watchMinutes: num(r.estimatedMinutesWatched),
      likes: num(r.likes) ?? v.likes ?? null,
      comments: num(r.comments) ?? v.comments ?? null,
      shares: num(r.shares),
      subscribersGained: num(r.subscribersGained),
      viaCadence: ours.has(v.id) || void 0
    };
  });
  const from = new Date(now.getTime() - 28 * 864e5);
  const trafficRows = await client.analyticsReport(tokens, {
    startDate: ymd(from),
    endDate,
    dimensions: "insightTrafficSourceType",
    metrics: "views",
    sort: "-views"
  });
  const traffic = trafficRows.map((r) => ({ source: String(r.insightTrafficSourceType), views: Number(r.views ?? 0) })).filter((t) => t.views > 0);
  return { videos, traffic };
}
async function youtubeRetention(client, tokens, videoId, publishedAt, now = /* @__PURE__ */ new Date()) {
  if (!/^[\w-]{6,20}$/.test(videoId)) throw new ApiError("Unknown video.", { retriable: false });
  const rows = await client.analyticsReport(tokens, {
    startDate: (publishedAt ?? "2010-01-01").slice(0, 10),
    endDate: ymd(now),
    dimensions: "elapsedVideoTimeRatio",
    metrics: "audienceWatchRatio,relativeRetentionPerformance",
    filters: `video==${videoId}`
  });
  return rows.map((r) => ({ at: Number(r.elapsedVideoTimeRatio), watch: Number(r.audienceWatchRatio ?? 0), relative: num(r.relativeRetentionPerformance) })).sort((a, b) => a.at - b.at);
}
const IN_FLIGHT = ["uploading", "processing", "publishing"];
function activeTargets(post) {
  return [post.instagram, post.youtube].filter((t) => t.enabled);
}
const PENDING = ["draft", "scheduled", "missed", "uploading", "processing", "ready", "publishing", "scheduled_remote"];
function isUpcoming(post) {
  return activeTargets(post).some((t) => PENDING.includes(t.state));
}
function isEditable(state) {
  return state === "draft" || state === "scheduled" || state === "missed" || state === "failed" || state === "ready" || state === "canceled";
}
class PostError extends Error {
}
function newTarget() {
  return { enabled: false, state: "draft", attempts: 0, log: [] };
}
function savePost(store2, input, now = Date.now()) {
  if (!input.instagram.enabled && !input.youtube.enabled) throw new PostError("Turn on Instagram, YouTube, or both.");
  input = {
    ...input,
    instagram: { ...input.instagram, accountId: input.instagram.accountId || store2.accounts.instagram[0]?.id },
    youtube: { ...input.youtube, accountId: input.youtube.accountId || store2.accounts.youtube[0]?.id }
  };
  const commentTexts = cleanComments(input.youtube.comments);
  {
    const { comments: _drop, ...yt } = input.youtube;
    input = { ...input, youtube: yt };
  }
  if (input.schedule && input.scheduledAt && Number.isNaN(Date.parse(input.scheduledAt))) throw new PostError("The date and time are not valid.");
  const prior = input.id ? store2.getPost(input.id) : void 0;
  const alreadyOut = !!prior && prior.scheduledAt === input.scheduledAt && [prior.instagram, prior.youtube].filter((t) => t.enabled).every((t) => !isEditable(t.state));
  if (input.schedule && input.scheduledAt && !alreadyOut && Date.parse(input.scheduledAt) < now - 6e4) {
    throw new PostError('That time is in the past. Pick a future time or choose "Post now".');
  }
  if (input.schedule) {
    if (input.instagram.enabled) {
      const v = validateInstagram(input.video.media, input.instagram.caption);
      if (!v.canPost) throw new PostError(`Instagram: ${firstError(v.checks)}`);
      if (!store2.accounts.instagram.length) throw new PostError("Connect Instagram in Accounts before scheduling a reel.");
      if (!store2.igAccount(input.instagram.accountId)) throw new PostError("That Instagram account is no longer connected. Pick another account.");
    }
    if (input.youtube.enabled) {
      const v = validateYouTube(input.video.media, input.youtube.title, input.youtube.description, input.youtube.tags);
      if (!v.canPost) throw new PostError(`YouTube: ${firstError(v.checks)}`);
      if (!store2.accounts.youtube.length) throw new PostError("Connect YouTube in Accounts before scheduling a Short.");
      if (!store2.ytAccount(input.youtube.accountId)) throw new PostError("That YouTube channel is no longer connected. Pick another channel.");
    }
  }
  const existing = input.id ? store2.getPost(input.id) : void 0;
  const nowIso = new Date(now).toISOString();
  const post = existing ? structuredClone(existing) : {
    id: node_crypto.randomUUID(),
    createdAt: nowIso,
    updatedAt: nowIso,
    scheduledAt: null,
    video: input.video,
    instagram: { ...newTarget(), caption: "", shareToFeed: true, coverOffsetMs: null },
    youtube: {
      ...newTarget(),
      title: "",
      description: "",
      tags: [],
      privacy: "public",
      madeForKids: false,
      categoryId: "22",
      mode: "native"
    }
  };
  const timeChanged = (post.scheduledAt ?? null) !== (input.scheduledAt ?? null);
  post.video = { ...post.video, ...input.video };
  post.scheduledAt = input.scheduledAt;
  {
    const t = post.instagram;
    const textChanged = t.caption !== input.instagram.caption || t.shareToFeed !== input.instagram.shareToFeed || t.coverOffsetMs !== input.instagram.coverOffsetMs || (t.accountId ?? void 0) !== (input.instagram.accountId ?? void 0);
    if (t.enabled && !isEditable(t.state)) {
      if (textChanged || timeChanged || !input.instagram.enabled) {
        throw new PostError(`The Instagram post is ${t.state === "published" ? "already published" : "uploading right now"} and can't be changed.`);
      }
    } else {
      const keepContainer = t.state === "ready" && !textChanged && input.schedule && input.instagram.enabled;
      Object.assign(t, input.instagram);
      if (!keepContainer) {
        resetTarget(t, input.instagram.enabled && input.schedule ? "scheduled" : "draft");
        t.containerId = void 0;
        t.containerCreatedAt = void 0;
      }
    }
  }
  {
    const thumb = input.youtube.thumbnailPath;
    if (thumb && !isInside(store2.libraryDir, thumb)) throw new PostError("Choose the thumbnail again.");
    const t = post.youtube;
    if (input.youtube.enabled || t.enabled) {
      if (t.enabled && !isEditable(t.state)) {
        const changed = t.title !== input.youtube.title || t.description !== input.youtube.description || t.tags.join("\0") !== input.youtube.tags.join("\0") || t.privacy !== input.youtube.privacy || t.madeForKids !== input.youtube.madeForKids || t.categoryId !== input.youtube.categoryId || t.mode !== input.youtube.mode || (t.accountId ?? void 0) !== (input.youtube.accountId ?? void 0) || (t.thumbnailPath ?? void 0) !== (input.youtube.thumbnailPath ?? void 0) || !input.youtube.enabled || timeChanged;
        if (changed) {
          throw new PostError(
            t.state === "scheduled_remote" || t.state === "published" ? "This Short is already on YouTube. Edit it in YouTube Studio instead." : "The Short is uploading right now and can't be changed."
          );
        }
      } else {
        Object.assign(t, input.youtube);
        resetTarget(t, input.youtube.enabled && input.schedule ? "scheduled" : "draft");
        t.uploadUrl = void 0;
      }
    }
    t.comments = mergeComments(t.comments, input.youtube.enabled ? commentTexts : []);
    if (!t.comments.length) delete t.comments;
  }
  store2.upsertPost(post);
  return post;
}
const MAX_COMMENTS = 10;
const COMMENT_MAX_CHARS = 1e4;
function cleanComments(texts) {
  const out = (texts ?? []).map((t) => t.trim()).filter(Boolean);
  if (out.length > MAX_COMMENTS) throw new PostError(`You can add up to ${MAX_COMMENTS} comments.`);
  if (out.some((t) => t.length > COMMENT_MAX_CHARS)) throw new PostError(`A comment can be at most ${COMMENT_MAX_CHARS.toLocaleString("en-US")} characters.`);
  return out;
}
function mergeComments(existing, texts) {
  const posted = (existing ?? []).filter((c) => c.state === "posted");
  const left = [...posted];
  const fresh = [];
  for (const text of texts) {
    const i = left.findIndex((c) => c.text === text);
    if (i >= 0) {
      left.splice(i, 1);
      continue;
    }
    fresh.push({ text, state: "pending" });
  }
  return [...posted, ...fresh];
}
function resetTarget(t, state) {
  t.state = state;
  t.attempts = 0;
  t.error = void 0;
  t.nextAttemptAt = void 0;
  t.progress = void 0;
  if (state === "scheduled") addLog(t, "Scheduled.");
}
function firstError(checks) {
  const c = checks.find((x) => x.severity === "error");
  return c ? `${c.label}: ${c.detail ?? ""}` : "Not valid.";
}
function applyAction(store2, id, action, platform, now = Date.now()) {
  const post = store2.getPost(id);
  if (!post) throw new PostError("That post no longer exists.");
  const platforms = platform ? [platform] : ["instagram", "youtube"];
  const updated = store2.updatePost(id, (p) => {
    for (const pl of platforms) {
      const t = pl === "instagram" ? p.instagram : p.youtube;
      if (!t.enabled) continue;
      switch (action) {
        case "postNow":
          if (["draft", "scheduled", "missed", "failed", "canceled"].includes(t.state)) {
            if (pl === "instagram") p.instagram.containerId = void 0;
            resetTarget(t, "scheduled");
            addLog(t, "Posting now.");
          } else if (t.state === "ready") {
            t.nextAttemptAt = void 0;
          }
          break;
        case "retry":
          if (t.state === "failed") {
            if (pl === "instagram") p.instagram.containerId = void 0;
            resetTarget(t, "scheduled");
          } else if (t.nextAttemptAt) t.nextAttemptAt = void 0;
          break;
        case "cancel":
          if (IN_FLIGHT.includes(t.state)) throw new PostError("It is uploading right now. Wait a moment, then cancel.");
          if (t.state === "scheduled_remote" || t.state === "published") break;
          t.state = "canceled";
          t.nextAttemptAt = void 0;
          addLog(t, "Canceled.");
          break;
        case "unschedule":
          if (isEditable(t.state)) resetTarget(t, "draft");
          break;
      }
    }
    if (action === "postNow") {
      if (!p.scheduledAt || Date.parse(p.scheduledAt) > now) p.scheduledAt = new Date(now).toISOString();
    }
  });
  return updated;
}
function reschedule(store2, id, iso, now = Date.now()) {
  const post = store2.getPost(id);
  if (!post) throw new PostError("That post no longer exists.");
  if (Number.isNaN(Date.parse(iso))) throw new PostError("Invalid time.");
  if (Date.parse(iso) < now - 6e4) throw new PostError("That time is in the past.");
  for (const t of [post.instagram, post.youtube]) {
    if (t.enabled && !isEditable(t.state) && t.state !== "published") {
      throw new PostError(t.state === "scheduled_remote" ? "The Short is already scheduled on YouTube. Change its time in YouTube Studio." : "It is uploading right now.");
    }
  }
  return store2.updatePost(id, (p) => {
    p.scheduledAt = new Date(iso).toISOString();
    for (const t of [p.instagram, p.youtube]) {
      if (t.enabled && (t.state === "missed" || t.state === "failed" || t.state === "canceled")) resetTarget(t, "scheduled");
    }
  });
}
async function deletePost(store2, id) {
  const post = store2.getPost(id);
  if (!post) return;
  for (const t of [post.instagram, post.youtube]) {
    if (t.enabled && IN_FLIGHT.includes(t.state)) throw new PostError("It is uploading right now. Wait for it to finish, then delete.");
  }
  store2.deletePost(id);
  await promises.unlink(post.video.libraryPath).catch(() => void 0);
  if (post.video.thumbnailPath) await promises.unlink(post.video.thumbnailPath).catch(() => void 0);
}
const isDev = !!process.env.ELECTRON_RENDERER_URL;
electron.protocol.registerSchemesAsPrivileged([
  { scheme: "cadence-media", privileges: { standard: true, secure: true, stream: true, supportFetchAPI: true, corsEnabled: true, bypassCSP: false } }
]);
if (!electron.app.requestSingleInstanceLock()) {
  electron.app.quit();
  process.exit(0);
}
let store;
let folderLib;
let insightsRun = null;
let analyticsRun = null;
const retentionCache = /* @__PURE__ */ new Map();
let scheduler;
let mainWindow = null;
let tray = null;
let quitting = false;
let blockerId = null;
const youtube = new YouTubeClient();
let pendingIgChoices = [];
let pendingIgApp = null;
const keychainCipher = {
  encrypt: (s) => electron.safeStorage.isEncryptionAvailable() ? electron.safeStorage.encryptString(s) : Buffer.from(`plain:${s}`),
  decrypt: (b) => {
    const str = b.toString("utf8", 0, 6);
    if (str === "plain:") return b.toString("utf8").slice(6);
    return electron.safeStorage.decryptString(b);
  }
};
function instagram() {
  return new InstagramClient(store.settings.graphApiVersion || "v24.0");
}
function snapshot() {
  return { posts: store.posts, settings: store.settings, accounts: store.accounts, insights: store.insights, analytics: store.analytics, version: electron.app.getVersion() };
}
function friendly(err) {
  if (err instanceof ApiError || err instanceof PostError) return err.message;
  return err?.message ?? String(err);
}
function handle(channel, fn) {
  electron.ipcMain.handle(channel, async (_e, ...args) => {
    try {
      return { ok: true, value: await fn(...args) };
    } catch (err) {
      console.error(channel, err);
      return { ok: false, error: friendly(err) };
    }
  });
}
function needsAppRunning(p) {
  const ig = p.instagram.enabled && ["scheduled", "uploading", "processing", "ready", "publishing"].includes(p.instagram.state);
  const yt = p.youtube.enabled && ["scheduled", "uploading"].includes(p.youtube.state);
  return ig || yt;
}
function createWindow(show = true) {
  mainWindow = new electron.BrowserWindow({
    width: 1360,
    height: 880,
    minWidth: 1100,
    minHeight: 720,
    show: false,
    title: "Cadence",
    titleBarStyle: "hiddenInset",
    trafficLightPosition: { x: 20, y: 20 },
    ...process.platform === "darwin" ? { vibrancy: "sidebar", visualEffectState: "followWindow", backgroundColor: "#00000000" } : { backgroundColor: "#0b0b0f" },
    webPreferences: {
      preload: node_path.join(__dirname, "../preload/index.js"),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: true
    }
  });
  mainWindow.once("ready-to-show", () => {
    if (show) mainWindow?.show();
  });
  mainWindow.on("close", (e) => {
    if (!quitting) {
      e.preventDefault();
      mainWindow?.hide();
      maybeExplainBackground();
    }
  });
  mainWindow.on("closed", () => mainWindow = null);
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//.test(url)) void electron.shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith(process.env.ELECTRON_RENDERER_URL ?? "file://")) e.preventDefault();
  });
  if (isDev) void mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  else void mainWindow.loadFile(node_path.join(__dirname, "../renderer/index.html"));
}
function showWindow(route) {
  if (!mainWindow) createWindow(true);
  else {
    mainWindow.show();
    mainWindow.focus();
  }
  if (route) mainWindow?.webContents.send("navigate", route);
}
let explained = false;
function maybeExplainBackground() {
  if (explained || store.settings.notifications === false) return;
  explained = true;
  if (store.posts.some(needsAppRunning) && electron.Notification.isSupported()) {
    new electron.Notification({ title: "Cadence is still running", body: "It stays in the menu bar so your posts go out on time." }).show();
  }
}
function trayIcon() {
  const img = electron.nativeImage.createFromPath(node_path.join(__dirname, "../../resources/trayTemplate.png"));
  img.setTemplateImage(true);
  return img;
}
function nextPostLabel() {
  const now = Date.now();
  const next = store.posts.filter((p) => isUpcoming(p) && p.scheduledAt && Date.parse(p.scheduledAt) > now).sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))[0];
  if (!next) return "Nothing scheduled";
  const d = new Date(next.scheduledAt);
  return `Next: ${d.toLocaleString(void 0, { weekday: "short", hour: "numeric", minute: "2-digit" })} · ${next.video.fileName}`;
}
function updateTray() {
  if (!tray) return;
  const busy = scheduler?.isBusy();
  const template = [
    { label: busy ? "Uploading…" : nextPostLabel(), enabled: false },
    { type: "separator" },
    { label: "Open Cadence", click: () => showWindow() },
    { label: "New Post…", click: () => showWindow("compose") },
    { label: "Queue", click: () => showWindow("queue") },
    { type: "separator" },
    {
      label: "Pause Scheduling",
      type: "checkbox",
      checked: store.settings.paused,
      click: (item) => {
        store.setSettings({ paused: item.checked });
        broadcast();
      }
    },
    { type: "separator" },
    { label: "Quit Cadence", click: () => electron.app.quit() }
  ];
  tray.setContextMenu(electron.Menu.buildFromTemplate(template));
  tray.setToolTip(`Cadence — ${nextPostLabel()}`);
}
function buildMenu() {
  const template = [
    {
      label: electron.app.name,
      submenu: [
        { role: "about" },
        { type: "separator" },
        { label: "Settings…", accelerator: "Cmd+,", click: () => showWindow("settings") },
        { type: "separator" },
        { role: "hide" },
        { role: "hideOthers" },
        { role: "unhide" },
        { type: "separator" },
        { role: "quit" }
      ]
    },
    {
      label: "File",
      submenu: [
        { label: "New Post…", accelerator: "Cmd+N", click: () => showWindow("compose") },
        { label: "Import Videos…", accelerator: "Cmd+O", click: () => showWindow("import") },
        { type: "separator" },
        { role: "close" }
      ]
    },
    { role: "editMenu" },
    {
      label: "View",
      submenu: [
        { label: "Compose", accelerator: "Cmd+1", click: () => showWindow("compose") },
        { label: "Today", accelerator: "Cmd+0", click: () => showWindow("today") },
        { label: "Library", accelerator: "Cmd+2", click: () => showWindow("library") },
        { label: "Queue", accelerator: "Cmd+3", click: () => showWindow("queue") },
        { label: "Calendar", accelerator: "Cmd+4", click: () => showWindow("calendar") },
        { label: "History", accelerator: "Cmd+5", click: () => showWindow("history") },
        { label: "Views", accelerator: "Cmd+6", click: () => showWindow("views") },
        { label: "Analytics", accelerator: "Cmd+7", click: () => showWindow("analytics") },
        { label: "Accounts", accelerator: "Cmd+8", click: () => showWindow("accounts") },
        { type: "separator" },
        ...isDev ? [{ role: "reload" }, { role: "toggleDevTools" }] : [],
        { role: "togglefullscreen" }
      ]
    },
    { role: "windowMenu" }
  ];
  electron.Menu.setApplicationMenu(electron.Menu.buildFromTemplate(template));
}
let broadcastTimer = null;
function broadcast() {
  if (broadcastTimer) return;
  broadcastTimer = setTimeout(() => {
    broadcastTimer = null;
    mainWindow?.webContents.send("state", snapshot());
    updateTray();
  }, 50);
}
function applyAppearance(s) {
  electron.nativeTheme.themeSource = ["prism", "midnight", "neon", "gold", "glacier", "matrix", "darkroom", "newyork", "glass", "onair"].includes(s.appearance) ? "dark" : s.appearance;
}
function applyLoginItem(s) {
  if (process.platform !== "darwin" || isDev) return;
  try {
    electron.app.setLoginItemSettings({ openAtLogin: s.launchAtLogin });
  } catch (err) {
    console.error("login item", err);
  }
}
function updatePowerBlocker() {
  const want = store.settings.keepAwake && !store.settings.paused && scheduler.needsAwake();
  if (want && blockerId === null) blockerId = electron.powerSaveBlocker.start("prevent-app-suspension");
  if (!want && blockerId !== null) {
    electron.powerSaveBlocker.stop(blockerId);
    blockerId = null;
  }
}
function notify(title, body, postId) {
  if (!store.settings.notifications || !electron.Notification.isSupported()) return;
  const n = new electron.Notification({ title, body });
  n.on("click", () => showWindow(postId ? `post:${postId}` : "queue"));
  n.show();
}
async function checkAccounts() {
  for (const acc of store.accounts.instagram) {
    const sec = store.igSecret(acc.id);
    if (!sec) {
      store.patchIgAccount(acc.id, { problem: "Cadence lost the sign-in for this account. Remove it and connect it again." });
      continue;
    }
    try {
      const prof = await instagram().getProfile({ igUserId: acc.id, accessToken: sec.accessToken });
      const problem = sec.userToken ? void 0 : "Cadence now uploads reels with a different token. Remove this account, then connect it again with a fresh token from Graph API Explorer.";
      store.patchIgAccount(acc.id, { username: prof.username || acc.username, profilePictureUrl: prof.profilePictureUrl ?? acc.profilePictureUrl, problem });
    } catch (err) {
      if (err instanceof ApiError && err.opts.authError) store.patchIgAccount(acc.id, { problem: err.message });
    }
  }
  for (const acc of store.accounts.youtube) {
    const tokens = ytTokensFor(store, acc.id);
    if (!tokens) {
      store.patchYtAccount(acc.id, { problem: "Cadence lost the sign-in for this channel. Click Reconnect." });
      continue;
    }
    try {
      await youtube.accessToken(tokens);
      saveYtTokens(store, acc.id, tokens);
      store.patchYtAccount(acc.id, { problem: void 0 });
    } catch (err) {
      if (err instanceof ApiError && err.opts.authError) store.patchYtAccount(acc.id, { problem: err.message });
    }
  }
}
async function perAccount(ig, yt) {
  const jobs = [];
  const settle = (p) => p.then((value) => ({ status: "fulfilled", value }), (reason) => ({ status: "rejected", reason }));
  for (const a of store.accounts.instagram) {
    const sec = store.igSecret(a.id);
    const job = sec ? ig({ igUserId: a.id, accessToken: sec.accessToken, userToken: sec.userToken }) : Promise.reject(new PostError("Not connected."));
    jobs.push(settle(job).then((result) => ({ key: accountKey("instagram", a.id), platform: "instagram", id: a.id, result })));
  }
  for (const a of store.accounts.youtube) {
    const tokens = ytTokensFor(store, a.id);
    const job = tokens ? yt(tokens).finally(() => saveYtTokens(store, a.id, tokens)) : Promise.reject(new PostError("Not connected. Click Reconnect in Accounts."));
    jobs.push(settle(job).then((result) => ({ key: accountKey("youtube", a.id), platform: "youtube", id: a.id, result })));
  }
  return Promise.all(jobs);
}
function liveKeys() {
  return /* @__PURE__ */ new Set([...store.accounts.instagram.map((a) => accountKey("instagram", a.id)), ...store.accounts.youtube.map((a) => accountKey("youtube", a.id))]);
}
function refreshInsights() {
  if (insightsRun) return insightsRun;
  insightsRun = (async () => {
    store.setInsights({ refreshing: true });
    const results = await perAccount(
      (creds) => instagramInsights(instagram(), creds, store.posts),
      (tokens) => youtubeInsights(youtube, tokens, store.posts)
    );
    const cur = store.insights;
    const live = liveKeys();
    const accounts = {};
    const errors = {};
    const today = {};
    for (const [k, v] of Object.entries(cur.accounts)) if (live.has(k)) accounts[k] = v;
    for (const r of results) {
      if (!live.has(r.key)) continue;
      if (r.result.status === "fulfilled") {
        accounts[r.key] = { ...r.result.value, platform: r.platform, accountId: r.id };
        if (r.result.value.totalViews != null) today[r.key] = r.result.value.totalViews;
      } else {
        errors[r.key] = friendly(r.result.reason);
      }
    }
    store.setInsights({ accounts, errors, history: recordHistory(cur.history, today), refreshing: false });
  })().finally(() => {
    insightsRun = null;
  });
  return insightsRun;
}
function refreshAnalytics() {
  if (analyticsRun) return analyticsRun;
  analyticsRun = (async () => {
    store.setAnalytics({ refreshing: true });
    const results = await perAccount(
      (creds) => instagramAnalytics(
        instagram(),
        creds,
        store.posts,
        new Map((store.analytics.instagram[creds.igUserId]?.reels ?? []).filter((r) => r.durationSec).map((r) => [r.id, r.durationSec]))
      ),
      (tokens) => youtubeAnalytics(youtube, tokens, store.posts)
    );
    const cur = store.analytics;
    const fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
    const igIds = new Set(store.accounts.instagram.map((a) => a.id));
    const ytIds = new Set(store.accounts.youtube.map((a) => a.id));
    const ig = Object.fromEntries(Object.entries(cur.instagram).filter(([id]) => igIds.has(id)));
    const yt = Object.fromEntries(Object.entries(cur.youtube).filter(([id]) => ytIds.has(id)));
    const errors = {};
    for (const r of results) {
      if (r.result.status === "rejected") {
        errors[r.key] = friendly(r.result.reason);
        continue;
      }
      if (r.platform === "instagram" && igIds.has(r.id)) ig[r.id] = { fetchedAt, ...r.result.value };
      if (r.platform === "youtube" && ytIds.has(r.id)) yt[r.id] = { fetchedAt, ...r.result.value };
    }
    store.setAnalytics({ instagram: ig, youtube: yt, errors, refreshing: false });
  })().finally(() => {
    analyticsRun = null;
  });
  return analyticsRun;
}
function forgetAccountData(platform, id) {
  const key2 = accountKey(platform, id);
  const ins = store.insights;
  const accounts = { ...ins.accounts };
  const errors = { ...ins.errors };
  delete accounts[key2];
  delete errors[key2];
  store.setInsights({ accounts, errors });
  const an = store.analytics;
  const igA = { ...an.instagram };
  const ytA = { ...an.youtube };
  const aErr = { ...an.errors };
  if (platform === "instagram") delete igA[id];
  else delete ytA[id];
  delete aErr[key2];
  store.setAnalytics({ instagram: igA, youtube: ytA, errors: aErr });
}
function registerIpc() {
  handle("state:get", () => snapshot());
  handle("youtube:pickThumbnail", async () => {
    const res = await electron.dialog.showOpenDialog(mainWindow, {
      title: "Choose a YouTube thumbnail",
      buttonLabel: "Use as Thumbnail",
      properties: ["openFile"],
      filters: [{ name: "Images", extensions: THUMB_EXTENSIONS }]
    });
    if (res.canceled || !res.filePaths[0]) return null;
    return prepareThumbnail(store.libraryDir, res.filePaths[0]).catch((e) => {
      throw new PostError(e.message);
    });
  });
  handle(
    "youtube:thumbnailFromPath",
    async (path2) => prepareThumbnail(store.libraryDir, String(path2)).catch((e) => {
      throw new PostError(e.message);
    })
  );
  handle("videos:pick", async () => {
    const res = await electron.dialog.showOpenDialog(mainWindow, {
      title: "Choose videos",
      properties: ["openFile", "multiSelections"],
      filters: [{ name: "Videos", extensions: ["mp4", "mov", "m4v"] }]
    });
    if (res.canceled) return [];
    return Promise.all(res.filePaths.map((p) => importVideo(store.libraryDir, p)));
  });
  handle("videos:import", async (paths) => {
    if (!Array.isArray(paths)) return [];
    return Promise.all(paths.slice(0, 100).map((p) => importVideo(store.libraryDir, String(p))));
  });
  handle("videos:thumbnail", async (videoPath, dataUrl) => saveThumbnail(store.libraryDir, videoPath, dataUrl));
  handle("posts:save", async (input) => {
    const p = savePost(store, input);
    scheduler.kick();
    return p;
  });
  handle("posts:saveMany", async (inputs) => {
    const out = [];
    for (const input of inputs) out.push(savePost(store, input));
    scheduler.kick();
    return out;
  });
  handle("posts:delete", async (id) => deletePost(store, id));
  handle("posts:action", async (id, action, platform) => {
    const p = applyAction(store, id, action, platform);
    scheduler.kick();
    return p;
  });
  handle("posts:reschedule", async (id, iso) => {
    const p = reschedule(store, id, iso);
    scheduler.kick();
    return p;
  });
  handle("settings:update", async (patch) => {
    const s = store.setSettings(patch);
    if ("appearance" in patch) applyAppearance(s);
    if ("launchAtLogin" in patch) applyLoginItem(s);
    if ("paused" in patch && !s.paused) scheduler.kick();
    return s;
  });
  handle("instagram:connect", async (args) => {
    const appId = (args.appId ?? "").trim() || store.accounts.instagramAppId || "";
    const appSecret = (args.appSecret ?? "").trim() || store.getSecrets().instagram?.appSecret || "";
    const token = args.token.trim();
    if (!/^\d{5,20}$/.test(appId)) throw new PostError("The App ID should be a long number. Find it at the top of your Meta app dashboard.");
    if (!/^[a-f0-9]{32}$/i.test(appSecret)) throw new PostError("The App Secret should be 32 letters and numbers. Find it in App settings → Basic.");
    if (token.length < 50) throw new PostError("That access token looks too short. Copy the whole token from Graph API Explorer.");
    const client = instagram();
    const longToken = await client.exchangeToken(appId, appSecret, token);
    const choices = await client.listInstagramAccounts(longToken);
    if (!choices.length) {
      const pages = client.lastPageNames;
      throw new PostError(
        pages.length ? `Your token can see the Facebook Page${pages.length > 1 ? "s" : ""} ${pages.map((n) => `"${n}"`).join(", ")}, but no Instagram professional account is linked to ${pages.length > 1 ? "them" : "it"}. In the Instagram app go to Edit profile → Page → Connect, pick this Page, then generate a new token. (Setup Guide, step 2.2)` : `Your token can't see any Facebook Page. Generate the token again and, in the Facebook window, tick your Page (or "Opt in to all current and future Pages"). Also check that pages_show_list is in the permission list.`
      );
    }
    pendingIgChoices = choices;
    pendingIgApp = { appId, appSecret, userToken: longToken };
    return choices.map(({ pageToken: _t, ...c }) => ({ ...c, connected: !!store.igAccount(c.igUserId) }));
  });
  handle("instagram:choose", async (ids) => {
    const wanted = new Set(Array.isArray(ids) ? ids : [ids]);
    const picked = pendingIgChoices.filter((x) => wanted.has(x.igUserId));
    if (!picked.length || !pendingIgApp) throw new PostError("Please start the connection again.");
    const app2 = pendingIgApp;
    const profiles = await Promise.all(picked.map((c) => instagram().getProfile({ igUserId: c.igUserId, accessToken: c.pageToken })));
    store.setSecrets({ instagram: { accounts: store.getSecrets().instagram?.accounts ?? {}, appSecret: app2.appSecret } });
    store.setAccounts({ instagramAppId: app2.appId });
    picked.forEach((c, i) => {
      store.setIgSecret(c.igUserId, { accessToken: c.pageToken, userToken: app2.userToken });
      store.upsertIgAccount({
        id: c.igUserId,
        username: profiles[i].username || c.username,
        pageName: c.pageName,
        profilePictureUrl: profiles[i].profilePictureUrl ?? c.profilePictureUrl,
        connectedAt: store.igAccount(c.igUserId)?.connectedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
        problem: void 0
      });
    });
    pendingIgChoices = [];
    pendingIgApp = null;
    scheduler.kick();
    void refreshInsights().catch(() => {
    });
    return store.accounts.instagram;
  });
  handle("instagram:disconnect", async (id) => {
    store.setIgSecret(String(id), void 0);
    store.setAccounts({ instagram: store.accounts.instagram.filter((a) => a.id !== id) });
    forgetAccountData("instagram", String(id));
  });
  handle("instagram:limit", async (id) => {
    const acc = store.igAccount(id ?? store.accounts.instagram[0]?.id);
    const sec = store.igSecret(acc?.id);
    if (!acc || !sec) return null;
    return instagram().publishingLimit({ igUserId: acc.id, accessToken: sec.accessToken });
  });
  handle("youtube:connect", async (args) => {
    const savedId = store.accounts.youtubeClientId;
    const clientId = (args.clientId ?? "").trim() || savedId || "";
    const clientSecret = (args.clientSecret ?? "").trim() || store.getSecrets().youtube?.clientSecret || "";
    if (!clientId.endsWith(".apps.googleusercontent.com")) {
      throw new PostError('The Client ID should end with ".apps.googleusercontent.com". Copy it from Google Cloud → Credentials.');
    }
    if (clientSecret.length < 10) throw new PostError("Paste the Client secret from the same OAuth client.");
    const others = store.accounts.youtube;
    if (savedId && clientId !== savedId && others.length) {
      throw new PostError("Your other channels are signed in with a different Client ID. Use the same one, or remove those channels first.");
    }
    const tokens = await youtube.authorize(clientId, clientSecret, (url) => void electron.shell.openExternal(url));
    const ch = await youtube.channel(tokens);
    store.setSecrets({ youtube: { accounts: store.getSecrets().youtube?.accounts ?? {}, clientSecret } });
    store.setAccounts({ youtubeClientId: clientId, youtubeHasSecret: true });
    store.setYtSecret(ch.id, { refreshToken: tokens.refreshToken, accessToken: tokens.accessToken, accessTokenExpiresAt: tokens.accessTokenExpiresAt });
    store.upsertYtAccount({
      id: ch.id,
      channelTitle: ch.title,
      thumbnailUrl: ch.thumbnailUrl,
      connectedAt: store.ytAccount(ch.id)?.connectedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
      problem: void 0,
      canComment: canComment(tokens.scope)
    });
    if (canComment(tokens.scope)) {
      for (const p of store.posts) {
        if (p.youtube.accountId !== ch.id || !p.youtube.comments?.some((c) => c.state === "failed")) continue;
        store.updatePost(p.id, (post) => {
          for (const c of post.youtube.comments ?? []) {
            if (c.state !== "failed") continue;
            c.state = "pending";
            c.attempts = 0;
            c.error = void 0;
            c.nextAttemptAt = void 0;
          }
        });
      }
    }
    mainWindow?.show();
    mainWindow?.focus();
    scheduler.kick();
    void refreshInsights().catch(() => {
    });
    return store.ytAccount(ch.id);
  });
  handle("youtube:disconnect", async (id) => {
    store.setYtSecret(String(id), void 0);
    store.setAccounts({ youtube: store.accounts.youtube.filter((a) => a.id !== id) });
    forgetAccountData("youtube", String(id));
    retentionCache.clear();
  });
  handle("folder:latest-mp4", async () => {
    const folder=store.settings.libraryFolder;
    if(!folder)return null;
    const {files}=await folderLib.scan(folder);
    return files.find(file=>node_path.extname(file.path).toLowerCase()===".mp4")??null;
  });
  handle("folder:list", async () => {
    folderLib.watch(store.settings.libraryFolder);
    return folderLib.list(store.settings.libraryFolder);
  });
  handle("folder:choose", async () => {
    const res = await electron.dialog.showOpenDialog(mainWindow, {
      title: "Choose your video folder",
      buttonLabel: "Use This Folder",
      defaultPath: store.settings.libraryFolder ?? electron.app.getPath("videos"),
      properties: ["openDirectory", "createDirectory"]
    });
    if (!res.canceled && res.filePaths[0]) store.setSettings({ libraryFolder: res.filePaths[0] });
    folderLib.watch(store.settings.libraryFolder);
    return folderLib.list(store.settings.libraryFolder);
  });
  handle("folder:thumb", async (path2, dataUrl) => folderLib.saveThumb(store.settings.libraryFolder, String(path2), String(dataUrl)));
  handle("insights:refresh", async () => {
    await refreshInsights();
    return store.insights;
  });
  handle("analytics:refresh", async () => {
    await refreshAnalytics();
    return store.analytics;
  });
  handle(
    "replay:find",
    (videoId, durationSec, title) => findReplayFile(store, folderLib, String(videoId), typeof durationSec === "number" ? durationSec : void 0, typeof title === "string" ? title : void 0)
  );
  handle("replay:pick", async (videoId, durationSec) => {
    const res = await electron.dialog.showOpenDialog(mainWindow, {
      title: "Choose the video file of this Short",
      defaultPath: store.settings.libraryFolder ?? electron.app.getPath("videos"),
      properties: ["openFile"],
      filters: [{ name: "Videos", extensions: ["mp4", "mov", "m4v"] }]
    });
    if (res.canceled || !res.filePaths[0]) return { found: false };
    const path2 = res.filePaths[0];
    let fileDuration;
    try {
      fileDuration = (await probeMp4(path2)).durationSec;
    } catch {
      throw new PostError("Cadence couldn't read that file as a video.");
    }
    store.setReplayFile(String(videoId), { path: path2, source: "picked" });
    const mismatch = typeof durationSec === "number" && fileDuration != null && Math.abs(fileDuration - durationSec) > 1.5;
    return { found: true, name: node_path.basename(path2), source: "picked", mismatch };
  });
  handle("replay:forget", (videoId) => {
    store.setReplayFile(String(videoId), null);
  });
  handle("analytics:retention", async (videoId, channelId) => {
    const hit = retentionCache.get(String(videoId));
    if (hit && Date.now() - hit.at < 30 * 6e4) return hit.points;
    const id = channelId ?? store.accounts.youtube.find((a) => store.analytics.youtube[a.id]?.videos.some((v2) => v2.id === videoId))?.id ?? store.accounts.youtube[0]?.id;
    const tokens = ytTokensFor(store, id);
    if (!tokens || !id) throw new PostError("Connect YouTube to see retention.");
    const v = store.analytics.youtube[id]?.videos.find((x) => x.id === videoId);
    const points = await youtubeRetention(youtube, tokens, String(videoId), v?.publishedAt);
    saveYtTokens(store, id, tokens);
    retentionCache.set(String(videoId), { at: Date.now(), points });
    return points;
  });
  handle("shell:open", async (url) => {
    if (typeof url === "string" && /^https:\/\//.test(url)) await electron.shell.openExternal(url);
  });
  handle("shell:reveal", async (path2) => {
    if (typeof path2 === "string") electron.shell.showItemInFolder(path2);
  });
  handle("shell:dataFolder", async () => {
    await electron.shell.openPath(store.dataDir);
  });
}
electron.app.on("second-instance", () => showWindow());
electron.app.whenReady().then(async () => {
  electron.app.setName("Cadence");
  if (process.platform === "darwin" && electron.app.dock) {
    const icon = electron.nativeImage.createFromPath(node_path.join(__dirname, "../../resources/icon.png"));
    if (!icon.isEmpty()) electron.app.dock.setIcon(icon);
  }
  try {
    store = new Store(node_path.join(electron.app.getPath("userData"), "data"), keychainCipher);
  } catch (error) {
    electron.dialog.showErrorBox("Cadence could not open your saved data",
      "Your saved connections have been left in place. Check that your login Keychain is unlocked, then reopen Cadence. If macOS asks Cadence for Keychain access, allow it to read your saved connections.");
    electron.app.exit(1);
    return;
  }
  applyAppearance(store.settings);
  applyLoginItem(store.settings);
  folderLib = new FolderLibrary(node_path.join(store.dataDir, "thumbs"), () => mainWindow?.webContents.send("folder:changed"));
  electron.protocol.handle("cadence-media", (req) => {
    const host = new URL(req.url).host;
    if (host === "folder" || host === "thumbs") return folderLib.serve(store.settings.libraryFolder, host, req);
    if (host === "replay") {
      const file = knownReplayFile(store, decodeURIComponent(new URL(req.url).pathname.slice(1)));
      return file ? serveFile(file.path, req) : Promise.resolve(new Response("Not found", { status: 404 }));
    }
    return serveLibraryFile(store.libraryDir, req);
  });
  const insightsTick = () => {
    const a = store.accounts;
    const last = Math.max(0, ...Object.values(store.insights.accounts).map((x) => Date.parse(x?.fetchedAt ?? "") || 0));
    if ((a.instagram.length || a.youtube.length) && Date.now() - last > 3 * 3600 * 1e3) void refreshInsights().catch(() => void 0);
  };
  setTimeout(insightsTick, 3e4);
  setInterval(insightsTick, 30 * 60 * 1e3);
  scheduler = new Scheduler({
    store,
    instagram,
    youtube,
    notify,
    onProgress: (postId, platform, progress) => mainWindow?.webContents.send("progress", { postId, platform, progress })
  });
  store.on("change", broadcast);
  registerIpc();
  buildMenu();
  tray = new electron.Tray(trayIcon());
  tray.on("click", () => tray?.popUpContextMenu());
  updateTray();
  const openedAtLogin = process.platform === "darwin" && electron.app.getLoginItemSettings().wasOpenedAtLogin;
  createWindow(!openedAtLogin);
  scheduler.start();
  setInterval(updatePowerBlocker, 3e4);
  setInterval(updateTray, 6e4);
  updatePowerBlocker();
  electron.powerMonitor.on("shutdown", () => {
    quitting = true;
  });
  electron.powerMonitor.on("resume", () => {
    scheduler.recoverMissed();
    scheduler.kick();
  });
  if (!process.env.CADENCE_SKIP_ACCOUNT_CHECK) void checkAccounts();
  void cleanLibrary(store.libraryDir, store.posts);
  electron.app.on("activate", () => showWindow());
});
electron.app.on("before-quit", (e) => {
  if (quitting) return;
  if (scheduler?.isBusy()) {
    const choice = electron.dialog.showMessageBoxSync({
      type: "warning",
      buttons: ["Keep Running", "Quit Anyway"],
      defaultId: 0,
      cancelId: 0,
      message: "An upload is in progress",
      detail: "If you quit now, Cadence will resume or restart the upload next time it opens."
    });
    if (choice === 0) {
      e.preventDefault();
      return;
    }
  } else if (store?.posts.some(needsAppRunning)) {
    const choice = electron.dialog.showMessageBoxSync({
      type: "question",
      buttons: ["Keep in Menu Bar", "Quit"],
      defaultId: 0,
      cancelId: 0,
      message: "You have scheduled posts",
      detail: "Cadence needs to be running to post them. Instagram reels only go out while Cadence is open. Quit anyway?"
    });
    if (choice === 0) {
      e.preventDefault();
      mainWindow?.hide();
      return;
    }
  }
  quitting = true;
  scheduler?.stop();
  e.preventDefault();
  void store.flush().finally(() => electron.app.exit(0));
});
electron.app.on("window-all-closed", () => {
});
