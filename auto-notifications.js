// نمایش محلی در مرورگر؛ بدون ذخیرهٔ صفحات یا دریافت پیام از سرور.
self.addEventListener('notificationclick', event => {
    event.notification.close();
    const target = new URL(event.notification.data.url);
    if (target.origin !== self.location.origin) return;
    event.waitUntil(self.clients.openWindow(target.href));
});
