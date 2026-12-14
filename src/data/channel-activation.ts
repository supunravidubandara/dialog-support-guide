export type MethodId = "sms" | "app" | "ussd" | "web" | "packs";

export interface ActivationMethod {
  id: MethodId;
  label: string;
  tagline: string;
  difficulty: "Easiest" | "Easy" | "Medium";
  steps: string[];
  note?: string;
}

export const BEFORE_YOU_START: string[] = [
  "Switch your decoder ON and keep it on. Dialog needs the set-top box on when you send the request.",
  "Find your Dialog TV account number (connection number).",
  "Note the channel number you want, from the channel line-up.",
  "Make sure your Dialog TV account is active and settled.",
];

export const ACTIVATION_METHODS: ActivationMethod[] = [
  {
    id: "sms",
    label: "SMS",
    tagline: "Send one text. Works from any network.",
    difficulty: "Easiest",
    steps: [
      "Open your messaging app.",
      "Type ON, a space, your Dialog TV account number, a space, then the channel number.",
      "From a Dialog mobile, send it to 679. From another network, send it to 0770 679 679.",
      "Wait for the confirmation, then check the channel on your TV.",
      "To remove a channel later, send the same text starting with OFF instead of ON.",
    ],
    note: "Use the SMS builder above to generate the exact text.",
  },
  {
    id: "app",
    label: "MyDialog App",
    tagline: "Tap-based, no typing of codes.",
    difficulty: "Easy",
    steps: [
      "Download and open the MyDialog app.",
      "Log in and select Dialog TV.",
      "Choose the channel you want to activate.",
      "Confirm the activation.",
      "Keep the decoder switched on while the request is processed.",
    ],
  },
  {
    id: "ussd",
    label: "USSD #679#",
    tagline: "Works without internet.",
    difficulty: "Medium",
    steps: [
      "Dial #679# from your Dialog mobile.",
      "Select option 1 (Self-Help).",
      "Enter your Dialog TV account number.",
      "Select the activation service and follow the prompts.",
    ],
    note: "Menu numbers can change. Follow the on-screen prompts if they differ.",
  },
  {
    id: "web",
    label: "Web Portal",
    tagline: "Manage from a laptop or phone browser.",
    difficulty: "Easy",
    steps: [
      "Go to dialog.lk and open the My Account portal.",
      "Sign in and open your Dialog TV account.",
      "Pick the channels to add, then confirm.",
    ],
  },
  {
    id: "packs",
    label: "Channel Packs",
    tagline: "Bundles: movies, sports, entertainment and more.",
    difficulty: "Easy",
    steps: [
      "Pick a pack from the Dialog TV channel packs list and note its pack code.",
      "From a Dialog mobile, send ON, your account number and the pack code to 679.",
      "Keep the decoder switched on, then check the new channels.",
    ],
    note: "Packs use the same SMS format as single channels, with a pack code in place of the channel number.",
  },
];

export const TROUBLE_AFTER_ACTIVATION: { problem: string; fix: string }[] = [
  {
    problem: "Channel still locked after a few minutes",
    fix: "Keep the decoder on and tuned to any channel for a few minutes. Then run a rescan from #679# or the MyDialog app.",
  },
  {
    problem: "No confirmation SMS",
    fix: "Check the account number and channel number for typos, and that the text started with ON.",
  },
  {
    problem: "Message says waiting for authorization (E-30)",
    fix: "Wait about 2 minutes. If it stays, call 1777.",
  },
  {
    problem: "Sent from a non-Dialog number",
    fix: "Use 0770 679 679 as the destination instead of 679.",
  },
];