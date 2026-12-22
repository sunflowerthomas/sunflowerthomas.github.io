const consentKey = "googleAnalyticsConsent";
const prompt = document.getElementById("cookies");
const acceptButton = document.getElementById("accept-cookies");
const rejectButton = document.getElementById("reject-cookies");

function enableAnalytics() {
    gtag("consent", "update", {
        analytics_storage: "granted"
    });
    gtag("js", new Date());
    gtag("config", "G-8TYGBQ1X7D", {
        anonymize_ip: true
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-8TYGBQ1X7D";
    document.head.appendChild(script);
}

function saveConsent(consent) {
    localStorage.setItem(consentKey, consent);
    prompt.remove();
}

acceptButton.addEventListener("click", () => {
    saveConsent("accepted");
    enableAnalytics();
});

rejectButton.addEventListener("click", () => {
    saveConsent("rejected");
});

const savedConsent = localStorage.getItem(consentKey);
if (savedConsent === "accepted") {
    prompt.remove();
    enableAnalytics();
} else if (savedConsent === "rejected") {
    prompt.remove();
}
