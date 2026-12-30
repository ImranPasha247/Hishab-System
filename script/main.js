// website/script/main.js

const siteTranslations = {
    en: {
        navFeatures: 'Features',
        navHow: 'How It Works',
        navPrivacy: 'Privacy',
        navFaq: 'FAQ',
        navDownload: 'Download',
        heroBadge: 'Windows 10 / 11 (64-bit) • Offline Desktop ERP',
        heroTitlePart1: 'Smart Offline Accounting & Press ERP for',
        heroTitleHighlight: 'Modern Print Shops',
        heroSubtitle: 'Create custom printing services, calculate bills live, track customer dues from Day 1, and let staff forward job slips — without exposing a single taka of your business data.',
        heroDownloadBtn: 'Download for Windows (.exe)',
        heroMeta1: 'Zero monthly server bill',
        heroMeta2: 'Local Wi-Fi Multi-PC Sync',
        heroMeta3: 'English & বাংলা ready',
        tabDashboard: 'Dashboard',
        tabBilling: 'Live Billing',
        tabDues: 'Due & Ledger',
        tabStaff: 'Staff Mode',
        tabSecurity: 'ID & Lock',
        trust1: 'Store Wi-Fi Sync',
        trust2: 'Local Press Engine',
        trust3: '24/7 Order Tracking',
        trust4: 'Manager & Staff Roles',
        trust5: '3-Mode Language',
        featEyebrow: 'Built for Real Print Presses',
        featTitle: "Everything Your Press Counter Needs — Nothing It Doesn't",
        featDesc: 'Start with a clean blank slate and tailor every service, dimension, unit, and rate to match your actual shop workflow.',
        f1Title: 'Custom Service Builder',
        f1Desc: 'Create unlimited services with Width × Height, custom units (Feet, Inch, Sq.ft, Pcs), single/multi finishing options, and Wholesale/Retail rates.',
        f2Title: 'Two-Way Live Billing & PAID Seal',
        f2Desc: 'Edit dimensions, quantity, rate, or even the grand total on either side — everything recalculates instantly with digital PAID seal support.',
        f3Title: 'Smart Due Desk & Passbook',
        f3Desc: 'Multi-bill checkbox payment, partial settlements, lump-sum credit, forgiven discounts, and full Day-1 chronological transaction tracing.',
        f4Title: 'Zero-Money Staff Mode',
        f4Desc: "Operators forward job slips directly to the manager's pending queue and update job statuses without ever seeing prices, totals, or dues.",
        f5Title: 'Press ID Card & Gesture Lock',
        f5Desc: 'Printable hanging ID cards with real Code-39 barcodes, per-user mouse-click pattern lock, and a Manager Master Access Key.',
        f6Title: 'Safe Local Storage & Auto Backup',
        f6Desc: 'Stored safely in OS AppData — survives updates and reinstalls with automatic safety backups on exit.',
        howEyebrow: '3 Simple Steps',
        howTitle: 'Go Live in Under 2 Minutes',
        s1Title: 'Download & Install',
        s1Desc: 'Download the Windows installer and complete setup in seconds — no extra database server needed.',
        s2Title: 'Register Your Press',
        s2Desc: 'Fill in your shop name, owner details, and Super Admin email using the guided setup screen inside Hishab.',
        s3Title: 'Instant In-App Activation',
        s3Desc: 'Submit your registration inside Hishab\'s guided setup screen and knock for instant license approval directly from the app.',
        privEyebrow: '100% Data Ownership',
        privTitle: 'Your Business Accounts Never Leave Your Computer',
        privDesc: "Unlike cloud accounting tools that store your customer list and revenue on someone else's server, Hishab keeps your entire database strictly on your own hard drive.",
        p1Title: 'Zero Developer Access to Sales Data',
        p1Desc: 'Invoices, rates, client ledgers, and staff records remain strictly in your local computer database.',
        p2Title: 'Reinstall-Safe Storage & Auto Backup',
        p2Desc: 'Saved outside C:\\Program Files with automatic dated safety backups every time you close the app.',
        p3Title: 'Ethical 72-Hour Data Export Guarantee',
        p3Desc: 'Even if a subscription ends, you always get a 3-day rescue window to export all your records safely.',
        reqTitle: 'System Requirements',
        reqOsLabel: 'Operating System',
        reqSizeLabel: 'Installer Size',
        reqRamLabel: 'Memory (RAM)',
        reqDiskLabel: 'Disk Space',
        reqNetLabel: 'Internet',
        reqNetVal: 'Works 100% Offline*',
        reqBackupLabel: 'Auto Backup',
        reqBackupVal: 'Automatic Safety Backups',
        reqFootnote: '*Periodic brief internet check verifies license status.',
        faqTitle: 'Frequently Asked Questions',
        q1: 'Does Hishab work without internet?',
        a1: 'Yes. All billing, searching, due collections, staff job slips, and daily registers run 100% offline using your computer\'s local database.',
        q2: 'Windows shows "Windows protected your PC" — is it safe?',
        a2: 'Yes, that SmartScreen notice appears for newly released indie Windows installers before Microsoft builds reputation. Simply click "More info" and then "Run anyway".',
        q3: "Will updating or reinstalling delete my shop's accounts?",
        a3: 'No. Your database lives safely inside OS AppData (not Program Files), and Hishab creates automatic safety backups every time you close the app.',
        q4: 'Can I switch between English and Bangla inside the app?',
        a4: 'Yes. Both Manager and Staff settings support 3 instant language modes: English, বাংলা, and BN + ENG side-by-side.',
        q5: 'How do I activate my shop license or get support?',
        a5: 'Complete the guided registration screen inside Hishab and use the built-in activation knock button for instant approval & support.',
        ctaTitle: 'Ready to Upgrade Your Printing Press?',
        ctaDesc: 'Download Hishab for Windows now and run your billing, due collection, and staff operations faster than ever.',
        ctaDownloadBtn: 'Download Hishab (.exe)',
        footerCopy: '© 2026 Hishab. Offline-First ERP for Printing Presses.',
        modalTitle: 'Your Download Has Started!',
        modalSubtitle: 'Hishab Windows Setup (v1.4.2 • 3.9 MB)',
        ssTitle: 'If Windows SmartScreen appears on first install:',
        ssStep1: 'Click "More info" on the blue SmartScreen prompt.',
        ssStep2: 'Click "Run anyway" to launch the Hishab installer safely.',
        ssStep3: 'Open Hishab and complete the guided setup screen to activate your shop license.',
        modalRetryBtn: 'Download Again',
        modalReleasesBtn: 'Open Releases Page'
    },
    bn: {
        navFeatures: 'ফিচারসমূহ',
        navHow: 'কীভাবে শুরু করবেন',
        navPrivacy: 'গোপনীয়তা',
        navFaq: 'প্রশ্নোত্তর',
        navDownload: 'ডাউনলোড',
        heroBadge: 'Windows 10 / 11 (64-bit) • অফলাইন ডেস্কটপ ERP',
        heroTitlePart1: 'আধুনিক প্রিন্টিং প্রেসের জন্য স্মার্ট অফলাইন হিসাব ও',
        heroTitleHighlight: 'প্রেস ERP সফটওয়্যার',
        heroSubtitle: 'নিজের মতো সার্ভিস বানান, লাইভ বিল হিসাব করুন, প্রথম দিন থেকে বাকি খাতা ট্র্যাক করুন এবং স্টাফদের দিয়ে জব স্লিপ পাঠান — ১ টাকার হিসাবও পিসির বাইরে যাবে না।',
        heroDownloadBtn: 'Windows-এর জন্য ডাউনলোড (.exe)',
        heroMeta1: 'কোনো মাসিক সার্ভার খরচ নেই',
        heroMeta2: 'লোকাল Wi-Fi মাল্টি-পিসি সিঙ্ক',
        heroMeta3: 'English ও বাংলা সাপোর্ট',
        tabDashboard: 'ড্যাশবোর্ড',
        tabBilling: 'লাইভ বিলিং',
        tabDues: 'বাকি ও খাতা',
        tabStaff: 'স্টাফ মোড',
        tabSecurity: 'ID ও লক',
        trust1: 'স্টোর Wi-Fi সিঙ্ক',
        trust2: 'লোকাল প্রেস ইঞ্জিন',
        trust3: '২৪/৭ অর্ডার ট্র্যাকিং',
        trust4: 'ম্যানেজার ও স্টাফ মোড',
        trust5: '৩-মোডের ভাষা সুবিধা',
        featEyebrow: 'বাস্তব প্রেসের কাজের জন্য তৈরি',
        featTitle: 'আপনার প্রেস কাউন্টারের যা যা দরকার — সব এক জায়গায়',
        featDesc: 'শুরুতে একদম ফাঁকা থাকে — নিজের দোকানের সার্ভিস, সাইজ, ইউনিট ও রেট দিয়ে সম্পূর্ণ কাস্টমাইজ করুন।',
        f1Title: 'কাস্টম সার্ভিস বিল্ডার',
        f1Desc: 'Width × Height, নিজের ইউনিট (Feet, Inch, Sq.ft, Pcs), সিঙ্গেল/মাল্টি ফিনিশিং অপশন ও Wholesale/Retail রেটসহ আনলিমিটেড সার্ভিস যোগ করুন।',
        f2Title: 'টু-ওয়ে লাইভ বিলিং ও PAID সিল',
        f2Desc: 'বাম পাশ বা ডান পাশের প্রিভিউ — যেকোনো জায়গায় সাইজ, রেট বা মোট টাকা বদলালেই সাথে সাথে অটো হিসাব ও ডিজিটাল PAID সিল বসে যাবে।',
        f3Title: 'স্মার্ট বাকি আদায় ও পাসবুক',
        f3Desc: 'একসাথে একাধিক বিল, আংশিক জমা, থোক জমা (Credit), ডিসকাউন্ট মাফ এবং Day-1 থেকে প্রতিটি লেনদেনের সিরিয়াল হিস্ট্রি।',
        f4Title: 'টাকা-মুক্ত স্টাফ মোড',
        f4Desc: 'অপারেটররা কোনো রেট বা টাকার অংক না দেখেই জব স্লিপ ম্যানেজারের কিউতে পাঠাতে ও কাজের স্ট্যাটাস আপডেট করতে পারবে।',
        f5Title: 'প্রেস ID কার্ড ও জেসচার লক',
        f5Desc: 'আসল Code-39 বারকোডসহ প্রিন্টযোগ্য ID কার্ড, আলাদা মাউস-ক্লিক প্যাটার্ন লক এবং ম্যানেজার মাস্টার অ্যাক্সেস কী।',
        f6Title: 'নিরাপদ লোকাল স্টোরেজ ও অটো ব্যাকআপ',
        f6Desc: 'OS AppData-তে নিরাপদে সংরক্ষিত থাকে — আপডেট বা আনইনস্টলে ডেটা মুছবে না এবং অ্যাপ বন্ধ করলেই অটো সেফটি ব্যাকআপ হয়।',
        howEyebrow: 'মাত্র ৩টি সহজ ধাপ',
        howTitle: '২ মিনিটেরও কম সময়ে চালু করুন',
        s1Title: 'ডাউনলোড ও ইনস্টল করুন',
        s1Desc: 'Windows ইনস্টলার ডাউনলোড করে কয়েক সেকেন্ডেই ইনস্টল করুন — বাড়তি কোনো সার্ভার লাগবে না।',
        s2Title: 'প্রেস রেজিস্ট্রেশন করুন',
        s2Desc: 'Hishab ওপেন করে দোকানের নাম, মালিকের তথ্য ও Super Admin ইমেইল দিয়ে রেজিস্ট্রেশন ফর্ম পূরণ করুন।',
        s3Title: 'সফটওয়্যার থেকেই দ্রুত অ্যাক্টিভেশন',
        s3Desc: 'সফটওয়্যারের ভেতর থেকে রেজিস্ট্রেশন সাবমিট করে সরাসরি লাইসেন্স অ্যাক্টিভেশনের জন্য নক করুন ও কাজ শুরু করুন।',
        privEyebrow: '১০০% ডেটা মালিকানা আপনার',
        privTitle: 'আপনার ব্যবসার হিসাব কখনোই কম্পিউটারের বাইরে যায় না',
        privDesc: 'অন্যান্য ক্লাউড সফটওয়্যারের মতো আপনার কাস্টমার তালিকা বা আয়ের হিসাব কোনো বাইরের সার্ভারে জমা থাকে না — সবকিছু থাকে শুধু আপনার হার্ডড্রাইভে।',
        p1Title: 'বিক্রির ডেটায় ডেভেলপারের কোনো অ্যাক্সেস নেই',
        p1Desc: 'বিল, রেট, বাকি খাতা ও কর্মীর সব তথ্য শুধু আপনার লোকাল কম্পিউটার ডাটাবেসেই সংরক্ষিত থাকে।',
        p2Title: 'রি-ইনস্টল সেফ ও অটো ব্যাকআপ',
        p2Desc: 'C:\\Program Files-এর বাইরে সেভ হয় এবং বন্ধ করলেই স্বয়ংক্রিয়ভাবে তারিখসহ সেফটি ব্যাকআপ কপি জমা থাকে।',
        p3Title: '৭২ ঘণ্টার নৈতিক ডেটা এক্সপোর্ট গ্যারান্টি',
        p3Desc: 'কখনো সাবস্ক্রিপশন বন্ধ হলেও ৩ দিন সময় পাবেন নিজের সব হিসাব নিরাপদে এক্সপোর্ট করে নেওয়ার জন্য।',
        reqTitle: 'সিস্টেম রিকোয়ারমেন্টস',
        reqOsLabel: 'অপারেটিং সিস্টেম',
        reqSizeLabel: 'ইনস্টলার সাইজ',
        reqRamLabel: 'মেমোরি (RAM)',
        reqDiskLabel: 'ডিস্ক স্পেস',
        reqNetLabel: 'ইন্টারনেট',
        reqNetVal: '১০০% অফলাইনে চলে*',
        reqBackupLabel: 'অটো ব্যাকআপ',
        reqBackupVal: 'স্বয়ংক্রিয় সেফটি ব্যাকআপ',
        reqFootnote: '*মাঝে মাঝে শুধু লাইসেন্স স্ট্যাটাস যাচাইয়ের জন্য ১ সেকেন্ড ইন্টারনেট লাগে।',
        faqTitle: 'সাধারণ প্রশ্নোত্তর (FAQ)',
        q1: 'Hishab কি ইন্টারনেট ছাড়াই চলে?',
        a1: 'হ্যাঁ। বিল তৈরি, সার্চ, বাকি আদায়, জব স্লিপ ও দৈনিক রেজিস্টার — সব কাজই আপনার পিসির লোকাল ডাটাবেস দিয়ে ১০০% অফলাইনে চলে।',
        q2: 'ইনস্টলের সময় "Windows protected your PC" দেখালে কি নিরাপদ?',
        a2: 'হ্যাঁ, নতুন Windows সফটওয়্যারের ক্ষেত্রে শুরুতে Microsoft SmartScreen এই নোটিশ দেখায়। শুধু "More info"-তে ক্লিক করে "Run anyway" চাপুন।',
        q3: 'সফটওয়্যার আপডেট বা রি-ইনস্টল করলে কি হিসাব মুছে যাবে?',
        a3: 'একদমই না। আপনার ডাটাবেস নিরাপদে OS AppData ফোল্ডারে থাকে এবং অ্যাপ বন্ধ করার সময় অটোমেটিক সেফটি ব্যাকআপ তৈরি হয়।',
        q4: 'অ্যাপের ভেতর কি বাংলা ও ইংরেজি দুটোতেই কাজ করা যাবে?',
        a4: 'হ্যাঁ। ম্যানেজার ও স্টাফ উভয় সেটিংসেই ৩টি ভাষা মোড আছে: English, বাংলা এবং BN + ENG একসাথে।',
        q5: 'লাইসেন্স অ্যাক্টিভেশন বা সাপোর্টের জন্য কীভাবে যোগাযোগ করব?',
        a5: 'সফটওয়্যার ওপেন করে গাইডেড রেজিস্ট্রেশন স্ক্রিন সম্পন্ন করুন এবং ভেতরের অ্যাক্টিভেশন নক বাটন দিয়ে সরাসরি অনুমোদন ও সাপোর্ট নিন।',
        ctaTitle: 'আপনার প্রিন্টিং প্রেস ডিজিটাল করতে প্রস্তুত?',
        ctaDesc: 'এখনই Hishab ডাউনলোড করুন এবং বিলিং, বাকি আদায় ও স্টাফ অপারেশন চালান আরও দ্রুত ও নির্ভুলভাবে।',
        ctaDownloadBtn: 'Hishab ডাউনলোড করুন (.exe)',
        footerCopy: '© 2026 Hishab. প্রিন্টিং প্রেসের জন্য অফলাইন-ফার্স্ট ERP।',
        modalTitle: 'ডাউনলোড শুরু হয়েছে!',
        modalSubtitle: 'Hishab Windows Setup (v1.4.2 • 3.9 MB)',
        ssTitle: 'প্রথমবার ইনস্টলে Windows SmartScreen এলে যা করবেন:',
        ssStep1: 'নীল SmartScreen উইন্ডোতে "More info"-তে ক্লিক করুন।',
        ssStep2: 'এরপর "Run anyway" বাটনে ক্লিক করে নিরাপদে ইনস্টল শুরু করুন।',
        ssStep3: 'Hishab ওপেন করে গাইডেড সেটআপ স্ক্রিন থেকে শপ লাইসেন্স অ্যাক্টিভেট করুন।',
        modalRetryBtn: 'আবার ডাউনলোড করুন',
        modalReleasesBtn: 'Releases পেজ খুলুন'
    }
};

