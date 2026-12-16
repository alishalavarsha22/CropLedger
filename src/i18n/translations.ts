import {
  BreakEvenStatus,
  ExpenseCategory,
  YieldUnit,
} from '../types/ledger';

export type Language = 'en' | 'te' | 'hi';

export const LANGUAGE_OPTIONS: {
  code: Language;
  label: string;
  icon: string;
}[] = [
  { code: 'en', label: 'English', icon: '🌐' },
  { code: 'te', label: 'తెలుగు (Telugu)', icon: '🌾' },
  { code: 'hi', label: 'हिंदी (Hindi)', icon: '🪴' },
];

export interface Translations {
  // Top Bar & Navigation
  navDashboard: string;
  navAddExpense: string;
  navHarvestSales: string;
  navComparison: string;
  navReport: string;
  mobileDashboard: string;
  mobileExpenses: string;
  mobileHarvest: string;
  mobileCompare: string;
  mobileReport: string;
  newCropCycle: string;
  newCropCycleShort: string;
  helpButton: string;
  languageLabel: string;

  // Footer
  footerTagline: string;
  footerTitleTagline: string;
  footerSavedNote: string;
  footerQuickNavHeading: string;
  footerDevelopedBy: string;

  // Help Modal
  helpModalTitle: string;
  helpModalSubtitle: string;
  helpGuideHeading: string;
  helpStep1Title: string;
  helpStep1Desc: string;
  helpStep2Title: string;
  helpStep2Desc: string;
  helpStep3Title: string;
  helpStep3Desc: string;
  helplineHeading: string;
  helplineName: string;
  helplineNumberLabel: string;
  helplineNote: string;
  close: string;

  // Categories & Units & Statuses
  categories: Record<ExpenseCategory, string>;
  units: Record<YieldUnit, string>;
  shortUnits: Record<YieldUnit, string>;
  stageCompleted: string;
  stageOngoing: string;
  breakEvenStatuses: Record<BreakEvenStatus, string>;

  // Cycle Modal
  addCycleTitle: string;
  editCycleTitle: string;
  cropNameLabel: string;
  cropNamePlaceholder: string;
  seasonLabel: string;
  seasonPlaceholder: string;
  plotSizeLabel: string;
  currencyLabel: string;
  deleteCycle: string;
  confirmDelete: string;
  keep: string;
  cancel: string;
  saveChanges: string;
  createCycle: string;
  errCropName: string;
  errSeason: string;
  errPlotSize: string;

  // Dashboard
  dashboardTitle: string;
  cyclesCountLabel: string;
  totalAcresLabel: string;
  harvestedOngoingSummary: (harvested: number, ongoing: number) => string;
  resetSampleData: string;
  restoreSampleConfirm: string;
  yesReset: string;
  noCyclesTitle: string;
  noCyclesDesc: string;
  loadSampleData: string;
  kpiTotalExpense: string;
  kpiTotalExpenseSub: string;
  kpiEstRevenue: string;
  kpiEstRevenueSub: string;
  kpiActRevenue: string;
  kpiActRevenueSub: (count: number) => string;
  kpiEstNetPL: string;
  kpiProjProfit: string;
  kpiProjLoss: string;
  kpiAddEstimates: string;
  kpiActNetPL: string;
  kpiHarvestedOnly: string;
  kpiRealizedProfit: string;
  kpiRealizedLoss: string;
  kpiNoActuals: string;
  compSectionTitle: string;
  compSectionDesc: string;
  fullBreakdownLink: string;
  recentExpensesTitle: string;
  manageExpensesLink: string;
  noExpensesYet: string;
  addFirstExpenseLink: string;
  quickActionsTitle: string;
  quickActionsDesc: string;
  actionRecordExpense: string;
  actionUpdateHarvest: string;
  actionStartCycle: string;

  // Comparison Table
  colCropSeason: string;
  colStage: string;
  colTotalExpense: string;
  colEstRevenue: string;
  colEstNetPL: string;
  colActualSales: string;
  colActualNetPL: string;
  colBreakEven: string;
  colActions: string;
  expenseSingular: string;
  expensePlural: string;
  acresUnit: string;
  perAcreSuffix: string;
  notSet: string;
  pending: string;
  addYield: string;
  actShort: string;
  estShort: string;
  actionAddExpense: string;
  actionHarvest: string;
  noMatchingCycles: string;

  // Expense Charts
  chartsTitle: string;
  chartsSubtitle: string;
  spendByCategory: string;
  totalLabel: string;
  noExpensesCurrency: string;
  expensesAcrossSeasons: string;
  seasonSingular: string;
  seasonPlural: string;
  logExpensesTrend: string;

  // Expenses View
  expensesTitle: string;
  expensesSubtitle: string;
  addCropCycleBtn: string;
  createCycleFirstTitle: string;
  createCycleFirstDesc: string;
  editExpenseTitle: string;
  addExpenseTitle: string;
  cropSeasonField: string;
  dateField: string;
  categoryField: string;
  amountField: string;
  amountPlaceholder: string;
  notesField: string;
  notesPlaceholder: string;
  addExpenseSubmit: string;
  expenseLedgerTitle: string;
  showingEntries: (count: number) => string;
  searchExpensesPlaceholder: string;
  allCropSeasons: string;
  allCategories: string;
  colDate: string;
  colCategory: string;
  colNotes: string;
  colAmount: string;
  noMatchingExpenses: string;
  errSelectCycle: string;
  errAmountPositive: string;
  errSelectDate: string;
  msgExpenseUpdated: string;
  msgExpenseSaved: string;

  // Harvest & Sales View
  harvestTitle: string;
  harvestSubtitle: string;
  selectCycleLabel: string;
  noCyclesYetTitle: string;
  noCyclesYetDesc: string;
  selectedCycleLabel: string;
  loggedExpensesLabel: string;
  entriesLabel: string;
  estNetLabel: string;
  notEstimated: string;
  estMinusExp: string;
  actNetLabel: string;
  pendingHarvest: string;
  salesVsEst: string;
  actMinusExp: string;
  breakEvenCalcTitle: string;
  beBasisActualDesc: string;
  beBasisEstDesc: string;
  beBasisNoneDesc: string;
  beYieldNeeded: string;
  beAtActualPrice: string;
  beAtExpectedPrice: string;
  beNeedsRev: string;
  bePricePer: string;
  beYieldCushion: string;
  beActMinusBe: string;
  beEstMinusBe: string;
  bePendingYield: string;
  estFormTitle: string;
  estFormSub: string;
  clearEstimate: string;
  expectedYieldField: string;
  unitField: string;
  estRevenueField: string;
  forecastNotesField: string;
  forecastNotesPlaceholder: string;
  saveEstimateBtn: string;
  actFormTitle: string;
  actFormSubCompleted: string;
  actFormSubOngoing: string;
  markOngoingBtn: string;
  actualYieldField: string;
  actualRevenueField: string;
  saleDateField: string;
  buyerNotesField: string;
  buyerNotesPlaceholder: string;
  saveActualBtn: string;
  msgEstimateSaved: string;
  msgEstimateCleared: string;
  msgActualSaved: string;
  msgActualCleared: string;
  errEstYield: string;
  errEstRev: string;
  errActYield: string;
  errActRev: string;

  // Comparison View
  comparisonTitle: string;
  comparisonSubtitle: string;
  allStages: string;
  seasonFilterLabel: string;
  allSeasons: string;
  sortByLabel: string;
  sortNewest: string;
  sortActualProfit: string;
  sortEstProfit: string;
  sortExpense: string;
  sortAcres: string;
  profitMatrixTitle: string;
  profitMatrixSub: string;
  catBreakdownTitle: string;
  catBreakdownSub: string;

  // Financial Report View
  reportTitle: string;
  generatedLabel: string;
  downloadCsv: string;
  printSavePdf: string;
  currencyFilterLabel: string;
  reportTotalAcreage: string;
  reportTotalCost: string;
  reportAvgCostAcre: string;
  reportEstRevenue: string;
  reportActRevenue: string;
  reportActNetPL: string;
  reportTableTitle: string;
  reportTableSub: string;
  noMatchingReport: string;
  colAcreage: string;
  colTotalCost: string;
  colCostPerAcre: string;
  colBreakEvenStatus: string;
  reportTotalRow: (count: number) => string;

  // Voice Assistant
  voiceBtnLabel: string;
  voiceTitle: string;
  voiceSubtitle: string;
  voiceMute: string;
  voiceUnmute: string;
  voiceTapToSpeak: string;
  voiceListening: string;
  voiceMicBlocked: string;
  voiceMicUnsupported: string;
  voiceInputPlaceholder: string;
  voiceSend: string;
  voiceReplay: string;
  voiceWelcome: string;
  voicePrompts: string[];
}

