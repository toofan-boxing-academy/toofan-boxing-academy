// نسخه آغازین وب‌سایت آکادمی بوکس طوفان
// این نسخه فعلاً صفحه معرفی و مسیر آموزشی را نمایش می‌دهد.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
