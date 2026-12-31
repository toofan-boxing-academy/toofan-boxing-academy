
// آکادمی بوکس طوفان
// نسخه پایه اتصال به پایگاه داده

const CONFIG = window.TOOFAN_CONFIG || {};

if (!CONFIG.supabaseUrl || !CONFIG.supabasePublishableKey) {
  console.error("تنظیمات اتصال سوپابیس پیدا نشد.");
} else if (window.supabase) {
  window.toofanDB = window.supabase.createClient(
    CONFIG.supabaseUrl,
    CONFIG.supabasePublishableKey
  );
}

// ثبت نسخه آفلاین سایت
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}