const en: Translations = {
  navDashboard: 'Dashboard',
  navAddExpense: 'Add Expense',
  navHarvestSales: 'Harvest & Sales',
  navComparison: 'Crop Comparison',
  navReport: 'Financial Report',
  mobileDashboard: 'Dashboard',
  mobileExpenses: 'Expenses',
  mobileHarvest: 'Harvest',
  mobileCompare: 'Compare',
  mobileReport: 'Report',
  newCropCycle: 'New Crop Cycle',
  newCropCycleShort: 'New Cycle',
  helpButton: 'Help / సహాయం',
  languageLabel: 'Select language',

  footerTagline: 'CropLedger · Farm Expense & Harvest Accounting',
  footerTitleTagline:
    'CropLedger — Digital Farm Expense & Profitability Management',
  footerSavedNote: 'Changes are saved automatically in your browser storage.',
  footerQuickNavHeading: 'Quick Navigation',
  footerDevelopedBy: 'Developed by Team:',

  helpModalTitle: 'CropLedger Guide & Farmer Helpline',
  helpModalSubtitle:
    'Simple 3-step guide to track your farm expenses, harvest yields, and profit.',
  helpGuideHeading: '3-Step Farmer Guide',
  helpStep1Title: '1. Create a Crop-Season Cycle',
  helpStep1Desc:
    'Click "New Crop Cycle" in the top bar and enter your Crop Name, Season (such as Kharif or Rabi), Plot Size in acres, and Currency.',
  helpStep2Title: '2. Record Cultivation Expenses',
  helpStep2Desc:
    'Open "Add Expense" to log seeds, fertiliser, labour, equipment rental, and other costs as you spend throughout the season.',
  helpStep3Title: '3. Track Estimated & Actual Harvest',
  helpStep3Desc:
    'Use "Harvest & Sales" to save expected yield estimates separately from actual harvest sales, then review profits and break-even in Comparison or Financial Report.',
  helplineHeading: 'Kisan Call Centre Helpline',
  helplineName: 'Ministry of Agriculture & Farmers Welfare (Toll-Free)',
  helplineNumberLabel: '1800-180-1551',
  helplineNote:
    'Available daily from 6:00 AM to 10:00 PM across India in Telugu, Hindi, English, and 19 other regional languages.',
  close: 'Close',

  categories: {
    Seeds: 'Seeds',
    Fertiliser: 'Fertiliser',
    Labour: 'Labour',
    'Equipment Rental': 'Equipment Rental',
    Other: 'Other',
  },
  units: {
    Quintals: 'Quintals',
    kg: 'kg',
    Tonnes: 'Tonnes',
    Bags: 'Bags',
  },
  shortUnits: {
    Quintals: 'qtl',
    kg: 'kg',
    Tonnes: 't',
    Bags: 'bag',
  },
  stageCompleted: 'Completed',
  stageOngoing: 'Ongoing',
  breakEvenStatuses: {
    'Above Break-Even': 'Above Break-Even',
    'Below Break-Even': 'Below Break-Even',
    'On Track (Est.)': 'On Track (Est.)',
    'Below Est. Break-Even': 'Below Est. Break-Even',
    Pending: 'Pending',
  },

  addCycleTitle: 'Add Crop-Season Cycle',
  editCycleTitle: 'Edit Crop-Season Cycle',
  cropNameLabel: 'Crop Name',
  cropNamePlaceholder: 'e.g., Paddy, Wheat, Cotton, Maize',
  seasonLabel: 'Season',
  seasonPlaceholder: 'e.g., Kharif 2026 or Rabi 2026-27',
  plotSizeLabel: 'Plot Size (Acres)',
  currencyLabel: 'Currency',
  deleteCycle: 'Delete Cycle',
  confirmDelete: 'Confirm Delete',
  keep: 'Keep',
  cancel: 'Cancel',
  saveChanges: 'Save Changes',
  createCycle: 'Create Cycle',
  errCropName: 'Please enter a crop name.',
  errSeason: 'Please enter a season (for example, Kharif 2026 or Rabi 2026-27).',
  errPlotSize: 'Plot size must be greater than 0 acres.',

  dashboardTitle: 'Farm Ledger Overview',
  cyclesCountLabel: 'crop-season cycles',
  totalAcresLabel: 'total acres',
  harvestedOngoingSummary: (h, o) => `${h} harvested, ${o} ongoing`,
  resetSampleData: 'Reset Sample Data',
  restoreSampleConfirm: 'Restore sample data?',
  yesReset: 'Yes, Reset',
  noCyclesTitle: 'No crop cycles recorded yet',
  noCyclesDesc:
    'Start by creating your first crop-season cycle (such as Kharif Paddy or Rabi Wheat) or restore the sample farm ledger.',
  loadSampleData: 'Load Sample Data',
  kpiTotalExpense: 'Total Expense',
  kpiTotalExpenseSub: 'All cultivation costs logged',
  kpiEstRevenue: 'Estimated Revenue',
  kpiEstRevenueSub: 'Expected value only',
  kpiActRevenue: 'Actual Revenue',
  kpiActRevenueSub: (c) =>
    c === 1 ? '1 harvested crop sold' : `${c} harvested crops sold`,
  kpiEstNetPL: 'Estimated Net Profit / Loss',
  kpiProjProfit: 'Projected net profit',
  kpiProjLoss: 'Projected net loss',
  kpiAddEstimates: 'Add yield estimates',
  kpiActNetPL: 'Actual Net Profit / Loss',
  kpiHarvestedOnly: 'Harvested only',
  kpiRealizedProfit: 'Realized net profit',
  kpiRealizedLoss: 'Realized net loss',
  kpiNoActuals: 'No actual sales yet',
  compSectionTitle: 'Crop & Season Comparison',
  compSectionDesc:
    'Estimated and actual figures are tracked separately for every cycle.',
  fullBreakdownLink: 'Full breakdown & filters',
  recentExpensesTitle: 'Recent Expenses',
  manageExpensesLink: 'Log or manage expenses',
  noExpensesYet: 'No expenses logged yet.',
  addFirstExpenseLink: 'Add your first expense',
  quickActionsTitle: 'Quick Farm Actions',
  quickActionsDesc:
    'All changes save automatically in your browser. Update expected yields anytime, then record actual sales after harvest.',
  actionRecordExpense: 'Record Cultivation Expense',
  actionUpdateHarvest: 'Update Harvest & Sales',
  actionStartCycle: 'Start New Crop-Season Cycle',

  colCropSeason: 'Crop & Season',
  colStage: 'Stage',
  colTotalExpense: 'Total Expense',
  colEstRevenue: 'Est. Revenue',
  colEstNetPL: 'Est. Net P/L',
  colActualSales: 'Actual Sales',
  colActualNetPL: 'Actual Net P/L',
  colBreakEven: 'Break-Even (Yield / Price)',
  colActions: 'Actions',
  expenseSingular: 'expense',
  expensePlural: 'expenses',
  acresUnit: 'acres',
  perAcreSuffix: '/ac',
  notSet: 'Not set',
  pending: 'Pending',
  addYield: 'Add yield',
  actShort: 'Act.',
  estShort: 'Est.',
  actionAddExpense: '+ Expense',
  actionHarvest: 'Harvest',
  noMatchingCycles: 'No crop-season cycles match your current selection.',

  chartsTitle: 'Expense Trends & Category Split',
  chartsSubtitle:
    'Cultivation spend distributed by input category and across seasons',
  spendByCategory: 'Spend by Category',
  totalLabel: 'Total',
  noExpensesCurrency: 'No expenses recorded yet for',
  expensesAcrossSeasons: 'Expenses Across Seasons',
  seasonSingular: 'season',
  seasonPlural: 'seasons',
  logExpensesTrend: 'Log expenses to compare seasonal spending trends.',

  expensesTitle: 'Cultivation Expenses',
  expensesSubtitle:
    'Log seeds, fertiliser, labour, equipment rental, and other costs per crop-season cycle.',
  addCropCycleBtn: 'Add Crop-Season Cycle',
  createCycleFirstTitle: 'Create a crop-season cycle first',
  createCycleFirstDesc:
    'Expenses are linked to a crop and season so you can compare profit accurately.',
  editExpenseTitle: 'Edit Expense',
  addExpenseTitle: 'Add Expense',
  cropSeasonField: 'Crop-Season',
  dateField: 'Date',
  categoryField: 'Category',
  amountField: 'Amount',
  amountPlaceholder: 'e.g., 2500',
  notesField: 'Notes',
  notesPlaceholder: 'e.g., 2 bags urea + 4 labour days for weeding',
  addExpenseSubmit: 'Add Expense',
  expenseLedgerTitle: 'Expense Ledger',
  showingEntries: (c) => `Showing ${c} ${c === 1 ? 'entry' : 'entries'}`,
  searchExpensesPlaceholder: 'Search notes or crop...',
  allCropSeasons: 'All Crop-Seasons',
  allCategories: 'All Categories',
  colDate: 'Date',
  colCategory: 'Category',
  colNotes: 'Notes',
  colAmount: 'Amount',
  noMatchingExpenses: 'No expenses match your current filters.',
  errSelectCycle: 'Please create or select a crop-season cycle first.',
  errAmountPositive: 'Amount must be greater than 0.',
  errSelectDate: 'Please select a date.',
  msgExpenseUpdated: 'Expense updated.',
  msgExpenseSaved: 'Expense saved to ledger.',

  harvestTitle: 'Harvest & Sales',
  harvestSubtitle:
    'Estimated projections and actual post-harvest sales are recorded and tracked separately.',
  selectCycleLabel: 'Select Crop-Season Cycle',
  noCyclesYetTitle: 'No crop-season cycles yet',
  noCyclesYetDesc:
    'Create a crop cycle first to record estimated yields and actual sales.',
  selectedCycleLabel: 'Selected Cycle',
  loggedExpensesLabel: 'Logged Expenses',
  entriesLabel: 'entries',
  estNetLabel: 'Estimated Net P/L',
  notEstimated: 'Not estimated',
  estMinusExp: 'Est. Revenue − Expense',
  actNetLabel: 'Actual Net P/L',
  pendingHarvest: 'Pending harvest',
  salesVsEst: 'Sales vs Est',
  actMinusExp: 'Actual Sales − Expense',
  breakEvenCalcTitle: 'Break-Even Calculator',
  beBasisActualDesc:
    'Calculated from actual harvest yield and realized selling price.',
  beBasisEstDesc:
    'Calculated from expected harvest yield and projected price.',
  beBasisNoneDesc:
    'Record an estimated or actual harvest yield and revenue below to calculate break-even.',
  beYieldNeeded: 'Break-Even Yield Needed',
  beAtActualPrice: 'actual price',
  beAtExpectedPrice: 'expected price',
  beNeedsRev: 'Needs expected or actual revenue',
  bePricePer: 'Break-Even Price per',
  beYieldCushion: 'Yield Cushion vs Break-Even',
  beActMinusBe: 'Actual yield minus break-even yield',
  beEstMinusBe: 'Expected yield minus break-even yield',
  bePendingYield: 'Pending yield data',
  estFormTitle: 'Estimated Harvest & Revenue',
  estFormSub: 'Forecast only — never mixed into Actual Sales',
  clearEstimate: 'Clear Estimate',
  expectedYieldField: 'Expected Yield',
  unitField: 'Unit',
  estRevenueField: 'Estimated Revenue',
  forecastNotesField: 'Forecast Notes',
  forecastNotesPlaceholder: 'Expected mandi rate or harvest timeline',
  saveEstimateBtn: 'Save Estimated Harvest & Revenue',
  actFormTitle: 'Actual Harvest & Actual Sales',
  actFormSubCompleted: 'Completed harvest — realized sales recorded',
  actFormSubOngoing: 'Leave empty while crop is still ongoing',
  markOngoingBtn: 'Mark as Ongoing',
  actualYieldField: 'Actual Harvest Yield',
  actualRevenueField: 'Actual Sales Revenue',
  saleDateField: 'Sale Date',
  buyerNotesField: 'Buyer / Mandi Notes',
  buyerNotesPlaceholder: 'e.g., Sold at Karnal Mandi @ ₹2,250/qtl',
  saveActualBtn: 'Save Actual Harvest & Sales',
  msgEstimateSaved: 'Estimated harvest & revenue saved.',
  msgEstimateCleared: 'Estimate cleared.',
  msgActualSaved: 'Actual harvest & sales recorded.',
  msgActualCleared: 'Actual sales cleared — cycle marked as Ongoing.',
  errEstYield: 'Expected harvest yield must be 0 or higher.',
  errEstRev: 'Estimated revenue must be 0 or higher.',
  errActYield: 'Actual harvest yield must be 0 or higher.',
  errActRev: 'Actual sales revenue must be 0 or higher.',

  comparisonTitle: 'Crop & Season Comparison',
  comparisonSubtitle:
    'Compare per-acre expenses, estimated net profit, and actual realized returns across crops and seasons.',
  allStages: 'All Stages',
  seasonFilterLabel: 'Season:',
  allSeasons: 'All Seasons',
  sortByLabel: 'Sort by:',
  sortNewest: 'Most Recent Cycle',
  sortActualProfit: 'Highest Actual Profit',
  sortEstProfit: 'Highest Estimated Profit',
  sortExpense: 'Highest Total Expense',
  sortAcres: 'Largest Plot Size',
  profitMatrixTitle: 'Profitability & Yield Matrix',
  profitMatrixSub:
    'Includes per-acre cost and profit benchmarks below total amounts.',
  catBreakdownTitle: 'Expense Breakdown by Category',
  catBreakdownSub:
    'Compare how cultivation costs split across Seeds, Fertiliser, Labour, Equipment Rental, and Other.',

  reportTitle: 'Financial Report',
  generatedLabel: 'Generated',
  downloadCsv: 'Download CSV',
  printSavePdf: 'Print / Save PDF',
  currencyFilterLabel: 'Currency:',
  reportTotalAcreage: 'Total Acreage',
  reportTotalCost: 'Total Cost',
  reportAvgCostAcre: 'Avg Cost / Acre',
  reportEstRevenue: 'Estimated Revenue',
  reportActRevenue: 'Actual Revenue',
  reportActNetPL: 'Actual Net P/L',
  reportTableTitle: 'Crop & Season Financial Summary',
  reportTableSub:
    'Estimated and actual revenues are kept strictly separate. Break-even status uses actual sales when harvested, or expected yield while ongoing.',
  noMatchingReport: 'No crop-season cycles match your report filters.',
  colAcreage: 'Acreage',
  colTotalCost: 'Total Cost',
  colCostPerAcre: 'Cost / Acre',
  colBreakEvenStatus: 'Break-Even Status',
  reportTotalRow: (c) => `Total (${c} ${c === 1 ? 'cycle' : 'cycles'})`,

  voiceBtnLabel: 'Voice Assistant',
  voiceTitle: 'Farm Voice Assistant',
  voiceSubtitle: 'Ask about profit, expenses, break-even, or add an expense',
  voiceMute: 'Mute voice reply',
  voiceUnmute: 'Unmute voice reply',
  voiceTapToSpeak: 'Tap mic & speak',
  voiceListening: 'Listening...',
  voiceMicBlocked:
    'Microphone access was blocked or unavailable. You can type your question or expense below.',
  voiceMicUnsupported:
    'Voice input is not supported in this browser. Type your question or expense below.',
  voiceInputPlaceholder: 'Ask profit or say "Add 1500 for seeds"...',
  voiceSend: 'Send',
  voiceReplay: 'Replay audio',
  voiceWelcome:
    'Hello! Ask me about your total expense, actual profit, break-even yield, or say "Add 1500 for seeds".',
  voicePrompts: [
    'What is my total expense?',
    'What is my actual profit?',
    'Show break-even yield',
    'Add 1500 for seeds',
  ],
};

