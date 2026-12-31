window.MENEX_CONFIG = {
  // Vercel'e kurduğun sunucunun adresi (sonunda / olmasın)
  SERVER_URL: "https://yorgunumserver.vercel.app",

  // Vercel sunucusundaki API_SECRET_KEY ile birebir aynı olmalı
  API_SECRET_KEY: "mxkcododosodosoddododofododosododoxkxncdkvodkdofoffoofnefosoxovodofoxodocjtorpdpskvkdoveoospsoxf",

  // GitHub RAW MP3 şarkı linkin (boş bırakabilirsin, sonra yapıştırırsın)
  AUDIO_RAW_URL: "",

  // Diğer cihazlardan gelen süsleri çekme aralığı (ms)
  SYNC_INTERVAL_MS: 6000,
};

window.MENEX_API = (function () {
  function getBaseUrl() {
    return (window.MENEX_CONFIG.SERVER_URL || "").trim().replace(/\/+$/, "");
  }

  function isConfigured() {
    const url = getBaseUrl();
    return Boolean(
      url &&
      !url.includes("SENIN-SUNUCUN") &&
      window.MENEX_CONFIG.API_SECRET_KEY &&
      window.MENEX_CONFIG.API_SECRET_KEY !== "BURAYA_GIZLI_ANAHTARINI_YAZ"
    );
  }

  async function request(path, options = {}) {
    const base = getBaseUrl();
    const res = await fetch(`${base}${path}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": window.MENEX_CONFIG.API_SECRET_KEY,
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      mode: "cors",
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`API Hatası: ${res.status}`);
    }
    return res.json();
  }

  return {
    isConfigured,

    async registerVisit() {
      const data = await request("/api/visit", { method: "POST" });
      return typeof data.visitors === "number" ? data.visitors : 1;
    },

    async getVisitors() {
      const data = await request("/api/visit", { method: "GET" });
      return typeof data.visitors === "number" ? data.visitors : 0;
    },

    async getOrnaments() {
      const data = await request("/api/ornaments", { method: "GET" });
      return Array.isArray(data.ornaments) ? data.ornaments : [];
    },

    async addOrnament(payload) {
      const data = await request("/api/ornaments", {
        method: "POST",
        body: payload,
      });
      return data.ornament;
    },
  };
})();
