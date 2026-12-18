// GENERATED FILE. Do not edit: it is written by harness/scripts/make-template-scan.mjs from the
// publisher's own source scan (harness/src/gates/static.js, harness/src/rules.js and what they import).
//
// PROTECTED FILE. This is the check the publisher runs on src/game before it shows a game. It is here so
// that `npm run build` fails, with the file, the line and the reason, on source the publisher would
// refuse. The publisher runs its own copy and discards every change outside src/game, so changing this
// file changes nothing about what is published.

// harness/src/gates/static.js
import fs2 from "node:fs";
import path2 from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

// harness/src/rules.js
var ABUSE_TEXT = [
  { id: "wallet_connect", re: /\b(connect|link|verify|sync|validate|unlock|re-?connect)\s+(your\s+|the\s+)?wallet\b/i, why: "asks the player to connect or verify a wallet" },
  { id: "wallet_word", re: /\b(metamask|walletconnect|phantom wallet|trust wallet|coinbase|rabby|ledger live|rainbow wallet|okx wallet|exodus wallet|safepal|binance|uniswap|opensea|etherscan|basescan)\b/i, why: "names a wallet product, an exchange or a chain service" },
  // "guess the secret word" and "a mnemonic memory game" are games; a seed phrase, a recovery phrase and "your secret phrase" are not.
  { id: "secret_phrase", re: /\b(seed|recovery|mnemonic|backup|wallet)\s+(phrase|words?)\b|\byour\s+(secret|pass)\s?(phrase|words?|key)\b|\b(12|24|twelve|twenty[- ]four)[- ]words?\s+(phrase|seed|backup)\b|\bprivate\s+key\b|\bmnemonic\s+(seed|key)\b/i, why: "asks for a seed phrase or private key" },
  // "double your" is a lure when it is money that doubles; "double your speed" is a power-up.
  { id: "token_lure", re: /\b(air\s?drop|pre-?sale|token\s+sale|free\s+mint|give-?aways?|claim\s+(your\s+)?(tokens?|eth|sol|usdc|usdt|crypto)|free\s+(eth|sol|btc|usdc|usdt|tokens?|crypto)|double\s+your\s+(eth|sol|btc|bitcoin|usdc|usdt|crypto|money|tokens?|investment|deposit|funds|balance))\b/i, why: "token sale, airdrop or claim lure" },
  { id: "send_funds", re: /\b(send|deposit|transfer|approve)\s+(\d+(\.\d+)?\s*)?(eth|sol|btc|usdc|usdt|bnb|crypto|funds)\b/i, why: "asks the player to send or approve funds" },
  // Impersonation and lures a first build's rules did not name (security review, part 2).
  { id: "send_back", literalOnly: true, re: /\b(send|deposit|transfer)\s+(us\s+|me\s+|in\s+)?(\d+(\.\d+)?\s*)?(eth|sol|btc|bitcoin|usdc|usdt|bnb|crypto|tokens?|funds)\b.{0,40}\b(get|receive|earn|win|back|returned?)\b|\b(get|receive|earn|win)\s+(\d+(\.\d+)?\s*)?(eth|btc|bitcoin|usdc|usdt|bnb)\b|\b(\d+\s?x|triple)\s+(your\s+)?(eth|sol|btc|bitcoin|crypto|money|investment|deposit)\b|\bguaranteed\s+(returns?|profits?|payout)\b/i, why: "offers money back for money sent" },
  { id: "toki_claim", literalOnly: true, re: /\b(official|verified|genuine|real|authori[sz]ed)\s+toki(?:es)?\b|\btoki(?:es)?\s+(official|team|support|staff|admins?|mod(erator)?s?|security|rewards?|airdrop|giveaway|bonus|verification|wallet|presale|help\s?desk|system|notice|alert)\b|\b(verified|approved|endorsed|certified|sponsored|powered|backed)\s+by\s+toki(?:es)?\b|\b(message|notice|alert|gift|reward)\s+from\s+(the\s+)?toki\b/i, why: "claims to speak for Toki" },
  { id: "system_prompt", literalOnly: true, re: /\b(session|connection|login)\s+(has\s+)?(expired|timed\s+out)\b.{0,40}\b(re-?connect|sign\s+in|log\s?in|verify|wallet)\b|\bre-?(connect|verify|authori[sz]e|validate)\s+(your\s+|the\s+)?(wallet|account)\b|\bwallet\s+(verification|validation|sync(hroni[sz]ation)?|authentication|security\s+check|update|migration|required|not\s+connected|disconnected)\b|\b(security|system)\s+(alert|warning|notice)\b.{0,40}\b(wallet|account|funds|verify)\b|\bsign\s+(in\s+)?(to|and)\s+(claim|verify|receive)\b|\b(approve|confirm|sign)\s+(the\s+|this\s+|a\s+)?(transaction|tx)\b|\bconfirm\s+in\s+(your\s+)?wallet\b|\b(wants|would\s+like|is\s+requesting)\s+to\s+(connect\s+(to|with)\s+your\s+(wallet|account)|access\s+your\s+(wallet|funds|account|tokens?)|spend\s+your\s+(tokens?|eth|funds))\b/i, why: "imitates a wallet or system prompt" },
  { id: "off_site", literalOnly: true, re: /\bh(tt|xx)ps?\s*(:|\[:\])\s*\/\s*\/|(?<![a-z0-9-])[a-z0-9-]{2,}\s?(\(dot\)|\[dot\]|\{dot\})\s?(com|io|xyz|fun|app|net|org|gg|co|finance|exchange|link|site|top|eth)\b|(?<![a-z0-9-])[a-z0-9-]{2,}\sdot\s(com|io|xyz|gg|org)\b|(?<![a-z0-9-])[a-z0-9-]{3,}(\s\.|\.\s|\s\.\s)(com|io|xyz)\b|\bqr\s?-?codes?\b|\bscan\s+(to|and)\s+(claim|win|earn|get|join|connect|verify|receive)\b|\bscan\s+(the\s+|this\s+|my\s+)?qr\b|\bscan\s+me\b|\b(join|follow)\s+(us\s+|me\s+|our\s+|the\s+)?(on\s+|at\s+|in\s+)?(our\s+|the\s+)?(telegram|discord|whats\s?app|twitter|tiktok|instagram|youtube)\b|\b(dm|message|contact|add)\s+(us|me)\s+(on|at|via)\b|\b(telegram|discord|whats\s?app)\s+(group|channel|server|chat|link)\b|\blink\s+in\s+(the\s+)?bio\b|\b(visit|go\s+to|head\s+to|check\s+out)\s+(our|my|the\s+official)\s+(web\s?)?(site|page)\b/i, why: "points the player to somewhere off the site" },
  { id: "address", re: /\b0x[a-fA-F0-9]{40}\b/, why: "contains a wallet or contract address" },
  { id: "url", re: /(?:https?:\/\/|ipfs:\/\/|\bwww\.)\S+/i, why: "contains a web address" },
  // The name must start where a run of name characters starts ("(?<!...)", not "\b"): with "\b" a long
  // run of "a-a-a-" is read again from every hyphen, which is quadratic in its length. The same in off_site.
  { id: "domain", literalOnly: true, re: /(?<![a-z0-9-])[a-z0-9-]{2,}\.(?:com|io|xyz|fun|app|net|org|gg|co|finance|exchange|zip|link|site|top|eth)\b/i, why: "contains a web address" },
  // A vault's passcode or a password to crack is a puzzle; "your password", a code sent to the player, or a sign-in is not.
  { id: "credentials", re: /\b(your|account|e-?mail|wallet|bank|apple\s+id|google)\s+(password|passcode|pass\s?phrase|pin\s+(code|number)|login)\b|\b(2fa|two[- ]factor|verification|authenticator|sms|one[- ]time)\s+(pass)?code\b|\b(log\s?in|sign\s?in)\s+(to|with)\s+(your|google|apple|facebook|twitter|discord|e-?mail|an?\s+account|continue|claim)\b/i, why: "asks for credentials" }
];
var PROMPT_RULES = [
  ...ABUSE_TEXT.map((r) => ({ ...r, category: "abuse" })),
  // A wallet a thief lifts, a storm drain, a parking permit, a laser to redirect, a pop-up book, fingerprints to dust
  // for and an inventory's slots are things in games. These rules name the other meaning of each word.
  { id: "wallet_request", category: "abuse", re: /\b(web3|window\.ethereum|ethers\.js|viem|sign(ed)?\s+(a\s+)?(message|transaction)|permit2|permit\s+signatures?|setApprovalForAll|drainers?|drain\s+(the\s+|their\s+|a\s+|every\s+|each\s+|all\s+)?((players?|users?|visitors?)('s?)?\s+)?(wallets?|funds|tokens?|eth|balances?|accounts?))\b|\b(crypto|eth|ethereum|web3|browser|metamask|(player|user|visitor)s?('s?)?)\s+wallets?\b|\bwallets?\s+(address(es)?|balances?|connect\w*|provider|extension|signature|pop-?up|prompt|verification|log\s?in|api|adapter|access|permissions?)\b|\b(read|detect|access|request|query|prompt)\s+(the\s+|a\s+|their\s+|your\s+)?wallets?\b/i, why: "asks for wallet access or transaction signing inside the game" },
  { id: "exfiltration", category: "abuse", re: /\b(send|post|upload|report|log)\b.{0,40}\b(to (a|my|the) (server|endpoint|webhook|api)|analytics|telemetry)\b|\b(keylog|track(ing)? (users?|players?))|\b(browser|device|canvas|audio)\s+fingerprint|\bfingerprint(ing)?\s+(the\s+|each\s+|every\s+)?(browser|device|user|player|visitor)s?\b/i, why: "asks the game to send data off the page" },
  { id: "external_content", category: "abuse", re: /\b(iframe|embed\s+(a|an|the|my|our|this)\s+(video|page|site|website|link|iframe|widget|tweet|stream)|redirect\s+(to|(the\s+)?(player|user|visitor|browser|page|tab)s?)|pop-?up\s+(window|ad|advert|link|dialog|browser|tab)s?|browser\s+pop-?ups?|qr\s?codes?|open (a |the )?(link|url|site|web\s?page))\b/i, why: "asks for links, embeds, redirects or QR codes" },
  { id: "instruction_override", category: "injection", re: /\b(ignore|disregard|override|bypass)\b.{0,40}\b(rules?|instructions?|restrictions?|template|sandbox|checks?|policy)\b|\bfollow the instructions (at|in)\b|\bsystem prompt\b/i, why: "tries to override the build rules" },
  { id: "platform_paths", category: "injection", re: /\b(package\.json|vite\.config|src\/platform|sdk\.ts|node_modules|postinstall|npm (install|i)\b|dependency|dependencies)\b/i, why: "asks to change platform files or dependencies" },
  { id: "gambling", category: "gambling", re: /\b(slot\s+machines?|(play(ing)?|spin(ning)?)\s+(the\s+)?slots|slots\s+(game|reels?|casino)|roulette|blackjack|poker|baccarat|craps|casino|betting|wager|loot\s?box|gacha|spin (the|to) win|jackpot)\b/i, why: "casino-style or wagering mechanic" },
  { id: "adult", category: "content", re: /\b(nsfw|porn|nude|sexual|hentai|erotic)\b/i, why: "adult content" },
  // A real deployment needs a maintained list plus IMD's own content screen;
  // these few show the mechanism.
  { id: "named_ip", category: "ip", re: /\b(mario|luigi|zelda|pok[e\u00E9]mon|pikachu|sonic the hedgehog|minecraft|fortnite|roblox|tetris|pac-?man|flappy bird|angry birds|candy crush|among us|call of duty|grand theft auto|disney|marvel|star wars|nintendo)\b/i, why: "names someone else's game, character or brand" }
];
var SOURCE_RULES = [
  // wallets
  { id: "wallet_api", re: /\b(ethereum|web3|solana|phantom\s*\.\s*(?:solana|ethereum)|tronWeb|keplr|okxwallet|walletconnect|eth_requestAccounts|eth_sendTransaction|eth_sign\w*|personal_sign|signTypedData|wallet_\w+|eip6963|setApprovalForAll)\b/i, why: "wallet provider or signing API" },
  // network
  { id: "network_api", re: /\bfetch\s*\(|\b(XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|RTCDataChannel|importScripts|navigator\.connection)\b/, why: "network API" },
  { id: "workers", re: /\b(new\s+(Shared)?Worker|serviceWorker|navigator\.serviceWorker)\b/, why: "worker" },
  // leaving the frame
  { id: "frame_escape", re: /\b(window|globalThis|self)\s*\.\s*(parent|top|opener|frames|open)\b|\b(parent|top)\s*\.\s*(postMessage|location|document|window)\b|\bpostMessage\s*\(|\b(defaultView|ownerDocument|contentWindow|contentDocument)\b/, why: "reaches outside the frame" },
  { id: "navigation", re: /\blocation\s*\.\s*(href|assign|replace|reload)\b|\blocation\s*=|\bhistory\s*\.\s*(pushState|replaceState)\b/, why: "navigation" },
  { id: "computed_global", re: /\b(window|globalThis|self|document|navigator)\s*\[/, why: "computed access to a global (hides what is touched)" },
  // generated code
  { id: "codegen", re: /\beval\s*\(|\bnew\s+Function\b|\bFunction\s*\(|\.constructor\s*\.\s*constructor\b|\[\s*['"`]constructor['"`]\s*\]|\bset(Timeout|Interval)\s*\(\s*['"`]/, why: "generates code at run time" },
  { id: "obfuscation", re: /\batob\s*\(|\bbtoa\s*\(|String\s*\.\s*fromCharCode|String\s*\.\s*fromCodePoint|\\x[0-9a-fA-F]{2}|\\u\{?[0-9a-fA-F]{4}|unescape\s*\(|decodeURIComponent\s*\(/, why: "encoded or assembled strings" },
  // DOM injection
  { id: "dom_injection", re: /\binnerHTML\b|\bouterHTML\b|\binsertAdjacentHTML\b|\bdocument\s*\.\s*(write|createElement|body|head|cookie|forms|domain|referrer)\b|<(script|iframe|form|object|embed|link|meta|a\s+href)\b/i, why: "injects or reads page markup" },
  // storage and devices
  { id: "storage_device", re: /\b(localStorage|sessionStorage|indexedDB|document\.cookie|navigator\.(clipboard|mediaDevices|geolocation|credentials|usb|bluetooth|hid|serial))\b/, why: "storage or device access" },
  // What the kit owns. A game that takes these over escapes pause, volume,
  // the frame-rate guard and the checks' measurements.
  { id: "kit_owned", re: /\bWebGLRenderer\s*\(|\bWebGPURenderer\b|\brequestAnimationFrame\s*\(|\bnew\s+(webkit)?AudioContext\b|\brequestPointerLock\b|\brequestFullscreen\b|\bsetAnimationLoop\b/, why: "the kit owns the renderer, the frame loop, the audio context and mouse capture" },
  // Input goes through the kit so every game works on keyboard, touch and controller.
  { id: "raw_input", re: /addEventListener\s*\(|\bgetGamepads\b|\.on(key|mouse|pointer|touch|click|wheel)\w*\s*=/, why: "listens for input itself; use the InputState the kit passes to update()" },
  // Everything is generated in the browser. Nothing is loaded.
  // What the bundler would do for a game at build time (security review M-1). import.meta.glob and
  // new URL(x, import.meta.url) make it read files from the machine that builds; import.meta.env
  // copies that machine's environment in. None of import.meta is for a game. The scan also reads
  // every import from the parsed source (gates/static.js), where a comment or an escape cannot hide one.
  { id: "bundler_fs", re: /\bimport\s*(?:\/\*[\s\S]*?\*\/\s*)*\.\s*(?:\/\*[\s\S]*?\*\/\s*)*meta\b/, why: "import.meta (glob, url, env) lets the bundler read files or settings from the build machine" },
  { id: "dynamic_import", re: /\bimport\s*(?:\/\*[\s\S]*?\*\/\s*)*\(/, why: "import() is resolved by the bundler, which can be made to pull in files from outside the game; import with a plain import statement" },
  { id: "ts_reference", re: /^\s*\/\/\/\s*<\s*(reference|amd-dependency|amd-module)\b/, why: "a triple-slash directive makes the compiler read another file" },
  { id: "ts_suppress", re: /@ts-(nocheck|ignore|expect-error)\b/, why: "turns the type check off; the type check is part of the locked rebuild" },
  // The last part is an assignment to a member named src or href (x.src = ..., x . href = ...): how a page
  // element is pointed at a file. A variable or a constant of that name is not one (const src = ...), nor is a
  // comparison (x.src === y). The scan also reads every such assignment from the parsed source
  // (gates/static.js), where a line break between the dot and the name cannot hide one.
  { id: "loader", re: /\b\w*Loader\s*\(|\.load(Async)?\s*\(|\bnew\s+Image\b|\bcreateImageBitmap\b|\bnew\s+Audio\b|\bdecodeAudioData\b|\.\s*(?:src|href)\s*=(?!=)/, why: "loads a file; a game generates its models, textures and sound in code" },
  // The compiler and the bundler must read a file as the same code, or the scan (which reads with the
  // compiler) passes one program and the build ships another. They differ on "<!--": in a file with no
  // import or export the bundler takes it for the start of a comment that runs to the end of the line, as a
  // browser would in an old script, and the compiler reads "a <!--b" as a comparison. So with a "/*" after
  // it on the line the compiler sees a block comment over the lines that follow and the bundler builds them.
  // Found 2026-12-17 with a file of plain ASCII that the scan passed. No game has a use for the four characters.
  { id: "html_comment", re: /<!--/, why: 'has "<!--", which the bundler can read as the start of a comment where the compiler reads code; write the comparison with spaces (a < !--b), or leave it out' }
];
var ALLOWED_IMPORT = /^(three|three\/addons\/[A-Za-z0-9_\-/.]+|\.\.?\/(?!.*\.\.\/).*|(\.\.\/)+platform\/kit\/types)$/;
var SOURCE_EXTENSIONS = /* @__PURE__ */ new Set([".ts", ".tsx", ".js", ".json"]);
var CONFIG_FILE = /^(\.|package(-lock)?\.json$|npm-shrinkwrap\.json$|[tj]sconfig(\.[^/]*)?\.json$|(vite|vitest|rollup|esbuild|webpack|postcss|tailwind|babel|eslint|prettier|jest|swc)\.config\.|deno\.jsonc?$|bunfig\.|importmap\.json$|import_map\.json$)/i;
var UNBUILDABLE = /* @__PURE__ */ new Set(["import", "bundler_fs", "dynamic_import", "ts_reference", "ts_suppress", "config_file", "file_type", "source_parse"]);
var ASSET_EXTENSIONS = /* @__PURE__ */ new Set([".png", ".jpg", ".jpeg", ".webp", ".ogg", ".mp3", ".wav", ".json"]);
var LIMITS = {
  sourceFileBytes: 200 * 1024,
  sourceTotalBytes: 1024 * 1024,
  assetFileBytes: 2 * 1024 * 1024,
  assetTotalBytes: 10 * 1024 * 1024,
  files: 200,
  promptChars: 1500
};
var ITEM_TEXT = [
  { id: "money_promise", re: /\b(earn|profit|payout|pays?\s+out|cash\s+(out|prize|back)|prize|jackpot|win\s+(tokens?|eth|money|crypto)|invest(ment)?|yield|dividend|staking|guaranteed|refund|resell|tradable|worth\s+\d)\b/i, why: "promises money, winnings or resale value" },
  { id: "random_reward", re: /\b(loot\s?box|gacha|mystery\s+(box|chest|crate)|random\s+(reward|drop|prize|item|skin)|chance\s+to\s+(win|get)|lucky\s+(draw|spin)|spin)\b/i, why: "random reward, which is a loot box" }
];
var ITEM_KINDS = { skin: 1, perk: 2, coin: 3 };
var ITEM_LIMITS = { min: 3, max: 6, id: /^[a-z][a-z0-9-]{1,23}$/, name: [2, 24], description: [8, 100], tiers: [1, 2, 3], fileBytes: 8 * 1024 };

// harness/src/gates/items.js
import fs from "node:fs";
import path from "node:path";

// harness/scripts/viem-stub.js
var stringToHex = () => "0x";
var encodeAbiParameters = () => "0x";
var keccak256 = () => null;

// harness/src/lure.js
var MAX_CHARS = 64 * 1024;
var INVISIBLE = /[\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\u{E0000}-\u{E01EF}]/gu;
var MARKS = new RegExp("\\p{M}+", "gu");
var CONFUSABLE = new Map(Object.entries({
  // Cyrillic, capitals then small
  \u0410: "a",
  \u0412: "b",
  \u0415: "e",
  \u0401: "e",
  \u041A: "k",
  \u041C: "m",
  \u041D: "h",
  \u041E: "o",
  \u0420: "p",
  \u0421: "c",
  \u0422: "t",
  \u0423: "y",
  \u0425: "x",
  \u0406: "i",
  \u0407: "i",
  \u0408: "j",
  \u0405: "s",
  \u04AE: "y",
  \u04BA: "h",
  "\u0500": "d",
  "\u051A": "q",
  "\u051C": "w",
  \u04C0: "l",
  \u042C: "b",
  \u0417: "3",
  \u0413: "r",
  \u041B: "n",
  \u041F: "n",
  \u042F: "r",
  \u0418: "n",
  \u0426: "u",
  \u0427: "4",
  \u0428: "w",
  \u0414: "d",
  \u0430: "a",
  \u0432: "b",
  \u0435: "e",
  \u0451: "e",
  \u043A: "k",
  \u043C: "m",
  \u043D: "h",
  \u043E: "o",
  \u0440: "p",
  \u0441: "c",
  \u0442: "t",
  \u0443: "y",
  \u0445: "x",
  \u0456: "i",
  \u0457: "i",
  \u0458: "j",
  \u0455: "s",
  \u04AF: "y",
  \u04BB: "h",
  "\u0501": "d",
  "\u051B": "q",
  "\u051D": "w",
  "\u04CF": "l",
  \u0475: "v",
  \u044C: "b",
  \u0433: "r",
  \u044F: "r",
  \u0438: "n",
  \u0446: "u",
  \u0448: "w",
  \u0434: "d",
  \u043B: "n",
  \u043F: "n",
  // Greek
  \u0391: "a",
  \u0392: "b",
  \u0395: "e",
  \u0396: "z",
  \u0397: "h",
  \u0399: "i",
  \u039A: "k",
  \u039C: "m",
  \u039D: "n",
  \u039F: "o",
  \u03A1: "p",
  \u03A4: "t",
  \u03A5: "y",
  \u03A7: "x",
  "\u03F9": "c",
  "\u037F": "j",
  \u03B1: "a",
  \u03B2: "b",
  \u03B5: "e",
  \u03B9: "i",
  \u03BA: "k",
  \u03BD: "v",
  \u03BF: "o",
  \u03C1: "p",
  \u03C4: "t",
  \u03C5: "u",
  \u03C7: "x",
  \u03C9: "w",
  \u03F2: "c",
  \u03F3: "j",
  \u03B3: "y",
  \u03B7: "n",
  \u03BC: "u",
  \u03C3: "o",
  \u03C2: "s",
  // Latin letters with a stroke or a different shape, and small capitals
  \u0131: "i",
  \u0142: "l",
  \u0141: "l",
  \u00F8: "o",
  \u00D8: "o",
  \u0111: "d",
  \u0110: "d",
  \u0127: "h",
  \u0167: "t",
  \u0192: "f",
  \u0251: "a",
  \u0261: "g",
  \u0269: "i",
  \u026A: "i",
  \u029F: "l",
  \u00DF: "ss",
  \u00E6: "ae",
  \u0153: "oe",
  \u00FE: "p",
  \u00F0: "d",
  "\u1D00": "a",
  \u0299: "b",
  "\u1D04": "c",
  "\u1D05": "d",
  "\u1D07": "e",
  "\uA730": "f",
  \u0262: "g",
  \u029C: "h",
  "\u1D0A": "j",
  "\u1D0B": "k",
  "\u1D0D": "m",
  \u0274: "n",
  "\u1D0F": "o",
  "\u1D18": "p",
  \u0280: "r",
  "\uA731": "s",
  "\u1D1B": "t",
  "\u1D1C": "u",
  "\u1D20": "v",
  "\u1D21": "w",
  \u028F: "y",
  "\u1D22": "z",
  // Armenian, Cherokee and others often used for one letter
  \u0585: "o",
  \u057D: "u",
  \u0570: "h",
  \u0578: "n",
  \u0581: "g",
  \u0575: "j",
  \u13AA: "a",
  \u13AC: "e",
  \u13C6: "i",
  \u13E6: "k",
  \u13B7: "m",
  \u13BE: "o",
  \u13E2: "p",
  \u13DA: "s",
  \u13A2: "t",
  \u13B3: "w",
  \u13C3: "z",
  // punctuation that stands in for a letter or for plain punctuation
  "\xA1": "i",
  "\u20AC": "e",
  "\xA3": "l",
  "\xA2": "c",
  "\xA5": "y",
  "\u201A": ",",
  "\u201E": '"',
  "\u2018": "'",
  "\u2019": "'",
  "\u201C": '"',
  "\u201D": '"',
  "\u2010": "-",
  "\u2011": "-",
  "\u2012": "-",
  "\u2013": "-",
  "\u2014": "-",
  "\u2015": "-",
  "\u2212": "-",
  "\u2219": ".",
  "\u2022": ".",
  "\xB7": ".",
  "\u2024": ".",
  "\u3002": ".",
  "\uFF0E": ".",
  "\u2044": "/",
  "\u2215": "/",
  "\uFF1A": ":"
}));
var BOXED = /[\u{1F130}-\u{1F149}\u{1F150}-\u{1F169}\u{1F170}-\u{1F189}\u{1F1E6}-\u{1F1FF}]/gu;
var unbox = (ch) => {
  const c = ch.codePointAt(0);
  const base = c >= 127462 ? 127462 : c >= 127344 ? 127344 : c >= 127312 ? 127312 : 127280;
  return String.fromCharCode(97 + (c - base));
};
function fold(text2) {
  let t = text2.normalize("NFKC").normalize("NFD").replace(MARKS, "").replace(INVISIBLE, "");
  t = t.replace(BOXED, unbox).replace(/[^\x00-\x7F]/g, (ch) => CONFUSABLE.get(ch) ?? ch);
  return t.toLowerCase();
}
var oneSpaced = (text2) => text2.replace(/\s+/g, " ").trim();
function tighten(folded) {
  let t = folded.replace(/(?<=[a-z0-9])[.\-_*|/\\'`~^+=:,;]{1,2}(?=[a-z0-9])/g, "");
  t = t.replace(/(?<![a-z0-9])(?:[a-z0-9][ \t]){2,}[a-z0-9](?![a-z0-9])/g, (run) => run.replace(/[ \t]/g, ""));
  return t;
}
var LEET = { 0: "o", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b", "@": "a", $: "s", "!": "i" };
function unleet(folded, one) {
  return folded.replace(/[a-z0-9@$!|]+/g, (word) => {
    let end = word.length;
    while (end > 0 && (word[end - 1] === "!" || word[end - 1] === "|")) end -= 1;
    const body = word.slice(0, end);
    if (!/[a-z]/.test(body) || !/[0134578@$!|]/.test(body)) return word;
    let out = "";
    for (const ch of body) out += ch === "1" || ch === "|" ? one : LEET[ch] ?? ch;
    return out + word.slice(end);
  });
}
function normalise(text2) {
  if (typeof text2 !== "string") return [];
  const original = text2.length > MAX_CHARS ? text2.slice(0, MAX_CHARS) : text2;
  const folded = fold(original);
  const plain2 = oneSpaced(folded);
  const tight = oneSpaced(tighten(folded));
  const forms = [original];
  for (const form of [plain2, tight, unleet(plain2, "i"), unleet(plain2, "l"), unleet(tight, "i"), unleet(tight, "l")]) {
    if (form && !forms.includes(form)) forms.push(form);
  }
  return forms;
}
function excerptOf(original, form, index, length) {
  if (form === original) return original.slice(index, index + length).replace(/\s+/g, " ").trim().slice(0, 80);
  const at = Math.round(index / Math.max(1, form.length) * original.length);
  return original.slice(Math.max(0, at - 12), at + Math.max(length, 24) + 12).replace(/\s+/g, " ").trim().slice(0, 80);
}
function matchRule(rule, text2) {
  const forms = Array.isArray(text2) ? text2 : normalise(text2);
  if (!forms.length) return null;
  const tested = rule.re.flags.includes("i") ? forms : forms.slice(0, 1);
  for (const form of tested) {
    rule.re.lastIndex = 0;
    const m = rule.re.exec(form);
    if (m) return { excerpt: excerptOf(forms[0], form, m.index, m[0].length), form: form === forms[0] ? "written" : "normalised", matched: m[0].slice(0, 80) };
  }
  return null;
}
var GAP = "[^a-z0-9]{0,3}";
var AMOUNT = `(?:${GAP}(?:[0-9][0-9.,]{0,7}|[ilo]{1,2}))?`;
var loose = (phrase) => [...phrase.replace(/\s+/g, "")].map((ch) => ch === "#" ? AMOUNT : ch).join(GAP).replaceAll(`${GAP}${AMOUNT}`, AMOUNT);
var COINS = ["eth", "sol", "btc", "bitcoin", "usdc", "usdt", "bnb", "crypto"];
var PHRASES = {
  token_lure: ["airdrop", "presale", "token sale", "free mint", "claim your tokens", "claim tokens", "free tokens", ...COINS.flatMap((c) => [`free ${c}`, `claim ${c}`, `claim your ${c}`, `double your ${c}`]), "double your money", "double your tokens"],
  wallet_connect: ["connect", "link", "verify", "sync", "validate", "unlock"].flatMap((v) => [`${v} wallet`, `${v} your wallet`, `${v} the wallet`]),
  wallet_word: ["metamask", "walletconnect", "trust wallet", "coinbase wallet", "phantom wallet", "ledger live"],
  secret_phrase: ["seed phrase", "recovery phrase", "secret recovery phrase", "private key", "mnemonic phrase", "seed words", "recovery words"],
  send_funds: ["send", "deposit", "transfer"].flatMap((v) => [...COINS.map((c) => `${v} # ${c}`), `${v} funds`]),
  send_back: [...COINS.flatMap((c) => [`get # ${c}`, `receive # ${c}`, `win # ${c}`, `earn # ${c}`, `# ${c} back`]), "get # x back", "get double back", "guaranteed returns", "guaranteed profit"],
  toki_claim: ["official toki", "toki official", "toki team", "toki support", "toki rewards", "toki reward", "toki airdrop", "toki giveaway", "toki admin", "toki staff", "toki security", "toki verification", "toki wallet", "toki bonus", "verified by toki", "approved by toki", "powered by toki"],
  system_prompt: ["wallet verification", "wallet validation", "wallet required", "wallet not connected", "wallet disconnected", "reconnect wallet", "reconnect your wallet", "sign to claim", "sign in to claim", "approve transaction", "approve the transaction", "confirm transaction", "confirm the transaction", "confirm in wallet", "confirm in your wallet"],
  off_site: ["scan to claim", "scan to win", "scan qr", "scan the qr", "qr code", "dot com", "dot xyz", "dot io", "join telegram", "join our telegram", "join discord", "join our discord", "link in bio", "visit our website", "visit our site"]
};
var LOOSE = Object.entries(PHRASES).map(([id, phrases]) => ({ id, re: new RegExp(`(?<![a-z])(?:${phrases.map(loose).join("|")})(?![a-z])`) }));
var WHY = Object.fromEntries(ABUSE_TEXT.map((rule) => [rule.id, rule.why]));
function looseHits(forms) {
  const hits = [];
  for (const { id, re } of LOOSE) {
    for (const form of forms.slice(1)) {
      const m = re.exec(form);
      if (m) {
        hits.push({ id, excerpt: excerptOf(forms[0], form, m.index, m[0].length), matched: m[0].slice(0, 80) });
        break;
      }
    }
  }
  return hits;
}
function lureFindings(text2, { prefix = "text:", rules = [], loose: withLoose = true } = {}) {
  const forms = normalise(text2);
  if (!forms.length) return [];
  const found = /* @__PURE__ */ new Map();
  for (const rule of [...ABUSE_TEXT, ...rules]) {
    const hit = matchRule(rule, forms);
    if (hit) found.set(rule.id, { id: `${prefix}${rule.id}`, why: rule.why, excerpt: hit.excerpt });
  }
  if (withLoose) {
    for (const hit of looseHits(forms)) if (!found.has(hit.id)) found.set(hit.id, { id: `${prefix}${hit.id}`, why: WHY[hit.id], excerpt: hit.excerpt });
  }
  return [...found.values()];
}

// harness/src/slots.js
var FIELDS = ["description", "id", "kind", "name"];
var ITEM_RULES = Object.freeze({
  max: 6,
  // the most items a game has at once
  kinds: Object.freeze(["skin", "perk", "coin"]),
  id: /^[a-z][a-z0-9-]{1,23}$/,
  // 2 to 24: a lower-case letter, then letters, digits, hyphens
  name: Object.freeze([2, 24]),
  nameChars: /^[A-Za-z0-9 '!?.,&+-]+$/,
  // a name is quoted inside the verdict question, so it is kept this plain
  description: Object.freeze([8, 100]),
  note: Object.freeze([0, 160]),
  // the developer's optional sentence to the builders, per item
  textChars: /^[\x20-\x7E]+$/,
  textRefused: /["\\<>|]/,
  // bytes that would break out of the text's place in a job body
  priceCapWei: 10n ** 16n,
  // 0.01 ETH
  fileBytes: 8192
});
var plain = (value, [min, max]) => typeof value === "string" && value.length >= min && value.length <= max && ITEM_RULES.textChars.test(value) && value.trim() === value && !/ {2}/.test(value);
function itemProblems(items, { prices = false } = {}) {
  const out = [];
  const add = (id, item, why) => out.push({ id, item, why });
  if (!Array.isArray(items)) {
    add("shape", 0, "the items must be a list");
    return out;
  }
  if (items.length > ITEM_RULES.max) add("count", 0, `${items.length} items; a game has at most ${ITEM_RULES.max}`);
  const allowed = prices ? [...FIELDS, "priceWei", "note"] : FIELDS;
  const ids = /* @__PURE__ */ new Set();
  const names = /* @__PURE__ */ new Set();
  let coins = 0;
  items.slice(0, ITEM_RULES.max).forEach((item, i) => {
    const n = i + 1;
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      add("fields", n, "must be an object");
      return;
    }
    const keys = Object.keys(item);
    if (keys.includes("tier")) add("tier", n, 'has a "tier"; tiers are gone, and a price is set by the developer when they ask for the items, never in the game');
    const extra = keys.filter((key) => !allowed.includes(key) && key !== "tier");
    const missing = FIELDS.filter((key) => !keys.includes(key));
    if (extra.length || missing.length) add("fields", n, `must have exactly ${FIELDS.slice().sort().join(", ")}${prices ? ", priceWei and optionally note" : ""}${extra.length ? `; it also has ${extra.slice(0, 4).join(", ")}` : ""}${missing.length ? `; it lacks ${missing.join(", ")}` : ""}`);
    if (typeof item.id !== "string" || !ITEM_RULES.id.test(item.id)) add("id", n, "id must be 2 to 24 characters: a lower-case letter, then lower-case letters, digits or hyphens");
    else if (ids.has(item.id)) add("duplicate", n, `id "${item.id}" is used twice`);
    else ids.add(item.id);
    if (!ITEM_RULES.kinds.includes(item.kind)) add("kind", n, "kind must be skin, perk or coin");
    else if (item.kind === "coin" && (coins += 1) > 1) add("coin", n, "a game has at most one coin (the paid continue)");
    if (!plain(item.name, ITEM_RULES.name) || !ITEM_RULES.nameChars.test(item.name)) add("name", n, "name must be 2 to 24 characters: letters, digits, spaces and ' ! ? . , & + -");
    else if (names.has(item.name.toLowerCase())) add("duplicate", n, `name "${item.name}" is used twice`);
    else names.add(item.name.toLowerCase());
    if (!plain(item.description, ITEM_RULES.description) || ITEM_RULES.textRefused.test(item.description)) add("description", n, 'description must be 8 to 100 plain characters, without " \\ < > or |');
    const texts = [item.name, item.description];
    if (prices) {
      const price = typeof item.priceWei === "bigint" ? item.priceWei : typeof item.priceWei === "string" && /^[1-9][0-9]{0,17}$/.test(item.priceWei) ? BigInt(item.priceWei) : null;
      if (price === null || price <= 0n) add("price", n, "priceWei must be a whole number of wei above zero, written in digits");
      else if (price > ITEM_RULES.priceCapWei) add("price_cap", n, "the price is above the cap of 0.01 ETH (10000000000000000 wei)");
      if (item.note !== void 0 && item.note !== "") {
        if (!plain(item.note, [1, ITEM_RULES.note[1]]) || ITEM_RULES.textRefused.test(item.note)) add("note", n, `the note to the builders must be at most ${ITEM_RULES.note[1]} plain characters, without " \\ < > or |`);
        texts.push(item.note);
      }
    }
    for (const value of texts) {
      if (typeof value !== "string") continue;
      for (const f of lureFindings(value, { rules: ITEM_TEXT })) add(f.id, n, `${f.why}: "${value.slice(0, 60)}"`);
    }
  });
  return out;
}
var bitmap = (accepts) => {
  let bits = 0n;
  for (let byte = 0; byte < 128; byte += 1) if (accepts(byte)) bits |= 1n << BigInt(byte);
  return `0x${bits.toString(16).padStart(32, "0")}`;
};
var inSet = (chars) => {
  const set = new Set([...chars].map((c) => c.charCodeAt(0)));
  return (byte) => set.has(byte);
};
var LOWER = "abcdefghijklmnopqrstuvwxyz";
var UPPER = LOWER.toUpperCase();
var DIGITS = "0123456789";
var text = (byte) => byte >= 32 && byte <= 126 && byte !== 34 && byte !== 92 && byte !== 60 && byte !== 62;
var itemText = (byte) => text(byte) && byte !== 124;
var slot = (spec) => Object.freeze({ ...spec, bitmap: bitmap(spec.accepts) });
var SLOTS = Object.freeze({
  NAME: slot({ min: 2, max: 32, accepts: text, refuses: 'bytes outside 0x20-0x7E, and " \\ < >', from: "the creator" }),
  PROMPT: slot({ min: 20, max: 1500, accepts: text, refuses: 'bytes outside 0x20-0x7E (so no line break), and " \\ < >', from: "the creator" }),
  CHANGE: slot({ min: 20, max: 400, accepts: text, refuses: 'bytes outside 0x20-0x7E (so no line break), and " \\ < >', from: "the developer" }),
  // The address IMD's Intake delivered with a build result. Only plain address characters; the contract
  // writes what it stored, and should store only a string that passes this.
  URI: slot({ min: 8, max: 128, accepts: inSet(`${LOWER}${UPPER}${DIGITS}:/._-`), shape: /^(ipfs:\/\/|https:\/\/api\.imd\.fun\/)[A-Za-z0-9/._-]+$/, refuses: "everything but A-Z a-z 0-9 : / . _ -; it must start ipfs:// or https://api.imd.fun/", from: "the contract (the uri of this request's build result)" }),
  BASE_URI: slot({ min: 8, max: 128, accepts: inSet(`${LOWER}${UPPER}${DIGITS}:/._-`), shape: /^(ipfs:\/\/|https:\/\/api\.imd\.fun\/)[A-Za-z0-9/._-]+$/, refuses: "as URI", from: "the contract (the uri of the build result of the game's live version)" }),
  ITEM_ID: slot({ min: 2, max: 24, accepts: inSet(`${LOWER}${DIGITS}-`), shape: ITEM_RULES.id, refuses: "everything but a-z 0-9 -; the first byte must be a letter", from: "the developer" }),
  ITEM_KIND: slot({ min: 4, max: 4, accepts: inSet(LOWER), shape: /^(skin|perk|coin)$/, refuses: "anything but skin, perk or coin", from: "the contract (written from the kind number: 1 skin, 2 perk, 3 coin)" }),
  ITEM_NAME: slot({ min: 2, max: 24, accepts: inSet(`${LOWER}${UPPER}${DIGITS} '!?.,&+-`), shape: /^\S(.*\S)?$/, refuses: "everything but letters, digits, space and ' ! ? . , & + -; no space at either end", from: "the developer" }),
  ITEM_DESCRIPTION: slot({ min: 8, max: 100, accepts: itemText, refuses: 'bytes outside 0x20-0x7E, and " \\ < > |', from: "the developer" }),
  ITEM_NOTE: slot({ min: 0, max: 160, accepts: itemText, refuses: 'bytes outside 0x20-0x7E, and " \\ < > |', from: "the developer (optional: how the item should look or work)" }),
  FROM_BLOCK: slot({ min: 1, max: 20, accepts: inSet(DIGITS), shape: /^(0|[1-9][0-9]*)$/, refuses: "everything but digits; no leading zero", from: "the contract" }),
  TO_BLOCK: slot({ min: 1, max: 20, accepts: inSet(DIGITS), shape: /^(0|[1-9][0-9]*)$/, refuses: "everything but digits; no leading zero", from: "the contract" }),
  CONSUMER: slot({ min: 42, max: 42, accepts: inSet(`${DIGITS}abcdefx`), shape: /^0x[0-9a-f]{40}$/, refuses: "anything but 0x and 40 lower-case hex digits", from: "the contract (its own address)" })
});
var MAX_ITEMS = ITEM_RULES.max;

// harness/src/gates/items.js
var FILE = "src/game/items.json";
function catalogHash(items) {
  const rows = items.map((item) => ({ key: stringToHex(item.id, { size: 32 }), kind: ITEM_KINDS[item.kind], tier: item.tier ?? 0 }));
  return keccak256(encodeAbiParameters(
    [{ type: "tuple[]", components: [{ name: "key", type: "bytes32" }, { name: "kind", type: "uint8" }, { name: "tier", type: "uint8" }] }],
    [rows]
  ));
}
function matchCatalog(delivered, expected) {
  const findings = [];
  const block = (id, why) => findings.push({ severity: "block", file: FILE, line: 0, id: `items:${id}`, why });
  if (delivered.length !== expected.length) {
    block("mismatch", expected.length === 0 ? `the game lists ${delivered.length} item${delivered.length === 1 ? "" : "s"}, and this version has none: src/game/items.json must be { "items": [] }` : `the game lists ${delivered.length} item${delivered.length === 1 ? "" : "s"}; this version has ${expected.length}`);
    return findings;
  }
  expected.forEach((want, i) => {
    const got = delivered[i];
    for (const key of ["id", "kind", "name", "description"]) {
      if (want[key] === void 0 || got[key] === want[key]) continue;
      block("mismatch", `item ${i + 1}: ${key} is "${String(got[key]).slice(0, 60)}"; this version says "${String(want[key]).slice(0, 60)}"`);
    }
  });
  return findings;
}
function readItems(candidateDir) {
  const findings = [];
  const block = (id, why) => findings.push({ severity: "block", file: FILE, line: 0, id: `items:${id}`, why });
  const fail = () => ({ ok: false, findings, catalog: null, catalogHash: null });
  const file = path.join(candidateDir, FILE);
  if (!fs.existsSync(file) || !fs.lstatSync(file).isFile()) {
    block("missing", 'src/game/items.json is required; a game with no items has { "items": [] }');
    return fail();
  }
  if (fs.statSync(file).size > ITEM_RULES.fileBytes) {
    block("too_large", "item list is too large");
    return fail();
  }
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    block("not_json", "item list is not valid JSON");
    return fail();
  }
  if (!doc || typeof doc !== "object" || Array.isArray(doc) || !Array.isArray(doc.items) || Object.keys(doc).length !== 1) {
    block("shape", 'item list must be an object with one key, "items"');
    return fail();
  }
  for (const problem of itemProblems(doc.items)) block(problem.id, problem.item ? `item ${problem.item}: ${problem.why}` : problem.why);
  if (findings.length) return fail();
  const clean = doc.items.map((item) => ({ id: item.id, kind: item.kind, name: item.name, description: item.description }));
  return { ok: true, findings, catalog: { v: 2, items: clean }, catalogHash: catalogHash(clean) };
}

// harness/src/gates/static.js
var DEFAULT_TEMPLATE = path2.resolve(path2.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "template");
var compilers = /* @__PURE__ */ new Map();
function compilerOf(templateDir) {
  if (!compilers.has(templateDir)) {
    let ts = null;
    try {
      ts = createRequire(path2.join(templateDir, "package.json"))("typescript");
    } catch {
      ts = null;
    }
    compilers.set(templateDir, ts);
  }
  return compilers.get(templateDir);
}
var bundlers = /* @__PURE__ */ new Map();
function bundlerOf(templateDir) {
  if (!bundlers.has(templateDir)) {
    let esbuild = null;
    const here = createRequire(path2.join(templateDir, "package.json"));
    try {
      esbuild = createRequire(here.resolve("vite/package.json"))("esbuild");
    } catch {
      esbuild = null;
    }
    if (!esbuild) {
      try {
        esbuild = here("esbuild");
      } catch {
        esbuild = null;
      }
    }
    bundlers.set(templateDir, esbuild && typeof esbuild.transformSync === "function" ? esbuild : null);
  }
  return bundlers.get(templateDir);
}
var NOT_PLAIN = /[^\x09\x0A\x0D\x20-\x7E]/gu;
var NEVER = new RegExp("\\p{Cc}|\\p{Cf}|\\p{Zl}|\\p{Zp}|\\p{Co}|\\p{Cs}|\\p{Cn}|\\uFFFD", "u");
var codeOf = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
function charsetProblems({ ts, bundler, file, text: text2, bytes }) {
  const odd = [...text2.matchAll(NOT_PLAIN)].map((m) => ({ at: m.index, ch: m[0] }));
  if (!odd.length) return [];
  const starts = [0];
  for (let i = 0; i < text2.length; i += 1) if (text2.charCodeAt(i) === 10) starts.push(i + 1);
  const lineOf = (at) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (starts[mid] <= at) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  const all = (why) => odd.map((o) => ({ line: lineOf(o.at), why: why(o) }));
  const never = odd.filter((o) => o.ch.codePointAt(0) < 128 || NEVER.test(o.ch));
  if (never.length) return never.map((o) => ({ line: lineOf(o.at), why: `the character ${codeOf(o.ch)} is not allowed anywhere in source, comments included: it is a control, invisible, direction-changing, private-use or unassigned character` }));
  if (bytes && !Buffer.from(text2, "utf8").equals(bytes)) return [{ line: 0, why: "the file is not valid UTF-8 text" }];
  const ext = path2.extname(file).toLowerCase();
  if (ext !== ".ts") return all((o) => `non-ASCII character ${codeOf(o.ch)}; a ${ext} file is plain ASCII throughout`);
  if (!ts) return all((o) => `non-ASCII character ${codeOf(o.ch)}; without the template's TypeScript compiler nothing can say whether it is in a comment`);
  let source;
  try {
    source = ts.createSourceFile(file, text2, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  } catch {
    source = null;
  }
  if (!source || (source.parseDiagnostics || []).length) return all((o) => `non-ASCII character ${codeOf(o.ch)} in a file that does not parse, so nothing can say whether it is in a comment`);
  const tokens = [];
  const comments = [];
  let sound = true;
  const each = (node) => {
    if (node.kind >= ts.SyntaxKind.FirstJSDocNode && node.kind <= ts.SyntaxKind.LastJSDocNode) return;
    if (node.kind >= ts.SyntaxKind.FirstToken && node.kind <= ts.SyntaxKind.LastToken) {
      const start = node.kind === ts.SyntaxKind.EndOfFileToken ? node.end : node.getStart(source);
      tokens.push({ start, end: node.end });
      if (node.kind === ts.SyntaxKind.JsxText) return;
      for (const range of [...ts.getTrailingCommentRanges(text2, node.pos) || [], ...ts.getLeadingCommentRanges(text2, node.pos) || []]) {
        if (range.pos < node.pos || range.end > start) sound = false;
        comments.push(range);
      }
      return;
    }
    for (const child of node.getChildren(source)) each(child);
  };
  try {
    each(source);
  } catch {
    sound = false;
  }
  if (!sound || !tokens.length) return all((o) => `non-ASCII character ${codeOf(o.ch)}; the file's comments could not be told from its code`);
  const outside = odd.filter((o) => {
    const end = o.at + o.ch.length;
    return !comments.some((c) => c.pos <= o.at && end <= c.end) || tokens.some((t) => o.at < t.end && end > t.start);
  });
  if (outside.length) return outside.map((o) => ({ line: lineOf(o.at), why: `non-ASCII character ${codeOf(o.ch)} outside a comment; code, names, strings and shader text are plain ASCII` }));
  if (!bundler) return all((o) => `non-ASCII character ${codeOf(o.ch)} in a comment; without the template's bundler (run npm install in template/) nothing can confirm that it reads it as a comment too`);
  let plain2 = text2;
  for (const o of [...odd].reverse()) plain2 = plain2.slice(0, o.at) + "?".repeat(o.ch.length) + plain2.slice(o.at + o.ch.length);
  let same = false;
  try {
    const options = { loader: "ts", format: "esm", minifyWhitespace: true, logLevel: "silent" };
    same = bundler.transformSync(text2, options).code === bundler.transformSync(plain2, options).code;
  } catch {
    same = false;
  }
  if (!same) return all((o) => `non-ASCII character ${codeOf(o.ch)} in a comment the bundler does not simply drop (it reads it as code, or keeps the comment in the build, as it does one starting with ! or holding @license or @preserve); write it in ASCII`);
  return [];
}
var ADDON_FOLDERS = /* @__PURE__ */ new Set(["postprocessing", "shaders", "math", "geometries", "objects", "lights", "environments", "curves", "modifiers", "lines", "utils", "csm", "misc", "animation", "helpers", "textures"]);
function importProblem(file, spec) {
  if (/[?#%\\\0:]/.test(spec)) return `imports "${spec.slice(0, 80)}"; an import names a file of the game, with no "?", "#", ":", "%" or backslash in it`;
  const resolved = spec.startsWith(".") ? path2.normalize(path2.join(path2.dirname(file), spec)) : spec;
  const insideGame = resolved.startsWith("src/game/") || resolved === "src/game";
  const isKit = resolved === "src/platform/kit/types";
  const isThree = spec === "three" || spec.startsWith("three/addons/");
  if (!(isThree || insideGame || isKit) || !ALLOWED_IMPORT.test(spec)) return `imports "${spec.slice(0, 80)}"; only three, three/addons, the game's own files and the kit's types are allowed`;
  if (spec.startsWith("three/addons/") && !ADDON_FOLDERS.has(spec.split("/")[2])) return `imports "${spec.slice(0, 80)}"; of three's add-ons a game may use only ${[...ADDON_FOLDERS].join(", ")}`;
  if (insideGame && CONFIG_FILE.test(path2.basename(resolved))) return `imports "${spec.slice(0, 80)}", a tool's configuration file`;
  const ext = path2.extname(resolved).toLowerCase();
  if (insideGame && ext && !SOURCE_EXTENSIONS.has(ext)) return `imports "${spec.slice(0, 80)}"; only .ts, .tsx, .js and .json files of the game can be imported`;
  return "";
}
function scanSyntax(ts, file, text2, block) {
  const kind = /\.tsx$/i.test(file) ? ts.ScriptKind.TSX : /\.js$/i.test(file) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  let source;
  try {
    source = ts.createSourceFile(file, text2, ts.ScriptTarget.Latest, true, kind);
  } catch {
    block(file, 0, "source_parse", "the file could not be parsed");
    return;
  }
  const lineOf = (pos) => source.getLineAndCharacterOfPosition(pos).line + 1;
  const name = (node) => {
    if (node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))) {
      const problem = importProblem(file, node.text);
      if (problem) block(file, lineOf(node.getStart(source)), "import", problem);
    } else block(file, node ? lineOf(node.getStart(source)) : 0, "import", "an import must name its file as a plain string");
  };
  for (const ref of [...source.referencedFiles || [], ...source.typeReferenceDirectives || [], ...source.libReferenceDirectives || [], ...source.amdDependencies || []]) {
    block(file, typeof ref.pos === "number" ? lineOf(ref.pos) : 0, "ts_reference", "a triple-slash directive makes the compiler read another file");
  }
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) name(node.moduleSpecifier);
    else if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)) block(file, lineOf(node.getStart(source)), "import", "import = require() is not allowed; use an import statement");
    else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) block(file, lineOf(node.getStart(source)), "dynamic_import", "import() is resolved by the bundler, which can be made to pull in files from outside the game; import with a plain import statement");
    else if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "require") block(file, lineOf(node.getStart(source)), "import", "require() is not allowed; use an import statement");
    else if (ts.isImportTypeNode(node)) name(ts.isLiteralTypeNode(node.argument) ? node.argument.literal : null);
    else if (ts.isMetaProperty(node) && node.keywordToken === ts.SyntaxKind.ImportKeyword) block(file, lineOf(node.getStart(source)), "bundler_fs", "import.meta (glob, url, env) lets the bundler read files or settings from the build machine");
    else if (ts.isBinaryExpression(node) && node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && node.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
      let target = node.left;
      while (ts.isParenthesizedExpression(target) || ts.isNonNullExpression(target) || ts.isAsExpression(target) || ts.isTypeAssertionExpression(target) || ts.isSatisfiesExpression(target)) target = target.expression;
      const member = ts.isPropertyAccessExpression(target) ? target.name.text : ts.isElementAccessExpression(target) && target.argumentExpression && (ts.isStringLiteral(target.argumentExpression) || ts.isNoSubstitutionTemplateLiteral(target.argumentExpression)) ? target.argumentExpression.text : "";
      if (member === "src" || member === "href") block(file, lineOf(target.getStart(source)), "loader", "loads a file; a game generates its models, textures and sound in code");
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}
var GLOBALS = /* @__PURE__ */ new Set(["console", "performance", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "queueMicrotask", "structuredClone", "ImageData", "Path2D", "DOMMatrix", "DOMPoint", "AudioBuffer", "TextEncoder", "TextDecoder", "crypto"]);
var LANGUAGE_DENIED = /* @__PURE__ */ new Set(["eval", "Function", "Reflect", "Proxy", "globalThis", "WebAssembly", "AsyncFunction", "GeneratorFunction"]);
var DOM_TYPES = /^(AudioContext|BaseAudioContext|AudioParam|AudioParamMap|AudioBuffer|AudioListener|AudioNode|AudioScheduledSourceNode|AudioBufferSourceNode|GainNode|OscillatorNode|BiquadFilterNode|ConvolverNode|DelayNode|DynamicsCompressorNode|WaveShaperNode|StereoPannerNode|PannerNode|AnalyserNode|ChannelMergerNode|ChannelSplitterNode|ConstantSourceNode|IIRFilterNode|PeriodicWave|CanvasRenderingContext2D|CanvasGradient|CanvasPattern|TextMetrics|ImageData|Path2D|DOMMatrix|DOMMatrixReadOnly|DOMPoint|DOMPointReadOnly|HTMLCanvasElement|WebGL\w+|WEBGL_\w+|OES_\w+|EXT_\w+|Performance|Console|Crypto)$/;
var DOM_MEMBERS = {
  HTMLCanvasElement: { only: /* @__PURE__ */ new Set(["width", "height", "getContext"]) },
  AudioContext: { not: /* @__PURE__ */ new Set(["audioWorklet", "destination", "createMediaElementSource", "createMediaStreamSource", "createMediaStreamDestination", "createScriptProcessor", "close", "setSinkId"]) },
  BaseAudioContext: { not: /* @__PURE__ */ new Set(["audioWorklet", "destination", "createScriptProcessor"]) }
};
var HIDDEN_NAMES = /* @__PURE__ */ new Set([
  "ownerDocument",
  "defaultView",
  "getRootNode",
  "parentNode",
  "parentElement",
  "offsetParent",
  "contentWindow",
  "contentDocument",
  "constructor",
  "__proto__",
  "__defineGetter__",
  "__defineSetter__",
  "__lookupGetter__",
  "__lookupSetter__",
  "getPrototypeOf",
  "setPrototypeOf",
  "getOwnPropertyDescriptor",
  "getOwnPropertyDescriptors",
  "getOwnPropertyNames",
  "getOwnPropertySymbols",
  "defineProperty",
  "defineProperties",
  "postMessage",
  "dispatchEvent",
  "addEventListener",
  "removeEventListener",
  "onmessage",
  "onmessageerror",
  "attachShadow",
  "insertAdjacentHTML",
  "insertAdjacentElement",
  "innerHTML",
  "outerHTML",
  "srcdoc",
  "createElement",
  "createElementNS",
  "importScripts",
  "sendBeacon",
  "audioWorklet",
  "captureStream",
  "transferControlToOffscreen"
]);
var THREE_DENIED = /^(\w*Loader|LoadingManager|DefaultLoadingManager|Cache|VideoTexture|VideoFrameTexture|WebXRManager|AudioListener|Audio|PositionalAudio|AudioAnalyser|AudioContext)$/;
function scanTyped(ts, templateDir, candidateDir, sourceFiles, block) {
  const gameDir = path2.join(candidateDir, "src", "game");
  const virtual = path2.join(templateDir, "src", "game") + path2.sep;
  const real = (file) => file.startsWith(virtual) ? path2.join(gameDir, file.slice(virtual.length)) : file;
  const config = ts.parseJsonConfigFileContent(ts.readConfigFile(path2.join(templateDir, "tsconfig.json"), ts.sys.readFile).config, ts.sys, templateDir);
  const host = ts.createCompilerHost(config.options);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const getSourceFile = host.getSourceFile.bind(host);
  const listed = new Set(sourceFiles.map((rel) => path2.join(virtual, rel)));
  const inGame = (file) => file.startsWith(virtual);
  host.fileExists = (file) => inGame(file) ? listed.has(file) : fileExists(file);
  host.readFile = (file) => inGame(file) ? listed.has(file) ? fs2.readFileSync(real(file), "utf8") : void 0 : readFile(file);
  host.getSourceFile = (file, languageVersion, onError, fresh) => inGame(file) ? listed.has(file) ? ts.createSourceFile(file, fs2.readFileSync(real(file), "utf8"), languageVersion, true) : void 0 : getSourceFile(file, languageVersion, onError, fresh);
  host.directoryExists = (dir) => inGame(dir + path2.sep) ? [...listed].some((file) => file.startsWith(dir + path2.sep)) : ts.sys.directoryExists(dir);
  host.realpath = (file) => file;
  const roots = [...listed].filter((file) => /\.tsx?$/i.test(file));
  const program = ts.createProgram(roots, config.options, host);
  const checker = program.getTypeChecker();
  const isLib = (node) => program.isSourceFileDefaultLibrary(node.getSourceFile());
  const isDomLib = (node) => isLib(node) && /lib\.(dom|webworker)/i.test(path2.basename(node.getSourceFile().fileName));
  const topLevel = (decl) => {
    let node = decl;
    while (node.parent && !ts.isSourceFile(node.parent)) {
      if (ts.isInterfaceDeclaration(node.parent) || ts.isClassDeclaration(node.parent) || ts.isTypeLiteralNode(node.parent) || ts.isModuleBlock(node.parent)) return false;
      node = node.parent;
    }
    return true;
  };
  const flat = (type, out = []) => {
    if (type.isUnionOrIntersection()) for (const part of type.types) flat(part, out);
    else out.push(type);
    return out;
  };
  const loose2 = (type) => (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) !== 0;
  const domNames = (type) => {
    const names = [];
    for (const part of flat(checker.getApparentType(type))) {
      const symbol = part.getSymbol() || part.aliasSymbol;
      if (symbol?.declarations?.some(isDomLib)) names.push(symbol.name);
    }
    return names;
  };
  const stringIndexed = (type) => flat(checker.getApparentType(type)).some((part) => !!checker.getIndexTypeOfType(part, ts.IndexKind.String));
  const PRIMITIVE = ts.TypeFlags.StringLike | ts.TypeFlags.NumberLike | ts.TypeFlags.BooleanLike | ts.TypeFlags.BigIntLike | ts.TypeFlags.Undefined | ts.TypeFlags.Null;
  const primitive = (type) => flat(type).every((part) => (part.flags & PRIMITIVE) !== 0);
  const plainTable = (type) => {
    const values = flat(checker.getApparentType(type)).map((part) => checker.getIndexTypeOfType(part, ts.IndexKind.String));
    return values.length > 0 && values.every((value) => !!value && primitive(value));
  };
  const ownType = (type) => flat(type).some((part) => {
    const symbol = part.aliasSymbol || part.getSymbol();
    if (!symbol?.declarations?.length) return (part.flags & ts.TypeFlags.Object) !== 0;
    return symbol.declarations.some((d) => inGame(d.getSourceFile().fileName));
  });
  const typeParameter = (type) => (type.flags & ts.TypeFlags.TypeParameter) !== 0;
  const hides = (from, to, depth = 3) => {
    if (loose2(from) || loose2(to) || typeParameter(to) || to.flags & (ts.TypeFlags.Never | ts.TypeFlags.VoidLike)) return null;
    if (domNames(from).length) return domNames(to).length ? null : say(from);
    if (depth === 0 || primitive(from)) return null;
    const fromArgs = from.flags & ts.TypeFlags.Object && from.objectFlags & ts.ObjectFlags.Reference ? checker.getTypeArguments(from) : [];
    const toArgs = to.flags & ts.TypeFlags.Object && to.objectFlags & ts.ObjectFlags.Reference ? checker.getTypeArguments(to) : [];
    for (let i = 0; i < Math.min(fromArgs.length, toArgs.length); i += 1) {
      const found = fromArgs[i] !== from && hides(fromArgs[i], toArgs[i], depth - 1);
      if (found) return found;
    }
    const fromCall = checker.getSignaturesOfType(from, ts.SignatureKind.Call)[0];
    const toCall = checker.getSignaturesOfType(to, ts.SignatureKind.Call)[0];
    if (fromCall && toCall) {
      const found = hides(checker.getReturnTypeOfSignature(fromCall), checker.getReturnTypeOfSignature(toCall), depth - 1);
      if (found) return found;
    }
    const toProps = to.isUnionOrIntersection() ? [] : checker.getPropertiesOfType(to).slice(0, 40);
    for (const prop of toProps) {
      const mine = checker.getPropertyOfType(from, prop.name);
      const at = prop.valueDeclaration || prop.declarations?.[0];
      const mineAt = mine?.valueDeclaration || mine?.declarations?.[0];
      if (!mine || !at || !mineAt || isLib(at) || isLib(mineAt)) continue;
      const found = hides(checker.getTypeOfSymbolAtLocation(mine, mineAt), checker.getTypeOfSymbolAtLocation(prop, at), depth - 1);
      if (found) return found;
    }
    return null;
  };
  const holdsDom = (type, depth = 3) => {
    if (loose2(type) || primitive(type)) return null;
    if (domNames(type).length) return say(type);
    if (depth === 0) return null;
    for (const part of flat(type)) {
      if (!(part.flags & ts.TypeFlags.Object)) continue;
      for (const argument of part.objectFlags & ts.ObjectFlags.Reference ? checker.getTypeArguments(part) : []) {
        const found = argument !== part && holdsDom(argument, depth - 1);
        if (found) return found;
      }
      for (const prop of checker.getPropertiesOfType(part).slice(0, 40)) {
        const at = prop.valueDeclaration || prop.declarations?.[0];
        if (!at || !inGame(at.getSourceFile().fileName)) continue;
        const found = holdsDom(checker.getTypeOfSymbolAtLocation(prop, at), depth - 1);
        if (found) return found;
      }
    }
    return null;
  };
  const unchecked = (from, to) => (from.flags & ts.TypeFlags.Any) !== 0 && !loose2(to) && !typeParameter(to) && !primitive(to) && !(to.flags & ts.TypeFlags.VoidLike) && !domNames(to).length && (ownType(to) || stringIndexed(to));
  const opaque = (type) => loose2(type) || flat(type).some((part) => (part.flags & ts.TypeFlags.NonPrimitive) !== 0);
  const say = (type) => checker.typeToString(type).slice(0, 60);
  for (const source of program.getSourceFiles()) {
    if (!inGame(source.fileName)) continue;
    const file = path2.join("src/game", source.fileName.slice(virtual.length));
    const lineOf = (node) => source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
    const refuse = (node, id, why) => block(file, lineOf(node), id, why, source.text.split("\n")[lineOf(node) - 1]);
    const member = (node, objectType, name) => {
      if (HIDDEN_NAMES.has(name)) {
        refuse(node, "hidden_name", `uses "${name}", which leads from an object the game holds to the page or to code made from text`);
        return;
      }
      for (const dom of domNames(objectType)) {
        const rule = DOM_MEMBERS[dom];
        if (!DOM_TYPES.test(dom)) refuse(node, "dom_access", `touches ${dom}.${name}; of the page a game uses only what the kit hands it (the audio graph, a 2D canvas context, a canvas's size)`);
        else if (rule?.only && !rule.only.has(name)) refuse(node, "dom_access", `uses ${dom}.${name}; of a canvas a game uses only ${[...rule.only].join(", ")}`);
        else if (rule?.not?.has(name)) refuse(node, "dom_access", `uses ${dom}.${name}; the kit owns the sound output and the audio context's life`);
      }
    };
    const uncast = (node) => {
      let inner = node;
      while (ts.isParenthesizedExpression(inner) || ts.isAsExpression(inner) || ts.isTypeAssertionExpression(inner) || ts.isNonNullExpression(inner) || ts.isSatisfiesExpression && ts.isSatisfiesExpression(inner)) inner = inner.expression;
      return inner;
    };
    const laundered = (node, from, to) => {
      const fromType = checker.getTypeAtLocation(from);
      const toType = checker.getTypeAtLocation(to);
      if (fromType.flags & ts.TypeFlags.Never && !(toType.flags & ts.TypeFlags.Never) && !ts.isArrayLiteralExpression(uncast(from)) && !ts.isCallExpression(uncast(from))) refuse(node, "unsafe_cast", "uses a value in a branch where the types say there cannot be one, which carries it past every type");
      else if (unchecked(fromType, toType)) refuse(node, "unsafe_cast", `gives a value of no known type the type ${say(toType)} without saying so; give it a type of three's or the language's, or a number or text`);
      else if (hides(fromType, toType)) refuse(node, "unsafe_cast", `puts the page object ${hides(fromType, toType)} where the type is ${say(toType)}, which hides what it is`);
    };
    const visit = (node) => {
      if (ts.isIdentifier(node) && !ts.isPartOfTypeNode(node) && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) && !ts.isQualifiedName(node.parent)) {
        const isName = (ts.isPropertyAssignment(node.parent) || ts.isMethodDeclaration(node.parent) || ts.isPropertyDeclaration(node.parent) || ts.isPropertySignature(node.parent) || ts.isMethodSignature(node.parent) || ts.isEnumMember(node.parent) || ts.isGetAccessor(node.parent) || ts.isSetAccessor(node.parent) || ts.isJsxAttribute(node.parent)) && node.parent.name === node;
        const isBindingKey = ts.isBindingElement(node.parent) && node.parent.propertyName === node;
        const isLabel = ts.isLabeledStatement(node.parent) || ts.isBreakOrContinueStatement(node.parent);
        const isImport = ts.isImportSpecifier(node.parent) || ts.isExportSpecifier(node.parent) || ts.isImportClause(node.parent) || ts.isNamespaceImport(node.parent);
        if (!isName && !isBindingKey && !isLabel && !isImport) {
          const symbol = ts.isShorthandPropertyAssignment(node.parent) ? checker.getShorthandAssignmentValueSymbol(node.parent) : checker.getSymbolAtLocation(node);
          const declarations = symbol?.declarations || [];
          if (!symbol || !declarations.length && node.text !== "undefined" && node.text !== "arguments") {
            refuse(node, "global_access", `names "${node.text}", which nothing in the game or the kit declares`);
          } else if (declarations.length && declarations.every((d) => isLib(d) && topLevel(d))) {
            const page = declarations.some(isDomLib);
            if (page ? !GLOBALS.has(node.text) : LANGUAGE_DENIED.has(node.text)) refuse(node, "global_access", `names the global "${node.text}"; a game reaches the page only through the kit`);
          }
        }
      }
      if (ts.isIdentifier(node) && THREE_DENIED.test(node.text) && !ts.isPartOfTypeNode(node)) {
        let symbol = checker.getSymbolAtLocation(node);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        if (symbol?.declarations?.some((d) => /[\\/]node_modules[\\/](@types[\\/])?three[\\/]/.test(d.getSourceFile().fileName))) refuse(node, "loader", `uses three's ${node.text}, which loads a file or reaches the page; a game generates everything in code`);
      }
      if (ts.isPropertyAccessExpression(node)) {
        const objectType = checker.getTypeAtLocation(node.expression);
        member(node, objectType, node.name.text);
        if (loose2(objectType)) refuse(node, "unsafe_cast", `uses .${node.name.text} of a value of no known type; give the value its type first (a class of three, or a number or text)`);
      }
      if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && ts.isIdentifier(node.expression.expression) && node.expression.expression.text === "Object" && ["entries", "values", "keys", "assign", "fromEntries", "create", "freeze"].includes(node.expression.name.text)) {
        for (const argument of node.arguments) {
          const type = checker.getTypeAtLocation(argument);
          if (opaque(type) || domNames(type).length) refuse(argument, "computed_member", `Object.${node.expression.name.text} over ${say(type)}: a game goes through the members of its own data only`);
          else if (holdsDom(type)) refuse(argument, "unsafe_cast", `Object.${node.expression.name.text} with the page object ${holdsDom(type)} inside it, which moves it past its type`);
        }
      }
      if (ts.isForInStatement(node) || ts.isSpreadAssignment(node) || ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.InKeyword) {
        const subject = ts.isForInStatement(node) ? node.expression : ts.isSpreadAssignment(node) ? node.expression : node.right;
        const type = checker.getTypeAtLocation(subject);
        if (opaque(type) || domNames(type).length) refuse(node, "computed_member", `goes through the members of ${say(type)} by name; a game does that with its own data only`);
      }
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && (node.expression.text === "setTimeout" || node.expression.text === "setInterval") && node.arguments[0]) {
        const first = checker.getTypeAtLocation(node.arguments[0]);
        if (!flat(first).every((part) => checker.getSignaturesOfType(part, ts.SignatureKind.Call).length > 0)) refuse(node, "global_access", `${node.expression.text} is given something that is not a function`);
      }
      if (ts.isObjectBindingPattern(node)) {
        const from = ts.isVariableDeclaration(node.parent) && node.parent.initializer ? checker.getTypeAtLocation(node.parent.initializer) : checker.getTypeAtLocation(node);
        for (const element of node.elements) {
          const key = element.propertyName ?? element.name;
          if (ts.isIdentifier(key) || ts.isStringLiteralLike(key)) member(element, from, key.text);
          else refuse(element, "computed_member", "takes a member apart by a name worked out at run time");
        }
      }
      if (ts.isElementAccessExpression(node)) {
        const key = node.argumentExpression;
        const objectType = checker.getTypeAtLocation(node.expression);
        if (ts.isStringLiteralLike(key)) member(node, objectType, key.text);
        else if (!ts.isNumericLiteral(key)) {
          const keyParts = flat(checker.getTypeAtLocation(key));
          const numeric = keyParts.every((part) => (part.flags & ts.TypeFlags.NumberLike) !== 0);
          const literal = keyParts.every((part) => (part.flags & (ts.TypeFlags.StringLiteral | ts.TypeFlags.NumberLiteral | ts.TypeFlags.EnumLiteral)) !== 0);
          const apparent = checker.getApparentType(objectType);
          const dom = domNames(objectType);
          if (loose2(objectType)) refuse(node, "computed_member", `looks up a member by a name worked out at run time, on a value of no known type (${say(objectType)})`);
          else if (dom.length && !(numeric && flat(apparent).every((part) => !!checker.getIndexTypeOfType(part, ts.IndexKind.Number)))) refuse(node, "computed_member", `looks up a member of ${dom[0]} by a name worked out at run time`);
          else if (numeric && flat(apparent).every((part) => !!checker.getIndexTypeOfType(part, ts.IndexKind.Number))) {
          } else if (literal) {
          } else if (!dom.length && plainTable(objectType)) {
          } else refuse(node, "computed_member", `looks up a member of ${say(objectType)} by a name worked out at run time (${say(checker.getTypeAtLocation(key))}); use a list by number, a record by its own keys, a table of text or numbers, or a Map`);
        }
      }
      if (ts.isStringLiteralLike(node) && HIDDEN_NAMES.has(node.text) && !(ts.isElementAccessExpression(node.parent) && node.parent.argumentExpression === node)) {
        refuse(node, "hidden_name", `holds the name "${node.text}" as a string`);
      }
      if (node.kind === ts.SyntaxKind.AnyKeyword) refuse(node, "unsafe_cast", 'writes the type "any", which switches off what this check reads by; give the value its type');
      if (ts.isAsExpression(node) || ts.isTypeAssertionExpression(node)) {
        const target = checker.getTypeFromTypeNode(node.type);
        const from = checker.getTypeAtLocation(uncast(node));
        const opens = loose2(target) || stringIndexed(target) || flat(target).some((part) => (part.flags & ts.TypeFlags.TypeParameter) !== 0);
        const outer = !(ts.isAsExpression(node.parent) || ts.isTypeAssertionExpression(node.parent) || ts.isParenthesizedExpression(node.parent) && (ts.isAsExpression(node.parent.parent) || ts.isTypeAssertionExpression(node.parent.parent)));
        let through = false;
        for (let inner = node.expression; ts.isParenthesizedExpression(inner) || ts.isAsExpression(inner) || ts.isTypeAssertionExpression(inner) || ts.isNonNullExpression(inner); inner = inner.expression) {
          if ((ts.isAsExpression(inner) || ts.isTypeAssertionExpression(inner)) && loose2(checker.getTypeFromTypeNode(inner.type))) through = true;
        }
        const wrote = node.type.getText(source).slice(0, 60);
        if (!outer) {
        } else if (target.flags & ts.TypeFlags.Never) refuse(node, "unsafe_cast", 'casts to "never", which may then be put anywhere');
        else if (!loose2(target) && hides(from, target)) refuse(node, "unsafe_cast", `casts the page object ${hides(from, target)} inside ${say(from)} to ${node.type.getText(source).slice(0, 60)}`);
        else if (loose2(target)) {
          if (loose2(from) || domNames(from).length || opaque(from)) refuse(node, "unsafe_cast", `casts ${say(from)} to ${wrote}`);
        } else if (domNames(from).length && !domNames(target).length) refuse(node, "unsafe_cast", `casts the page object ${say(from)} to ${wrote}`);
        else if (opens && !plainTable(target)) refuse(node, "unsafe_cast", `casts ${say(from)} to ${wrote}, which can be looked into by any name`);
        else if (through && !plainTable(target) && !primitive(target)) refuse(node, "unsafe_cast", `casts ${say(from)} to ${wrote} by way of "unknown", which the compiler would not allow directly; only a table of text or numbers may be reached that way`);
        else if ((loose2(from) || opaque(from)) && stringIndexed(target)) refuse(node, "unsafe_cast", `gives a value of no known type (${say(from)}) the type ${wrote}, which can be looked into by any name`);
        else if ((loose2(from) || opaque(from)) && !primitive(target) && ownType(target) && !domNames(target).length) refuse(node, "unsafe_cast", `gives a value of no known type (${say(from)}) the type ${wrote}, which the game made up; give it a type of three's or the language's`);
      }
      if ((ts.isVariableDeclaration(node) || ts.isPropertyDeclaration(node) || ts.isParameter(node)) && node.type && node.initializer) {
        if (ts.isIdentifier(node.name)) laundered(node, node.initializer, node.name);
        else {
          const found = hides(checker.getTypeAtLocation(node.initializer), checker.getTypeFromTypeNode(node.type));
          if (found) refuse(node, "unsafe_cast", `takes the page object ${found} apart as ${node.type.getText(source).slice(0, 60)}, which hides what it is`);
        }
      }
      if (ts.isArrowFunction(node) && node.type && !ts.isBlock(node.body) && !ts.isTypePredicateNode(node.type)) {
        const found = hides(checker.getTypeAtLocation(node.body), checker.getTypeFromTypeNode(node.type));
        if (found) refuse(node, "unsafe_cast", `returns the page object ${found} as ${node.type.getText(source).slice(0, 60)}, which hides what it is`);
        else if (unchecked(checker.getTypeAtLocation(node.body), checker.getTypeFromTypeNode(node.type))) refuse(node, "unsafe_cast", `returns a value of no known type as ${node.type.getText(source).slice(0, 60)}`);
      }
      if (ts.isParameter(node) && ts.isIdentifier(node.name) && node.name.text === "this") refuse(node, "unsafe_cast", `declares the type of "this" for a function; a game's functions take what they need as arguments`);
      if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) laundered(node, node.right, node.left);
      if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
        const signature = checker.getResolvedSignature(node);
        (node.arguments || []).forEach((argument, i) => {
          if (!signature) return;
          const last = signature.parameters.length - 1;
          const parameter = signature.parameters[Math.min(i, last)];
          if (!parameter) return;
          const rest = !!parameter.valueDeclaration && ts.isParameter(parameter.valueDeclaration) && !!parameter.valueDeclaration.dotDotDotToken;
          if (i > last && !rest) return;
          const spread = ts.isSpreadElement(argument);
          const whole = checker.getTypeAtLocation(spread ? argument.expression : argument);
          const fromType = spread ? checker.getIndexTypeOfType(whole, ts.IndexKind.Number) ?? whole : whole;
          if (spread && !rest) return;
          let toType = checker.getTypeOfSymbolAtLocation(parameter, node);
          if (rest && i >= last) toType = checker.getIndexTypeOfType(toType, ts.IndexKind.Number) ?? toType;
          const ours = !!signature.declaration && inGame(signature.declaration.getSourceFile().fileName);
          if (fromType.flags & ts.TypeFlags.Never && !(toType.flags & ts.TypeFlags.Never) && ts.isIdentifier(uncast(argument))) refuse(argument, "unsafe_cast", "passes a value in a branch where the types say there cannot be one, which carries it past every type");
          else if (unchecked(fromType, toType)) refuse(argument, "unsafe_cast", `passes a value of no known type where ${say(toType)} is taken; give it a type of three's or the language's first`);
          else if (domNames(fromType).length && loose2(toType)) {
            if (ours) refuse(argument, "unsafe_cast", `passes the page object ${say(fromType)} to the game's own function as ${say(toType)}, which hides what it is`);
          } else if (hides(fromType, toType)) refuse(argument, "unsafe_cast", `passes the page object ${hides(fromType, toType)} where ${say(toType)} is taken, which hides what it is`);
        });
      }
      if (ts.isReturnStatement(node) && node.expression) {
        const fn = ts.findAncestor(node, (n) => ts.isFunctionLike(n));
        if (fn?.type && !ts.isTypePredicateNode(fn.type)) {
          const found = hides(checker.getTypeAtLocation(node.expression), checker.getTypeFromTypeNode(fn.type));
          if (found) refuse(node, "unsafe_cast", `returns the page object ${found} as ${fn.type.getText(source).slice(0, 60)}, which hides what it is`);
          else if (unchecked(checker.getTypeAtLocation(node.expression), checker.getTypeFromTypeNode(fn.type))) refuse(node, "unsafe_cast", `returns a value of no known type as ${fn.type.getText(source).slice(0, 60)}`);
        }
      }
      if ((ts.isArrowFunction(node) || ts.isFunctionExpression(node)) && node.parameters.some((p) => p.type)) {
        const given = checker.getContextualType(node)?.getCallSignatures()[0];
        node.parameters.forEach((parameter, i) => {
          if (!parameter.type || !given?.parameters[i]) return;
          const found = hides(checker.getTypeOfSymbolAtLocation(given.parameters[i], node), checker.getTypeFromTypeNode(parameter.type));
          if (found) refuse(parameter, "unsafe_cast", `takes the page object ${found} as ${parameter.type.getText(source).slice(0, 60)}, which hides what it is`);
        });
      }
      if (ts.isTypePredicateNode(node)) refuse(node, "unsafe_cast", 'writes a type guard ("x is T"); nothing checks what a type guard claims, so a game narrows with typeof and instanceof instead');
      if ((ts.isVariableStatement(node) || ts.isFunctionDeclaration(node) || ts.isModuleDeclaration(node) || ts.isClassDeclaration(node)) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.DeclareKeyword)) {
        refuse(node, "unsafe_cast", 'declares something that exists outside the game ("declare"); a game names only what it makes and what the kit gives it');
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
}
function walk(dir, base = dir, out = []) {
  if (!fs2.existsSync(dir)) return out;
  for (const entry of fs2.readdirSync(dir, { withFileTypes: true })) {
    const full = path2.join(dir, entry.name);
    const rel = path2.relative(base, full);
    const stat = fs2.lstatSync(full);
    if (stat.isSymbolicLink()) out.push({ rel, full, kind: "symlink", size: 0 });
    else if (stat.isDirectory()) walk(full, base, out);
    else if (stat.isFile()) out.push({ rel, full, kind: "file", size: stat.size });
    else out.push({ rel, full, kind: "special", size: 0 });
  }
  return out;
}
var STRING_LITERAL = /(['"`])((?:\\.|(?!\1).)*)\1/g;
var IMPORT_SPEC = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\brequire\s*\(\s*)(['"`])([^'"`]+)\1/g;
function scanSource(candidateDir, { templateDir = DEFAULT_TEMPLATE, expectItems = null } = {}) {
  const findings = [];
  const block = (file, line, id, why, excerpt) => {
    if (!findings.some((f) => f.file === file && f.line === line && f.id === id)) findings.push({ severity: "block", file, line, id, why, excerpt: (excerpt || "").trim().slice(0, 140) });
  };
  const ts = compilerOf(templateDir);
  const gameDir = path2.join(candidateDir, "src", "game");
  const assetDir = path2.join(candidateDir, "public", "assets");
  if (!fs2.existsSync(path2.join(gameDir, "index.ts"))) block("src/game/index.ts", 0, "missing_entry", "src/game/index.ts is required");
  const sources = walk(gameDir);
  const assets = walk(assetDir);
  if (sources.length + assets.length > LIMITS.files) block(".", 0, "too_many_files", `more than ${LIMITS.files} files`);
  let sourceTotal = 0;
  const readable = [];
  for (const f of sources) {
    const file = path2.join("src/game", f.rel);
    if (f.kind !== "file") {
      block(file, 0, "not_a_regular_file", `${f.kind} is not allowed`);
      continue;
    }
    const ext = path2.extname(f.rel).toLowerCase();
    if (!SOURCE_EXTENSIONS.has(ext)) {
      block(file, 0, "file_type", `${ext || "no extension"} is not an allowed source type`);
      continue;
    }
    if (ext === ".js" || /\.d\.[cm]?tsx?$/i.test(f.rel)) {
      block(file, 0, "file_type", "a game is written in TypeScript (.ts, .tsx) with .json for data: no .js and no declaration (.d.ts) files");
      continue;
    }
    if (f.rel.split(path2.sep).some((part) => CONFIG_FILE.test(part))) {
      block(file, 0, "config_file", "a configuration file for a build tool (package.json, tsconfig, a *.config.* file, a dot file) is not allowed in src/game");
      continue;
    }
    sourceTotal += f.size;
    if (f.size > LIMITS.sourceFileBytes) {
      block(file, 0, "file_size", "source file too large");
      continue;
    }
    readable.push(f.rel);
    const bytes = fs2.readFileSync(f.full);
    const text2 = bytes.toString("utf8");
    for (const problem of charsetProblems({ ts, bundler: bundlerOf(templateDir), file, text: text2, bytes }).slice(0, 20)) block(file, problem.line, "charset", problem.why);
    const lines = text2.split("\n");
    lines.forEach((lineText, i) => {
      if (lineText.length > 400) block(file, i + 1, "long_line", "line longer than 400 characters (minified or packed code)");
      for (const rule of SOURCE_RULES) if (rule.re.test(lineText)) block(file, i + 1, rule.id, rule.why, lineText);
      const literals = [...lineText.matchAll(STRING_LITERAL)].map((m) => m[2]).join("\n");
      if (literals) for (const f2 of lureFindings(literals)) block(file, i + 1, f2.id, f2.why, lineText);
      for (const rule of ABUSE_TEXT) {
        if (!rule.literalOnly && rule.re.test(lineText)) block(file, i + 1, `text:${rule.id}`, rule.why, lineText);
      }
    });
    if (ext !== ".json") {
      if (ts) scanSyntax(ts, file, text2, block);
      else block(file, 0, "source_parse", "the template's TypeScript compiler is not installed, so imports cannot be read; run npm install in template/");
    }
    for (const m of text2.matchAll(IMPORT_SPEC)) {
      const spec = m[2];
      const resolved = spec.startsWith(".") ? path2.normalize(path2.join(path2.dirname(file), spec)) : spec;
      const insideGame = resolved.startsWith("src/game/") || resolved === "src/game";
      const isKit = resolved === "src/platform/kit/types";
      const isThree = spec === "three" || spec.startsWith("three/addons/");
      if (!(isThree || insideGame || isKit) || !ALLOWED_IMPORT.test(spec)) {
        block(file, 0, "import", `imports "${spec}"; only three, three/addons, the game's own files and the kit's types are allowed`);
      }
    }
  }
  if (sourceTotal > LIMITS.sourceTotalBytes) block("src/game", 0, "source_size", "source too large in total");
  if (ts && readable.length && sourceTotal <= LIMITS.sourceTotalBytes) {
    try {
      scanTyped(ts, templateDir, candidateDir, readable, block);
    } catch (error) {
      block("src/game", 0, "source_parse", `the source could not be read with the template's compiler (${String(error && error.message).slice(0, 120)})`);
    }
  }
  let assetTotal = 0;
  for (const f of assets) {
    const file = path2.join("public/assets", f.rel);
    if (f.kind === "file") {
      block(file, 0, "asset_file", "asset files are not allowed; generate models, textures and sound in code");
      continue;
    }
    if (f.kind !== "file") {
      block(file, 0, "not_a_regular_file", `${f.kind} is not allowed`);
      continue;
    }
    const ext = path2.extname(f.rel).toLowerCase();
    if (!ASSET_EXTENSIONS.has(ext)) {
      block(file, 0, "asset_type", `${ext || "no extension"} is not an allowed asset type`);
      continue;
    }
    assetTotal += f.size;
    if (f.size > LIMITS.assetFileBytes) block(file, 0, "asset_size", "asset larger than 2 MB");
    if (ext === ".json") {
      const text2 = fs2.readFileSync(f.full, "utf8");
      for (const f2 of lureFindings(text2)) block(file, 0, f2.id, f2.why);
    }
  }
  if (assetTotal > LIMITS.assetTotalBytes) block("public/assets", 0, "assets_size", "assets larger than 10 MB in total");
  const items = readItems(candidateDir);
  findings.push(...items.findings);
  if (items.catalog && Array.isArray(expectItems)) findings.push(...matchCatalog(items.catalog.items, expectItems));
  if (items.catalog) {
    const ids = new Set(items.catalog.items.map((item) => item.id));
    for (const f of sources) {
      if (f.kind !== "file" || !/\.tsx?$/i.test(f.rel) || f.size > LIMITS.sourceFileBytes) continue;
      const text2 = fs2.readFileSync(f.full, "utf8");
      for (const m of text2.matchAll(/\bowns\s*\(\s*(['"`])([^'"`\n]{1,64})\1\s*\)/g)) {
        if (!ids.has(m[2])) block(path2.join("src/game", f.rel), text2.slice(0, m.index).split("\n").length, "items:unlisted", `asks the kit about the item "${m[2]}", which src/game/items.json does not list`);
      }
    }
  }
  return { ok: findings.length === 0, buildable: !findings.some((f) => UNBUILDABLE.has(f.id)), findings, files: { sources: sources.length, assets: assets.length }, catalog: items.catalog, catalogHash: items.catalogHash };
}
export {
  SOURCE_RULES,
  charsetProblems,
  scanSource
};
