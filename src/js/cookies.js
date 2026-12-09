// cookies manager: loads and saves cookies to local storage. allows users to accept or reject cookies.//




const GTM_ID = 'GTM-P7CVLS7L'; // Replace with your GA tracking ID
const CONSENT_KEY= "analytics_consent";

const banner =  document.getElementsByClassName('cookies-container')[0];
const acceptBtn = document.getElementById('accept-cookies');
const rejectBtn = document.getElementById('reject-cookies');

let gtmLoaded = false;

function loadGTM() {

    if (gtmLoaded) return;

    gtmLoaded = true;

    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
        event: 'default_consent'
    });

    window.dataLayer.push({
        "gtm.start": new Date().getTime(),
        event: 'gtm.js'
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
    const wingifyScript = document.createElement('script');
    wingifyScript.async = true;
    wingifyScript.src = 'https://edge.wingify.net/tag/1314945.js';
    document.head.appendChild(wingifyScript);
}

// Check for existing consent in local storage
const consent = localStorage.getItem(CONSENT_KEY);
console.log("Consent status:", consent);

if (consent === 'accepted') {
    banner.hidden = true;
    loadGTM();

} else if (consent === 'rejected') {
    banner.hidden = true;
} else {
    console.log("No consent given yet.");
    banner.hidden = false;
}

// Add the 'closing' class to the banner when it's being closed.
function closeBanner() {
    return new Promise((resolve) => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            banner.hidden = true;
            resolve();
            return;
        }

        function finishClosing() {
            banner.hidden = true;
            banner.classList.remove("closing");
            resolve();
        }

        banner.addEventListener("animationend", finishClosing, {
            once: true
        });

        banner.classList.add("closing");
    });
}

// Reopen the banner from the footer.
const settingsBtn = document.getElementById('cookies-btn');

settingsBtn.addEventListener("click", async () => {
    banner.hidden = false;
    rejectBtn.focus();
});

acceptBtn.addEventListener('click', async () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    

    loadGTM();
    await closeBanner(); // Wait for the closing animation to finish before removing the 'closing' class

});

rejectBtn.addEventListener('click', async () => {
const previouslyAccepted = 
    localStorage.getItem(CONSENT_KEY) === 'accepted';

    localStorage.setItem(CONSENT_KEY, 'rejected');

    await closeBanner(); // Wait for the closing animation to finish before removing the 'closing' class

    if (previouslyAccepted) {
        //GTM has already loaded, so reload the page without  loading it again
        window.location.reload();
    }

});