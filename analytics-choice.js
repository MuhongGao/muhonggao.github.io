(() => {
    'use strict';
    const key = 'homepage.analytics.v1';
    const duration = 180 * 86400000;
    function choice() {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            if (data && data.until > Date.now()) return data.value;
        } catch {}
        return null;
    }
    const status = document.getElementById('status');
    function save(value) {
        try {
            localStorage.setItem(key, JSON.stringify({value, until: Date.now() + duration}));
        } catch {
            if (status) status.textContent = 'Unable to save this preference. Please check your browser settings.';
            return;
        }
        if (value === 'no') {
            for (const pair of document.cookie.split(';')) {
                const name = pair.trim().split('=')[0];
                if (/^_ga($|_)/.test(name)) {
                    for (const domain of ['', '; Domain=' + location.hostname])
                        document.cookie = name + '=; Path=/; Max-Age=0' + domain;
                }
            }
        }
        location.replace('/');
    }
    if (status && document.getElementById('allow')) {
        status.textContent = choice() === 'yes' ? 'Analytics is enabled for the homepage.' : 'Analytics is off.';
        document.getElementById('allow').onclick = () => save('yes');
        document.getElementById('deny').onclick = () => save('no');
        return;
    }
    const current = choice();
    function refresh() { if (choice() !== current) location.reload(); }
    window.addEventListener('storage', refresh);
    window.addEventListener('pageshow', refresh);
    if (current !== 'yes' || location.hostname !== 'muhonggao.github.io') return;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('set', {allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_expires: 15552000, cookie_update: false, page_location: location.origin + location.pathname});
    gtag('js', new Date());
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WFDQZMCS';
    document.head.appendChild(tag);
})();
