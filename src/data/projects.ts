import {Project} from "@/lib/types.ts";

export const projects: (Project & {
    longDescription: string;
    features: string[];
    challenges: string[];
    gallery: string[];
    role: string;
    kind: "client" | "side";
    /** Tools and infrastructure found in the project's own repo; shown on its page, not on the card. */
    tools?: string[];
    year: number;
    duration?: string;
    /** Hero gradient for the project's page, taken from its cover: [from, to]. */
    brand?: [string, string];
    /** A sister app, shown in a section of its own on the project's page. */
    sister?: {name: string; tagline: string; description: string; features: string[]; technologies: string[]; image: string; imageAlt: string; url: string};
})[] = [
    {
        id: 1,
        year: 2023,
        kind: "client",
        slug: "simply-earth-store",
        brand: ["#ec8a80", "#b5473f"],
        tools: ["Laravel Nova", "Laravel Horizon", "Redis", "Bugsnag", "Vite", "Sass", "jQuery", "TypeScript", "Nuxt.js", "Docker", "Cloudflare", "Envoyer", "Laravel Forge", "Zapier", "Git", "Github", "NPM", "Claude Code", "Laravel Telescope", "Alpine.js", "Claude"],
        title: "Simply Earth Store",
        description: "Full-featured e-commerce platform with subscription management, inventory tracking, and comprehensive analytics dashboard. Built with Laravel backend and Vue.js frontend for optimal performance.",
        longDescription: "SimplyEarth is a comprehensive e-commerce platform specializing in essential oils and wellness products. The platform features a sophisticated subscription management system that handles recurring orders, inventory tracking with real-time updates, and a comprehensive analytics dashboard for business intelligence. The system processes thousands of orders monthly and integrates with multiple payment gateways, shipping providers, and marketing automation tools. Built with Laravel for robust backend functionality and Vue.js for dynamic frontend interactions, the platform delivers exceptional performance and user experience.",
        image: "/images/se-cover.png",
        gallery: [
            "/images/se-cover.png", "/images/se-admin.png",
            "/images/se-preview.png",
            "/images/se-category.png",
            "/images/se-profile.png",
        ],
        technologies: ["Laravel", "Vue.js", "MySQL", "PHP", "ES6", "Tailwind", "Inertia.js"],
        features: [
            "Subscription Management System",
            "Advanced Analytics Dashboard",
            "Multi-payment Gateway Integration",
            "Automated Marketing Tools",
            "Customer Portal",
            "Order Management System",
            "Shipping Integration"
        ],
        challenges: [
            "Handling high-volume subscription processing",
            "Inventory synchronization",
            "Complex pricing rules and discounts",
            "Integration with multiple third-party services"
        ],
        role: "Full Stack Developer",
        duration: "September 2021 - Present",
        liveUrl: "https://simplyearth.com"
    },
    {
        id: 2,
        year: 2024,
        kind: "client",
        slug: "nature-packaged-erp",
        brand: ["#f7b234", "#c46a08"],
        tools: ["Laravel Horizon", "Redis", "Bugsnag", "TailwindCSS", "Vite", "Docker", "Cloudflare", "Laravel Forge", "Git", "Github", "NPM", "Claude Code"],
        title: "Nature Packaged ERP (Simply Earth)",
        description: "Nature Packaged ERP is a Laravel and Filament-based system for managing inventory, building products with BOM, and syncing stock with external platforms—built for efficient, scalable operations.",
        longDescription: "Nature Packaged ERP is a Laravel and Filament-based enterprise system designed to streamline inventory and production processes for natural product businesses. It enables efficient tracking of inventory, supports product assembly using Bills of Materials (BOM), and ensures stock levels stay accurate through seamless syncing with external platforms. The system is built for flexibility, scalability, and smooth backend operations.",
        image: "/images/np-cover.png",
        gallery: [
            "/images/np-cover.png", "/images/np-login.png",
            "/images/np-products.png",
            "/images/np-form.png",
            "/images/np-mobile.png"
        ],
        technologies: ["Laravel", "Filament", "PostgreSQL", "PHP", "MSSQL", "Livewire"],
        features: [
            "Inventory Management",
            "Bill of Materials (BOM)",
            "Product Assembly",
            "External Stock Syncing",
            "Real-Time Inventory Updates",
            "Modular Product Tracking"
        ],
        challenges: [
            "Real-time stock synchronization with external platforms",
            "Dynamic BOM handling during production",
            "Scalable inventory structure for natural products"
        ],
        role: "Full Stack Developer",
    },
    {
        id: 3,
        year: 2025,
        kind: "client",
        slug: "small-town-ev-admin",
        brand: ["#3f7ef0", "#16348f"],
        tools: ["Inertia.js", "Vue.js", "TailwindCSS", "Vite", "Bugsnag", "Docker", "Git", "Github", "NPM", "Alpine.js"],
        title: "Small Town EV Admin",
        description: "Admin dashboard for managing EV products, inventory, customer reservations, warranty processing, and supplier-managed items. Built to streamline backend operations and support efficient electric vehicle retail and logistics workflows.",
        longDescription: "The Small Town EV Admin Page is a backend management system built with Laravel, Filament, and Livewire. It provides administrators with powerful tools to manage electric vehicle products and inventory, reserve carts for customers, process warranties, and handle supplier-based products efficiently. Designed to support a growing EV business, the platform streamlines operations with a clean and user-friendly interface. PostgreSQL is used for robust data handling, ensuring high performance and reliability.",
        image: "/images/ev-cover.png",
        gallery: [
            "/images/ev-cover.png", "/images/ev-login.png",
            "/images/ev-manage.png",
            "/images/ev-reserve.png",
            "/images/ev-warranty.png",
        ],
        technologies: ["Laravel", "Filament", "Livewire", "PostgreSQL", "PHP"],
        features: [
            "Product and Inventory Management",
            "Cart Reservation for Customers",
            "Warranty Handling",
            "Supplier Product Management",
            "Real-time Data Interaction with Livewire",
            "Admin-friendly Dashboard"
        ],
        challenges: [
            "Managing real-time cart reservations",
            "Integrating supplier product structures",
            "Optimizing dashboard UX for admin users"
        ],
        role: "Full Stack Developer",
    },
    {
        id: 4,
        year: 2021,
        kind: "client",
        title: "Natural Creator School",
        slug: "natural-creator-school",
        brand: ["#a6c46e", "#5b8234"],
        tools: ["Git", "Github"],
        description: "Educational platform for essential oil creators, built with WordPress and Divi for a user-friendly learning experience.",
        longDescription: "Natural Creator School is an educational website built using WordPress and the Divi theme by Elegant Themes. It serves as an online learning platform tailored for essential oil enthusiasts and influencers. The site features a clean, responsive design, custom landing pages, course content structure, and intuitive navigation to enhance the learning experience. It supports blog posts, video embeds, and sign-up flows to onboard new creators into the Simply Earth ecosystem.",
        image: "/images/nc-cover.png",
        gallery: [
            "/images/nc-cover.png", "/images/nc-home.png",
            "/images/nc-course.png",
            "/images/nc-form.png",
            "/images/nc-team.png"
        ],
        technologies: ["WordPress", "Divi", "PHP", "HTML", "CSS"],
        features: [
            "Custom Page Design using Divi Builder",
            "Responsive Layout",
            "Online Learning Structure",
            "Blog and Video Integration",
            "Lead Capture and Onboarding Flow",
            "SEO-Friendly Architecture"
        ],
        challenges: [
            "Designing a learning platform within WordPress constraints",
            "Customizing Divi components for brand alignment",
            "Ensuring mobile responsiveness and performance"
        ],
        role: "Web Designer & Developer",
        liveUrl: "https://simplyearthcreatorschool.com/"
    },
    {
        id: 5,
        year: 2022,
        kind: "client",
        slug: "beacon-mobile-app",
        brand: ["#7a3cf0", "#1d1050"],
        tools: ["Laravel Nova", "Laravel Horizon", "GraphQL", "Redis", "PostgreSQL", "TailwindCSS", "TypeScript", "Sass", "Docker", "Git", "Github", "NPM"],
        title: "Beacon Mobile App",
        description: "Mobile marketing app for Solgen with rankings, team stats, video training, and real-time updates.",
        longDescription: "Beacon is a cross-platform mobile application built for Solgen’s marketing team to track performance, access training materials, and stay engaged. Developed using Vue.js, Ionic, and Capacitor for the frontend and powered by a Laravel backend, the app delivers a native-like experience on both iOS and Android. Users can view their current rankings, monitor team performance, and access structured video courses. The app also features a built-in calendar for events, real-time notifications, and a leaderboard to encourage motivation and team engagement. Designed to enhance productivity and training among Solgen’s sales force, Beacon brings together learning, metrics, and communication in one seamless platform.",
        image: "/images/sg-cover.png",
        gallery: [
            "/images/sg-cover.png", "/images/sg-home.png",
            "/images/sg-stats.png",
            "/images/sg-news.png",
            "/images/sg-course.png"
        ],
        technologies: ["Vue.js", "Ionic", "Capacitor", "Laravel", "PHP"],
        features: [
            "Personal and Team Ranking Stats",
            "Video Training Courses",
            "Event Calendar",
            "Push Notifications",
            "Team Leaderboards",
            "Cross-Platform Mobile Support"
        ],
        challenges: [
            "Integrating real-time stats from the Laravel backend connected to Salesforce",
            "Building training and category modules with search functionality",
            "Handling API interface changes to maintain backward compatibility",
            "Ensuring smooth performance across devices"
        ],
        role: "Full Stack Developer",
    },
    {
        id: 6,
        year: 2020,
        kind: "client",
        slug: "treat-anyone-app",
        brand: ["#86a99e", "#1f4f41"],
        tools: ["RxJS", "Sass", "Jira", "Git", "Github", "NPM"],
        title: "TreatAnyone App",
        description: "Web application for mental health professionals to manage consultations, scheduling, referrals, and reports.",
        longDescription: "TreatAnyone is a feature-rich web application designed for mental health practitioners to manage every aspect of their practice in one place. Built using Angular, TypeScript, GraphQL, and Bootstrap, the platform offers a modern and responsive interface that simplifies day-to-day operations for clinics and solo practitioners. Key features include consultation tracking, appointment scheduling, staff and referral management, and the ability to generate detailed clinical reports. The system also allows seamless internal collaboration and improves patient care workflows by integrating essential administrative and clinical tools. The use of GraphQL ensures efficient data fetching and updates, while Angular and Bootstrap provide a dynamic and mobile-friendly user experience.",
        image: "/images/ta-cover.png",
        gallery: [
            "/images/ta-cover.png", "/images/ta-login.png",
            "/images/ta-tasks.png",
            "/images/ta-calendar.png",
            "/images/ta-form.png",
        ],
        technologies: ["Angular", "TypeScript", "GraphQL", "Bootstrap"],
        features: [
            "Consultation Management",
            "Appointment Scheduling",
            "Staff and Referral Management",
            "Clinical Report Generation",
            "Responsive UI for Desktop and Mobile",
            "GraphQL Data Integration"
        ],
        challenges: [
            "Converting static templates to Angular components efficiently",
            "Creating reusable polymorphic components for complex UI logic",
            "Building a flexible and dynamic custom report builder"
        ],
        role: "Frontend Developer",
    },
    {
        id: 7,
        year: 2026,
        kind: "side",
        slug: "catsnip",
        brand: ["#3d7cec", "#1f47b8"],
        tools: ["Git", "Github", "Claude Code"],
        title: "Catsnip — Screenshot & Annotate",
        description: "Privacy-first Chrome extension (Manifest V3) to capture any region — inside or outside the browser — then crop, annotate with numbered steps, OCR, copy, and save. Everything stays on your device.",
        longDescription: "Catsnip is a Manifest V3 Chrome extension for capturing and marking up anything on screen. It offers four capture modes — drag a region, the visible tab, a full scrollable page (scroll-and-stitch), or any display or app window via the OS picker, even with the browser hidden. The built-in editor lets you crop and annotate with arrows, shapes, freehand pen, highlighter, text, blur/redact, and numbered step markers (1, 2, 3…) that renumber themselves when one is deleted, with full undo/redo and editable elements, then frame snips on gradient backgrounds. Crops and stitched full pages are pixel-exact, even across displays and at 125%/150% scaling. Text recognition runs fully offline against a vendored Tesseract engine — either select-to-copy straight off the image (like macOS Live Text) or extract all text to a side panel — and never brings back text you have since blurred. Snips, even large full-page ones, can be copied, saved as PNG/JPEG, or exported together as a ZIP. Built privacy-first: no network, no analytics, no remote code — captured pixels never leave the device.",
        image: "/images/cs-cover-v2.png",
        gallery: [
            "/images/cs-cover-v2.png",
            "/images/cs-1.png",
            "/images/cs-2-v2.png",
            "/images/cs-3.png",
            "/images/cs-4.png",
            "/images/cs-5.png",
        ],
        technologies: ["JavaScript", "Chrome Extension", "Manifest V3", "Canvas API", "Tesseract.js", "OffscreenCanvas"],
        features: [
            "Four capture modes (region, visible, full page, screen/window)",
            "Annotate: arrows, shapes, pen, highlighter, text, blur/redact",
            "Numbered step markers that renumber themselves",
            "Annotations stay editable, also after a crop, with undo/redo",
            "Offline OCR (vendored Tesseract) with select-to-copy",
            "Background framing with gradient presets",
            "Copy, save PNG/JPEG at 1× or 2×, or export all as a ZIP",
            "Keyboard and screen-reader friendly editor",
            "Private by design — nothing leaves the device"
        ],
        challenges: [
            "Capturing a clean region shot without the selection UI in the result",
            "Pixel-exact crops and seam-free scroll-and-stitch at fractional display scaling",
            "Running Tesseract OCR fully offline from vendored local files",
            "Hosting desktop capture in a stable editor tab (popups lose focus)"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/catsnip/",
        githubUrl: "https://github.com/artfred16/catsnip"
    },
    {
        id: 8,
        year: 2026,
        kind: "side",
        slug: "tabbyshot",
        brand: ["#6767e6", "#3b35ad"],
        tools: ["Git", "Github", "Claude Code"],
        title: "Tabbyshot — Multi-Viewport Screenshots",
        description: "Chrome extension (Manifest V3) that screenshots any page across multiple device viewports, in light or dark mode, in one click, then exports them as separate images, a ZIP, or a single PDF.",
        longDescription: "Tabbyshot is a Manifest V3 Chrome extension that renders the active tab at multiple device sizes and screenshots each in one click. It ships common viewport presets (iPhone SE, iPhone 14 Pro, Pixel 7, iPad Mini/Pro, Laptop, Full HD, QHD), supports custom viewports, and persists your list via chrome.storage. It captures full-page or visible-area as PNG or JPEG, can force the page's light or dark color scheme (or follow the browser) so both themes can be shot regardless of the OS setting, previews every shot as a thumbnail (rename, include/exclude), and exports as images, a ZIP, or a single PDF — one page per viewport, embedding JPEG when it is smaller. Two capture engines are chosen automatically per page: a high-fidelity hidden engine via chrome.debugger (CDP device emulation), and an iframe fallback in the results tab that re-injects the session cookie so logged-in pages render logged-in even when other extensions block the debugger. Those network rules apply only to the capture tab and are removed when it ends, and the extension no longer needs the tabs permission. It also auto-hides cookie banners and floating bars for clean shots.",
        image: "/images/tb-cover-v2.png",
        gallery: [
            "/images/tb-cover-v2.png",
            "/images/tb-1.png",
            "/images/tb-2.png",
            "/images/tb-3.png",
            "/images/tb-4.png",
        ],
        technologies: ["JavaScript", "Chrome Extension", "Manifest V3", "Chrome DevTools Protocol", "pdf-lib", "JSZip"],
        features: [
            "One-click capture across multiple device viewports",
            "Common presets plus custom viewports (persisted)",
            "Export and import custom viewports as a file",
            "Full-page or visible-area, PNG or JPEG",
            "Light / Dark / Auto color scheme capture",
            "Thumbnail preview with rename and include/exclude",
            "Export as images, a ZIP, or a single PDF",
            "Auto-hide cookie banners and floating bars",
            "Logged-in capture via session-cookie re-injection, scoped to the capture tab"
        ],
        challenges: [
            "Two capture engines with automatic per-page fallback",
            "Keeping pages logged-in when the debugger is blocked by other extensions",
            "Reliable per-viewport widths including real mobile emulation",
            "Packaging multi-page PDFs with per-image JPEG/PNG selection"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/tabbyshot/",
        githubUrl: "https://github.com/artfred16/tabbyshot-extension"
    },
    {
        id: 9,
        year: 2026,
        kind: "side",
        slug: "meowdo",
        brand: ["#4f88f0", "#2448c4"],
        tools: ["Git", "Github", "Claude Code"],
        title: "Meowdo — To-dos & Reminders",
        description: "Privacy-first Chrome extension (Manifest V3) for fast to-do lists: organize into lists, see what's left on the toolbar badge, and get optional reminders that can repeat on almost any schedule — all on your device.",
        longDescription: "Meowdo is a Manifest V3 Chrome extension that keeps your tasks one click away in the toolbar. Capture a task in a keystroke, group tasks into as many lists as you like (Work, Home, Shopping…) or view all at once, and see how many are left right on the toolbar badge. Complete tasks, filter by All / Active / Done, edit in place, and clear completed. Any task can carry an optional reminder — pick a preset (in 30 minutes, 1 hour, this evening, tomorrow) or an exact date/time — and can repeat every day, on weekdays, every week, every month, or every few days, weeks or months, at the same local time even across daylight-saving changes. When it's due Meowdo delivers three cues: a system notification (with Mark done / Snooze), a prominent on-screen alert window, and a built-in Web Audio chime that sounds the same on Windows, Linux, and macOS. Because alarms persist and wake the service worker, a reminder that falls due while Chrome is closed is delivered on next start; snooze runs from 5 minutes to a day, and snoozing a repeating reminder delays only that occurrence, and a completed repeating task returns to the list on schedule. Built privacy-first: no account, no sync server, no analytics, no remote code — tasks live in chrome.storage.local on-device only, and can be saved to and imported from a backup file.",
        image: "/images/md-cover-v2.png",
        gallery: [
            "/images/md-cover-v2.png",
            "/images/md-1-v130.png",
            "/images/md-2-v130.png",
            "/images/md-3-v130.png",
            "/images/md-4-v130.png",
        ],
        technologies: ["JavaScript", "Chrome Extension", "Manifest V3", "chrome.storage", "chrome.alarms", "Web Audio API"],
        features: [
            "Quick capture with a live toolbar badge count",
            "Multiple lists — switch or view all at once",
            "Complete, filter (All / Active / Overdue / Done), clear completed",
            "Undo for deleted, cleared and moved tasks",
            "Dark mode that follows the system",
            "Edit tasks in place",
            "Optional reminders — presets or an exact date/time",
            "Repeating reminders — daily, weekdays, weekly, monthly, or custom",
            "Backup file — export and import lists and tasks",
            "System notification + on-screen alert + cross-platform chime",
            "Reminders fire even if Chrome was closed",
            "Keyboard friendly, with visible focus and Esc to close",
            "Private by design — nothing leaves the device"
        ],
        challenges: [
            "Reliable reminders via persistent chrome.alarms waking the service worker",
            "DST-safe repeat scheduling without drift after a snooze",
            "Playing a cross-platform chime from a worker through an offscreen document",
            "Keeping popup and worker in sync on one chrome.storage.local model",
            "On-screen alert window as a fallback when OS notifications are blocked"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/meowdo/",
        githubUrl: "https://github.com/artfred16/meowdo"
    },
    {
        id: 10,
        year: 2026,
        kind: "side",
        slug: "whisker-shutter",
        brand: ["#fbb04e", "#e2701c"],
        tools: ["React", "Git", "Github", "NPM", "Claude Code"],
        title: "Whisker Shutter — Photo Editor",
        description: "Cross-platform (iOS + Android) photo editor built with Expo and React Native, using GPU-accelerated Skia to convert, crop, filter, blur/redact, and watermark — all on-device, so photos never leave the phone.",
        longDescription: "Whisker Shutter is a cross-platform photo editor for iOS and Android, built with Expo (SDK 57) and React Native and powered by React Native Skia for GPU-accelerated image processing. Every edit happens on-device — photos never leave the phone. From the home menu: Convert & Resize (read HEIC/JPG/PNG, export as JPG/PNG/WEBP/BMP with quality and scale controls), Crop & Rotate (a draggable, resizable crop box with aspect-ratio presets plus rotate and flip), Color & Filters (brightness/contrast/saturation/warmth sliders plus one-touch looks via Skia color matrices), Blur & Markup (paint over regions to blur or pixelate — to hide faces or sensitive info — or draw freehand annotations in any color), and Watermark (stamp custom text or a logo with a 3×3 placement grid, size and opacity). Every editor can save to the photo library and share via the OS share sheet. A small custom 24-bit BMP encoder feeds from Skia's raw pixels for lossless export.",
        image: "/images/ws-cover-v2.png",
        gallery: [
            "/images/ws-cover-v2.png",
            "/images/ws-shots-1.png",
            "/images/ws-shots-2.png",
        ],
        technologies: ["React Native", "Expo", "TypeScript", "Skia", "Reanimated"],
        features: [
            "Convert & resize — HEIC/JPG/PNG in; JPG/PNG/WEBP/BMP out",
            "Convert many photos at once, to the gallery or one ZIP",
            "Crop & rotate with aspect-ratio presets, rotate and flip",
            "Color & filters (brightness/contrast/saturation/warmth + one-touch looks)",
            "Blur or pixelate regions to hide faces / sensitive info",
            "Freehand markup and annotations",
            "Cat stickers and emoji to move, resize and turn",
            "Text or logo watermark with 3×3 placement, size, opacity",
            "Save to the photo library and share via the OS share sheet",
            "GPU-accelerated and fully on-device — photos never leave the phone"
        ],
        challenges: [
            "GPU image pipeline with React Native Skia (color matrices, blur, full-res export)",
            "Crop and drawing gestures via gesture-handler + Reanimated worklets",
            "HEIC input decoding and a custom 24-bit BMP encoder for lossless export",
            "Keeping all processing on-device across iOS and Android"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/whisker/",
        githubUrl: "https://github.com/artfred16/whisker-shutter"
    },
    {
        id: 11,
        year: 2026,
        kind: "side",
        slug: "monieover",
        brand: ["#2ed098", "#0f8c64"],
        tools: ["React", "Git", "Github", "NPM", "Claude Code"],
        title: "Monieover — Quick Money Sheets",
        description: "Cross-platform (iOS + Android) Expo app for jotting down money fast: quick + and − lines with a note that add up to a live balance, organized into folders and tags, autosaved on-device.",
        longDescription: "Monieover (\"the money left over\") is a phone app for jotting down money as quickly as you'd type into a spreadsheet. Each sheet is a two-column list of amounts and descriptions that adds up to a live balance, with In and Out totals right under the last line. Entry is spreadsheet-style: there's always a blank row at the end, Enter moves from amount to description to the next row, typing \"-\" makes a line negative, and a new row copies the sign of the row above. Nothing ever needs saving: every keystroke is autosaved, and empty sheets are discarded. Sheets live in coloured folders (General, Household and Lending to start, with one-tap suggestions for more) and can carry any number of coloured tags. The home screen shows recent sheets, folders and tags, with search by title. A Lending sheet works as an IOU tracker: the balance is what's still owed. The app follows each platform's conventions (Material icons and a floating action button on Android, Notes-style header buttons on iOS), supports light, dark and system themes, and guards against data loss: deleting a sheet asks first, each sheet can be set to Ask first, Quick or Locked for deleting lines, and every line delete can be undone. It's built for Filipino users, with ₱ as the default currency.",
        image: "/images/mo-cover-v2.png",
        gallery: [
            "/images/mo-cover-v2.png",
            "/images/mo-1-v110.png",
            "/images/mo-2.png",
            "/images/mo-3-v110.png",
        ],
        technologies: ["React Native", "Expo", "TypeScript", "Expo Router", "SQLite"],
        features: [
            "Quick + / − lines with a note and a live balance (In / Out totals)",
            "Spreadsheet-style entry: Enter to move on, \"-\" to flip the sign",
            "Autosave everything, with no Save button",
            "Coloured folders, up to three deep, and tags, recent sheets and search by title",
            "Hashtags in notes, each with its own total",
            "Sums in the amount, and lists pasted in as a sheet",
            "Lending sheets double as IOU trackers",
            "Light, dark and system themes",
            "Safe deleting: confirm, per-sheet lock, undo and Recently deleted",
            "Platform-native look on iOS and Android"
        ],
        challenges: [
            "Autosave that never drops a keystroke (debounced writes flushed on leave)",
            "Sync-ready SQLite schema: UUIDs, soft deletes, integer centavos, versioned migrations",
            "Keeping the line being typed above the keyboard with Android edge-to-edge",
            "Matching each platform's conventions from one codebase"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/monieover/"
    },
    {
        id: 12,
        year: 2026,
        kind: "side",
        slug: "satchel",
        brand: ["#3aa9ea", "#1968a9"],
        tools: ["Vite", "Ubuntu", "Git", "Github", "NPM", "Claude Code"],
        title: "Satchel — Clipboard Manager",
        description: "Cross-platform (macOS, Windows, Linux) desktop clipboard manager built with Tauri 2 and Svelte 5: everything you copy, one shortcut away, with rich previews for code, links, colors, rich text, images and files.",
        longDescription: "Satchel is a desktop clipboard history manager for macOS (Apple Silicon and Intel), Windows and Linux, built with a Rust core on Tauri 2 and a Svelte 5 interface. It keeps everything you copy and shows it with real previews: syntax-highlighted code, link chips, color swatches, sanitized rich text (HTML and RTF), image thumbnails with dimensions and size, and files with their system icons. Press ⌘⇧V (Ctrl+Shift+V on Windows and Linux), pick an item, and Satchel puts it back on the clipboard, returns focus to the app you were using and pastes it for you. It's keyboard first: Enter pastes in the original format, Shift+Enter pastes as plain text, ⌘1–9 paste the first nine items, and Space enlarges a preview. The panel can sit on any edge of the screen or float in the center, as large cards or compact rows with a preview pane. History is searchable with SQLite full-text search, filterable by Text, Images, Files or Pinned, and pinned items are never evicted. Privacy is built in: history stays on the machine, entries that password managers mark as concealed are skipped, apps can be ignored, and the only network call is an optional daily update check. Installers for every platform (.dmg, .msi/.exe, .AppImage, .deb) are built in CI on each tagged release.",
        image: "/images/sa-cover-v2.png",
        gallery: [
            "/images/sa-cover-v2.png",
            "/images/sa-1.jpg",
            "/images/sa-2.jpg",
            "/images/sa-3-v021.jpg",
        ],
        technologies: ["Tauri", "Rust", "Svelte", "TypeScript", "SQLite"],
        features: [
            "Rich previews: highlighted code, links, color swatches, rich text, images and files",
            "Global shortcut (⌘⇧V / Ctrl+Shift+V) that pastes into the app you were using",
            "Keyboard first: ↵ paste, ⇧↵ plain text, ⌘1–9 quick paste, Space to enlarge",
            "Search plus Text / Images / Files / Pinned filters",
            "Panel on any edge or in the center, as cards or compact rows",
            "Pins in your own order that survive clearing the history",
            "Snippets that fill in the date, the time or the last copy",
            "Paste a text in upper case, trimmed or on one line, or several items together",
            "Skips password-manager entries; ignore list and pause capture",
            "Native installers for macOS, Windows and Linux with in-app updates"
        ],
        challenges: [
            "Per-OS clipboard code for rich text and file lists (NSPasteboard, Win32 CF_HTML/CF_HDROP, X11 targets)",
            "Simulating the paste keystroke and handing focus back to the previous app",
            "Opening the panel in under 100 ms even with a full history",
            "Clipboard watching and global shortcuts under Wayland's restrictions"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/satchel/"
    },
    {
        id: 13,
        year: 2026,
        kind: "side",
        slug: "chatabby",
        brand: ["#21cfc3", "#0a6777"],
        tools: ["Vite", "Git", "Github", "NPM", "Claude Code"],
        title: "Chatabby — Multi-Account Chat Desktop App",
        description: "Desktop app for Mac, Windows and Linux built with Electron, Svelte 5 and TypeScript that keeps several Messenger, WhatsApp, Instagram, Threads, Telegram and Discord accounts side by side, with video calls that shrink to a floating window.",
        longDescription: "Meta retired the Messenger desktop app in December 2025, so I built Chatabby: a home for chats outside the browser. A Slack-style rail holds as many Messenger, WhatsApp, Instagram, Threads, Telegram and Discord accounts as you like, each in its own isolated session with its own profile picture, unread badge and notifications. When you look away from a Messenger video call, its window shrinks to a floating video that stays on top, in the size you choose, and expands again with a click, all without the call reconnecting. You can pick the camera, microphone and speaker, and change them in the middle of a call; share a screen or a single window; take a screenshot and paste it into the chat; and mute from any app with a shortcut. It wraps each service's official website, has no server and no tracking, and isn't affiliated with any of them.",
        image: "/images/ch-cover.png",
        gallery: [
            "/images/ch-cover.png",
            "/images/ch-1-v016.jpg",
            "/images/ch-4-v016.jpg",
            "/images/ch-2.jpg",
            "/images/ch-3-v016.jpg",
        ],
        technologies: ["Electron", "Svelte", "TypeScript", "WebRTC"],
        features: [
            "Messenger, WhatsApp, Instagram, Threads, Telegram and Discord accounts in one window, each signed in separately",
            "Floating video calls: small, medium, large or any custom size",
            "Camera, microphone and speaker switching during a call",
            "Screen and window sharing with a built-in picker",
            "Screenshots that paste straight into the chat",
            "Per-account badges, notifications, mute and work hours, plus Do not disturb that silences message sounds",
            "Accounts that reopen by themselves after a connection or service problem",
            "Global mute shortcut, menu bar icon and ⌘1–9 account switching"
        ],
        challenges: [
            "Replacing live WebRTC tracks mid-call while keeping the page's own mute button truthful",
            "Turning a call window into a floating video without reconnecting the call",
            "Isolating accounts while keeping background ones receiving messages",
            "Testing calls automatically with simulated devices and a local peer connection"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/chatabby/"
    },
    {
        id: 14,
        year: 2026,
        kind: "side",
        slug: "calicroon",
        oldSlugs: ["purraoke"],
        brand: ["#b439d2", "#450c65"],
        tools: ["Docker", "Git", "Github", "Claude Code"],
        title: "Calicroon — Karaoke App for TV, Phone & Desktop",
        description: "Karaoke app for Google TV, Android, Mac, Windows and Linux built from one Kotlin codebase, with a shared queue, search while a song plays, and phones as remotes through a QR code.",
        longDescription: "Calicroon turns any screen in the room into a karaoke machine where everyone gets a turn. It searches and plays karaoke videos from the web, and keeps the current song on screen while you look for the next one. Friends scan a QR code and add, skip or remove songs from their own phone's browser, on Android or iPhone, with nothing to install: the app runs a small web server on the home Wi-Fi and keeps every phone up to date live. One Kotlin codebase serves Google TV, Android phones and tablets, and computers, with a layout for each: large focusable cards for a TV remote, touch controls for phones, and mouse and keyboard shortcuts for desktops. The queue survives closing the app, and a stopped song resumes where it left off. The installed app is a personal project for home use and is not available for download.",
        image: "/images/cn-cover.png",
        gallery: [
            "/images/cn-cover.png",
            "/images/cn-1.jpg",
            "/images/cn-2.jpg",
            "/images/cn-3.jpg",
            "/images/cn-4.jpg",
            "/images/cn-5.jpg",
        ],
        technologies: ["Kotlin", "Compose Multiplatform", "Android TV", "Ktor", "Media3", "libmpv"],
        features: [
            "Search and queue songs without stopping the one that is playing",
            "Phones join by QR code and control the shared queue from the browser",
            "Separate layouts for TV remote, touch, and mouse and keyboard",
            "Song suggestions based on what is playing and queued",
            "Queue and position kept when the app closes",
            "Five color themes that the phone page follows"
        ],
        challenges: [
            "Sharing the queue, screens and phone remote between Android and three desktop systems",
            "Drawing libmpv video frames inside a Compose window so panels can sit on top",
            "Keeping many phones in sync with live updates and clean reconnects",
            "Building Windows and Linux installers from a Mac"
        ],
        sister: {
            name: "Calicroon Web",
            tagline: "The same shared queue, in any browser.",
            description: "A separate web app that anyone can open, with nothing to install and no account. Songs play in YouTube's own player, and phones join over the internet by scanning a QR code, so they don't need to be on the same Wi-Fi. It runs on Cloudflare: a Worker looks up songs through YouTube's official API, and a Durable Object for each party passes messages between the big screen and the phones.",
            features: [
                "Search and queue songs while one plays",
                "Phones join by QR code from any network",
                "Suggestions while you type",
                "Your own karaoke files, which stay on your device"
            ],
            technologies: ["JavaScript", "Cloudflare Workers", "Durable Objects", "WebSockets", "YouTube Data API"],
            image: "/images/cn-web-2.jpg",
            imageAlt: "Calicroon Web on a big screen, with the phone remote in front",
            url: "https://artfred16.github.io/releases/calicroon-web/"
        },
        role: "Developer",
        duration: "2026"
    },
    {
        id: 15,
        year: 2026,
        kind: "side",
        slug: "pawnorama",
        brand: ["#e577a7", "#902058"],
        tools: ["Git", "Github", "Claude Code"],
        title: "Pawnorama — Live Wallpapers for Mac, Windows, Linux and Android",
        description: "Apps for macOS (Swift and SwiftUI), Windows and Linux (Rust, Tauri and Svelte) and Android (Kotlin) that play live wallpapers behind your icons, sharing one gallery of painted scenes that needs no server. An early iPad and iPhone version (SwiftUI) plays the same scenes full screen, and a web page (plain JavaScript) lets you preview every wallpaper first. Your own videos work too.",
        longDescription: "Pawnorama brings Mac, Windows and Linux desktops and Android home screens to life: rain falls on a lantern-lit street, stars shine over a lake, a cat naps by the fire, all behind the icons. On the Mac it lives in the menu bar and pauses by itself when a window covers the desktop, when the screen is locked and in Low Power Mode. The Windows version draws straight behind the desktop icons with Direct3D and DirectComposition, puts itself back when Explorer restarts, and pauses by itself too. The Linux version finds the right way for each desktop: a layer behind the windows on Sway and KDE, and a desktop window under the icons on GNOME and Cinnamon, with no extension to install. The Android version is a small native app of its own, under 1 MB, that sets the same scenes as real live wallpapers on tablets and phones and keeps the main subject in view on tall screens. Before installing anything, people can preview every wallpaper full screen in their browser. The iPad and iPhone version is an early beta, tested only in simulators so far. Apple doesn't let apps set moving wallpapers there, so it works as a moving picture frame instead: a scene fills the screen while the app is open, with a clock if you like. It is installed from a computer with Sideloadly. The gallery is a plain list on GitHub Pages, so new wallpapers reach everyone without an app update or a server, and every download is checked before it is used. Anyone can publish a gallery of their own the same way, with a guide inside the Mac, Windows and Linux apps. The wallpapers are painted with an AI image model running on my own Mac, then animated in Python into seamless 20-second loops. Two of them star Coco and Gojo, two real kittens, with their own collars and their names carved in the tree. No accounts, no ads and no tracking.",
        image: "/images/pw-cover.png",
        gallery: [
            "/images/pw-cover.png",
            "/images/pw-1-v021.jpg",
            "/images/pw-7.jpg",
            "/images/pw-5.jpg",
            "/images/pw-6.jpg",
            "/images/pw-8.jpg",
            "/images/pw-9.jpg",
            "/images/pw-10.jpg",
            "/images/pw-11.jpg",
            "/images/pw-12.jpg",
            "/images/pw-13.jpg",
            "/images/pw-14.jpg",
            "/images/pw-2-v021.jpg",
            "/images/pw-3-v021.jpg",
            "/images/pw-4.jpg",
        ],
        technologies: ["Swift", "SwiftUI", "AppKit", "AVFoundation", "Rust", "Tauri", "Svelte", "Direct3D", "GTK", "GStreamer", "Kotlin", "Android", "Media3", "OpenGL ES", "JavaScript", "Service Workers", "IndexedDB", "Python", "PyTorch"],
        features: [
            "Live wallpapers behind the icons on Mac, Windows and Linux desktops and Android home screens",
            "A preview in the browser: every wallpaper, full screen, with nothing to install",
            "On iPad and iPhone, an early beta that turns the screen into a moving picture frame with a clock",
            "Gallery with city, nature and cat scenes, open to any theme and updated without a new app version",
            "Your own videos everywhere, GIFs on Mac, Windows and Linux, and web pages on Mac and Linux",
            "A playlist, or one wallpaper by day and another by night, and on the Mac one for each Space",
            "On Mac, Windows and Linux, one wallpaper for all monitors or one for each",
            "The apps pause when they can't be seen or the device is saving power",
            "On Mac, Windows and Linux, galleries made by other people, added by address",
            "On the Mac, a matching still picture, so the menu bar and desktop agree"
        ],
        challenges: [
            "Keeping playback light: about 4% of one processor core for a 2880x1620 video",
            "Knowing when the desktop is really hidden, so nothing plays unseen",
            "Making every movement repeat exactly, so a loop has no visible jump",
            "Drawing between the Windows wallpaper and the icons, which Windows has no official way to do",
            "One Linux app for desktops that each place windows and icons in their own way",
            "Reading lists made by strangers safely, with clear reasons when an entry can't be used"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/pawnorama/"
    },
    {
        id: 16,
        year: 2026,
        kind: "side",
        slug: "scratchpawd",
        brand: ["#8fc634", "#42770b"],
        tools: ["React", "Git", "Github", "NPM", "Claude Code"],
        title: "Scratchpawd — Handwritten Notes for Tablets",
        description: "Free note-taking app for Android tablets, iPad and iPhone, and for any computer in the browser, built with React Native and Skia. Write with a pen or finger, mark up PDF and Word files, record audio and export.",
        longDescription: "Scratchpawd is a notebook for tablets with every feature free. Write with a pen or a finger on ruled, grid, dotted, Cornell or music paper, open a PDF or Word worksheet and answer right on it, and keep the sound of a class in the same notebook. Handwriting turns into tidy typed text when you pause, and can be searched, all on the device itself. In the browser this needs one download and works in English. Notes export as PDF, pictures or text, and a backup file moves everything between the apps and the browser version, which also works offline. No account, no ads, and notes are not uploaded. This is an early beta: install it or open it from my downloads page. The iPad and iPhone app is installed from a computer with Sideloadly.",
        image: "/images/sp-cover-v035.png",
        gallery: [
            "/images/sp-cover-v035.png",
            "/images/sp-1-v035.jpg",
            "/images/sp-2-v035.jpg",
            "/images/sp-3-v035.jpg",
            "/images/sp-4-v035.jpg",
            "/images/sp-5-v035.jpg",
            "/images/sp-6-v035.jpg",
        ],
        technologies: ["React Native", "Expo", "TypeScript", "Skia", "Reanimated", "SQLite", "Kotlin", "ML Kit"],
        features: [
            "Pen, ballpoint, pencil, highlighter and laser pointer with size, smoothing and pressure",
            "Writing on PDF and Word files without changing the original",
            "Handwriting that turns into typed text by itself, and handwriting search",
            "A browser version from the same code, for iPad and computers, that works offline",
            "Shapes, ruler, layers, pictures, stickers and text in several fonts",
            "Audio recordings kept inside the notebook",
            "Export as PDF, pictures or text, and backup to one file"
        ],
        challenges: [
            "Drawing smooth ink while the pen moves, and keeping it sharp when zoomed in",
            "Turning Word files into pages on the tablet, with nothing uploaded",
            "Telling a pen from a resting hand and a drawing finger",
            "Saving each change soon enough that a closed app loses nothing"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/scratchpawd/"
    },
    {
        id: 17,
        year: 2018,
        kind: "client",
        slug: "aunicaj-pay",
        brand: ["#7fd35a", "#1d6f12"],
        tools: ["Redis", "Docker", "Bugsnag", "Sass", "Bitbucket", "Jira", "Git", "NPM"],
        title: "Aunicaj Pay — Online Payments and Services Platform",
        description: "Platform that let Filipino resellers offer bills payment, mobile load, game cards, CTPL insurance, bank cash-in and flight and hotel bookings from one wallet.",
        longDescription: "Aunicaj Pay let anyone in the Philippines become an online service provider. Members kept funds in a wallet and sold services to friends and neighbours with their own markup: bills payment for utilities such as Meralco, PLDT and Globe, mobile load and game cards, Cignal TV load, CTPL car insurance, Autosweep RFID top-ups, bank cash-in and cash-out, and airline tickets and hotel bookings. Packages from a free Basic tier up to Enterprise set each member's daily limits, and rebates were paid back on transactions. The platform was a Laravel API with a Nuxt.js client and admin, and connected to many outside providers for payments, e-loading, insurance and ticketing. I worked on it with a small team, mostly on those integrations: CTPL insurance, airtime through LoadCentral, flights through BiyaheKo, the Security Bank payment gateway, cash-in and cash-out, transaction callbacks, rebates and fund reports, plus some of the flight search screens.",
        image: "/images/au-cover.png",
        gallery: [
            "/images/au-cover.png",
            "/images/au-dashboard.jpg",
            "/images/au-hotel.jpg",
            "/images/au-flights.jpg",
        ],
        technologies: ["Laravel", "PHP", "Vue.js", "Nuxt.js", "MySQL", "REST/SOAP"],
        features: [
            "Wallet with cash-in and cash-out through banks and payment gateways",
            "Bills payment, mobile load, game cards and Cignal TV load",
            "CTPL car insurance and Autosweep RFID top-ups",
            "Airline ticket and hotel booking",
            "Member packages with daily limits, markups and rebates",
            "Admin reports for transactions and system funds"
        ],
        challenges: [
            "Connecting many outside providers, each with its own REST or SOAP API and error codes",
            "Keeping wallet balances right when a provider's answer is late, pending or fails",
            "Sending transaction results back to partners through callbacks"
        ],
        role: "Full-Stack Developer",
        duration: "April 2018 - February 2020",
    },
    {
        id: 18,
        year: 2026,
        kind: "side",
        slug: "copeecat",
        brand: ["#d97c42", "#8f3a14"],
        tools: ["Cloudflare", "Wrangler", "Git", "Playwright", "Claude Code"],
        title: "Copeecat — Coffee Chats for Slack Teams",
        description: "Slack bot that introduces coworkers for coffee chats, in pairs, small groups or all together, on a schedule. It remembers who has met, helps them pick a time, and gives admins a small website. Runs on Cloudflare Workers with plain JavaScript.",
        longDescription: "Copeecat matches the people in a Slack channel for coffee chats. A company can have several groupings side by side, such as pairs every second Monday and a group coffee once a month, each with its own name, channel and schedule. A grouping is made of pairs, groups of 3 to 8, a chosen number of groups, or everyone together. Each pair or group gets a group message with a question to start with, picks a time in Slack and adds it to their calendar, and is asked later whether they met. New faces come first, then those who met longest ago, and nobody is left out: with an odd number, one pair becomes a group of three. Anyone can skip a round or pause without leaving Slack. Admins sign in with Slack to a small website, where they set up the groupings, check, swap and approve who meets, see the history of every round, follow in totals how many chats met, and import a list of past pairings. Each company has its own workspace, and joins with an invite link that works once. The bot has no permission to read message history, and Slack tokens are stored encrypted. It runs on Cloudflare: a Worker handles Slack and the website, D1 holds the data, and a queue splits each round into many small jobs. The only package it needs is Cloudflare's own command line tool.",
        image: "/images/cc-v3-cover.png",
        gallery: [
            "/images/cc-v3-cover.png",
            "/images/cc-v3-1.jpg",
            "/images/cc-v3-2.jpg",
            "/images/cc-v3-3.jpg",
            "/images/cc-v3-4.jpg",
            "/images/cc-v3-5.jpg",
            "/images/cc-v3-6.jpg",
            "/images/cc-v3-7.jpg",
        ],
        technologies: ["JavaScript", "Slack API", "Cloudflare Workers", "D1", "Queues", "SQLite", "OAuth", "HTML", "CSS"],
        features: [
            "Pairs, groups of 3 to 8, a chosen number of groups, or everyone together",
            "Several groupings side by side, each with its own name, channel and schedule",
            "New faces first, as few repeats as possible, and nobody left out",
            "Pick a time in Slack, with buttons for Google, Outlook and Apple calendars",
            "Rounds that go out by themselves, or only after an admin approves them",
            "Swap two people, match everyone again or send a round right away",
            "History of every round, and import of past pairings from a spreadsheet",
            "Insights in totals, by grouping, period and how often they meet, without names",
            "Skip a round or pause for a while, right in Slack",
            "Invite links, so only invited companies can add it"
        ],
        challenges: [
            "Splitting big rounds into small jobs, because the free plan allows 50 outgoing calls per run",
            "Making sure nobody gets a message twice when a job stops halfway and runs again",
            "Keeping each company's data apart, with signed requests and sign-in through Slack",
            "Testing whole rounds, weeks of them, against a pretend Slack with a clock that can be moved"
        ],
        role: "Developer",
        duration: "2026",
        liveUrl: "https://artfred16.github.io/releases/copeecat/"
    },
];