const te: Translations = {
  navDashboard: 'డాష్‌బోర్డ్',
  navAddExpense: 'ఖర్చు జోడించు',
  navHarvestSales: 'పంట & అమ్మకాలు',
  navComparison: 'పంటల పోలిక',
  navReport: 'ఆర్థిక నివేదిక',
  mobileDashboard: 'డాష్‌బోర్డ్',
  mobileExpenses: 'ఖర్చులు',
  mobileHarvest: 'పంట/అమ్మకం',
  mobileCompare: 'పోలిక',
  mobileReport: 'నివేదిక',
  newCropCycle: 'కొత్త పంట చక్రం',
  newCropCycleShort: 'కొత్త పంట',
  helpButton: 'Help / సహాయం',
  languageLabel: 'భాషను ఎంచుకోండి',

  footerTagline: 'CropLedger · వ్యవసాయ ఖర్చులు & పంట లెక్కలు',
  footerTitleTagline:
    'CropLedger — డిజిటల్ వ్యవసాయ ఖర్చు & లాభదాయకత నిర్వహణ',
  footerSavedNote: 'మీ వివరాలు బ్రౌజర్‌లో ఆటోమేటిక్‌గా సేవ్ అవుతాయి.',
  footerQuickNavHeading: 'త్వరిత నావిగేషన్',
  footerDevelopedBy: 'రూపొందించిన బృందం:',

  helpModalTitle: 'CropLedger మార్గదర్శి & కిసాన్ హెల్ప్‌లైన్',
  helpModalSubtitle:
    'మీ వ్యవసాయ ఖర్చులు, దిగుబడి మరియు లాభాలను సులభంగా లెక్కించే 3-దశల విధానం.',
  helpGuideHeading: 'రైతు 3-దశల మార్గదర్శి',
  helpStep1Title: '1. పంట-సీజన్ చక్రాన్ని నమోదు చేయండి',
  helpStep1Desc:
    'పై భాగంలో ఉన్న "కొత్త పంట చక్రం" నొక్కి పంట పేరు, సీజన్ (ఖరీఫ్ లేదా రబీ), విస్తీర్ణం (ఎకరాల్లో) మరియు కరెన్సీ నమోదు చేయండి.',
  helpStep2Title: '2. సాగు ఖర్చులను రాయండి',
  helpStep2Desc:
    '"ఖర్చు జోడించు" విభాగంలో విత్తనాలు, ఎరువులు, కూలీలు, యంత్రాల అద్దె మరియు ఇతర ఖర్చులను తేదీ వారీగా నమోదు చేయండి.',
  helpStep3Title: '3. అంచనా & అసలు పంట అమ్మకాలు పోల్చండి',
  helpStep3Desc:
    '"పంట & అమ్మకాలు" లో అంచనా దిగుబడిని మరియు పంట కోత తర్వాత అసలు అమ్మకాలను విడివిడిగా నమోదు చేసి, పంటల పోలిక & నివేదిక చూడండి.',
  helplineHeading: 'కిసాన్ కాల్ సెంటర్ హెల్ప్‌లైన్',
  helplineName: 'భారత ప్రభుత్వ వ్యవసాయ శాఖ (టోల్-ఫ్రీ)',
  helplineNumberLabel: '1800-180-1551',
  helplineNote:
    'భారతదేశం అంతటా ప్రతిరోజూ ఉదయం 6:00 నుండి రాత్రి 10:00 వరకు తెలుగు, హిందీ, ఇంగ్లీష్ సహా 22 భాషల్లో ఉచిత వ్యవసాయ సలహాలు.',
  close: 'మూసివేయి',

  categories: {
    Seeds: 'విత్తనాలు',
    Fertiliser: 'ఎరువులు',
    Labour: 'కూలీలు',
    'Equipment Rental': 'యంత్రాల అద్దె',
    Other: 'ఇతర ఖర్చులు',
  },
  units: {
    Quintals: 'క్వింటాళ్లు',
    kg: 'కిలోలు',
    Tonnes: 'టన్నులు',
    Bags: 'బస్తాలు',
  },
  shortUnits: {
    Quintals: 'క్విం.',
    kg: 'కిలో',
    Tonnes: 'టన్ను',
    Bags: 'బస్తా',
  },
  stageCompleted: 'పూర్తయింది',
  stageOngoing: 'సాగులో ఉంది',
  breakEvenStatuses: {
    'Above Break-Even': 'లాభదాయకం (ఖర్చు దాటింది)',
    'Below Break-Even': 'ఖర్చు కంటే తక్కువ',
    'On Track (Est.)': 'అంచనా ప్రకారం లాభం',
    'Below Est. Break-Even': 'అంచనా ఖర్చు కంటే తక్కువ',
    Pending: 'పెండింగ్',
  },

  addCycleTitle: 'కొత్త పంట-సీజన్ చక్రం జోడించు',
  editCycleTitle: 'పంట-సీజన్ చక్రం మార్చు',
  cropNameLabel: 'పంట పేరు',
  cropNamePlaceholder: 'ఉదా., వరి, గోధుమ, పత్తి, మొక్కజొన్న',
  seasonLabel: 'సీజన్',
  seasonPlaceholder: 'ఉదా., ఖరీఫ్ 2026 లేదా రబీ 2026-27',
  plotSizeLabel: 'విస్తీర్ణం (ఎకరాలు)',
  currencyLabel: 'కరెన్సీ',
  deleteCycle: 'తొలగించు',
  confirmDelete: 'తొలగింపు నిర్ధారించు',
  keep: 'ఉంచు',
  cancel: 'రద్దు',
  saveChanges: 'మార్పులు సేవ్ చేయి',
  createCycle: 'చక్రం సృష్టించు',
  errCropName: 'దయచేసి పంట పేరు నమోదు చేయండి.',
  errSeason: 'దయచేసి సీజన్ పేరు నమోదు చేయండి (ఉదా., ఖరీఫ్ 2026).',
  errPlotSize: 'విస్తీర్ణం 0 ఎకరాల కంటే ఎక్కువగా ఉండాలి.',

  dashboardTitle: 'వ్యవసాయ ఖాతా సారాంశం',
  cyclesCountLabel: 'పంట-సీజన్లు',
  totalAcresLabel: 'మొత్తం ఎకరాలు',
  harvestedOngoingSummary: (h, o) => `${h} కోత పూర్తయినవి, ${o} సాగులో ఉన్నవి`,
  resetSampleData: 'నమూనా డేటా రీసెట్',
  restoreSampleConfirm: 'నమూనా డేటాను పునరుద్ధరించాలా?',
  yesReset: 'అవును, రీసెట్ చేయి',
  noCyclesTitle: 'ఇంకా పంట చక్రాలు లేవు',
  noCyclesDesc:
    'మొదటి పంట-సీజన్ చక్రాన్ని జోడించండి లేదా నమూనా వ్యవసాయ డేటాను లోడ్ చేయండి.',
  loadSampleData: 'నమూనా డేటా లోడ్ చేయి',
  kpiTotalExpense: 'మొత్తం ఖర్చు',
  kpiTotalExpenseSub: 'నమోదు చేసిన సాగు ఖర్చులు',
  kpiEstRevenue: 'అంచనా ఆదాయం',
  kpiEstRevenueSub: 'ఊహించిన రాబడి మాత్రమే',
  kpiActRevenue: 'అసలు ఆదాయం',
  kpiActRevenueSub: (c) => `${c} పంటల అమ్మకాలు`,
  kpiEstNetPL: 'అంచనా నికర లాభం / నష్టం',
  kpiProjProfit: 'అంచనా నికర లాభం',
  kpiProjLoss: 'అంచనా నికర నష్టం',
  kpiAddEstimates: 'దిగుబడి అంచనా వేయండి',
  kpiActNetPL: 'అసలు నికర లాభం / నష్టం',
  kpiHarvestedOnly: 'కోత పూర్తయినవి మాత్రమే',
  kpiRealizedProfit: 'వాస్తవ నికర లాభం',
  kpiRealizedLoss: 'వాస్తవ నికర నష్టం',
  kpiNoActuals: 'ఇంకా అసలు అమ్మకాలు లేవు',
  compSectionTitle: 'పంట & సీజన్ పోలిక',
  compSectionDesc:
    'ప్రతి పంటకు అంచనా మరియు అసలు లెక్కలు విడివిడిగా చూపబడతాయి.',
  fullBreakdownLink: 'పూర్తి వివరాలు & ఫిల్టర్లు',
  recentExpensesTitle: 'ఇటీవలి ఖర్చులు',
  manageExpensesLink: 'ఖర్చులు నమోదు / నిర్వహణ',
  noExpensesYet: 'ఇంకా ఖర్చులు నమోదు చేయలేదు.',
  addFirstExpenseLink: 'మొదటి ఖర్చు జోడించండి',
  quickActionsTitle: 'త్వరిత చర్యలు',
  quickActionsDesc:
    'అన్ని మార్పులు బ్రౌజర్‌లో ఆటోమేటిక్‌గా సేవ్ అవుతాయి. పంట కోత తర్వాత అసలు అమ్మకాలు నమోదు చేయండి.',
  actionRecordExpense: 'సాగు ఖర్చు నమోదు చేయి',
  actionUpdateHarvest: 'పంట & అమ్మకాలు నవీకరించు',
  actionStartCycle: 'కొత్త పంట చక్రం ప్రారంభించు',

  colCropSeason: 'పంట & సీజన్',
  colStage: 'దశ',
  colTotalExpense: 'మొత్తం ఖర్చు',
  colEstRevenue: 'అంచనా ఆదాయం',
  colEstNetPL: 'అంచనా నికర లాభం',
  colActualSales: 'అసలు అమ్మకం',
  colActualNetPL: 'అసలు నికర లాభం',
  colBreakEven: 'బ్రేక్-ఈవెన్ (దిగుబడి / ధర)',
  colActions: 'చర్యలు',
  expenseSingular: 'ఖర్చు',
  expensePlural: 'ఖర్చులు',
  acresUnit: 'ఎకరాలు',
  perAcreSuffix: '/ఎకరం',
  notSet: 'సెట్ చేయలేదు',
  pending: 'పెండింగ్',
  addYield: 'దిగుబడి జోడించు',
  actShort: 'అసలు',
  estShort: 'అంచనా',
  actionAddExpense: '+ ఖర్చు',
  actionHarvest: 'పంట',
  noMatchingCycles: 'మీ ఎంపికకు సరిపోయే పంట-సీజన్లు లేవు.',

  chartsTitle: 'ఖర్చుల ధోరణి & వర్గాల విభజన',
  chartsSubtitle: 'వివిధ వర్గాలు మరియు సీజన్ల వారీగా సాగు ఖర్చులు',
  spendByCategory: 'వర్గం వారీగా ఖర్చు',
  totalLabel: 'మొత్తం',
  noExpensesCurrency: 'ఈ కరెన్సీలో ఖర్చులు లేవు:',
  expensesAcrossSeasons: 'సీజన్ల వారీగా ఖర్చులు',
  seasonSingular: 'సీజన్',
  seasonPlural: 'సీజన్లు',
  logExpensesTrend: 'సీజన్ల వారీ ఖర్చులు చూడటానికి ఖర్చులు నమోదు చేయండి.',

  expensesTitle: 'సాగు ఖర్చులు',
  expensesSubtitle:
    'ప్రతి పంట-సీజన్‌కు విత్తనాలు, ఎరువులు, కూలీలు, యంత్రాల అద్దె ఖర్చులు నమోదు చేయండి.',
  addCropCycleBtn: 'పంట-సీజన్ జోడించు',
  createCycleFirstTitle: 'ముందుగా పంట-సీజన్ చక్రాన్ని సృష్టించండి',
  createCycleFirstDesc:
    'లాభాలను సరిగ్గా లెక్కించడానికి ఖర్చులు పంట-సీజన్‌కు అనుసంధానించబడతాయి.',
  editExpenseTitle: 'ఖర్చు మార్చు',
  addExpenseTitle: 'ఖర్చు జోడించు',
  cropSeasonField: 'పంట-సీజన్',
  dateField: 'తేదీ',
  categoryField: 'వర్గం',
  amountField: 'మొత్తం',
  amountPlaceholder: 'ఉదా., 2500',
  notesField: 'వివరాలు / గమనికలు',
  notesPlaceholder: 'ఉదా., 2 బస్తాల యూరియా + కలుపు కూలీలు',
  addExpenseSubmit: 'ఖర్చు సేవ్ చేయి',
  expenseLedgerTitle: 'ఖర్చుల చిట్టా',
  showingEntries: (c) => `${c} నమోదులు చూపుతోంది`,
  searchExpensesPlaceholder: 'వివరాలు లేదా పంట వెతకండి...',
  allCropSeasons: 'అన్ని పంట-సీజన్లు',
  allCategories: 'అన్ని వర్గాలు',
  colDate: 'తేదీ',
  colCategory: 'వర్గం',
  colNotes: 'వివరాలు',
  colAmount: 'మొత్తం',
  noMatchingExpenses: 'ఫిల్టర్లకు సరిపోయే ఖర్చులు లేవు.',
  errSelectCycle: 'దయచేసి ముందుగా పంట-సీజన్ చక్రాన్ని ఎంచుకోండి.',
  errAmountPositive: 'మొత్తం 0 కంటే ఎక్కువగా ఉండాలి.',
  errSelectDate: 'దయచేసి తేదీని ఎంచుకోండి.',
  msgExpenseUpdated: 'ఖర్చు నవీకరించబడింది.',
  msgExpenseSaved: 'ఖర్చు చిట్టాలో సేవ్ అయింది.',

  harvestTitle: 'పంట & అమ్మకాలు',
  harvestSubtitle:
    'అంచనా దిగుబడి మరియు అసలు పంట అమ్మకాలు విడివిడిగా నమోదు చేయబడతాయి.',
  selectCycleLabel: 'పంట-సీజన్ ఎంచుకోండి',
  noCyclesYetTitle: 'ఇంకా పంట చక్రాలు లేవు',
  noCyclesYetDesc:
    'అంచనా మరియు అసలు అమ్మకాలు రాయడానికి ముందుగా పంట చక్రం సృష్టించండి.',
  selectedCycleLabel: 'ఎంచుకున్న పంట',
  loggedExpensesLabel: 'నమోదైన ఖర్చులు',
  entriesLabel: 'నమోదులు',
  estNetLabel: 'అంచనా నికర లాభం',
  notEstimated: 'అంచనా వేయలేదు',
  estMinusExp: 'అంచనా ఆదాయం − ఖర్చు',
  actNetLabel: 'అసలు నికర లాభం',
  pendingHarvest: 'కోత ఇంకా కాలేదు',
  salesVsEst: 'అమ్మకం vs అంచనా',
  actMinusExp: 'అసలు అమ్మకం − ఖర్చు',
  breakEvenCalcTitle: 'బ్రేక్-ఈవెన్ లెక్క (లాభనష్ట రహిత స్థితి)',
  beBasisActualDesc: 'అసలు దిగుబడి మరియు అమ్మకపు ధర ఆధారంగా లెక్కించబడింది.',
  beBasisEstDesc: 'అంచనా దిగుబడి మరియు అంచనా ధర ఆధారంగా లెక్కించబడింది.',
  beBasisNoneDesc:
    'బ్రేక్-ఈవెన్ లెక్కించడానికి దిగువ అంచనా లేదా అసలు పంట వివరాలు నమోదు చేయండి.',
  beYieldNeeded: 'ఖర్చు పూడ్చడానికి కావాల్సిన దిగుబడి',
  beAtActualPrice: 'అసలు ధర వద్ద',
  beAtExpectedPrice: 'అంచనా ధర వద్ద',
  beNeedsRev: 'అంచనా లేదా అసలు ఆదాయం అవసరం',
  bePricePer: 'కనీస బ్రేక్-ఈవెన్ ధర /',
  beYieldCushion: 'బ్రేక్-ఈవెన్ కంటే అదనపు దిగుబడి',
  beActMinusBe: 'అసలు దిగుబడి − బ్రేక్-ఈవెన్ దిగుబడి',
  beEstMinusBe: 'అంచనా దిగుబడి − బ్రేక్-ఈవెన్ దిగుబడి',
  bePendingYield: 'దిగుబడి వివరాలు లేవు',
  estFormTitle: 'అంచనా దిగుబడి & ఆదాయం',
  estFormSub: 'అంచనా మాత్రమే — అసలు అమ్మకాలతో కలపబడదు',
  clearEstimate: 'అంచనా తొలగించు',
  expectedYieldField: 'అంచనా దిగుబడి',
  unitField: 'కొలత',
  estRevenueField: 'అంచనా ఆదాయం',
  forecastNotesField: 'అంచనా గమనికలు',
  forecastNotesPlaceholder: 'అంచనా మార్కెట్ ధర లేదా కోత సమయం',
  saveEstimateBtn: 'అంచనా వివరాలు సేవ్ చేయి',
  actFormTitle: 'అసలు దిగుబడి & అసలు అమ్మకాలు',
  actFormSubCompleted: 'కోత పూర్తయింది — అసలు అమ్మకాలు నమోదయ్యాయి',
  actFormSubOngoing: 'పంట ఇంకా సాగులో ఉంటే ఖాళీగా ఉంచండి',
  markOngoingBtn: 'సాగులో ఉన్నట్లు మార్చు',
  actualYieldField: 'అసలు దిగుబడి',
  actualRevenueField: 'అసలు అమ్మకపు ఆదాయం',
  saleDateField: 'అమ్మకం తేదీ',
  buyerNotesField: 'కొనుగోలుదారు / మార్కెట్ వివరాలు',
  buyerNotesPlaceholder: 'ఉదా., మార్కెట్ యార్డులో అమ్మకం',
  saveActualBtn: 'అసలు అమ్మకాలు సేవ్ చేయి',
  msgEstimateSaved: 'అంచనా దిగుబడి & ఆదాయం సేవ్ చేయబడింది.',
  msgEstimateCleared: 'అంచనా తొలగించబడింది.',
  msgActualSaved: 'అసలు దిగుబడి & అమ్మకాలు నమోదయ్యాయి.',
  msgActualCleared: 'అసలు అమ్మకాలు క్లియర్ చేయబడ్డాయి.',
  errEstYield: 'అంచనా దిగుబడి 0 లేదా అంతకంటే ఎక్కువ ఉండాలి.',
  errEstRev: 'అంచనా ఆదాయం 0 లేదా అంతకంటే ఎక్కువ ఉండాలి.',
  errActYield: 'అసలు దిగుబడి 0 లేదా అంతకంటే ఎక్కువ ఉండాలి.',
  errActRev: 'అసలు ఆదాయం 0 లేదా అంతకంటే ఎక్కువ ఉండాలి.',

  comparisonTitle: 'పంట & సీజన్ పోలిక',
  comparisonSubtitle:
    'పంటలు మరియు సీజన్ల వారీగా ఎకరానికి ఖర్చు, అంచనా లాభం మరియు అసలు రాబడిని పోల్చండి.',
  allStages: 'అన్ని దశలు',
  seasonFilterLabel: 'సీజన్:',
  allSeasons: 'అన్ని సీజన్లు',
  sortByLabel: 'క్రమం:',
  sortNewest: 'ఇటీవలి పంట',
  sortActualProfit: 'అత్యధిక అసలు లాభం',
  sortEstProfit: 'అత్యధిక అంచనా లాభం',
  sortExpense: 'అత్యధిక ఖర్చు',
  sortAcres: 'ఎక్కువ విస్తీర్ణం',
  profitMatrixTitle: 'లాభదాయకత & దిగుబడి పట్టిక',
  profitMatrixSub: 'మొత్తం విలువల కింద ఎకరానికి ఖర్చు మరియు లాభం చూపబడతాయి.',
  catBreakdownTitle: 'వర్గాల వారీగా ఖర్చుల వివరణ',
  catBreakdownSub:
    'విత్తనాలు, ఎరువులు, కూలీలు, యంత్రాల అద్దె ఖర్చుల పోలిక.',

  reportTitle: 'ఆర్థిక నివేదిక',
  generatedLabel: 'తయారైన తేదీ',
  downloadCsv: 'CSV డౌన్‌లోడ్',
  printSavePdf: 'ప్రింట్ / PDF సేవ్',
  currencyFilterLabel: 'కరెన్సీ:',
  reportTotalAcreage: 'మొత్తం విస్తీర్ణం',
  reportTotalCost: 'మొత్తం ఖర్చు',
  reportAvgCostAcre: 'సగటు ఖర్చు / ఎకరం',
  reportEstRevenue: 'అంచనా ఆదాయం',
  reportActRevenue: 'అసలు ఆదాయం',
  reportActNetPL: 'అసలు నికర లాభం',
  reportTableTitle: 'పంట & సీజన్ ఆర్థిక సారాంశం',
  reportTableSub:
    'అంచనా మరియు అసలు ఆదాయాలు విడివిడిగా ఉంటాయి. బ్రేక్-ఈవెన్ స్థితి అసలు లేదా అంచనా దిగుబడి ఆధారంగా చూపబడుతుంది.',
  noMatchingReport: 'ఫిల్టర్లకు సరిపోయే నివేదిక డేటా లేదు.',
  colAcreage: 'విస్తీర్ణం',
  colTotalCost: 'మొత్తం ఖర్చు',
  colCostPerAcre: 'ఖర్చు / ఎకరం',
  colBreakEvenStatus: 'బ్రేక్-ఈవెన్ స్థితి',
  reportTotalRow: (c) => `మొత్తం (${c} పంటలు)`,

  voiceBtnLabel: 'వాయిస్ సహాయకుడు',
  voiceTitle: 'వ్యవసాయ వాయిస్ సహాయకుడు',
  voiceSubtitle: 'ఖర్చులు, లాభం, బ్రేక్-ఈవెన్ అడగండి లేదా ఖర్చు జోడించండి',
  voiceMute: 'వాయిస్ మ్యూట్ చేయి',
  voiceUnmute: 'వాయిస్ ఆన్ చేయి',
  voiceTapToSpeak: 'మైక్ నొక్కి మాట్లాడండి',
  voiceListening: 'వింటోంది...',
  voiceMicBlocked:
    'మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. దయచేసి దిగువ టైప్ చేయండి.',
  voiceMicUnsupported:
    'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. దయచేసి దిగువ టైప్ చేయండి.',
  voiceInputPlaceholder: 'లాభం అడగండి లేదా "విత్తనాలకు 1500 జోడించు"...',
  voiceSend: 'పంపు',
  voiceReplay: 'మళ్ళీ విను',
  voiceWelcome:
    'నమస్కారం! మీ మొత్తం ఖర్చు, అసలు లాభం, బ్రేక్-ఈవెన్ గురించి అడగండి లేదా "విత్తనాలకు 1500 జోడించు" అని చెప్పండి.',
  voicePrompts: [
    'మొత్తం ఖర్చు ఎంత?',
    'అసలు లాభం ఎంత?',
    'బ్రేక్-ఈవెన్ చూపించు',
    'విత్తనాలకు 1500 జోడించు',
  ],
};

