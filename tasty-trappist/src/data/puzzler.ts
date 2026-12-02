// Facts shared by the Puzzler app pages. App Store review reads these pages
// against the app record, so keep them in step with App Store Connect.
export const puzzler = {
    name: "Puzzler",
    href: "/puzzler",
    pages: [
        { href: "/puzzler", label: "About" },
        { href: "/puzzler/privacy", label: "Privacy" },
        { href: "/puzzler/terms", label: "Terms" },
        { href: "/puzzler/support", label: "Support" },
    ],
    bundleId: "com.sammykins.puzzler",
    subscription: "Puzzle Pass",
    subscriptionProductId: "com.sammykins.puzzler.puzzlepass.monthly",
    supportEmail: "me+puzzler@samanthamyers.au",
    policiesUpdated: "2 December 2026",
    appleEula: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    applePrivacy: "https://www.apple.com/legal/privacy/",
    appleCancel: "https://support.apple.com/118428",
    appleRefund: "https://support.apple.com/118223",
};

