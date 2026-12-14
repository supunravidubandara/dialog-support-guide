export type GuideSection = "start" | "dtv" | "hbb";

export interface MockScreen {
  title: string;
  items: string[];
  tap: number;
}

export interface GuideStep {
  text: string;
  screen: MockScreen;
}

export interface GuideTask {
  id: string;
  section: GuideSection;
  label: string;
  summary: string;
  minutes: number;
  before?: string[];
  steps: GuideStep[];
  fallback?: { label: string; how: string }[];
  note?: string;
}

export const APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=net.omobio.dialogsc",
  ios: "https://apps.apple.com/lk/app/mydialog/id723888288",
};

export const APP_FEATURES: { title: string; detail: string }[] = [
  {
    title: "Manage all connections",
    detail:
      "Link Mobile, Home Broadband and TV connections in one place. Up to 20 connections.",
  },
  {
    title: "Pay bills and reload",
    detail: "Pay with any valid credit or debit card, without visiting a payment centre.",
  },
  {
    title: "TV channels and rescans",
    detail: "Activate TV channels and packages, and rescan your decoder from home.",
  },
  {
    title: "Track data and balances",
    detail: "See remaining data and allowances, and review bills and payment history.",
  },
  {
    title: "Activate packages",
    detail: "Add voice, data and combo packages in a few taps.",
  },
  {
    title: "Dialog Pay",
    detail: "Scan and pay, transfer money and manage your Smart Account.",
  },
];