let currentSiteLang = 'en';
let toastTimerId = null;

function getSiteConfig() {
    return window.hishabSiteConfig || {
        appName: 'Hishab',
        version: '1.4.2',
        installerFileName: 'Hishab-Setup-Latest-x64.exe',
        installerSize: '3.9 MB',
        githubOwner: 'ImranPasha247',
        githubRepo: 'Hishab-System',
        githubProfileUrl: 'https://github.com/ImranPasha247',
        downloadUrl: 'https://github.com/ImranPasha247/Hishab-System/releases/latest/download/Hishab-Setup-Latest-x64.exe',
        releasesPageUrl: 'https://github.com/ImranPasha247/Hishab-System/releases/latest'
    };
}

function showSiteToast(message) {
    const toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    if (toastTimerId) clearTimeout(toastTimerId);
    toastTimerId = setTimeout(function () {
        toast.classList.add('hidden');
    }, 3800);
}

function syncWhatsAppLinks() {
    // WhatsApp contact moved inside the desktop software registration flow.
}

function setSiteLanguage(lang) {
    currentSiteLang = lang === 'bn' ? 'bn' : 'en';
    const dict = siteTranslations[currentSiteLang];

    document.documentElement.lang = currentSiteLang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (key === 'ssStep1' || key === 'ssStep2') {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    const btnEn = document.getElementById('lang-btn-en');
    const btnBn = document.getElementById('lang-btn-bn');
    if (btnEn) btnEn.classList.toggle('active', currentSiteLang === 'en');
    if (btnBn) btnBn.classList.toggle('active', currentSiteLang === 'bn');

    updateVersionLabels();

    try {
        localStorage.setItem('hishabSiteLang', currentSiteLang);
    } catch (error) {
        // Ignore storage errors
    }
}

function updateVersionLabels() {
    const cfg = getSiteConfig();
    const navBadge = document.getElementById('nav-version-badge');
    const reqSize = document.getElementById('req-installer-size');
    const heroBtn = document.getElementById('hero-download-label');
    const modalSummary = document.getElementById('modal-file-summary');
    const modalDirect = document.getElementById('modal-direct-download-link');
    const modalReleases = document.getElementById('modal-releases-link');
    const footerReleases = document.getElementById('footer-releases-link');

    if (navBadge) navBadge.textContent = 'v' + cfg.version;
    if (reqSize) reqSize.textContent = cfg.installerSize;
    if (heroBtn) {
        heroBtn.textContent = currentSiteLang === 'bn'
            ? 'Windows-এর জন্য ডাউনলোড (.exe — ' + cfg.installerSize + ')'
            : 'Download for Windows (.exe — ' + cfg.installerSize + ')';
    }
    if (modalSummary) {
        modalSummary.textContent = 'Hishab Windows Setup (v' + cfg.version + ' • ' + cfg.installerSize + ')';
    }
    if (modalDirect) modalDirect.setAttribute('href', cfg.downloadUrl);
    if (modalReleases) modalReleases.setAttribute('href', cfg.releasesPageUrl);
    if (footerReleases) footerReleases.setAttribute('href', cfg.releasesPageUrl);
}

function switchPreviewTab(tabName) {
    document.querySelectorAll('.preview-tab-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-preview-tab') === tabName);
    });
    document.querySelectorAll('.mock-side-item').forEach(function (item) {
        item.classList.toggle('active', item.getAttribute('data-side-tab') === tabName);
    });
    document.querySelectorAll('.preview-panel').forEach(function (panel) {
        panel.classList.toggle('active', panel.id === 'preview-panel-' + tabName);
    });
}

