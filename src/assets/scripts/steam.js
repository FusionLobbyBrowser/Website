import tippy from "tippy.js";

let HOST = "https://fusionapi.hahoos.dev/"; // https://localhost:7073/
const STEAM = "[host]steam/";
const ME = `${STEAM}me`;
const PROFILE = `${STEAM}profile/[id]`;
const AVATAR = `${STEAM}avatar/[id]`;
const FRIENDS = `${STEAM}friends/`; // ID needs to be the same as logged in user

if (document.readyState !== "loading") init();
else window.addEventListener("DOMContentLoaded", init);

async function init() {
  if (
    window.location.hostname == "hoodrp.com" ||
    window.location.hostname == "www.hoodrp.com"
  ) {
    HOST = "https://api.hoodrp.com/";
  } else if (
    window.location.hostname == "localhost:5500" ||
    window.location.hostname == "localhost"
  ) {
    HOST = "https://localhost:7073/";
  }

  let cachedSelf = localStorage.getItem("selfSteamSelf");
  if (cachedSelf) updateHTML(JSON.parse(cachedSelf));

  await getSelf();
}

function updateHTML(self) {
  const container = document.getElementById("steamAccount");
  const redirect = document.getElementById("steamRedirect");
  const account = container.getElementsByClassName("steamAccount")[0];
  if (!self) {
    if (!account.classList.contains("hidden")) account.classList.add("hidden");
    redirect.classList.remove("hidden");
    redirect.href = `${HOST}steam/login?redirectUrl=${window.location.href}`;
  } else {
    account.classList.remove("hidden");
    if (!redirect.classList.contains("hidden"))
      redirect.classList.add("hidden");

    account
      .getElementsByClassName("steamSmall")[0]
      .setAttribute("src", getAvatar(self.steamId));
    account
      .getElementsByClassName("steamName")[0]
      .getElementsByClassName("elemContent")[0].textContent = self.nickname;
    tippy(account, {
      content: `<a class="logout" href="${HOST}steam/logout?redirectUrl=${window.location.href}" rel="noopener noreferrer">Logout</a>`,
      animation: "scale",
      appendTo: "parent",
      interactive: true,
      allowHTML: true,
      theme: "website-background",
      placement: "bottom",
      trigger: "click",
    });
  }
}

export function getAvatar(id) {
  return AVATAR.replace("[host]", HOST).replace("[id]", id);
}

export async function getSelf() {
  try {
    const self = await internal_getSelf();
    localStorage.setItem("lastSteamSelf", JSON.stringify(self));
    updateHTML(self);
    return self;
  } catch (ex) {
    console.error(ex);
    return null;
  }
}

async function internal_getSelf() {
  try {
    const res = await fetch(ME.replace("[host]", HOST), {
      credentials: "include",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (ex) {
    console.error(ex);
    return null;
  }
}

export async function getProfile(id) {
  try {
    const res = await fetch(
      PROFILE.replace("[host]", HOST).replace("[id]", id),
      {
        credentials: "include",
      },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (ex) {
    console.error(ex);
    return null;
  }
}

export async function getFriends() {
  try {
    const res = await fetch(FRIENDS.replace("[host]", HOST), {
      credentials: "include",
    });
    if (res.status == 401) return false;
    if (!res.ok) return null;
    return await res.json();
  } catch (ex) {
    console.error(ex);
    return null;
  }
}
