export type Network = "dialog" | "other";

export interface SmsIssue {
  level: "error" | "warn" | "ok";
  text: string;
}

export interface SmsResult {
  issues: SmsIssue[];
  suggestion: string | null;
  valid: boolean;
  destination: string;
}

const DEST: Record<Network, { shown: string; digits: string }> = {
  dialog: { shown: "679", digits: "679" },
  other: { shown: "0770 679 679", digits: "0770679679" },
};

export function validateSms(
  raw: string,
  network: Network,
  destInput: string
): SmsResult {
  const issues: SmsIssue[] = [];
  const text = raw.trim();
  const dest = DEST[network];

  const typed = destInput.replace(/\s/g, "");
  if (typed && typed !== dest.digits) {
    issues.push({
      level: "error",
      text: `Wrong destination. From ${
        network === "dialog" ? "a Dialog mobile" : "another network"
      }, send to ${dest.shown}.`,
    });
  }

  if (!text) {
    return {
      issues: [{ level: "warn", text: "Type or paste your SMS to check it." }],
      suggestion: null,
      valid: false,
      destination: dest.shown,
    };
  }

  if (/[,;:\-_()[\]<>]/.test(text)) {
    issues.push({
      level: "error",
      text: "Remove commas, dashes, colons and brackets. Use plain spaces only.",
    });
  }
  if (/\s{2,}/.test(text)) {
    issues.push({ level: "warn", text: "Use a single space between parts." });
  }

  const cleaned = text.replace(/[,;:\-_()[\]<>]/g, " ");
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const first = tokens[0] ?? "";
  const actionMatch = first.match(/^(on|off|rescan)(.*)$/i);

  if (!actionMatch) {
    issues.push({
      level: "error",
      text: "The message must start with ON, OFF or RESCAN.",
    });
    return { issues, suggestion: null, valid: false, destination: dest.shown };
  }

  const action = actionMatch[1].toUpperCase();
  let parts = tokens;
  if (actionMatch[2]) {
    issues.push({
      level: "error",
      text: `Missing space after ${action}.`,
    });
    parts = [actionMatch[1], actionMatch[2], ...tokens.slice(1)];
  }
  if (first !== action && !actionMatch[2]) {
    issues.push({
      level: "warn",
      text: `Use capital letters: ${action}.`,
    });
  }

  const account = parts[1];
  const target = parts[2];
  const needsTarget = action === "ON" || action === "OFF";

  if (!account) {
    issues.push({
      level: "error",
      text: "Add your Dialog TV account number after the action.",
    });
  } else if (!/^\d+$/.test(account)) {
    issues.push({
      level: "error",
      text: "The account number should contain digits only.",
    });
  } else if (account.length < 6) {
    issues.push({
      level: "warn",
      text: "That account number looks short. Check it against your connection number.",
    });
  }

  if (needsTarget) {
    if (!target) {
      issues.push({
        level: "error",
        text: "Add the channel number or channel pack code at the end.",
      });
    } else if (!/^[A-Za-z0-9]+$/.test(target)) {
      issues.push({
        level: "error",
        text: "The channel number or pack code should be letters and digits only.",
      });
    }
    if (parts.length > 3) {
      issues.push({
        level: "error",
        text: "Too many parts. Send one channel or pack per message.",
      });
    }
  } else if (parts.length > 2) {
    issues.push({
      level: "error",
      text: "RESCAN needs only the account number after it.",
    });
  }

  const suggestion =
    account && (!needsTarget || target)
      ? [action, account, needsTarget ? target : null]
          .filter(Boolean)
          .join(" ")
      : null;

  const hasError = issues.some((i) => i.level === "error");
  if (!hasError) {
    issues.push({
      level: "ok",
      text: `Format looks right. Send it to ${dest.shown} with the decoder switched on.`,
    });
  }

  return { issues, suggestion, valid: !hasError, destination: dest.shown };
}