const hi: Translations = {
  navDashboard: 'डैशबोर्ड',
  navAddExpense: 'खर्च जोड़ें',
  navHarvestSales: 'उपज और बिक्री',
  navComparison: 'फसल तुलना',
  navReport: 'वित्तीय रिपोर्ट',
  mobileDashboard: 'डैशबोर्ड',
  mobileExpenses: 'खर्च',
  mobileHarvest: 'उपज',
  mobileCompare: 'तुलना',
  mobileReport: 'रिपोर्ट',
  newCropCycle: 'नया फसल चक्र',
  newCropCycleShort: 'नया चक्र',
  helpButton: 'Help / సహాయం',
  languageLabel: 'भाषा चुनें',

  footerTagline: 'CropLedger · खेती खर्च और उपज लेखा',
  footerTitleTagline:
    'CropLedger — डिजिटल खेती खर्च और लाभप्रदता प्रबंधन',
  footerSavedNote: 'बदलाव आपके ब्राउज़र स्टोरेज में अपने आप सेव होते हैं।',
  footerQuickNavHeading: 'त्वरित नेविगेशन',
  footerDevelopedBy: 'निर्माता टीम:',

  helpModalTitle: 'CropLedger गाइड और किसान हेल्पलाइन',
  helpModalSubtitle:
    'खेती के खर्च, उपज और मुनाफे का हिसाब रखने के 3 आसान कदम।',
  helpGuideHeading: '3-चरणीय किसान गाइड',
  helpStep1Title: '1. फसल-मौसम चक्र बनाएं',
  helpStep1Desc:
    'ऊपर "नया फसल चक्र" पर क्लिक करें और फसल का नाम, मौसम (खरीफ या रबी), खेत का आकार (एकड़ में) और मुद्रा दर्ज करें।',
  helpStep2Title: '2. खेती के खर्च दर्ज करें',
  helpStep2Desc:
    '"खर्च जोड़ें" में जाकर बीज, उर्वरक, मजदूरी, उपकरण किराया और अन्य खर्च तारीख के साथ लिखें।',
  helpStep3Title: '3. अनुमानित और वास्तविक बिक्री देखें',
  helpStep3Desc:
    '"उपज और बिक्री" में अनुमानित उपज और कटाई के बाद वास्तविक बिक्री अलग-अलग दर्ज करें, फिर फसल तुलना या वित्तीय रिपोर्ट में मुनाफा और ब्रेक-ईवन देखें।',
  helplineHeading: 'किसान कॉल सेंटर हेल्पलाइन',
  helplineName: 'कृषि एवं किसान कल्याण मंत्रालय (टोल-फ्री)',
  helplineNumberLabel: '1800-180-1551',
  helplineNote:
    'पूरे भारत में प्रतिदिन सुबह 6:00 बजे से रात 10:00 बजे तक हिंदी, तेलुगु, अंग्रेजी सहित 22 भाषाओं में निःशुल्क कृषि सलाह।',
  close: 'बंद करें',

  categories: {
    Seeds: 'बीज',
    Fertiliser: 'उर्वरक',
    Labour: 'मजदूरी',
    'Equipment Rental': 'उपकरण किराया',
    Other: 'अन्य',
  },
  units: {
    Quintals: 'क्विंटल',
    kg: 'किलो',
    Tonnes: 'टन',
    Bags: 'बोरी',
  },
  shortUnits: {
    Quintals: 'क्विं.',
    kg: 'किग्रा',
    Tonnes: 'टन',
    Bags: 'बोरी',
  },
  stageCompleted: 'पूर्ण',
  stageOngoing: 'जारी है',
  breakEvenStatuses: {
    'Above Break-Even': 'मुनाफे में (लागत से ऊपर)',
    'Below Break-Even': 'लागत से नीचे',
    'On Track (Est.)': 'अनुमान के अनुसार लाभ',
    'Below Est. Break-Even': 'अनुमानित लागत से नीचे',
    Pending: 'बाकी',
  },

  addCycleTitle: 'नया फसल-मौसम चक्र जोड़ें',
  editCycleTitle: 'फसल-मौसम चक्र संपादित करें',
  cropNameLabel: 'फसल का नाम',
  cropNamePlaceholder: 'जैसे: धान, गेहूं, कपास, मक्का',
  seasonLabel: 'मौसम',
  seasonPlaceholder: 'जैसे: खरीफ 2026 या रबी 2026-27',
  plotSizeLabel: 'खेत का आकार (एकड़)',
  currencyLabel: 'मुद्रा',
  deleteCycle: 'चक्र हटाएं',
  confirmDelete: 'हटाने की पुष्टि करें',
  keep: 'रखें',
  cancel: 'रद्द करें',
  saveChanges: 'बदलाव सहेजें',
  createCycle: 'चक्र बनाएं',
  errCropName: 'कृपया फसल का नाम दर्ज करें।',
  errSeason: 'कृपया मौसम दर्ज करें (उदाहरण: खरीफ 2026)।',
  errPlotSize: 'खेत का आकार 0 एकड़ से अधिक होना चाहिए।',

  dashboardTitle: 'खेती खाता सारांश',
  cyclesCountLabel: 'फसल-मौसम चक्र',
  totalAcresLabel: 'कुल एकड़',
  harvestedOngoingSummary: (h, o) => `${h} कटाई पूर्ण, ${o} जारी`,
  resetSampleData: 'नमूना डेटा रीसेट करें',
  restoreSampleConfirm: 'नमूना डेटा वापस लाएं?',
  yesReset: 'हाँ, रीसेट करें',
  noCyclesTitle: 'अभी कोई फसल चक्र दर्ज नहीं है',
  noCyclesDesc:
    'अपना पहला फसल-मौसम चक्र जोड़ें या पहले से तैयार नमूना डेटा लोड करें।',
  loadSampleData: 'नमूना डेटा लोड करें',
  kpiTotalExpense: 'कुल खर्च',
  kpiTotalExpenseSub: 'सभी दर्ज खेती लागत',
  kpiEstRevenue: 'अनुमानित आय',
  kpiEstRevenueSub: 'केवल संभावित आय',
  kpiActRevenue: 'वास्तविक आय',
  kpiActRevenueSub: (c) => `${c} फसलों की वास्तविक बिक्री`,
  kpiEstNetPL: 'अनुमानित शुद्ध लाभ / हानि',
  kpiProjProfit: 'अनुमानित शुद्ध लाभ',
  kpiProjLoss: 'अनुमानित शुद्ध हानि',
  kpiAddEstimates: 'उपज अनुमान जोड़ें',
  kpiActNetPL: 'वास्तविक शुद्ध लाभ / हानि',
  kpiHarvestedOnly: 'केवल कटाई पूर्ण फसलें',
  kpiRealizedProfit: 'वास्तविक शुद्ध लाभ',
  kpiRealizedLoss: 'वास्तविक शुद्ध हानि',
  kpiNoActuals: 'अभी वास्तविक बिक्री नहीं',
  compSectionTitle: 'फसल और मौसम तुलना',
  compSectionDesc:
    'हर फसल के लिए अनुमानित और वास्तविक आंकड़े अलग रखे जाते हैं।',
  fullBreakdownLink: 'पूरा विवरण और फ़िल्टर',
  recentExpensesTitle: 'हालिया खर्च',
  manageExpensesLink: 'खर्च जोड़ें या देखें',
  noExpensesYet: 'अभी कोई खर्च दर्ज नहीं है।',
  addFirstExpenseLink: 'अपना पहला खर्च जोड़ें',
  quickActionsTitle: 'त्वरित कार्य',
  quickActionsDesc:
    'सभी बदलाव ब्राउज़र में अपने आप सेव होते हैं। कटाई के बाद वास्तविक बिक्री दर्ज करें।',
  actionRecordExpense: 'खेती खर्च दर्ज करें',
  actionUpdateHarvest: 'उपज और बिक्री अपडेट करें',
  actionStartCycle: 'नया फसल-मौसम चक्र शुरू करें',

  colCropSeason: 'फसल और मौसम',
  colStage: 'स्थिति',
  colTotalExpense: 'कुल खर्च',
  colEstRevenue: 'अनुमानित आय',
  colEstNetPL: 'अनुमानित लाभ/हानि',
  colActualSales: 'वास्तविक बिक्री',
  colActualNetPL: 'वास्तविक लाभ/हानि',
  colBreakEven: 'ब्रेक-ईवन (उपज / भाव)',
  colActions: 'कार्य',
  expenseSingular: 'खर्च',
  expensePlural: 'खर्च',
  acresUnit: 'एकड़',
  perAcreSuffix: '/एकड़',
  notSet: 'सेट नहीं',
  pending: 'बाकी',
  addYield: 'उपज जोड़ें',
  actShort: 'वास्त.',
  estShort: 'अनु.',
  actionAddExpense: '+ खर्च',
  actionHarvest: 'उपज',
  noMatchingCycles: 'आपकी चयनित शर्तों से कोई फसल चक्र मेल नहीं खाता।',

  chartsTitle: 'खर्च रुझान और श्रेणी विभाजन',
  chartsSubtitle: 'इनपुट श्रेणी और मौसम के अनुसार खेती खर्च का वितरण',
  spendByCategory: 'श्रेणी के अनुसार खर्च',
  totalLabel: 'कुल',
  noExpensesCurrency: 'इस मुद्रा में कोई खर्च दर्ज नहीं:',
  expensesAcrossSeasons: 'मौसम के अनुसार खर्च',
  seasonSingular: 'मौसम',
  seasonPlural: 'मौसम',
  logExpensesTrend: 'मौसम के अनुसार खर्च देखने के लिए खर्च दर्ज करें।',

  expensesTitle: 'खेती के खर्च',
  expensesSubtitle:
    'प्रत्येक फसल-मौसम चक्र के लिए बीज, उर्वरक, मजदूरी और उपकरण किराया दर्ज करें।',
  addCropCycleBtn: 'फसल-मौसम जोड़ें',
  createCycleFirstTitle: 'पहले एक फसल-मौसम चक्र बनाएं',
  createCycleFirstDesc:
    'सही मुनाफा देखने के लिए खर्च को फसल और मौसम से जोड़ा जाता है।',
  editExpenseTitle: 'खर्च संपादित करें',
  addExpenseTitle: 'खर्च जोड़ें',
  cropSeasonField: 'फसल-मौसम',
  dateField: 'तारीख',
  categoryField: 'श्रेणी',
  amountField: 'राशि',
  amountPlaceholder: 'जैसे: 2500',
  notesField: 'विवरण / नोट्स',
  notesPlaceholder: 'जैसे: 2 बोरी यूरिया + निराई मजदूरी',
  addExpenseSubmit: 'खर्च जोड़ें',
  expenseLedgerTitle: 'खर्च बहीखाता',
  showingEntries: (c) => `${c} प्रविष्टियाँ दिख रही हैं`,
  searchExpensesPlaceholder: 'नोट्स या फसल खोजें...',
  allCropSeasons: 'सभी फसल-मौसम',
  allCategories: 'सभी श्रेणियां',
  colDate: 'तारीख',
  colCategory: 'श्रेणी',
  colNotes: 'विवरण',
  colAmount: 'राशि',
  noMatchingExpenses: 'फ़िल्टर से कोई खर्च मेल नहीं खाता।',
  errSelectCycle: 'कृपया पहले फसल-मौसम चक्र चुनें या बनाएं।',
  errAmountPositive: 'राशि 0 से अधिक होनी चाहिए।',
  errSelectDate: 'कृपया तारीख चुनें।',
  msgExpenseUpdated: 'खर्च अपडेट किया गया।',
  msgExpenseSaved: 'खर्च बहीखाते में सहेजा गया।',

  harvestTitle: 'उपज और बिक्री',
  harvestSubtitle:
    'अनुमानित उपज और कटाई के बाद की वास्तविक बिक्री अलग-अलग दर्ज की जाती है।',
  selectCycleLabel: 'फसल-मौसम चक्र चुनें',
  noCyclesYetTitle: 'अभी कोई फसल-मौसम चक्र नहीं',
  noCyclesYetDesc:
    'अनुमानित उपज और वास्तविक बिक्री दर्ज करने के लिए पहले फसल चक्र बनाएं।',
  selectedCycleLabel: 'चयनित फसल',
  loggedExpensesLabel: 'दर्ज खर्च',
  entriesLabel: 'प्रविष्टियां',
  estNetLabel: 'अनुमानित शुद्ध लाभ/हानि',
  notEstimated: 'अनुमानित नहीं',
  estMinusExp: 'अनुमानित आय − खर्च',
  actNetLabel: 'वास्तविक शुद्ध लाभ/हानि',
  pendingHarvest: 'कटाई बाकी',
  salesVsEst: 'बिक्री बनाम अनुमान',
  actMinusExp: 'वास्तविक बिक्री − खर्च',
  breakEvenCalcTitle: 'ब्रेक-ईवन कैलकुलेटर',
  beBasisActualDesc:
    'वास्तविक उपज और वास्तविक बिक्री भाव के आधार पर गणना की गई।',
  beBasisEstDesc:
    'अनुमानित उपज और संभावित भाव के आधार पर गणना की गई।',
  beBasisNoneDesc:
    'ब्रेक-ईवन देखने के लिए नीचे अनुमानित या वास्तविक उपज और आय दर्ज करें।',
  beYieldNeeded: 'लागत निकालने के लिए आवश्यक उपज',
  beAtActualPrice: 'वास्तविक भाव पर',
  beAtExpectedPrice: 'अनुमानित भाव पर',
  beNeedsRev: 'अनुमानित या वास्तविक आय आवश्यक',
  bePricePer: 'ब्रेक-ईवन भाव प्रति',
  beYieldCushion: 'ब्रेक-ईवन से अतिरिक्त उपज',
  beActMinusBe: 'वास्तविक उपज − ब्रेक-ईवन उपज',
  beEstMinusBe: 'अनुमानित उपज − ब्रेक-ईवन उपज',
  bePendingYield: 'उपज डेटा बाकी',
  estFormTitle: 'अनुमानित उपज और आय',
  estFormSub: 'केवल अनुमान — वास्तविक बिक्री में नहीं जोड़ा जाता',
  clearEstimate: 'अनुमान हटाएं',
  expectedYieldField: 'अनुमानित उपज',
  unitField: 'इकाई',
  estRevenueField: 'अनुमानित आय',
  forecastNotesField: 'अनुमान नोट्स',
  forecastNotesPlaceholder: 'संभावित मंडी भाव या कटाई समय',
  saveEstimateBtn: 'अनुमानित उपज और आय सहेजें',
  actFormTitle: 'वास्तविक उपज और वास्तविक बिक्री',
  actFormSubCompleted: 'कटाई पूर्ण — वास्तविक बिक्री दर्ज',
  actFormSubOngoing: 'यदि फसल अभी खेत में है तो खाली छोड़ें',
  markOngoingBtn: 'जारी फसल के रूप में चिह्नित करें',
  actualYieldField: 'वास्तविक उपज',
  actualRevenueField: 'वास्तविक बिक्री आय',
  saleDateField: 'बिक्री की तारीख',
  buyerNotesField: 'खरीदार / मंडी नोट्स',
  buyerNotesPlaceholder: 'जैसे: करनाल मंडी में ₹2,250/क्विंटल पर बिक्री',
  saveActualBtn: 'वास्तविक उपज और बिक्री सहेजें',
  msgEstimateSaved: 'अनुमानित उपज और आय सहेजी गई।',
  msgEstimateCleared: 'अनुमान हटाया गया।',
  msgActualSaved: 'वास्तविक उपज और बिक्री दर्ज की गई।',
  msgActualCleared: 'वास्तविक बिक्री हटाई गई — फसल जारी स्थिति में।',
  errEstYield: 'अनुमानित उपज 0 या अधिक होनी चाहिए।',
  errEstRev: 'अनुमानित आय 0 या अधिक होनी चाहिए।',
  errActYield: 'वास्तविक उपज 0 या अधिक होनी चाहिए।',
  errActRev: 'वास्तविक बिक्री आय 0 या अधिक होनी चाहिए।',

  comparisonTitle: 'फसल और मौसम तुलना',
  comparisonSubtitle:
    'फसलों और मौसमों के बीच प्रति एकड़ खर्च, अनुमानित लाभ और वास्तविक आय की तुलना करें।',
  allStages: 'सभी चरण',
  seasonFilterLabel: 'मौसम:',
  allSeasons: 'सभी मौसम',
  sortByLabel: 'क्रमबद्ध करें:',
  sortNewest: 'सबसे नया चक्र',
  sortActualProfit: 'अधिकतम वास्तविक लाभ',
  sortEstProfit: 'अधिकतम अनुमानित लाभ',
  sortExpense: 'अधिकतम कुल खर्च',
  sortAcres: 'सबसे बड़ा खेत आकार',
  profitMatrixTitle: 'लाभ और उपज तालिका',
  profitMatrixSub:
    'कुल राशि के नीचे प्रति एकड़ लागत और लाभ शामिल हैं।',
  catBreakdownTitle: 'श्रेणी के अनुसार खर्च विवरण',
  catBreakdownSub:
    'बीज, उर्वरक, मजदूरी, उपकरण किराया और अन्य खर्चों की तुलना।',

  reportTitle: 'वित्तीय रिपोर्ट',
  generatedLabel: 'रिपोर्ट तिथि',
  downloadCsv: 'CSV डाउनलोड करें',
  printSavePdf: 'प्रिंट / PDF सहेजें',
  currencyFilterLabel: 'मुद्रा:',
  reportTotalAcreage: 'कुल क्षेत्रफल',
  reportTotalCost: 'कुल लागत',
  reportAvgCostAcre: 'औसत लागत / एकड़',
  reportEstRevenue: 'अनुमानित आय',
  reportActRevenue: 'वास्तविक आय',
  reportActNetPL: 'वास्तविक शुद्ध लाभ/हानि',
  reportTableTitle: 'फसल और मौसम वित्तीय सारांश',
  reportTableSub:
    'अनुमानित और वास्तविक आय अलग रखी जाती है। ब्रेक-ईवन स्थिति कटाई के बाद वास्तविक बिक्री या अनुमानित उपज पर आधारित है।',
  noMatchingReport: 'रिपोर्ट फ़िल्टर से कोई फसल चक्र मेल नहीं खाता।',
  colAcreage: 'क्षेत्रफल',
  colTotalCost: 'कुल लागत',
  colCostPerAcre: 'लागत / एकड़',
  colBreakEvenStatus: 'ब्रेक-ईवन स्थिति',
  reportTotalRow: (c) => `कुल (${c} चक्र)`,

  voiceBtnLabel: 'वॉइस सहायक',
  voiceTitle: 'खेती वॉइस सहायक',
  voiceSubtitle: 'खर्च, मुनाफा, ब्रेक-ईवन पूछें या खर्च जोड़ें',
  voiceMute: 'आवाज़ बंद करें',
  voiceUnmute: 'आवाज़ चालू करें',
  voiceTapToSpeak: 'माइक दबाकर बोलें',
  voiceListening: 'सुन रहा है...',
  voiceMicBlocked:
    'माइक्रोफ़ोन की अनुमति नहीं मिली। आप नीचे टाइप करके पूछ सकते हैं।',
  voiceMicUnsupported:
    'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया नीचे टाइप करें।',
  voiceInputPlaceholder: 'मुनाफा पूछें या "बीज के लिए 1500 जोड़ें"...',
  voiceSend: 'भेजें',
  voiceReplay: 'फिर से सुनें',
  voiceWelcome:
    'नमस्ते! मुझसे कुल खर्च, वास्तविक लाभ, ब्रेक-ईवन पूछें या "बीज के लिए 1500 जोड़ें" बोलें।',
  voicePrompts: [
    'कुल खर्च कितना है?',
    'वास्तविक मुनाफा कितना है?',
    'ब्रेक-ईवन दिखाओ',
    'बीज के लिए 1500 जोड़ें',
  ],
};

export const TRANSLATIONS: Record<Language, Translations> = {
  en,
  te,
  hi,
};

export function loadSavedLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('cropledger_lang_v1');
    if (saved === 'en' || saved === 'te' || saved === 'hi') {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem('cropledger_lang_v1', lang);
  } catch {
    // ignore
  }
}
