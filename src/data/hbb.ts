export interface UssdCode {
  id: string;
  label: string;
  code: string;
  description: string;
}

export const HBB_USSD: UssdCode[] = [
  {
    id: "menu",
    label: "Home Broadband menu",
    code: "#678#",
    description:
      "Main self-help menu. Choose option 7 (Home Broadband), then enter your broadband number.",
  },
  {
    id: "extension",
    label: "Data extension",
    code: "#678#",
    description:
      "Inside Home Broadband, choose the data extension option to buy extra data.",
  },
  {
    id: "recharge",
    label: "Prepaid data card top-up",
    code: "#678#",
    description:
      "Choose Home Broadband, then Recharge account, and enter the PIN from the scratch panel.",
  },
];

export interface BalanceMethod {
  id: string;
  label: string;
  steps: string[];
}

export const BALANCE_METHODS: BalanceMethod[] = [
  {
    id: "ussd",
    label: "USSD menu",
    steps: [
      "On a Dialog mobile, dial #678#.",
      "Select option 7 (Home Broadband).",
      "Enter your Dialog Home Broadband number.",
      "Select 1 (Check Data Usage).",
    ],
  },
  {
    id: "app",
    label: "MyDialog app",
    steps: [
      "Open MyDialog and log in.",
      "Select your Home Broadband connection.",
      "View the remaining data and validity period.",
    ],
  },
  {
    id: "menu-other",
    label: "Other menu options",
    steps: [
      "After entering your broadband number in #678#, the menu also offers Purchase Extension.",
      "It also offers Current Outstanding and Check Connection Status.",
      "Use Check Connection Status first if you suspect the line is barred.",
    ],
  },
];

export const SIGNAL_ADVICE: {
  bars: number;
  label: string;
  tone: "bad" | "warn" | "good";
  advice: string[];
}[] = [
  {
    bars: 0,
    label: "No signal",
    tone: "bad",
    advice: [
      "Check that the SIM is seated properly and the router is powered on.",
      "Move the router next to a window and restart it.",
      "Check your connection status in #678# in case the line is suspended.",
    ],
  },
  {
    bars: 1,
    label: "Very weak",
    tone: "bad",
    advice: [
      "Move the router to a higher spot near a window, away from thick walls and metal.",
      "Try each room of the house and compare the bars after a minute.",
    ],
  },
  {
    bars: 2,
    label: "Weak",
    tone: "warn",
    advice: [
      "Aim for at least 3 bars. Move the router closer to a window or higher up.",
      "Keep it away from microwaves, metal shelves and other electronics.",
    ],
  },
  {
    bars: 3,
    label: "Good",
    tone: "good",
    advice: [
      "Signal is fine. If it is still slow, check data balance and the number of connected devices.",
    ],
  },
  {
    bars: 4,
    label: "Excellent",
    tone: "good",
    advice: [
      "Signal is excellent. Slowness now is more likely congestion, data limits or Wi-Fi interference.",
    ],
  },
];

export const ROUTER_LOGIN_STEPS: string[] = [
  "Connect your phone or laptop to the router Wi-Fi, or use a LAN cable.",
  "Open a browser and go to http://192.168.8.1.",
  "Find the admin username and password on the sticker on the back of the router.",
  "Use the admin password from the sticker. It is not the Wi-Fi key.",
  "Open the Wi-Fi / WLAN settings to change the network name and password.",
  "Save, then reconnect your devices with the new password.",
];

export const SLOW_CHECKS: { title: string; detail: string }[] = [
  {
    title: "Signal bars",
    detail: "Check for at least 3 bars. Fewer bars means move the router.",
  },
  {
    title: "Data balance",
    detail:
      "Check your remaining data and any speed limits through #678# or MyDialog.",
  },
  {
    title: "Connected devices",
    detail:
      "Disconnect devices you are not using. Many devices share one 4G connection.",
  },
  {
    title: "Restart",
    detail: "Unplug the router for 15 to 30 seconds, then power it back on.",
  },
  {
    title: "Test with a cable",
    detail:
      "Connect a laptop by LAN cable. If it is fast, the problem is Wi-Fi, not the line.",
  },
  {
    title: "Router position",
    detail: "Higher, near a window, and away from walls, metal and appliances.",
  },
];

