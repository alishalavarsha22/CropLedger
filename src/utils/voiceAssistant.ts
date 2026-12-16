import { Language, TRANSLATIONS } from '../i18n/translations';
import {
  CycleSummary,
  DashboardMetrics,
  ExpenseCategory,
} from '../types/ledger';
import {
  formatCurrency,
  formatNumber,
  formatSignedCurrency,
  getTodayISO,
} from './format';

export interface VoiceActionResult {
  reply: string;
  addedExpense?: {
    cycleId: string;
    date: string;
    category: ExpenseCategory;
    amount: number;
    notes: string;
  };
}

export function getSpeechLangCode(lang: Language): string {
  if (lang === 'te') return 'te-IN';
  if (lang === 'hi') return 'hi-IN';
  return 'en-IN';
}

const FEMALE_VOICE_KEYWORDS = [
  'female',
  'zira',
  'priya',
  'lekha',
  'heera',
  'swara',
  'shruti',
  'kalpana',
  'aditi',
  'raveena',
  'neerja',
  'veena',
  'samantha',
  'victoria',
  'karen',
  'aria',
  'jenny',
  'sonia',
  'susan',
  'tessa',
  'natasha',
  'vani',
  'ananya',
  'kajal',
  'microsoft',
];

export function selectPreferredFemaleVoice(
  voices: SpeechSynthesisVoice[],
  lang: Language
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const targetCode = getSpeechLangCode(lang).toLowerCase(); // e.g. te-in
  const shortCode = lang.toLowerCase(); // te, hi, en

  const exactLangVoices = voices.filter(
    (v) => v.lang.toLowerCase() === targetCode
  );
  const prefixLangVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(shortCode)
  );
  const candidates =
    exactLangVoices.length > 0 ? exactLangVoices : prefixLangVoices;

  const findFemale = (list: SpeechSynthesisVoice[]) =>
    list.find((v) => {
      const name = v.name.toLowerCase();
      return FEMALE_VOICE_KEYWORDS.some((kw) => name.includes(kw));
    });

  return (
    findFemale(exactLangVoices) ||
    findFemale(candidates) ||
    exactLangVoices[0] ||
    candidates[0] ||
    null
  );
}

export function speakReply(
  text: string,
  lang: Language,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    !text.trim()
  ) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langCode = getSpeechLangCode(lang);
    utterance.lang = langCode;

    const voices = window.speechSynthesis.getVoices();
    const chosenVoice = selectPreferredFemaleVoice(voices, lang);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      const isNamedFemale = FEMALE_VOICE_KEYWORDS.some((kw) =>
        chosenVoice.name.toLowerCase().includes(kw)
      );
      utterance.pitch = isNamedFemale ? 1.12 : 1.18;
    } else {
      utterance.pitch = 1.15;
    }
    utterance.rate = 0.98;

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

const CROP_ALIASES: Record<string, string[]> = {
  paddy: ['paddy', 'rice', 'basmati', 'వరి', 'धान', 'चावल'],
  wheat: ['wheat', 'గోధుమ', 'गेहूं', 'गेहूँ'],
  mustard: ['mustard', 'ఆవాలు', 'सरसों'],
  cotton: ['cotton', 'పత్తి', 'कपास'],
  maize: ['maize', 'corn', 'మొక్కజొన్న', 'मक्का'],
};

