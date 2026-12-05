/**
 * The mechanical half of docs/writing.md and docs/claims.md.
 *
 * An "error" stops the commit and the merge. A "warn" is shown to the writer
 * and to the reviewer, who decides. Every message says what to do instead,
 * because a rule that only says "no" teaches an agent to find a synonym.
 *
 * Adding a rule: add it here and to the matching table in docs/writing.md or
 * docs/claims.md in the same change, so the two never disagree.
 */

export type Level = "error" | "warn";

export interface Rule {
  id: string;
  level: Level;
  pattern: RegExp;
  message: string;
}

const e = (id: string, pattern: RegExp, message: string): Rule => ({ id, level: "error", pattern, message });
const w = (id: string, pattern: RegExp, message: string): Rule => ({ id, level: "warn", pattern, message });

/** Words and phrases that mark text as generated. Checked in the writer's own prose only. */
export const PHRASES: Rule[] = [
  e("delve", /\bdelv(?:e|es|ed|ing)\b/gi, "Say what you are looking at, or just say it."),
  e("deep-dive", /\bdeep[- ]dives?\b|\bdiv(?:e|ing) (?:in|into|deeper)\b/gi, "Say what the post covers."),
  e(
    "lets-explore",
    /\blet(?:'|’)?s (?:explore|break (?:it|this|that) down|take a (?:closer )?look|unpack|dive|discuss|examine)\b|\blet us (?:explore|examine|look)\b/gi,
    "Do not announce what comes next. Say it.",
  ),
  e(
    "landscape",
    /\b(?:crypto|trading|financial|digital|investment|market|regulatory|web3) landscape\b|\blandscape of\b/gi,
    'Name the market or the thing instead of "landscape".',
  ),
  e("realm", /\brealms?\b/gi, 'Cut "realm", or name the area.'),
  e(
    "crypto-space",
    /\b(?:the )?(?:crypto|web3|blockchain|defi|trading|digital asset) (?:space|sphere|universe)\b|\bcryptoverse\b|\bthe world of (?:crypto|trading|finance|investing)\b/gi,
    'Say "crypto" or "the market".',
  ),
  e(
    "navigate",
    /\bnavigat(?:e|es|ed|ing) (?:the|these|this|those|a|an|your|our|their|its)\b/gi,
    "Trade, handle, deal with, or cut it.",
  ),
  e(
    "journey",
    /\b(?:trading|crypto|investment|investing|learning|financial|your|our) journey\b|\bembark(?:s|ed|ing)? (?:on|upon)\b/gi,
    'Cut "journey". Say what the reader does.',
  ),
  e(
    "unlock",
    /\bunlock(?:s|ed|ing)? (?:(?:your|the|its|their|our|a|new) )?(?:full )?(?:potential|power|secrets?|benefits?|opportunit(?:y|ies)|value|edge|insights?)\b/gi,
    'Say what the reader gets. ("Token unlock" is fine; this is the marketing sense.)',
  ),
  e("unleash", /\bunleash(?:es|ed|ing)?\b/gi, 'Cut "unleash". Say what happens.'),
  e("elevate", /\belevat(?:e|es|ed|ing) (?:your|the|our|their)\b/gi, "Improve, or say how."),
  e("empower", /\bempower(?:s|ed|ing|ment)?\b/gi, 'Use "let" or "help".'),
  e("harness", /\bharness(?:es|ed|ing)? (?:the|your|our|its|their)\b/gi, 'Use "use".'),
  e(
    "supercharge",
    /\bsupercharg(?:e|es|ed|ing)\b|\bturbocharg(?:e|es|ed|ing)\b/gi,
    "Say what improves and by how much.",
  ),
  e(
    "leverage-verb",
    /\bleverag(?:e|es|ed|ing) (?:our|your|their|its|the) (?:strengths?|expertise|knowledge|experience|insights?|community|network|data|tools?|platform|skills?)\b/gi,
    'Use "use". Leverage as in 10x is fine.',
  ),
  e("seamless", /\bseamless(?:ly)?\b/gi, "Say what is smooth about it, or cut it."),
  e("robust", /\brobust\b/gi, "Say what makes it strong."),
  e(
    "cutting-edge",
    /\bcutting[- ]edge\b|\bstate[- ]of[- ]the[- ]art\b|\bnext[- ]level\b|\bbest[- ]in[- ]class\b|\bworld[- ]class\b/gi,
    "Say what it does.",
  ),
  e(
    "game-changer",
    /\bgame[- ]?chang(?:er|ers|ing)\b|\brevolutioni[sz](?:e|es|ed|ing)\b|\brevolutionary\b|\btransformative\b|\bparadigm shifts?\b/gi,
    "Say what changed and by how much.",
  ),
  e("crucial", /\b(?:crucial|pivotal|paramount|vital)\b/gi, "Show why it matters instead of saying it."),
  e("foster", /\bfoster(?:s|ed|ing)?\b|\bbolster(?:s|ed|ing)?\b/gi, 'Use "build", "encourage" or "strengthen".'),
  e("underscore", /\bunderscor(?:e|es|ed|ing)\b|\bshowcas(?:e|es|ed|ing)\b/gi, 'Use "shows".'),
  e("boast", /\bboast(?:s|ed|ing)?\b/gi, 'Use "has".'),
  e(
    "testament",
    /\b(?:a )?testament to\b|\bstands as\b|\bserves as\b|\bplays? an? (?:key|crucial|vital|pivotal|important|significant|central|major) role\b/gi,
    'Use "is", "shows" or "does".',
  ),
  e(
    "plethora",
    /\bplethora\b|\bmyriad\b|\ba (?:wide|vast|broad|diverse|rich) (?:array|range|variety|spectrum) of\b|\ba multitude of\b/gi,
    'Use "many", or give the number.',
  ),
  e(
    "nuanced",
    /\bnuanced\b|\bmultifaceted\b|\bintricac(?:y|ies)\b|\bintricate\b|\b(?:complex|delicate) interplay\b/gi,
    "Say which parts.",
  ),
  e(
    "comprehensive",
    /\bmeticulous(?:ly)?\b|\bcomprehensive\b|\bholistic\b|\bsynerg(?:y|ies|istic)\b|\bstreamlin(?:e|es|ed|ing)\b|\butili[sz](?:e|es|ed|ing|ation)\b/gi,
    'Use "careful", "full", "use", or cut it.',
  ),
  e("vibrant", /\b(?:vibrant|bustling|thriving)\b/gi, "Say what happens there, with a number."),
  e(
    "tapestry",
    /\btapestry\b|\bbeacon\b|\bcornerstone\b|\bsymphony\b|\blabyrinth\b/gi,
    "Cut the metaphor and say the thing.",
  ),
  e(
    "worth-noting",
    /\bit(?:'|’)?s (?:worth (?:noting|mentioning|remembering)|important to (?:note|remember|understand)|crucial to (?:note|understand|remember)|essential to (?:note|understand))\b|\bit is (?:worth (?:noting|mentioning)|important to (?:note|remember|understand))\b|\bit should be noted\b|\bit goes without saying\b|\bneedless to say\b/gi,
    "Just say it.",
  ),
  e("when-it-comes", /\bwhen it comes to\b|\bin terms of\b/gi, 'Use "for" or "about", or rewrite the sentence.'),
  e(
    "todays-world",
    /\bin today(?:'|’)?s (?:\w+[- ])?(?:world|market|markets|landscape|environment|age|era|climate)\b|\bever[- ](?:changing|evolving)\b|\bfast[- ]paced\b/gi,
    "Cut it. Start with the fact.",
  ),
  e(
    "whether-beginner",
    /\bwhether you(?:'|’)?re (?:a |an |just )?(?:beginner|newbie|new|seasoned|experienced|novice|veteran|starting)\b|\bwhether you are (?:a |an |just )?(?:beginner|new|seasoned|experienced|novice|veteran|starting)\b/gi,
    "Name the one reader this is for.",
  ),
  e(
    "opener-imagine",
    /(?:^|\n)\s*(?:Imagine|Picture this|Have you ever (?:wondered|asked yourself)|Ever wondered)\b/g,
    "Start with the fact, not a scene or a question.",
  ),
  e(
    "conclusion-words",
    /\bin conclusion\b|\bto (?:sum|wrap) (?:it |things )?up\b|\bin summary\b|\ball in all\b|\bto summari[sz]e\b|\bwrapping up\b|\bthe bottom line is\b/gi,
    "End when the point is made. No summary of what was just said.",
  ),
  e(
    "empty-future",
    /\bonly time will tell\b|\bthe future (?:is|looks) bright\b|\bone thing is (?:clear|certain)\b|\bstay tuned\b|\bthe possibilities are endless\b|\bthe sky(?:'|’)?s the limit\b|\bbuckle up\b|\bstrap in\b/gi,
    "Cut it.",
  ),
  e(
    "sign-off",
    /\bI hope (?:this|that) helps\b|\bhappy trading\b|\bfeel free to\b|\bdon(?:'|’)?t hesitate to\b/gi,
    "Cut it.",
  ),
  e(
    "hype",
    /\bunprecedented\b|\bskyrocket(?:s|ed|ing)?\b|\b(?:massive|huge|insane|explosive) (?:gains?|profits?|returns?|moves?|growth)\b|\bto the moon\b|\bmooning\b/gi,
    "Give the move as a number.",
  ),
  e("slang", /\blambo\b|\bWAGMI\b|\bLFG\b|\bdiamond hands\b|\bHODL\b/g, "Only inside a quote from someone."),
  e(
    "nfa",
    /\bnot financial advice\b|\bNFA\b|\bDYOR\b|\bdo your own research\b/gi,
    "Cut it. The page footer carries the risk statement on every post.",
  ),
  e("hedge-stack", /\b(?:may|could|might) (?:potentially|possibly|perhaps)\b/gi, "One hedge, once, where it applies."),
  e(
    "actionable",
    /\bactionable insights?\b|\bdemystif(?:y|ies|ied|ying)\b|\bthe art of\b/gi,
    "Say what the reader will be able to do.",
  ),
  e("game-plan", /\bgame plan\b|\blevel up\b/gi, 'Use "plan" or "improve".'),
  w(
    "intensifier",
    /\b(?:very|really|extremely|incredibly|truly|absolutely|literally|highly|super)\b/gi,
    "A number, an example, or nothing.",
  ),
  w("essential", /\bessential\b/gi, "Is it, or is it just important? Show why."),
];

/** Sentence openers that pad. Matched at the start of a sentence only, case-sensitive. */
export const OPENERS = e(
  "opener-filler",
  /(?:^|[.!?]["”’)]?\s+)(Notably|Importantly|Crucially|Interestingly|Remarkably|Significantly|Undoubtedly|Indeed|Furthermore|Moreover|Additionally|Ultimately|Essentially|In essence|Overall|Simply put|Put simply),/gm,
  "Cut the opener. Start with the point.",
);

/** What Axion may never say (docs/claims.md). Checked in prose, title and description. */
export const CLAIMS: Rule[] = [
  e("guarantee", /\bguarantee(?:d|s|ing)?\b/gi, "No guarantees, ever (docs/claims.md)."),
  e(
    "risk-free",
    /\brisk[- ]free\b|\bno risk\b|\bzero risk\b|\bwithout (?:any )?risk\b/gi,
    "Every trade carries risk. Describe the risk instead.",
  ),
  e(
    "cant-lose",
    /\b(?:can(?:'|’)?t|cannot|can not|never) lose\b|\balways wins?\b|\bnever los(?:es|ing)\b/gi,
    "Outcome promise. Cut it.",
  ),
  e(
    "easy-money",
    /\bsure (?:thing|win|bet|profit|shot)\b|\bsafe bet\b|\beasy money\b|\bfree money\b|\bpassive income\b|\bget rich\b|\bfinancial freedom\b|\blife[- ]changing\b|\bdouble your (?:money|account|capital|portfolio)\b/gi,
    "Outcome promise. Cut it.",
  ),
  e("hundred-percent", /\b100 ?% (?:win|accura|success|profit|sure|safe)/gi, "Outcome promise. Cut it."),
  e(
    "advice",
    /\b(?:you|we) (?:should|must) (?:buy|sell|long|short|enter|get in|ape)\b|\bbuy now\b|\bsell now\b|\bwe (?:advise|recommend) (?:you|that you)\b/gi,
    "A post explains. It never tells the reader what to trade.",
  ),
  e(
    "adviser",
    /\b(?:we are|we(?:'|’)re|axion is) (?:a |an )?(?:licensed|regulated|certified)\b|\bour (?:financial )?advis[eo]rs?\b/gi,
    "Axion is never presented as a licensed or regulated adviser.",
  ),
];

/** Typed figures the reviewer must check against the ledger. */
export const FIGURES = w(
  "typed-figure",
  /(?:^|[^\w.$€£])[+-]?\d+(?:\.\d+)?\s?R\b|\bwin rate\b|\d+(?:\.\d+)?\s?% (?:win rate|returns?|profit|gains?)\b/gi,
  "A performance figure? Use ::figures from a snapshot, or link the ledger, and keep its window and losses beside it.",
);

/** Prices change; a typed price becomes a false claim. */
export const PRICES = e(
  "typed-price",
  /[$€£]\s?\d[\d,.]*\s?(?:\/|per|a|each)\s?(?:month|mo|week|wk|year|yr|day)\b|\b\d+(?:\.\d+)?\s?(?:usd|eur|usdt|dollars?|euros?)\s?(?:\/|per|a)\s?(?:month|week|year)\b/gi,
  "Do not type Axion prices. Link https://axioncrypto.net/membership instead.",
);

/** Punctuation and format, checked in prose. */
export const FORMAT: Rule[] = [
  e("em-dash", /—/g, "No em dashes. Use a comma, a colon, brackets or a full stop."),
  e("spaced-en-dash", / – /g, "No dash between clauses. Use a comma, a colon, brackets or a full stop."),
  e(
    "double-hyphen",
    /(?<=\w|\s)--(?=\s|\w)|\w ?--- ?\w/g,
    "No dash between clauses. Use a comma, a colon, brackets or a full stop.",
  ),
  e("exclamation", /!(?!\[)/g, "No exclamation marks outside quotes."),
];

/** Emoji anywhere in the body or headings. ©, ® and ™ are not emoji here. */
export const EMOJI = e("emoji", /(?![©®™])\p{Extended_Pictographic}/gu, "No emoji.");

/** Title and description rules. */
export const TITLE: Rule[] = [
  e(
    "title-template",
    /\bultimate guide\b|\beverything you need to know\b|\bcomplete guide\b|\bunlocking\b|\bmastering\b|\bdemystifying\b|\bthe secrets? (?:to|of)\b|\b(?:a )?(?:comprehensive|definitive|beginner(?:'|’)?s) guide\b/gi,
    "Template title. Say specifically what the reader gets.",
  ),
];

/** Domains Axion never links to (owner, 2026-11-05). Name them in plain text only. */
export const COMPETITOR_LINKS: { pattern: RegExp; name: string }[] = [
  { pattern: /cryptotraders\.com/i, name: "CryptoTraders" },
  { pattern: /altfins\.com/i, name: "altFINS" },
  { pattern: /unityacademy\.io/i, name: "Unity Academy" },
  { pattern: /toptiersignals\.com/i, name: "Top Tier Signals" },
  { pattern: /elitecryptosignals\.io/i, name: "Elite Crypto Signals" },
  { pattern: /aotrading\.io/i, name: "AO Trading" },
  { pattern: /youtube\.com\/@JacobCryptoBury/i, name: "Jacob's Crypto Clan" },
  { pattern: /whop\.com/i, name: "a Whop store" },
];

/** Axion's own invites. Any other Discord invite is someone else's server. */
export const OWN_INVITES = ["money", "xaNPncXatN"];

export const HEADING_CONCLUSION =
  /^#{2,3}\s+(?:conclusions?|final thoughts|closing thoughts|wrapping up|in summary|summary|to sum up|the bottom line|bottom line|in closing)\b/i;

export const HEADING_TEMPLATE = /^#{2,3}\s+(?:key takeaways?|takeaways|tl;?dr|faqs?|frequently asked questions)\b/i;
