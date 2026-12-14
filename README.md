<div align="center">

# 📡 SignalDesk
### Dialog TV & Home Broadband Troubleshooting Guide

Signal down? Find the fix in seconds.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-0055FF?logo=framer&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

**[🌐 Live site](https://YOUR-VERCEL-URL.vercel.app)** ·
**[🐛 Report an issue](https://github.com/supunravidubandara/dialog-support-guide/issues)** ·
**[💡 Suggest a fix](https://github.com/supunravidubandara/dialog-support-guide/issues/new)**

</div>

> ⚠️ **Unofficial community project.** SignalDesk is not affiliated with,
> endorsed by, or sponsored by Dialog Axiata PLC. All product names belong to
> their respective owners. For account-specific issues, billing or technician
> visits, always use Dialog's official channels.

---

## ✨ What is this?

Most people only look for help when their TV or Wi-Fi has already stopped
working. SignalDesk puts the most common Dialog TV and Home Broadband fixes in
one fast, searchable, mobile-friendly website, with clear steps instead of long
manuals.

## 🧭 Features

### 📺 Dialog TV (`/dtv`)
- **Error code center.** Search codes such as E-04 to E-07, E-30, E-48/E-52 and E-50.
- **"What do you see?" finder.** Pick a symptom and jump to the matching fix.
- **Interactive checklists.** Tick off each step with a live progress bar.
- **Wait timer.** A countdown for faults that clear on their own, such as authorization.
- **Channel activation guide.** SMS, MyDialog app, USSD and web methods, plus a live SMS builder.
- **Activation troubleshooter.** A decision-tree wizard, an SMS format checker and a rescan guide.

### 🌐 Home Broadband (`/hbb`)
- **Problem diagnosis wizard** for no internet, slow speed, router login and Wi-Fi password recovery.
- **Signal advisor.** Tap the bars you see and get placement advice.
- **Data balance helper** with USSD steps and a copyable shortcut.
- **Router login guide** for `192.168.8.1`, with a progress tracker.
- **Slow internet checklist** and an expandable FAQ.

### 📱 Dialog App (`/dialog-app`)
- **Phone mockup walkthroughs** that show where to tap at each step.
- Tasks for Dialog TV (rescan, channels, bill payment) and Home Broadband (usage, add-ons, reload).
- **"No app? Use this instead"** fallbacks with SMS and USSD routes.

### 🧩 Everywhere
- Floating glass navbar with an animated active-link indicator and a mobile menu.
- Smooth page and filter animations.
- Fully responsive design.

## 🗺️ Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: searchable troubleshooting cards |
| `/dtv` | Dialog TV help center |
| `/hbb` | Home Broadband help center |
| `/dialog-app` | MyDialog app walkthroughs |
| `/about` | About the project |
| `/contact` | Official support channels |

## 🛠️ Tech stack

| Layer | Tool |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 |
| UI components | [shadcn/ui](https://ui.shadcn.com/) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide](https://lucide.dev/) |
| Hosting | [Vercel](https://vercel.com/) (free Hobby plan) |

## 📁 Project structure

```text
dialog-support-guide/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout + navbar
│   │   ├── page.tsx              # Home
│   │   ├── dtv/page.tsx          # Dialog TV hub
│   │   ├── hbb/page.tsx          # Home Broadband hub
│   │   ├── dialog-app/page.tsx   # MyDialog app guide
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── site-navbar.tsx
│   │   ├── issue-card.tsx
│   │   ├── error-explorer.tsx
│   │   ├── channel-activation.tsx
│   │   ├── activation-troubleshooter.tsx
│   │   ├── hbb-tools.tsx
│   │   ├── app-guide.tsx
│   │   └── ui/                   # shadcn/ui primitives
│   ├── data/                     # All guide content lives here
│   │   ├── troubleshooting.ts
│   │   ├── error-codes.ts
│   │   ├── channel-activation.ts
│   │   ├── activation-troubleshooter.ts
│   │   ├── hbb.ts
│   │   └── dialog-app.ts
│   └── lib/
│       ├── sms-validator.ts
│       └── utils.ts
└── package.json
```

## 🚀 Getting started

### Prerequisites
- [Node.js](https://nodejs.org/) 20 or newer
- npm
- Git

### Run locally

```bash
# 1. Clone the repository
git clone [https://github.com/supunravidubandara/dialog-support-guide.git](https://github.com/supunravidubandara/dialog-support-guide.git)
cd dialog-support-guide

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## ✍️ Adding or editing content

All guide text lives in `src/data/`, so you rarely need to touch components.

- **New error code:** add an object to `DTV_ERROR_CODES` in `src/data/error-codes.ts`.
- **New activation method:** edit `ACTIVATION_METHODS` in `src/data/channel-activation.ts`.
- **New Home Broadband FAQ:** add to `HBB_FAQ` in `src/data/hbb.ts`.
- **New app walkthrough:** add a task to `GUIDE_TASKS` in `src/data/dialog-app.ts`.
- **New troubleshooting card:** add to `TROUBLESHOOTING_ISSUES` in `src/data/troubleshooting.ts`.

The search, filters, wizards and counters update automatically.

## ☁️ Deployment

The site deploys to Vercel from this repository.

1. Push your changes to `main`.
2. Vercel builds and publishes the site automatically.

```bash
git add .
git commit -m "Describe your change"
git push
```

## 🤝 Contributing

Corrections and new fixes are welcome.

1. Fork the repository.
2. Create a branch: `git checkout -b fix/short-description`.
3. Make your change and run `npm run build` to check it compiles.
4. Open a pull request that says what changed and where the information comes from.

Please prefer official Dialog sources for codes, numbers and steps. If a menu
option or number may change over time, say so in the guide text.

## 🗒️ Accuracy note

Dialog may change USSD menus, short codes, hotlines and app screens at any
time. This guide is a community reference and may lag behind. If something
doesn't match what you see, please
[open an issue](https://github.com/supunravidubandara/dialog-support-guide/issues).

## 📞 Official support

- Hotline: **1777** (Mobile, Broadband & DTV)
- Fixed line and broadband: **011 710 0100**
- USSD: **#679#** (Dialog TV self-help), **#678#** (Home Broadband)
- Web and app: [dialog.lk](https://dialog.lk) and the MyDialog app

## 📄 License

Released under the [MIT License](LICENSE). Dialog and related marks belong to
Dialog Axiata PLC.

---

<div align="center">
Made with ☕ in Sri Lanka by <a href="https://github.com/supunravidubandara">@supunravidubandara</a>
</div>
