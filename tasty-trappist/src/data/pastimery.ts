// Facts shared by the Pastimery app pages. App Store review reads these pages
// against the app record, so keep them in step with App Store Connect.
export const pastimery = {
    name: "Pastimery",
    href: "/pastimery",
    pages: [
        { href: "/pastimery", label: "About" },
        { href: "/pastimery/privacy", label: "Privacy" },
        { href: "/pastimery/terms", label: "Terms" },
        { href: "/pastimery/support", label: "Support" },
    ],
    // App Store frames from nanna-puzzle marketing/store/en-AU/ipad-13/. To swap in
    // a recapture, re-export each PNG with the same name:
    // magick <frame>.png -resize 700x -quality 80 public/pastimery/frames/<frame>.webp
    frames: [
        { file: "01-today", alt: "Today's puzzle, ready when you are." },
        { file: "02-jigsaw", alt: "Pieces that click into place." },
        { file: "04-match", alt: "Match gems at your own pace." },
        { file: "06-memory", alt: "Turn over pairs from every picture." },
    ],
    bundleId: "com.sammykins.puzzler",
    subscription: "Puzzle Pass",
    subscriptionProductId: "com.sammykins.puzzler.puzzlepass.monthly",
    supportEmail: "pastimery@sammykins.au",
    policiesUpdated: "2 December 2026",
    appleEula: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    applePrivacy: "https://www.apple.com/legal/privacy/",
    appleCancel: "https://support.apple.com/118428",
    appleRefund: "https://support.apple.com/118223",
};

