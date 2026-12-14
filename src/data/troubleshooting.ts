export type ServiceCategory = "tv" | "hbb";

export interface TroubleshootingIssue {
  id: string;
  category: ServiceCategory;
  codeOrTag: string;
  title: string;
  summary: string;
  steps: string[];
  quickTip?: string;
}

export const TROUBLESHOOTING_ISSUES: TroubleshootingIssue[] = [
  {
    id: "tv-no-signal",
    category: "tv",
    codeOrTag: "Signal / E-48 / E-52",
    title: "No Signal or Weather / Dish Alignment Issue",
    summary:
      "Picture freezes, pixelates, or shows no reception after rain, wind, or power fluctuations.",
    steps: [
      "Check if heavy rain or strong winds are affecting dish reception, and wait for weather to clear if temporary.",
      "Inspect the coaxial cable connected to the LNB IN port on the back of the decoder to ensure it is tight and undamaged.",
      "Unplug the decoder power cable for 30 seconds, plug it back in, and wait for it to boot up.",
      "Rescan the connection via USSD #679# (Self Help -> enter Dialog TV account number -> Rescan while the decoder is switched ON) or via the MyDialog app.",
    ],
    quickTip:
      "Keep the set-top box in a well-ventilated spot and unplug it during lightning or storms.",
  },
  {
    id: "tv-smart-card",
    category: "tv",
    codeOrTag: "E-04 to E-07 / E-30",
    title: "Smart Card Error or Waiting for Authorization",
    summary:
      "Channel shows a smart card message or stays on authorization after payment or reconnection.",
    steps: [
      "Confirm the account is active and settled via the MyDialog app or USSD self-help.",
      "Switch the decoder ON and keep it tuned to an active channel for a few minutes to allow authorization refresh.",
      "If a smart card error persists, power off the decoder, carefully remove and re-insert the smart card cleanly into its slot, and power back on.",
    ],
    quickTip:
      "Never swap smart cards between different decoders unless authorized, as mismatches trigger errors.",
  },
  {
    id: "tv-no-display",
    category: "tv",
    codeOrTag: "Audio / Video",
    title: "Decoder Powered On, But Blank Screen on TV",
    summary:
      "Front indicator lights are on, but the TV shows 'No Signal' or a blank screen.",
    steps: [
      "Press the Source / Input button on your TV remote and confirm the matching HDMI or AV input is selected.",
      "Check that HDMI or RCA (audio/video) cables are firmly seated in both the decoder and the TV.",
      "Perform a power cycle on both the TV and the decoder.",
    ],
  },
  {
    id: "hbb-no-internet",
    category: "hbb",
    codeOrTag: "4G / 5G Router",
    title: "Router Connected to Wi-Fi, But No Internet Access",
    summary:
      "Devices connect to the router SSID, yet pages fail to load or speeds drop sharply.",
    steps: [
      "Check your data balance, active package status, or bill status via the MyDialog app or USSD #678# (Home Broadband option).",
      "Restart the router by unplugging power for 15–30 seconds and powering it back on.",
      "Check router signal indicator bars—if weak, move the router closer to a window or higher spot away from thick walls/metal interference.",
      "Test with a LAN cable or log into the router admin portal (commonly http://192.168.8.1 using the credentials on the sticker under/back of the router) to inspect connection status.",
    ],
    quickTip:
      "Use the admin password printed on the router label—not the Wi-Fi key—when logging into the router settings.",
  },
  {
    id: "hbb-wifi-login",
    category: "hbb",
    codeOrTag: "Wi-Fi / Admin",
    title: "Forgot Wi-Fi Password or Cannot Open Router Settings",
    summary:
      "Need to reconnect devices, change the Wi-Fi name/password, or recover access to the router.",
    steps: [
      "Connect your phone or laptop to the router's Wi-Fi or via LAN cable.",
      "Open a browser and go to the router IP address printed on the device sticker (often 192.168.8.1).",
      "Log in using the admin username and password on the router sticker, then update your Wi-Fi SSID and password under WLAN/Wi-Fi settings.",
      "If locked out after custom changes, press and hold the physical Reset pinhole button while powered on until lights blink to restore factory defaults.",
    ],
  },
];