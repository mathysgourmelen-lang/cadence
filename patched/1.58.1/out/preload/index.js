"use strict";
const electron = require("electron");
async function call(channel, ...args) {
  const res = await electron.ipcRenderer.invoke(channel, ...args);
  if (!res.ok) throw new Error(res.error);
  return res.value;
}
function subscribe(channel, cb) {
  const listener = (_e, v) => cb(v);
  electron.ipcRenderer.on(channel, listener);
  return () => electron.ipcRenderer.removeListener(channel, listener);
}
const api = {
  getState: () => call("state:get"),
  onState: (cb) => subscribe("state", cb),
  onProgress: (cb) => subscribe("progress", cb),
  onNavigate: (cb) => subscribe("navigate", cb),
  pickVideos: () => call("videos:pick"),
  importFiles: (files) => call("videos:import", files.map((f) => electron.webUtils.getPathForFile(f)).filter(Boolean)),
  saveThumbnail: (videoPath, dataUrl) => call("videos:thumbnail", videoPath, dataUrl),
  savePost: (input) => call("posts:save", input),
  savePosts: (inputs) => call("posts:saveMany", inputs),
  deletePost: (id) => call("posts:delete", id),
  postAction: (id, action, platform) => call("posts:action", id, action, platform),
  reschedule: (id, iso) => call("posts:reschedule", id, iso),
  updateSettings: (patch) => call("settings:update", patch),
  instagramConnect: (args) => call("instagram:connect", args),
  instagramChoose: (ids) => call("instagram:choose", ids),
  instagramDisconnect: (id) => call("instagram:disconnect", id),
  instagramLimit: (id) => call("instagram:limit", id),
  youtubeConnect: (args) => call("youtube:connect", args),
  youtubeDisconnect: (id) => call("youtube:disconnect", id),
  importPaths: (paths) => call("videos:import", paths),
  pickYouTubeThumbnail: () => call("youtube:pickThumbnail"),
  youtubeThumbnailFromFile: (file) => call("youtube:thumbnailFromPath", electron.webUtils.getPathForFile(file)),
  latestLibraryMp4: () => call("folder:latest-mp4"),
  listFolder: () => call("folder:list"),
  chooseFolder: () => call("folder:choose"),
  saveFolderThumb: (path, dataUrl) => call("folder:thumb", path, dataUrl),
  onFolderChanged: (cb) => subscribe("folder:changed", () => cb()),
  folderUrl: (relPath) => `cadence-media://folder/${encodeURIComponent(relPath)}`,
  refreshInsights: () => call("insights:refresh"),
  refreshAnalytics: () => call("analytics:refresh"),
  retention: (videoId, channelId) => call("analytics:retention", videoId, channelId),
  replayFind: (videoId, durationSec, title) => call("replay:find", videoId, durationSec, title),
  replayPick: (videoId, durationSec) => call("replay:pick", videoId, durationSec),
  replayForget: (videoId) => call("replay:forget", videoId),
  replayUrl: (videoId) => `cadence-media://replay/${encodeURIComponent(videoId)}`,
  openExternal: (url) => call("shell:open", url),
  reveal: (path) => call("shell:reveal", path),
  openDataFolder: () => call("shell:dataFolder"),
  platform: process.platform,
  mediaUrl: (path) => `cadence-media://lib/${encodeURIComponent(path.split("/").pop() ?? "")}`
};
electron.contextBridge.exposeInMainWorld("cadence", api);
