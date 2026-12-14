export type Severity = "self-fix" | "wait" | "call-support";

export interface DtvErrorCode {
  id: string;
  codes: string[];
  name: string;
  symptom: string;
  cause: string;
  severity: Severity;
  estimatedMinutes: number;
  steps: string[];
  escalate: string;
  tip?: string;
}

export const DTV_ERROR_CODES: DtvErrorCode[] = [
  {
    id: "smart-card",
    codes: ["E-04", "E-05", "E-06", "E-07"],
    name: "Smart Card Problem",
    symptom: "The screen shows a smart card / SIM message and channels will not play.",
    cause: "The decoder cannot read the smart card (dirty contacts or poorly seated card).",
    severity: "self-fix",
    estimatedMinutes: 5,
    steps: [
      "Switch the decoder off and unplug the power cable.",
      "Carefully remove the smart card from the slot.",
      "Clean the gold contacts gently with a soft dry cloth.",
      "Re-insert the card fully, in the correct direction.",
      "Plug in the power and switch the decoder on.",
    ],
    escalate: "If the error stays after cleaning and re-inserting, contact Dialog technical support.",
    tip: "Always keep the original card in the original decoder. Swapping cards between decoders causes errors.",
  },
  {
    id: "authorization",
    codes: ["E-30"],
    name: "Waiting for Authorization",
    symptom: "A 'waiting for authorization' message appears, often after payment or reconnection.",
    cause: "The decoder is waiting for the Dialog system to authorise your subscription.",
    severity: "wait",
    estimatedMinutes: 2,
    steps: [
      "Confirm your account is active and paid (MyDialog app or USSD #679#).",
      "Keep the decoder switched on and tuned to a channel.",
      "Wait about 2 minutes for the message to clear on its own.",
    ],
    escalate: "If the message does not disappear after 2 minutes, call the Dialog TV hotline (1777).",
    tip: "Do not unplug the decoder while waiting. That restarts the authorisation.",
  },
  {
    id: "no-reception",
    codes: ["E-48", "E-52"],
    name: "No Reception",
    symptom: "No picture, a frozen or pixelated picture, or a 'no signal' message.",
    cause: "The decoder is not receiving the satellite signal. Weather or dish alignment are the usual causes.",
    severity: "self-fix",
    estimatedMinutes: 10,
    steps: [
      "Check for heavy rain or strong wind. Wait until the weather clears.",
      "Check the coaxial cable on the LNB IN port is tight and undamaged.",
      "Unplug the decoder for 30 seconds, then plug it back in.",
      "Rescan: dial #679# (Self Help), or use Rescan in the MyDialog app while the decoder is on.",
      "Check the dish has not moved or been blocked by branches or objects.",
    ],
    escalate: "If it persists on a clear day, the dish alignment or LNB may need a technician.",
    tip: "Unplug the decoder during lightning storms.",
  },
  {
    id: "no-services",
    codes: ["E-50"],
    name: "No Services Tuned",
    symptom: "The decoder is on but no channels or services are tuned.",
    cause: "The channel list is missing or out of date.",
    severity: "self-fix",
    estimatedMinutes: 5,
    steps: [
      "Keep the decoder switched on.",
      "Run a rescan from #679# or the MyDialog app.",
      "Wait for the scan to finish before changing channels.",
    ],
    escalate: "If the error returns after a rescan, a technician needs to check the signal level and quality.",
  },
  {
    id: "audio-decoding",
    codes: ["Audio"],
    name: "Audio Decoding Fault",
    symptom: "No sound or distorted audio while the picture works.",
    cause: "The decoder's audio decoding has stalled.",
    severity: "self-fix",
    estimatedMinutes: 5,
    steps: [
      "Power reset: unplug the decoder for 30 seconds and plug it back in.",
      "Check the audio cables or HDMI connection at both ends.",
      "If it continues, do a factory reset from the decoder menu.",
    ],
    escalate: "If there is still no audio after a factory reset, contact Dialog technical support.",
  },
  {
    id: "blank-logo",
    codes: ["Blank / Logo"],
    name: "Blank Screen or Dialog Logo Only",
    symptom: "The TV shows a blank screen or only the Dialog logo.",
    cause: "A software hang, a dirty smart card, or loose cables.",
    severity: "self-fix",
    estimatedMinutes: 7,
    steps: [
      "Do a power restart of the decoder.",
      "Remove the smart card, clean it carefully and re-insert it.",
      "Check the connecting cables (HDMI / AV) and the TV input source.",
      "Do another power restart.",
    ],
    escalate: "If the problem remains, contact the Dialog technical support team.",
  },
  {
    id: "power-unit",
    codes: ["No power"],
    name: "Power Unit Failure",
    symptom: "No lights on the decoder, or it keeps switching off.",
    cause: "The power supply or adapter has failed.",
    severity: "call-support",
    estimatedMinutes: 3,
    steps: [
      "Try a different wall socket.",
      "Check the power cable and adapter for damage.",
      "Make sure the power switch at the back is on.",
    ],
    escalate: "If the decoder still does not power up, the power unit needs repair or replacement. Call 1777.",
  },
];

export const SEVERITY_META: Record<
  Severity,
  { label: string; chip: string; dot: string }
> = {
  "self-fix": {
    label: "You can fix it",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  wait: {
    label: "Wait and watch",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  "call-support": {
    label: "Needs support",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
};