export const GUIDE_TASKS: GuideTask[] = [
  {
    id: "setup",
    section: "start",
    label: "Install and add connections",
    summary: "Get the app and link your TV and broadband accounts.",
    minutes: 5,
    before: [
      "A phone with internet access (mobile data or Wi-Fi).",
      "Your Dialog TV account number and Home Broadband number.",
    ],
    steps: [
      {
        text: "Install MyDialog from Google Play or the App Store.",
        screen: { title: "App Store", items: ["MyDialog", "Install"], tap: 1 },
      },
      {
        text: "Open the app and log in, or register if you are new.",
        screen: { title: "Welcome", items: ["Log in", "Register"], tap: 0 },
      },
      {
        text: "Open the connections area and choose to add a connection.",
        screen: {
          title: "My connections",
          items: ["Mobile", "Add connection"],
          tap: 1,
        },
      },
      {
        text: "Add your Dialog TV account, then add your Home Broadband number.",
        screen: {
          title: "Add connection",
          items: ["Dialog TV", "Home Broadband"],
          tap: 0,
        },
      },
      {
        text: "Confirm each connection. You can link up to 20 in total.",
        screen: { title: "Verify", items: ["Enter details", "Confirm"], tap: 1 },
      },
    ],
    fallback: [
      {
        label: "No app",
        how: "Use #679# for TV self-help and #678# for Home Broadband.",
      },
    ],
    note: "Button names in the real app may differ slightly between versions.",
  },
  {
    id: "dtv-rescan",
    section: "dtv",
    label: "Rescan your decoder",
    summary: "Refresh channels or fix a missing channel list.",
    minutes: 3,
    before: ["Switch the decoder ON and keep it on during the rescan."],
    steps: [
      {
        text: "Switch on your decoder and tune to any channel.",
        screen: { title: "Your TV", items: ["Decoder ON"], tap: 0 },
      },
      {
        text: "Open the MyDialog app and select Dialog TV.",
        screen: {
          title: "My connections",
          items: ["Mobile", "Dialog TV", "Home Broadband"],
          tap: 1,
        },
      },
      {
        text: "Tap Rescan.",
        screen: {
          title: "Dialog TV",
          items: ["Channels", "Rescan", "Pay bill"],
          tap: 1,
        },
      },
      {
        text: "Wait a few minutes with the decoder on while the list refreshes.",
        screen: { title: "Rescan sent", items: ["Please wait..."], tap: 0 },
      },
    ],
    fallback: [
      { label: "SMS", how: "Send RESCAN and your account number, as shown in the DTV page." },
      { label: "USSD", how: "Dial #679#, choose Self Help, enter your account number and choose rescan." },
    ],
  },
  {
    id: "dtv-channels",
    section: "dtv",
    label: "Activate channels",
    summary: "Add or remove channels and packages.",
    minutes: 4,
    before: [
      "Keep the decoder switched on when you make the request.",
      "Know the channel or package you want.",
    ],
    steps: [
      {
        text: "Open MyDialog and select Dialog TV.",
        screen: {
          title: "My connections",
          items: ["Mobile", "Dialog TV"],
          tap: 1,
        },
      },
      {
        text: "Open the channels or packages section.",
        screen: {
          title: "Dialog TV",
          items: ["Channels & packages", "Rescan", "Pay bill"],
          tap: 0,
        },
      },
      {
        text: "Choose the channel or package to activate.",
        screen: {
          title: "Channels",
          items: ["Movies pack", "Sports pack", "Single channel"],
          tap: 2,
        },
      },
      {
        text: "Confirm the activation, then rescan if the channel stays locked.",
        screen: { title: "Confirm", items: ["Cancel", "Activate"], tap: 1 },
      },
    ],
    fallback: [
      {
        label: "SMS",
        how: "ON, your account number and the channel number, sent to 679 from a Dialog mobile.",
      },
    ],
    note: "Package names and prices change. Check the amount before confirming.",
  },
  {
    id: "dtv-bill",
    section: "dtv",
    label: "Pay your DTV bill",
    summary: "Settle your account so the decoder stays authorised.",
    minutes: 3,
    before: ["A valid credit or debit card."],
    steps: [
      {
        text: "Open Dialog TV in the app.",
        screen: { title: "My connections", items: ["Dialog TV"], tap: 0 },
      },
      {
        text: "Choose to pay your bill and review the amount.",
        screen: {
          title: "Dialog TV",
          items: ["Channels", "Rescan", "Pay bill"],
          tap: 2,
        },
      },
      {
        text: "Pick your card and confirm payment.",
        screen: { title: "Payment", items: ["Card", "Pay now"], tap: 1 },
      },
      {
        text: "Keep the decoder on for a few minutes so it can re-authorise.",
        screen: { title: "Paid", items: ["Payment successful"], tap: 0 },
      },
    ],
    fallback: [
      { label: "Authorization stuck", how: "If E-30 shows for over 2 minutes, call 1777." },
    ],
  },
  {
    id: "hbb-usage",
    section: "hbb",
    label: "Check data usage",
    summary: "See how much data you have left and when it expires.",
    minutes: 2,
    steps: [
      {
        text: "Open MyDialog and select your Home Broadband connection.",
        screen: {
          title: "My connections",
          items: ["Mobile", "Home Broadband"],
          tap: 1,
        },
      },
      {
        text: "Open the usage or balance view.",
        screen: {
          title: "Home Broadband",
          items: ["Data usage", "Add-ons", "Pay bill"],
          tap: 0,
        },
      },
      {
        text: "Read the remaining data and validity period.",
        screen: { title: "Usage", items: ["Remaining data", "Valid until"], tap: 0 },
      },
    ],
    fallback: [
      {
        label: "USSD",
        how: "Dial #678#, choose 7, enter your broadband number, then Check Data Usage.",
      },
    ],
  },
  {
    id: "hbb-addon",
    section: "hbb",
    label: "Add more data",
    summary: "Activate a data add-on when you run low.",
    minutes: 3,
    before: [
      "On a prepaid Dialog Wi-Fi account, you need an active recurrent data plan to use add-ons.",
    ],
    steps: [
      {
        text: "Select your Home Broadband connection in MyDialog.",
        screen: { title: "My connections", items: ["Home Broadband"], tap: 0 },
      },
      {
        text: "Open Add-ons or data extensions.",
        screen: {
          title: "Home Broadband",
          items: ["Data usage", "Add-ons", "Pay bill"],
          tap: 1,
        },
      },
      {
        text: "Pick the add-on and check its validity period.",
        screen: {
          title: "Add-ons",
          items: ["2GB Anytime (1 day)", "Larger add-on"],
          tap: 0,
        },
      },
      {
        text: "Confirm the activation and check your usage screen.",
        screen: { title: "Confirm", items: ["Cancel", "Activate"], tap: 1 },
      },
    ],
    fallback: [
      { label: "SMS / web", how: "Activate add-ons by SMS or at dialog.lk." },
      { label: "USSD", how: "Dial #678# and choose Home Broadband." },
    ],
    note: "Available add-ons and prices depend on your plan.",
  },
  {
    id: "hbb-pay",
    section: "hbb",
    label: "Pay or reload",
    summary: "Pay a postpaid bill or reload a prepaid broadband account.",
    minutes: 3,
    before: ["A valid credit or debit card, or a data card PIN."],
    steps: [
      {
        text: "Open your Home Broadband connection.",
        screen: { title: "My connections", items: ["Home Broadband"], tap: 0 },
      },
      {
        text: "Choose Pay bill or Reload.",
        screen: {
          title: "Home Broadband",
          items: ["Data usage", "Add-ons", "Pay bill / Reload"],
          tap: 2,
        },
      },
      {
        text: "Enter the amount, choose your card and confirm.",
        screen: { title: "Payment", items: ["Amount", "Pay now"], tap: 1 },
      },
    ],
    fallback: [
      {
        label: "Data card",
        how: "Dial #678#, choose Home Broadband, then Recharge account and enter the PIN.",
      },
    ],
  },
];

export const SECTION_META: Record<
  GuideSection,
  { label: string; accent: string; ring: string; soft: string }
> = {
  start: {
    label: "Getting started",
    accent: "bg-slate-900",
    ring: "ring-slate-300",
    soft: "bg-slate-100 text-slate-800",
  },
  dtv: {
    label: "Dialog TV",
    accent: "bg-amber-500",
    ring: "ring-amber-300",
    soft: "bg-amber-50 text-amber-800",
  },
  hbb: {
    label: "Home Broadband",
    accent: "bg-cyan-500",
    ring: "ring-cyan-300",
    soft: "bg-cyan-50 text-cyan-800",
  },
};