function findMatchingCycle(
  text: string,
  summaries: CycleSummary[]
): CycleSummary | null {
  const lower = text.toLowerCase();
  for (const s of summaries) {
    const cropLower = s.cycle.cropName.toLowerCase();
    const firstWord = cropLower.split(/[\s(]+/)[0];
    if (
      lower.includes(cropLower) ||
      (firstWord && firstWord.length >= 3 && lower.includes(firstWord))
    ) {
      return s;
    }
    for (const [key, aliases] of Object.entries(CROP_ALIASES)) {
      if (
        cropLower.includes(key) &&
        aliases.some((alias) => lower.includes(alias))
      ) {
        return s;
      }
    }
    if (lower.includes(s.cycle.season.toLowerCase())) {
      return s;
    }
  }
  return null;
}

function detectCategory(text: string): ExpenseCategory {
  const lower = text.toLowerCase();
  if (
    /(seed|seeds|విత్తన|బీజ|बीज)/.test(lower)
  ) {
    return 'Seeds';
  }
  if (
    /(fertilis|fertiliz|urea|dap|npk|ssp|manure|ఎరువ|యూరియా|उर्वरक|खाद|यूरिया)/.test(
      lower
    )
  ) {
    return 'Fertiliser';
  }
  if (
    /(labour|labor|worker|weeding|harvesting|transplant|కూలీ|मजदूर|मजदूरी|लेबर)/.test(
      lower
    )
  ) {
    return 'Labour';
  }
  if (
    /(equipment|tractor|harvester|rental|hire|rotavator|drill|diesel|యంత్ర|ట్రాక్టర్|అద్దె|उपकरण|ट्रैक्टर|किराया)/.test(
      lower
    )
  ) {
    return 'Equipment Rental';
  }
  return 'Other';
}

function extractAmount(text: string): number | null {
  const cleaned = text.replace(/,/g, '');
  const match = cleaned.match(/(\d+(?:\.\d{1,2})?)/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function processFarmVoiceQuery(
  rawInput: string,
  lang: Language,
  summaries: CycleSummary[],
  metrics: DashboardMetrics,
  selectedCycleId: string
): VoiceActionResult {
  const text = rawInput.trim();
  const lower = text.toLowerCase();
  const t = TRANSLATIONS[lang];
  const cur = metrics.currency;

  if (!text) {
    return { reply: buildSummaryReply(lang, summaries, metrics) };
  }

  const isQuestion =
    /(\?|what|how much|how many|tell|show|check|status|report|ఎంత|ఏమిటి|చెప్పు|చూపించు|कितना|क्या|बताओ|दिखाओ)/.test(
      lower
    );
  const hasAddVerb =
    /(add|spent|spend|log|record|save|paid|pay|enter|జోడించు|నమోదు|వేయి|పెట్టాను|ఖర్చు చేశాను|जोड़|दर्ज|लिख|खर्च किया|खर्च किए|डाल)/.test(
      lower
    );
  const amount = extractAmount(text);

  // 1. Check Add Expense intent
  const hasCategoryWord =
    /(seed|seeds|fertilis|fertiliz|urea|dap|labour|labor|equipment|tractor|rental|విత్తన|ఎరువ|కూలీ|యంత్ర|ట్రాక్టర్|बीज|उर्वरक|खाद|मजदूर|ट्रैक्टर|किराया)/.test(
      lower
    );

  if (
    amount !== null &&
    !isQuestion &&
    (hasAddVerb || hasCategoryWord) &&
    summaries.length > 0
  ) {
    const matchedCycle =
      findMatchingCycle(text, summaries) ||
      summaries.find((s) => s.cycle.id === selectedCycleId) ||
      summaries.find((s) => s.status === 'Ongoing') ||
      summaries[0];

    const category = detectCategory(text);
    const cycle = matchedCycle.cycle;
    const catLabel = t.categories[category];
    const formattedAmt = formatCurrency(amount, cycle.currency);

    let reply = '';
    if (lang === 'te') {
      reply = `${cycle.cropName} (${cycle.season}) కోసం ${catLabel} కింద ${formattedAmt} ఖర్చు జోడించబడింది.`;
    } else if (lang === 'hi') {
      reply = `${cycle.cropName} (${cycle.season}) के लिए ${catLabel} में ${formattedAmt} का खर्च जोड़ दिया गया है।`;
    } else {
      reply = `Added ${formattedAmt} under ${catLabel} for ${cycle.cropName} (${cycle.season}).`;
    }

    return {
      reply,
      addedExpense: {
        cycleId: cycle.id,
        date: getTodayISO(),
        category,
        amount: Number(amount.toFixed(2)),
        notes: text,
      },
    };
  }

  if (amount !== null && !isQuestion && (hasAddVerb || hasCategoryWord) && summaries.length === 0) {
    if (lang === 'te') {
      return { reply: 'ఖర్చు జోడించడానికి ముందుగా కొత్త పంట చక్రం సృష్టించండి.' };
    }
    if (lang === 'hi') {
      return { reply: 'खर्च जोड़ने से पहले कृपया एक नया फसल चक्र बनाएं।' };
    }
    return { reply: 'Please create a crop-season cycle first before adding an expense.' };
  }

  const matchedCycle = findMatchingCycle(text, summaries);

  // 2. Break-Even query
  if (
    /(break\s*-?\s*even|breakeven|బ్రేక్\s*-?\s*ఈవెన్|బ్రేక్ఈవెన్|లాభనష్ట|ब्रेक\s*-?\s*ईवन|लागत निकालने)/.test(
      lower
    )
  ) {
    const targets = matchedCycle ? [matchedCycle] : summaries;
    const lines = targets
      .filter((s) => s.breakEvenYieldQty !== null && s.breakEvenPricePerUnit !== null)
      .map((s) => {
        const unit = s.breakEvenYieldUnit
          ? t.units[s.breakEvenYieldUnit]
          : t.units.Quintals;
        const shortUnit = s.breakEvenYieldUnit
          ? t.shortUnits[s.breakEvenYieldUnit]
          : t.shortUnits.Quintals;
        const yieldStr = `${formatNumber(s.breakEvenYieldQty!, 1)} ${unit}`;
        const priceStr = `${formatCurrency(
          Math.round(s.breakEvenPricePerUnit!),
          s.cycle.currency
        )}/${shortUnit}`;

        if (lang === 'te') {
          return `${s.cycle.cropName}: బ్రేక్-ఈవెన్ దిగుబడి ${yieldStr}, కనీస ధర ${priceStr}`;
        }
        if (lang === 'hi') {
          return `${s.cycle.cropName}: ब्रेक-ईवन उपज ${yieldStr}, न्यूनतम भाव ${priceStr}`;
        }
        return `${s.cycle.cropName}: Break-even yield is ${yieldStr} at ${priceStr}`;
      });

    if (lines.length === 0) {
      if (lang === 'te') {
        return { reply: 'బ్రేక్-ఈవెన్ లెక్కించడానికి పంట దిగుబడి వివరాలు నమోదు చేయండి.' };
      }
      if (lang === 'hi') {
        return { reply: 'ब्रेक-ईवन देखने के लिए फसल की उपज और आय दर्ज करें।' };
      }
      return { reply: 'Add estimated or actual yield and revenue to calculate break-even.' };
    }

    return { reply: lines.join('. ') + '.' };
  }

  // 3. Specific Crop query
  if (matchedCycle) {
    const c = matchedCycle.cycle;
    const cCur = c.currency;
    const expStr = formatCurrency(matchedCycle.totalExpense, cCur);
    const estRevStr =
      matchedCycle.estimatedRevenue !== null
        ? formatCurrency(matchedCycle.estimatedRevenue, cCur)
        : null;
    const actRevStr =
      matchedCycle.actualRevenue !== null
        ? formatCurrency(matchedCycle.actualRevenue, cCur)
        : null;
    const actNetStr =
      matchedCycle.actualNetProfit !== null
        ? formatSignedCurrency(matchedCycle.actualNetProfit, cCur)
        : null;
    const estNetStr =
      matchedCycle.estimatedNetProfit !== null
        ? formatSignedCurrency(matchedCycle.estimatedNetProfit, cCur)
        : null;

    if (lang === 'te') {
      return {
        reply: `${c.cropName} (${c.season}): మొత్తం ఖర్చు ${expStr}. ${
          actRevStr
            ? `అసలు అమ్మకం ${actRevStr}, అసలు నికర లాభం ${actNetStr}.`
            : estRevStr
              ? `అంచనా ఆదాయం ${estRevStr}, అంచనా నికర లాభం ${estNetStr}. పంట ఇంకా సాగులో ఉంది.`
              : 'దిగుబడి ఇంకా నమోదు చేయలేదు.'
        }`,
      };
    }
    if (lang === 'hi') {
      return {
        reply: `${c.cropName} (${c.season}): कुल खर्च ${expStr} है। ${
          actRevStr
            ? `वास्तविक बिक्री ${actRevStr} और वास्तविक शुद्ध लाभ ${actNetStr} है।`
            : estRevStr
              ? `अनुमानित आय ${estRevStr} और अनुमानित शुद्ध लाभ ${estNetStr} है। फसल अभी जारी है।`
              : 'उपज अभी दर्ज नहीं है।'
        }`,
      };
    }
    return {
      reply: `${c.cropName} (${c.season}): Total expense is ${expStr}. ${
        actRevStr
          ? `Actual sales are ${actRevStr} with actual net ${actNetStr}.`
          : estRevStr
            ? `Estimated revenue is ${estRevStr} with projected net ${estNetStr}. Harvest is ongoing.`
            : 'No harvest estimate or sales recorded yet.'
      }`,
    };
  }

  // 4. Total Expense query
  if (
    /(expense|spent|cost|spend|ఖర్చు|ఖర్చులు|వ్యయం|खर्च|लागत)/.test(lower)
  ) {
    const totalExpStr = formatCurrency(metrics.totalExpense, cur);
    if (lang === 'te') {
      return {
        reply: `మీ మొత్తం సాగు ఖర్చు ${totalExpStr} (${formatNumber(
          metrics.totalAcres
        )} ఎకరాలకు).`,
      };
    }
    if (lang === 'hi') {
      return {
        reply: `आपका कुल खेती खर्च ${totalExpStr} है (${formatNumber(
          metrics.totalAcres
        )} एकड़ के लिए)।`,
      };
    }
    return {
      reply: `Your total farm cultivation expense is ${totalExpStr} across ${formatNumber(
        metrics.totalAcres
      )} acres.`,
    };
  }

  // 5. Revenue / Sales query (strictly separating Estimated vs Actual)
  if (
    /(revenue|sales|income|ఆదాయం|అమ్మకం|అమ్మకాలు|రాబడి|आय|बिक्री|कमाई)/.test(
      lower
    )
  ) {
    const actRevStr = metrics.hasAnyActual
      ? formatCurrency(metrics.actualRevenue, cur)
      : t.pending;
    const estRevStr = metrics.hasAnyEstimate
      ? formatCurrency(metrics.estimatedRevenue, cur)
      : t.notSet;

    if (lang === 'te') {
      return {
        reply: `అసలు ఆదాయం ${actRevStr} మరియు అంచనా ఆదాయం ${estRevStr} (ఇవి రెండూ విడివిడిగా లెక్కించబడ్డాయి).`,
      };
    }
    if (lang === 'hi') {
      return {
        reply: `वास्तविक आय ${actRevStr} है और अनुमानित आय ${estRevStr} है (दोनों अलग-अलग रखे गए हैं)।`,
      };
    }
    return {
      reply: `Actual revenue from harvested crops is ${actRevStr}. Estimated revenue across cycles is ${estRevStr}.`,
    };
  }

  // 6. Profit / Loss query
  if (
    /(profit|loss|net|earn|లాభం|నష్టం|लाभ|मुनाफा|हानि|नुकसान)/.test(lower)
  ) {
    const actNet = metrics.hasAnyActual
      ? formatSignedCurrency(metrics.actualNetProfit, cur)
      : t.kpiNoActuals;
    const estNet = metrics.hasAnyEstimate
      ? formatSignedCurrency(metrics.estimatedNetProfit, cur)
      : t.notSet;

    if (lang === 'te') {
      return {
        reply: `అసలు నికర లాభం/నష్టం: ${actNet}. అంచనా నికర లాభం/నష్టం: ${estNet}.`,
      };
    }
    if (lang === 'hi') {
      return {
        reply: `वास्तविक शुद्ध लाभ/हानि: ${actNet}। अनुमानित शुद्ध लाभ/हानि: ${estNet}।`,
      };
    }
    return {
      reply: `Actual net profit/loss is ${actNet}. Estimated net profit/loss is ${estNet}.`,
    };
  }

  // 7. Default Farm Summary
  return { reply: buildSummaryReply(lang, summaries, metrics) };
}

function buildSummaryReply(
  lang: Language,
  summaries: CycleSummary[],
  metrics: DashboardMetrics
): string {
  const cur = metrics.currency;
  const totalExp = formatCurrency(metrics.totalExpense, cur);
  const actRev = metrics.hasAnyActual
    ? formatCurrency(metrics.actualRevenue, cur)
    : '0';
  const estRev = metrics.hasAnyEstimate
    ? formatCurrency(metrics.estimatedRevenue, cur)
    : '0';
  const actNet = metrics.hasAnyActual
    ? formatSignedCurrency(metrics.actualNetProfit, cur)
    : '—';

  if (lang === 'te') {
    return `${summaries.length} పంట చక్రాలలో మొత్తం ఖర్చు ${totalExp}, అసలు ఆదాయం ${actRev}, అంచనా ఆదాయం ${estRev}, అసలు నికర లాభం ${actNet}. మీరు ఖర్చు జోడించడానికి "విత్తనాలకు 1500 జోడించు" అని చెప్పవచ్చు.`;
  }
  if (lang === 'hi') {
    return `${summaries.length} फसल चक्रों में कुल खर्च ${totalExp}, वास्तविक आय ${actRev}, अनुमानित आय ${estRev}, और वास्तविक शुद्ध लाभ ${actNet} है। आप "बीज के लिए 1500 जोड़ें" बोलकर खर्च भी लिख सकते हैं।`;
  }
  return `Across ${summaries.length} crop cycles, total expense is ${totalExp}, actual revenue is ${actRev}, estimated revenue is ${estRev}, and actual net profit/loss is ${actNet}. You can also say "Add 1500 for seeds" to log an expense.`;
}