export const HBB_FAQ: { q: string; a: string }[] = [
  {
    q: "What is the router admin address?",
    a: "Open http://192.168.8.1 in a browser. Use the credentials printed on the sticker on the back of the router.",
  },
  {
    q: "Is the admin password the same as the Wi-Fi password?",
    a: "No. The admin password lets you change router settings. The Wi-Fi key only lets devices connect.",
  },
  {
    q: "How many signal bars do I need?",
    a: "At least 3. With fewer, move the router near a window or higher up.",
  },
  {
    q: "How do I check my data balance?",
    a: "Dial #678#, choose 7 for Home Broadband, enter your broadband number and choose Check Data Usage. You can also use the MyDialog app.",
  },
  {
    q: "How do I top up with a data card?",
    a: "Dial #678#, choose Home Broadband, then Recharge account, and enter the PIN under the scratch panel.",
  },
  {
    q: "I locked myself out after changing settings. What now?",
    a: "Hold the reset pinhole button while the router is powered on until the lights blink. This restores factory settings, so you will need to set up Wi-Fi again.",
  },
];

export interface WizardQuestion {
  id: string;
  type: "question";
  question: string;
  options: { label: string; next: string }[];
}
export interface WizardResult {
  id: string;
  type: "result";
  title: string;
  steps: string[];
  escalate?: boolean;
}
export type WizardNode = WizardQuestion | WizardResult;

const nodes: WizardNode[] = [
  {
    id: "start",
    type: "question",
    question: "What is the problem?",
    options: [
      { label: "Connected to Wi-Fi but no internet", next: "noint-1" },
      { label: "Internet is very slow", next: "slow-1" },
      { label: "Cannot open 192.168.8.1", next: "login-1" },
      { label: "Forgot the Wi-Fi password", next: "res-forgot" },
    ],
  },
  {
    id: "noint-1",
    type: "question",
    question: "Do you have data balance and an active package?",
    options: [
      { label: "Yes, balance is fine", next: "noint-2" },
      { label: "No / not sure", next: "res-balance" },
    ],
  },
  {
    id: "noint-2",
    type: "question",
    question: "How many signal bars does the router show?",
    options: [
      { label: "3 or more", next: "res-restart" },
      { label: "Fewer than 3", next: "res-signal" },
    ],
  },
  {
    id: "slow-1",
    type: "question",
    question: "How many signal bars does the router show?",
    options: [
      { label: "3 or more", next: "res-slow" },
      { label: "Fewer than 3", next: "res-signal" },
    ],
  },
  {
    id: "login-1",
    type: "question",
    question: "Are you connected to the router's Wi-Fi or LAN?",
    options: [
      { label: "Yes", next: "res-login" },
      { label: "No, on mobile data", next: "res-connect-first" },
    ],
  },
  {
    id: "res-balance",
    type: "result",
    title: "Check data balance and package",
    steps: [
      "Dial #678#, choose 7 (Home Broadband) and enter your broadband number.",
      "Choose Check Data Usage, and Check Connection Status if offered.",
      "If the data is finished, buy an extension or top up.",
    ],
    escalate: true,
  },
  {
    id: "res-restart",
    type: "result",
    title: "Restart the router and test",
    steps: [
      "Unplug the router for 15 to 30 seconds and power it back on.",
      "Wait for the signal bars to settle.",
      "Test with a LAN cable or log in at 192.168.8.1 and check the connection status.",
    ],
    escalate: true,
  },
  {
    id: "res-signal",
    type: "result",
    title: "Improve the signal first",
    steps: [
      "Move the router near a window or to a higher spot.",
      "Keep it away from thick walls, metal and appliances.",
      "Wait a minute and check that it reaches at least 3 bars.",
    ],
    escalate: true,
  },
  {
    id: "res-slow",
    type: "result",
    title: "Signal is fine, so check the rest",
    steps: [
      "Check your data balance and any speed limits.",
      "Disconnect devices you are not using.",
      "Test with a LAN cable to see if Wi-Fi is the bottleneck.",
      "Restart the router.",
    ],
    escalate: true,
  },
  {
    id: "res-login",
    type: "result",
    title: "Open the router settings",
    steps: [
      "Type http://192.168.8.1 into the address bar, not the search box.",
      "Use the admin username and password from the sticker on the back.",
      "Do not use the Wi-Fi key. It is a different password.",
      "If you changed the password and forgot it, hold the reset pinhole button until the lights blink.",
    ],
  },
  {
    id: "res-connect-first",
    type: "result",
    title: "Connect to the router first",
    steps: [
      "Turn off mobile data on your phone.",
      "Connect to the router Wi-Fi or use a LAN cable.",
      "Then open http://192.168.8.1.",
    ],
  },
  {
    id: "res-forgot",
    type: "result",
    title: "Recover your Wi-Fi password",
    steps: [
      "Check the sticker on the router for the default Wi-Fi key.",
      "Or log in at http://192.168.8.1 from a connected device or LAN cable using the sticker's admin details.",
      "Open the Wi-Fi settings and view or set a new password.",
      "As a last resort, reset the router with the pinhole button.",
    ],
  },
];

export const HBB_WIZARD: Record<string, WizardNode> = Object.fromEntries(
  nodes.map((n) => [n.id, n])
);