function toggleFaqItem(buttonEl) {
    const item = buttonEl.closest('.faq-item');
    if (!item) return;
    const isAlreadyOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
    });
    if (!isAlreadyOpen) {
        item.classList.add('open');
    }
}

function startWindowsDownload() {
    const cfg = getSiteConfig();
    const modal = document.getElementById('download-guide-modal');
    if (modal) modal.classList.remove('hidden');

    const anchor = document.createElement('a');
    anchor.href = cfg.downloadUrl;
    anchor.download = cfg.installerFileName || '';
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
}

function closeDownloadModal() {
    const modal = document.getElementById('download-guide-modal');
    if (modal) modal.classList.add('hidden');
}

function handleModalBackdropClick(event) {
    if (event.target && event.target.id === 'download-guide-modal') {
        closeDownloadModal();
    }
}

let isCheckingSiteRelease = false;

function syncLatestGitHubRelease(isBackgroundCheck) {
    const cfg = getSiteConfig();
    if (typeof fetch !== 'function' || isCheckingSiteRelease) return;
    isCheckingSiteRelease = true;
    const prevVersion = String(cfg.version || '').replace(/^v/i, '');

    // 1. Prefer our rate-limit-free Cloudflare Worker proxy with strict zero-cache busting
    if (cfg.releaseApiUrl) {
        const sep = cfg.releaseApiUrl.includes('?') ? '&' : '?';
        fetch(cfg.releaseApiUrl + sep + 't=' + Date.now(), { cache: 'no-store' })
            .then(function (res) {
                if (!res.ok) return null;
                return res.json();
            })
            .then(function (data) {
                if (!data || !data.ok || !data.version) return;
                const nextVersion = String(data.version).replace(/^v/i, '');
                cfg.version = nextVersion;
                if (data.downloadUrl) cfg.downloadUrl = data.downloadUrl;
                if (data.installerFileName) cfg.installerFileName = data.installerFileName;
                if (data.releasesPageUrl) cfg.releasesPageUrl = data.releasesPageUrl;
                updateVersionLabels();
                if (isBackgroundCheck && nextVersion && prevVersion && nextVersion !== prevVersion) {
                    showSiteToast(currentSiteLang === 'bn'
                        ? ('নতুন ভার্সন v' + nextVersion + ' লাইভ হয়েছে!')
                        : ('New version v' + nextVersion + ' is now live!'));
                }
            })
            .catch(function () {
                // Keep updated fallback version & stable Hishab-Setup-Latest-x64.exe download URL
            })
            .finally(function () {
                isCheckingSiteRelease = false;
            });
        return;
    }

    if (!cfg.githubOwner || !cfg.githubRepo) {
        isCheckingSiteRelease = false;
        return;
    }
    const apiUrl = 'https://api.github.com/repos/' + cfg.githubOwner + '/' + cfg.githubRepo + '/releases/latest?t=' + Date.now();
    fetch(apiUrl, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } })
        .then(function (res) {
            if (!res.ok) return null;
            return res.json();
        })
        .then(function (release) {
            if (!release || !release.tag_name) return;
            const nextVersion = String(release.tag_name).replace(/^v/i, '');
            cfg.version = nextVersion;
            if (release.html_url) cfg.releasesPageUrl = release.html_url;

            if (Array.isArray(release.assets)) {
                const exeAsset = release.assets.find(function (asset) {
                    return asset && typeof asset.name === 'string' && /\.exe$/i.test(asset.name);
                });
                if (exeAsset && exeAsset.browser_download_url) {
                    cfg.downloadUrl = exeAsset.browser_download_url;
                    cfg.installerFileName = exeAsset.name;
                    if (exeAsset.size > 0) {
                        cfg.installerSize = (exeAsset.size / (1024 * 1024)).toFixed(1) + ' MB';
                    }
                }
            }
            updateVersionLabels();
            if (isBackgroundCheck && nextVersion && prevVersion && nextVersion !== prevVersion) {
                showSiteToast(currentSiteLang === 'bn'
                    ? ('নতুন ভার্সন v' + nextVersion + ' লাইভ হয়েছে!')
                    : ('New version v' + nextVersion + ' is now live!'));
            }
        })
        .catch(function () {
            // Keep configured fallback version and download URL
        })
        .finally(function () {
            isCheckingSiteRelease = false;
        });
}

function initializeWebsite() {
    let savedLang = 'en';
    try {
        const stored = localStorage.getItem('hishabSiteLang');
        if (stored === 'bn' || stored === 'en') savedLang = stored;
    } catch (error) {
        savedLang = 'en';
    }

    syncWhatsAppLinks();
    setSiteLanguage(savedLang);
    syncLatestGitHubRelease(false);

    // Re-check automatically when Brave restores a tab, switches back, or stays open
    window.addEventListener('pageshow', function () {
        syncLatestGitHubRelease(true);
    });
    window.addEventListener('focus', function () {
        syncLatestGitHubRelease(true);
    });
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') {
            syncLatestGitHubRelease(true);
        }
    });
    setInterval(function () {
        if (document.visibilityState === 'visible') {
            syncLatestGitHubRelease(true);
        }
    }, 60000);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeDownloadModal();
        }
    });
}

document.addEventListener('DOMContentLoaded', initializeWebsite);
