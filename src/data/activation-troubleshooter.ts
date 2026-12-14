export interface WizardOption {
  label: string;
  next: string;
}

export interface WizardQuestion {
  id: string;
  type: "question";
  question: string;
  hint?: string;
  options: WizardOption[];
}

export interface WizardResult {
  id: string;
  type: "result";
  title: string;
  summary: string;
  steps: string[];
  escalate?: string;
  openTool?: "sms" | "rescan";
}

export type WizardNode = WizardQuestion | WizardResult;

const nodes: WizardNode[] = [
  {
    id: "start",
    type: "question",
    question: "What is going wrong?",
    hint: "Pick the closest match.",
    options: [
      { label: "Rescan fails or does nothing", next: "rescan-1" },
      { label: "Channel still locked after activating", next: "chan-1" },
      { label: "Channel pack channels are missing", next: "pack-1" },
      { label: "My SMS gets no reply or an error", next: "sms-1" },
    ],
  },

  {
    id: "rescan-1",
    type: "question",
    question: "Was the decoder switched ON when you sent the rescan?",
    hint: "Rescan only works while the set-top box is on.",
    options: [
      { label: "Yes, it was on", next: "rescan-2" },
      { label: "No, it was off / standby", next: "res-rescan-on" },
    ],
  },
  {
    id: "rescan-2",
    type: "question",
    question: "Which method did you use?",
    options: [
      { label: "MyDialog app", next: "res-rescan-app" },
      { label: "SMS", next: "res-rescan-sms" },
      { label: "USSD #679#", next: "res-rescan-ussd" },
    ],
  },

  {
    id: "chan-1",
    type: "question",
    question: "Did you get a confirmation after sending the activation?",
    options: [
      { label: "Yes, confirmation received", next: "chan-2" },
      { label: "No confirmation at all", next: "sms-1" },
    ],
  },
  {
    id: "chan-2",
    type: "question",
    question: "Does the TV show 'waiting for authorization'?",
    options: [
      { label: "Yes", next: "res-auth" },
      { label: "No, the channel is just locked", next: "res-chan-rescan" },
    ],
  },

  {
    id: "pack-1",
    type: "question",
    question: "How did you activate the pack?",
    options: [
      { label: "SMS with a pack code", next: "pack-2" },
      { label: "MyDialog app / portal", next: "res-pack-app" },
    ],
  },
  {
    id: "pack-2",
    type: "question",
    question: "Which number did you send it to?",
    options: [
      { label: "679 from a Dialog mobile", next: "res-pack-check" },
      { label: "0770 679 679 from another network", next: "res-pack-check" },
      { label: "I'm not sure", next: "res-sms-dest" },
    ],
  },

  {
    id: "sms-1",
    type: "question",
    question: "Which network is the phone you are texting from?",
    options: [
      { label: "Dialog", next: "sms-2" },
      { label: "Another network", next: "sms-2b" },
    ],
  },
  {
    id: "sms-2",
    type: "question",
    question: "Did you send it to 679?",
    options: [
      { label: "Yes", next: "res-sms-format" },
      { label: "No, a different number", next: "res-sms-dest" },
    ],
  },
  {
    id: "sms-2b",
    type: "question",
    question: "Did you send it to 0770 679 679?",
    options: [
      { label: "Yes", next: "res-sms-format" },
      { label: "No, to 679", next: "res-sms-dest" },
    ],
  },

  {
    id: "res-rescan-on",
    type: "result",
    title: "Switch the decoder on first",
    summary: "A rescan request needs the decoder switched ON.",
    steps: [
      "Switch the decoder on with the remote and wait until a channel shows.",
      "Send the rescan again.",
      "Keep the decoder on for a few minutes afterwards.",
    ],
    openTool: "rescan",
  },
  {
    id: "res-rescan-app",
    type: "result",
    title: "Rescan from the MyDialog app",
    summary: "Use the app's Dialog TV section.",
    steps: [
      "Keep the decoder on and tuned to a channel.",
      "Open MyDialog, select Dialog TV and tap Rescan.",
      "Wait a few minutes for the channel list to refresh.",
      "If nothing changes, unplug the decoder for 30 seconds and try again.",
    ],
    escalate: "Still failing after two tries? Call 1777.",
    openTool: "rescan",
  },
  {
    id: "res-rescan-sms",
    type: "result",
    title: "Check the RESCAN SMS",
    summary: "The text must be RESCAN, a space, then your account number.",
    steps: [
      "Type RESCAN, one space, then your Dialog TV account number.",
      "Send it with the decoder switched on.",
      "Use the SMS checker tab to validate your text before sending.",
    ],
    openTool: "sms",
  },
  {
    id: "res-rescan-ussd",
    type: "result",
    title: "Redo the USSD rescan",
    summary: "The menu flow has several steps. Missing one cancels it.",
    steps: [
      "Keep the decoder on.",
      "Dial #679# and choose Self Help.",
      "Enter your Dialog TV account number.",
      "Choose option 1 to rescan, then press 1 again and send.",
    ],
    escalate: "If the menu shows an error, try the MyDialog app instead.",
    openTool: "rescan",
  },
  {
    id: "res-auth",
    type: "result",
    title: "Waiting for authorization",
    summary: "The system is still granting access to the channel.",
    steps: [
      "Keep the decoder on and tuned to a channel.",
      "Wait about 2 minutes. Do not unplug it.",
      "If the message stays, check that the account is active and paid.",
    ],
    escalate: "Still stuck after 2 minutes? Call 1777.",
  },
  {
    id: "res-chan-rescan",
    type: "result",
    title: "Refresh the channel list",
    summary: "The activation went through, but the decoder has not refreshed.",
    steps: [
      "Keep the decoder on for a few minutes.",
      "Run a rescan using any method.",
      "Check the channel number against the channel line-up.",
    ],
    openTool: "rescan",
  },
  {
    id: "res-pack-app",
    type: "result",
    title: "Confirm the pack in the app",
    summary: "Check the pack shows as active, then refresh the decoder.",
    steps: [
      "Open MyDialog, go to Dialog TV and confirm the pack is listed as active.",
      "Keep the decoder on and run a rescan.",
      "If the pack is not listed, activate it again.",
    ],
    escalate: "Pack active but channels missing after a rescan? Call 1777.",
    openTool: "rescan",
  },
  {
    id: "res-pack-check",
    type: "result",
    title: "Check the pack SMS format",
    summary:
      "Packs use the same format as single channels, with the pack code in place of the channel number.",
    steps: [
      "Format: ON, space, account number, space, pack code.",
      "Validate your text in the SMS checker tab.",
      "Keep the decoder on, then run a rescan after activating.",
    ],
    openTool: "sms",
  },
  {
    id: "res-sms-dest",
    type: "result",
    title: "Wrong destination number",
    summary: "The destination depends on which network you text from.",
    steps: [
      "Dialog mobile: send to 679.",
      "Any other network: send to 0770 679 679.",
      "Resend using the SMS checker tab to build the right text.",
    ],
    openTool: "sms",
  },
  {
    id: "res-sms-format",
    type: "result",
    title: "Fix the SMS format",
    summary: "Most failed SMS requests come from a formatting slip.",
    steps: [
      "Use single spaces between the three parts.",
      "No commas, dashes, colons or brackets.",
      "Make sure the account number is your Dialog TV connection number.",
      "Keep the decoder on when you send.",
    ],
    escalate: "Correct format but still no reply? Call 1777.",
    openTool: "sms",
  },
];

export const WIZARD_NODES: Record<string, WizardNode> = Object.fromEntries(
  nodes.map((n) => [n.id, n])
);