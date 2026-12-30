// Feed built from free, key-less APIs (dummyjson.com for titles/channels/avatars,
// picsum.photos for thumbnails). Videos come from a pool of free sample clips.
// Only clips that contain an audio track.
export const VIDEO_POOL = [
  "/videos/flower.mp4",
  "/videos/clip10.mp4",
  "/videos/sample5.mp4",
  "/videos/clip15.mp4",
  "/videos/clip20.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
];

const API = "https://dummyjson.com";
const TOTAL_POSTS = 250;

// deterministic pseudo-random from an id so a video looks the same every time
const rnd = (id, salt = 1) => {
  const x = Math.sin(Number(id) * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
};
const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const AGO = ["2 days ago", "1 week ago", "3 weeks ago", "2 months ago", "6 months ago", "1 year ago", "3 years ago"];

let usersCache;
async function getUsers() {
  if (!usersCache) {
    usersCache = fetch(`${API}/users?limit=0&select=firstName,lastName,image`)
      .then((r) => r.json())
      .then((d) => Object.fromEntries(d.users.map((u) => [u.id, u])))
      .catch(() => ({}));
  }
  return usersCache;
}

export function srcsFor(id) {
  const i = Number(id) % VIDEO_POOL.length;
  return [...VIDEO_POOL.slice(i), ...VIDEO_POOL.slice(0, i)];
}

function build(p, users, vertical = false) {
  const u = users[p.userId] || {};
  const name = u.firstName ? `${u.firstName} ${u.lastName}` : `Channel ${p.userId}`;
  return {
    id: String(p.id),
    title: cap(p.title),
    description: cap(p.body || ""),
    tags: p.tags || [],
    uploader: name,
    handle: "@" + name.replace(/\s+/g, "").toLowerCase(),
    avatar: u.image || `https://i.pravatar.cc/80?u=${p.userId}`,
    thumbnail: `https://picsum.photos/seed/yt${p.id}/${vertical ? "360/640" : "640/360"}`,
    sources: srcsFor(p.id),
    src: srcsFor(p.id)[0],
    views: fmt(Math.round((p.views || 100) * (800 + rnd(p.id) * 9000))) + " views",
    likes: fmt(Math.round((p.reactions?.likes || 10) * (20 + rnd(p.id, 2) * 200))),
    comments: fmt(Math.round(20 + rnd(p.id, 3) * 900)),
    subs: fmt(Math.round(5e3 + rnd(p.userId, 4) * 5e6)),
    date: AGO[Math.floor(rnd(p.id, 5) * AGO.length)],
    duration: `${Math.floor(1 + rnd(p.id, 6) * 20)}:${String(Math.floor(rnd(p.id, 7) * 60)).padStart(2, "0")}`,
  };
}

// random page of videos on every call => new videos on every refresh
export async function getVideos(count = 12, vertical = false, fixedSkip) {
  const skip = fixedSkip ?? Math.floor(Math.random() * (TOTAL_POSTS - count));
  const [res, users] = await Promise.all([
    fetch(`${API}/posts?limit=${count}&skip=${skip}`).then((r) => r.json()),
    getUsers(),
  ]);
  return res.posts.map((p) => build(p, users, vertical));
}

export async function getVideo(id) {
  const [p, users] = await Promise.all([fetch(`${API}/posts/${id}`).then((r) => r.json()), getUsers()]);
  return p?.id ? build(p, users) : null;
}

export async function getChannels(count = 12, skip = 0) {
  const users = await getUsers();
  return Object.values(users).slice(skip, skip + count).map((u) => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    handle: "@" + `${u.firstName}${u.lastName}`.toLowerCase(),
    avatar: u.image,
    subs: fmt(Math.round(5e3 + rnd(u.id, 4) * 5e6)),
    videos: Math.round(10 + rnd(u.id, 8) * 400),
  }));
}
