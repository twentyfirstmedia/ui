import { Fragment, createElement, type ReactNode } from "react";

/**
 * Every built-in string of the kits: accessible names, button texts, placeholders and status
 * words that a component shows when no prop sets them. English by default. Apps replace any of
 * them with `<UIProvider messages={{ … }}>` (partial); components read them with `useUIStrings()`.
 * Texts with a value in them are functions, so word order stays free (`selectedCount(3)`).
 */
export interface UIStrings {
  /* Shared */
  close: string;
  cancel: string;
  confirm: string;
  send: string;
  stop: string;
  copy: string;
  copied: string;
  dismiss: string;
  remove: string;
  /** "Remove {name}", on remove buttons next to a named item. */
  removeItem: (name: string) => string;
  clear: string;
  search: string;
  edit: string;
  save: string;
  apply: string;
  undo: string;
  redo: string;
  loading: string;
  thinking: string;
  paused: string;
  actions: string;
  settings: string;
  status: string;
  preview: string;
  expand: string;
  results: string;
  selectPlaceholder: string;
  noMatches: string;
  /* Chat: CodeBlock, ChatMessage, ToolCall, Reasoning, ModelPicker, Composer */
  copyCode: string;
  /** TypingDots. */
  working: string;
  /** Name on the user's own chat messages. */
  you: string;
  copyReply: string;
  regenerate: string;
  regenerateReply: string;
  goodReply: string;
  badReply: string;
  toolInput: string;
  toolResult: string;
  toolError: string;
  thoughtFor: (duration?: string) => string;
  model: string;
  commands: string;
  messagePlaceholder: string;
  message: string;
  attachFiles: string;
  composerHint: string;
  /* Agents: AgentStatus, RunTrace, UsageMeter */
  /** Display text per agent status (the status values stay English). */
  agentStatus: Record<string, string>;
  step: string;
  timeline: (total: string) => string;
  stepRunning: string;
  context: string;
  /* Data: FilterBar, DataTable */
  removeFilter: (filter: string) => string;
  /** FilterBar's add-filter chip. */
  addFilter: string;
  clearAll: string;
  back: string;
  columns: string;
  chooseColumns: string;
  selectAllRows: string;
  selectRow: string;
  expandRow: string;
  collapseRow: string;
  nothingMatchesFilters: string;
  bulkActions: string;
  /** "{n} selected"; `formatted` is `n` in the provider locale. */
  selectedCount: (n: number, formatted?: string) => string;
  /* Media: ImageVariants, Gallery, BeforeAfter */
  variants: string;
  images: string;
  imageN: (n: number) => string;
  previousImage: string;
  nextImage: string;
  fullScreen: string;
  before: string;
  after: string;
  compareBeforeAfter: string;
  /* Feedback: ConfirmDialog */
  /** "Type {text} to confirm"; `text` is the highlighted word to type. */
  typeToConfirm: (text: ReactNode) => ReactNode;
  /* Navigation: Breadcrumb, Pagination, NavigationMenu, Sidebar, AppShell */
  breadcrumb: string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  /** Accessible name of main navigation landmarks. */
  mainNavigation: string;
  sidebar: string;
  /** Name of a `Sidebar as="aside"` and its button on phones, unless the app passes `label` */
  filters: string;
  expandSidebar: string;
  collapseSidebar: string;
  /** The menu button that opens the sidebar on phones. */
  openNavigation: string;
  closeNavigation: string;
  /** The "…" button of a sidebar item. */
  moreActionsFor: (label: string) => string;
  /** Sidebar: the chevron of a parent that is a page itself, e.g. "Show Orders pages" */
  showPages: (label: string) => string;
  hidePages: (label: string) => string;
  /** Said after a link that opens in a new tab. */
  opensInNewTab: string;
  /** Said for the dot marker on a sidebar item. */
  newActivity: string;
  switchWorkspace: string;
  /** The account menu (UserMenu). */
  account: string;
  /* Carousel */
  /** aria-roledescription of a carousel slide. */
  slide: string;
  slideOf: (n: number, total: number) => string;
  previousSlide: string;
  nextSlide: string;
  goToSlide: (n: number) => string;
  /* Forms: Combobox, TagInput, Calendar, DatePicker, NumberInput, OtpInput, FileDrop */
  createOption: (text: string) => string;
  tagPlaceholder: string;
  previousMonth: string;
  nextMonth: string;
  lastDays: (n: number) => string;
  thisYear: string;
  pickDate: string;
  pickRange: string;
  decrease: string;
  increase: string;
  /** TextField type="password": the reveal button */
  showPassword: string;
  hidePassword: string;
  verificationCode: string;
  digitN: (n: number) => string;
  dropFiles: string;
  dropToUpload: string;
  dropHint: string;
  uploaded: (size: string) => string;
  cancelUpload: string;
  /* Form validation */
  fieldRequired: string;
  invalidEmail: string;
  minLength: (n: number) => string;
  maxLength: (n: number) => string;
  minValue: (n: number) => string;
  maxValue: (n: number) => string;
  invalidFormat: string;
  /* Data display: EventCard, ListRow, FileRow, KanbanColumn, Progress */
  open: string;
  unread: string;
  downloadItem: (name: string) => string;
  columnOptions: string;
  addCard: string;
  progress: string;
  /* Real estate: ListingCard, ResultsToolbar, SavedSearch, ValuationCard, EnergyClass */
  /** Listing facts; `rooms` is the formatted count. */
  rooms: (rooms: string, n: number) => string;
  priceOnRequest: string;
  perMonth: string;
  /** Badge on new listings. */
  isNew: string;
  select: string;
  removeFromSaved: string;
  privateSeller: string;
  agent: string;
  phoneAvailable: string;
  selectAll: string;
  deselectAll: string;
  foundCount: (n: number, formatted: string) => string;
  workingEllipsis: string;
  sort: string;
  view: string;
  viewGrid: string;
  viewMap: string;
  viewList: string;
  checkedAt: (when: string) => string;
  enabled: string;
  showResults: string;
  estimatedValue: string;
  highConfidence: string;
  mediumConfidence: string;
  lowConfidence: string;
  range: (low: string, high: string) => string;
  askingPrice: string;
  energyClass: (value: string) => string;
  /* Shell: SideRail, Dock */
  tools: string;
  quickActions: string;
  /** SideRail toggle: show the names next to the icons */
  expandRail: string;
  /** SideRail toggle: back to icons only */
  collapseRail: string;
  /** FloatingLayout bottom sheet handle */
  expandPanel: string;
  collapsePanel: string;
  /** AppShell top bar on phones: closes the search that opened over the bar */
  closeSearch: string;
  /* AppearanceMenu */
  appearance: string;
  /** Under the menu's title: where the choice is kept */
  appearanceHint: string;
  appearanceStyle: string;
  appearanceTheme: string;
  appearanceDensity: string;
  appearanceMotion: string;
  appearanceGlass: string;
  appearanceAuto: string;
  appearanceLight: string;
  appearanceDark: string;
  appearanceRoomy: string;
  appearanceCompact: string;
  appearanceNormal: string;
  appearanceLively: string;
  appearanceOff: string;
  /* Site: ChatLauncher, CookieConsent */
  assistant: string;
  openAssistant: string;
  closeAssistant: string;
  privacySettings: string;
  cookieText: string;
  alwaysOn: string;
  saveChoice: string;
  onlyNecessary: string;
  acceptAll: string;
  /* App chrome: ModuleRegistry */
  coreModule: string;
  /* Charts */
  barChart: string;
  lineChart: string;
  trend: string;
  breakdown: string;
  stackedBarChart: string;
  areaChart: string;
  heatmap: string;
  less: string;
  more: string;
  gauge: string;
  gaugeValue: (label: string, value: number, max: number) => string;
  /* SelectMenu */
  options: string;
  /* ResizablePanels */
  resizePanel: (label: string | undefined, n: number) => string;
  /* RichTextEditor */
  bold: string;
  italic: string;
  underline: string;
  heading: string;
  quote: string;
  bulletedList: string;
  numberedList: string;
  link: string;
  formatting: string;
  linkAddress: string;
  removeLink: string;
  insertField: string;
  /** Accessible name of the editor area without a label. */
  text: string;
  /* Agents: AgentCard, ChatList, FeedbackRating, DailyBriefing, BudgetStop, MemoryViewer, OverrideDiff, TriggerList, VoiceMode */
  chatWith: (name: string) => string;
  costToday: string;
  lastAction: string;
  searchChats: string;
  noChatsMatch: string;
  nothingFound: string;
  thanksNoted: string;
  good: string;
  notGood: string;
  whatShouldBeDifferent: string;
  needsYou: string;
  suggestions: string;
  budgetUsedUp: string;
  raiseBudget: string;
  budgetText: string;
  spentThisMonth: string;
  stillRunning: string;
  nothing: string;
  searchMemory: string;
  nothingRemembered: string;
  forget: string;
  discardOverride: string;
  moveToCode: string;
  runNow: string;
  listening: string;
  speaking: string;
  mute: string;
  unmute: string;
  endConversation: string;
  /* Approvals: ApprovalCard, ApprovalInbox */
  /** Option A. */
  approveAsShown: string;
  /** Option B. */
  approveWithChange: string;
  whatShouldChange: string;
  /** Option C. */
  discard: string;
  /** Option D. */
  differentInstruction: string;
  whatInstead: string;
  approvalNeeded: string;
  approvals: string;
  nothingWaiting: string;
  /** Badge text per risk family. */
  riskFamily: Record<"money" | "infra" | "comms" | "marketing" | "apps" | "legal", string>;
  /* Developer: SecretField, MoneyInput, ShortcutsOverlay, UptimeBar */
  hide: string;
  reveal: string;
  rotate: string;
  vatRate: string;
  gross: (amount: string) => string;
  keyboardShortcuts: string;
  daysAgo: (n: number) => string;
  /* Operations: ConnectionBanner, ServerCard, DeployPipeline, DnsRecordTable, DomainList, MailAuthStatus, LedgerTable, PnLStatement, ReceiptSuggestion */
  offline: string;
  connectionLost: (seconds?: number) => string;
  retryNow: string;
  unknown: string;
  deployPipeline: string;
  colType: string;
  colName: string;
  colContent: string;
  colProxy: string;
  proxied: string;
  dnsOnly: string;
  expires: string;
  daysCount: (n: number) => string;
  domain: string;
  colDate: string;
  colRef: string;
  colDescription: string;
  colCategory: string;
  colProject: string;
  net: string;
  vat: string;
  grossLabel: string;
  suggestedBy: (who: string) => string;
  total: string;
  notAReceipt: string;
  bookIt: string;
  /* Mail: AccountSwitcher, SignatureEditor */
  allInboxes: string;
  addressCount: (n: number) => string;
  findAddress: string;
  role: string;
  company: string;
  phone: string;
  website: string;
  /* Previews: EmailPreview, SearchAdPreview */
  noSubject: string;
  device: string;
  desktop: string;
  mobile: string;
  emailPreview: string;
  sponsored: string;
  yourHeadline: string;
  yourDescription: string;
  /** Warning when a search ad text is too long. */
  adTooLong: (
    field: "headlines" | "descriptions" | "paths",
    n: number,
    length: number,
    limit: number,
  ) => string;
  /* Commerce: Rating, StockBadge, ProductCard, VariantPicker, CartLine, OrderSummary, CheckoutSteps, OrderTimeline, PlanCard */
  ratingLabel: (value: string, count?: number) => string;
  outOfStock: string;
  lowStock: (left: number) => string;
  inStock: string;
  inStockCount: (n: number) => string;
  soldOut: string;
  addToCart: (name: string) => string;
  variantSoldOut: (variant: string) => string;
  oneLess: string;
  oneMore: string;
  orderSummary: string;
  freeShippingIn: (amount: ReactNode) => ReactNode;
  invalidCode: string;
  discountCode: string;
  subtotal: string;
  discount: string;
  shipping: string;
  free: string;
  inclVat: (rate: string) => string;
  /** Default CheckoutSteps. */
  checkoutSteps: string[];
  checkoutProgress: string;
  /** Display text per order status (the status values stay English). */
  orderStatus: Record<string, string>;
  mostPopular: string;
  letsTalk: string;
  perSeatMonth: string;
  currentPlan: string;
  choosePlan: (name: string) => string;
  /* Workspace: SubNav, CommandPalette, NotificationList, Flow, FileCard, Wizard, PermissionMatrix, InvoicePreview, TransactionRow */
  sectionPages: (section?: string) => string;
  commandPalette: string;
  paletteSearchPlaceholder: string;
  escKey: string;
  searching: string;
  nothingMatches: (query: string) => string;
  paletteMove: string;
  paletteOpen: string;
  paletteAnywhere: string;
  notifications: string;
  markAllRead: string;
  all: string;
  allCaughtUp: string;
  /** Flow step kinds. */
  flowStep: Record<"trigger" | "condition" | "agent" | "approval" | "action", string>;
  flowRunning: string;
  waitingForYou: string;
  approve: string;
  reject: string;
  shared: string;
  setup: string;
  stepOf: (n: number, total: number) => string;
  /** PermissionMatrix levels 0–3. */
  permissionLevels: [string, string, string, string];
  memberCount: (n: number) => string;
  invoice: string;
  billTo: string;
  issued: string;
  due: string;
  untitledLine: string;
  vatAt: (rate: string) => string;
  totalDue: string;
  matchedTo: (ref: string) => string;
  matched: string;
  match: string;
  noSuggestion: string;
  accept: string;
  /* Admin: RangeSlider, LiveFeed, MapView, BalanceCard, WebhookEndpoint, BackupList, BlockList, ReviewCard, CouponCard, LocaleField, LocaleSwitcher, ExportDialog, TwoFactorSetup, ColorField */
  minimum: string;
  maximum: string;
  min: string;
  max: string;
  live: string;
  newCount: (n: number) => string;
  resume: string;
  pause: string;
  waitingForEvents: string;
  balanceEmpty: string;
  balanceLow: string;
  balanceOk: string;
  perDay: (amount: string) => string;
  lastsAbout: (days: number) => string;
  warnsBelow: (amount: string) => string;
  topUp: string;
  recentDeliveries: string;
  retry: string;
  download: string;
  restore: string;
  searchBlocked: string;
  block: string;
  nothingBlocked: string;
  until: (when: string) => string;
  permanent: string;
  unblock: string;
  /** ReviewCard states. */
  reviewState: Record<"pending" | "published" | "hidden" | "flagged", string>;
  verifiedPurchase: string;
  yourReply: string;
  writeReply: string;
  reply: string;
  postReply: string;
  publish: string;
  editReply: string;
  usedOf: (used: string, limit: string) => string;
  used: (used: string) => string;
  validUntil: (when: string) => string;
  fromAmount: (amount: string) => string;
  revenue: (amount: string) => string;
  languages: string;
  missing: string;
  doneOf: (done: number, total: number) => string;
  copyFrom: (language: string) => string;
  translate: string;
  languageAndCurrency: string;
  language: string;
  currency: string;
  export: string;
  rowsMatch: (formatted: string, n: number) => string;
  format: string;
  period: string;
  allTime: string;
  exportProgress: string;
  preparingFile: string;
  fileReady: string;
  newExport: string;
  twoFactorSteps: [string, string, string];
  /** TwoFactorSetup: the checkbox under the code field */
  trustDevice: string;
  qrCode: string;
  scanText: string;
  next: string;
  enterCode: string;
  codeFailed: string;
  codesText: string;
  savedCodes: string;
  turnOnTwoFactor: string;
  pickColour: string;
  contrastAgainst: (colour: string) => string;
  contrastAA: string;
  contrastAALarge: string;
  contrastFails: string;
  /* Life: HabitTracker, MoodPicker, VitalTile, ActivityRings, SleepChart, MedicationList, GoalCard, InsightCard, ConsentList */
  habits: string;
  /** "12-day streak" */
  habitStreak: (days: number) => string;
  /** "Mark {habit} done today" */
  markHabitDone: (habit: string) => string;
  habitDone: string;
  habitMissed: string;
  habitNoData: string;
  howAreYou: string;
  /** The five mood words, lowest first. */
  moodLevels: [string, string, string, string, string];
  inRange: string;
  belowRange: string;
  aboveRange: string;
  /** "Normal 60–100" */
  normalRange: (low: string, high: string) => string;
  activity: string;
  /** "6,240 of 8,000 steps" */
  ofGoal: (value: string, goal: string) => string;
  sleepStages: string;
  /** Names of the sleep stages. */
  sleepStageNames: Record<"awake" | "rem" | "light" | "deep", string>;
  /** "7 h 32 min" */
  durationHm: (hours: number, minutes: number) => string;
  /** "Asleep 7 h 32 min" */
  totalSleep: (duration: string) => string;
  medication: string;
  medTaken: string;
  medDue: string;
  medMissed: string;
  medUpcoming: string;
  /** "Mark {name} as taken" */
  markTaken: (name: string) => string;
  /** "By {date}" */
  dueBy: (date: string) => string;
  whyInsight: string;
  insightAccept: string;
  insightSnooze: string;
  dataAccess: string;
  revokeAccess: string;
  /** "Last used {date}" */
  lastUsed: (date: string) => string;
  notUsedYet: string;
  requiredScope: string;
  /* Life: BudgetList, SubscriptionList, NetWorthCard, DeadlineList, PolicyCard, CoverageMatrix, ClaimTimeline, DocumentList */
  budgets: string;
  /** "€120 left" */
  budgetLeft: (amount: string) => string;
  /** "€40 over" */
  budgetOver: (amount: string) => string;
  subscriptions: string;
  /** "€86 a month" */
  perMonthTotal: (amount: string) => string;
  /** "€1,032 a year" */
  perYearTotal: (amount: string) => string;
  /** "Manage {name}" */
  manageItem: (name: string) => string;
  /** "Trial" */
  trialEnds: string;
  cancelledLabel: string;
  /** "Next on {date}" */
  nextCharge: (date: string) => string;
  /** Words for billing periods. */
  periodWord: Record<"week" | "month" | "quarter" | "year", string>;
  netWorth: string;
  assetsLabel: string;
  liabilitiesLabel: string;
  deadlines: string;
  /** "Overdue by 3 days" */
  overdueBy: (days: number) => string;
  dueToday: string;
  /** "In 12 days" */
  dueIn: (days: number) => string;
  /** "Mark {title} done" */
  markDone: (title: string) => string;
  coverageLabel: string;
  covered: string;
  partlyCovered: string;
  notCovered: string;
  sumInsured: string;
  deductibleLabel: string;
  /** "Renews {date}" */
  renewsOn: (date: string) => string;
  policyNo: string;
  /** Words for a policy's status. */
  policyStatus: Record<"active" | "pending" | "expiring" | "lapsed", string>;
  claimAmount: string;
  documents: string;
  expired: string;
  /** "Expires in 40 days" */
  expiresIn: (days: number) => string;
  /** "Valid until {date}" */
  expiresOn: (date: string) => string;
  /* connectors */
  /** A connected service's state in words. */
  serviceStates: Record<"connected" | "syncing" | "error" | "paused" | "off", string>;
  connectors: string;
  connectionsLabel: string;
  manageAction: string;
  /** "Manage Gmail" */
  manageService: (name: string) => string;
  searchConnectors: string;
  allCategories: string;
  connect: string;
  /** "Connect Gmail" */
  connectService: (name: string) => string;
  openAction: string;
  /** "Open Gmail" */
  openService: (name: string) => string;
  reconnect: string;
  /** "Reconnect Gmail" */
  reconnectService: (name: string) => string;
  comingSoon: string;
  /** "No connector matches “tesla”" */
  noConnectorMatch: (query: string) => string;
  /** "Synced 5 minutes ago" */
  syncedAgo: (when: string) => string;
  syncingNow: string;
  syncFailed: string;
  syncPaused: string;
  neverSynced: string;
  /** "Next in 1 hour" */
  nextSync: (when: string) => string;
  syncNow: string;
  agentActivity: string;
  actionKinds: Record<"read" | "act" | "money", string>;
  actionStates: Record<"waiting" | "declined" | "undone" | "failed", string>;
  reviewAction: string;
  scopeLevels: Record<"read" | "act" | "money", string>;
  asksFirst: string;
  /* connected data: home, car, media, workouts, calls, bookings, golf, investments */
  deviceOn: string;
  deviceOff: string;
  deviceOffline: string;
  /** "Target 21.5 °C" */
  targetTemp: (value: string) => string;
  lowerTarget: string;
  raiseTarget: string;
  /** "Battery 64%" */
  batteryLevel: (percent: string) => string;
  chargingStates: Record<"charging" | "complete" | "plugged" | "unplugged", string>;
  /** "Limit 80%" */
  chargeLimit: (percent: string) => string;
  /** "Done by 06:30" */
  chargedBy: (time: string) => string;
  /** "412 km range" */
  rangeLeft: (distance: string) => string;
  lockedState: string;
  unlockedState: string;
  lockAction: string;
  climateLabel: string;
  climateOnLabel: string;
  climateOffLabel: string;
  /** "Inside 19 °C" */
  insideTemp: (value: string) => string;
  playAction: string;
  pauseAction: string;
  nextTrack: string;
  previousTrack: string;
  /** "Playing on Living room" */
  playingOn: (device: string) => string;
  heartRateZones: string;
  /** "Zone 3: 18 min" */
  zoneMinutes: (zone: number, minutes: number) => string;
  avgHeartRate: string;
  caloriesLabel: string;
  distanceLabel: string;
  durationLabel: string;
  calls: string;
  callDirections: Record<"incoming" | "outgoing" | "missed", string>;
  /** "Call Lena" */
  callPerson: (name: string) => string;
  reservationStatus: Record<
    "confirmed" | "pending" | "cancelled" | "delayed" | "onTheWay" | "delivered",
    string
  >;
  bookingCode: string;
  scoreLabels: Record<"hole" | "par" | "score" | "putts" | "out" | "in" | "total", string>;
  scoreNames: Record<"eagle" | "birdie" | "par" | "bogey" | "double", string>;
  /** "+7", "Even", "−2" */
  toPar: (strokes: number) => string;
  holdings: string;
  /** "12% of portfolio" */
  portfolioShare: (percent: string) => string;
  /* CRM: records, fields, timeline, pipeline, tasks, scoring, merging, import */
  /** "Owner Mara Ellis" */
  ownedBy: (name: string) => string;
  detailsLabel: string;
  emptyValue: string;
  /** "Edit Phone" */
  editField: (label: string) => string;
  activityLabel: string;
  entryTypes: Record<
    "email" | "call" | "meeting" | "note" | "task" | "stage" | "document" | "system",
    string
  >;
  allTypes: string;
  pinnedLabel: string;
  composerModes: Record<"note" | "call" | "task", string>;
  composerPlaceholders: Record<"note" | "call" | "task", string>;
  saveEntry: string;
  pipelineLabel: string;
  /** "4 deals" */
  dealCount: (n: number) => string;
  /** "€42,000 weighted" */
  weightedValue: (amount: string) => string;
  /** "Closes Nov 30" */
  closesOn: (date: string) => string;
  /** "12 days in stage" */
  daysInStage: (n: number) => string;
  staleLabel: string;
  /** "Next: Send proposal" */
  nextStep: (step: string) => string;
  moveTo: string;
  /** "Move Nordhafen renewal" */
  moveDeal: (title: string) => string;
  tasksLabel: string;
  taskGroups: Record<"overdue" | "today" | "upcoming" | "nodate" | "done", string>;
  /** "Complete Call Lena" */
  completeTask: (title: string) => string;
  priorityLabels: Record<"high" | "normal" | "low", string>;
  /** "Due Nov 30" */
  dueOn: (date: string) => string;
  leadGrades: Record<"hot" | "warm" | "cold", string>;
  /** "Lead score 82 Hot" (contains the visible "82 Hot") */
  leadScoreLabel: (score: number, grade: string) => string;
  scoreReasons: string;
  fieldLabel: string;
  mergeAction: string;
  mergeDiffers: string;
  /** "Keep Phone from Nordhafen GmbH" */
  mergeChoice: (field: string, record: string) => string;
  importColumn: string;
  importSamples: string;
  importField: string;
  importSkip: string;
  /** "1,204 rows" */
  importRows: (n: string) => string;
  /** "Still to map: Email, Name" */
  importMissing: (fields: string) => string;
  /** "3 rows with problems" */
  importProblems: (n: number) => string;
  /** "Row 12: invalid email" */
  importRowProblem: (row: number, message: string) => string;
  importReady: string;
  quoteLabel: string;
  quoteItem: string;
  quoteQuantity: string;
  quotePrice: string;
  quoteDiscount: string;
  quoteLineTotal: string;
  quoteSubtotal: string;
  quoteDiscounts: string;
  /** "VAT 19%" */
  quoteTax: (rate: string) => string;
  quoteTotal: string;
  quoteOptional: string;
  /** "Include Workshop day" */
  quoteInclude: (name: string) => string;
  /** "Remove Workshop day" */
  quoteRemove: (name: string) => string;
  /** "Quantity of Workshop day" */
  quoteEditField: (field: string, name: string) => string;
  quoteAdd: string;
  /** "2 of 3 signed" */
  signedCount: (signed: number, total: number) => string;
  signerStates: Record<"waiting" | "sent" | "viewed" | "signed" | "declined", string>;
  /** "Remind Lena Hartmann" */
  remindSigner: (name: string) => string;
  remindAction: string;
  voidDocument: string;
  /** "Expires Dec 1" */
  signatureExpires: (date: string) => string;
  sequenceLabel: string;
  /** "Day 3" */
  stepDay: (day: number) => string;
  stepTypes: Record<"email" | "call" | "linkedin" | "task" | "wait", string>;
  /** "120 sent" */
  stepSent: (n: string) => string;
  /** "48% opened" */
  stepOpened: (p: string) => string;
  /** "12% replied" */
  stepReplied: (p: string) => string;
  forecastLabel: string;
  forecastParts: Record<"won" | "commit" | "bestCase", string>;
  /** "Quota €120,000" */
  quotaOf: (amount: string) => string;
  /** "84% of quota" */
  attainment: (p: string) => string;
  forecastTotal: string;
  /** "€18,000 to go" */
  gapToQuota: (amount: string) => string;
  /** "€6,000 over quota" */
  overQuota: (amount: string) => string;
  callStates: Record<"ringing" | "active" | "hold" | "ended", string>;
  answerCall: string;
  muteCall: string;
  holdCall: string;
  recordCall: string;
  endCall: string;
  callNotes: string;
  callNotesPlaceholder: string;
  callOutcome: string;
  bookingLabel: string;
  /** "30 min" */
  bookingMinutes: (n: number) => string;
  /** "Times in Europe/Berlin" */
  bookingTimeZone: (tz: string) => string;
  bookingNoSlots: string;
  bookingDayLabel: string;
  bookingTimeLabel: string;
  /** "Thursday, Nov 19 at 10:30" */
  bookingPicked: (date: string, time: string) => string;
  bookingConfirm: string;
  trackerTask: string;
  trackerTaskPlaceholder: string;
  trackerProject: string;
  billable: string;
  startTimer: string;
  stopTimer: string;
  /** "Today 5:45" */
  trackerToday: (duration: string) => string;
  timesheetLabel: string;
  timesheetProject: string;
  timesheetTotal: string;
  /** "Hours for Website relaunch on Tuesday" */
  timesheetCell: (project: string, day: string) => string;
  /** "Below 8 h" */
  belowTarget: (target: string) => string;
  ganttLabel: string;
  ganttTask: string;
  /** "Design, Nov 2 to Nov 13, 60% done" */
  ganttRange: (name: string, from: string, to: string, progress: string) => string;
  /** "Launch, milestone on Dec 4" */
  ganttMilestone: (name: string, date: string) => string;
  todayLabel: string;
  matchesLabel: string;
  /** "92% match" */
  matchScore: (p: string) => string;
  /** "4 of 5 criteria" */
  criteriaMet: (met: number, total: number) => string;
  criterionMissed: string;
  contactMatch: string;
  viewingsLabel: string;
  viewingStates: Record<"requested" | "confirmed" | "done" | "cancelled" | "noshow", string>;
  /** "3 people" */
  viewingAttendees: (n: number) => string;
  confirmViewing: string;
  addFeedback: string;
  /** "Rated 4 of 5" */
  viewingRating: (n: number) => string;
  conflictLabel: string;
  conflictParties: string;
  conflictPartiesPlaceholder: string;
  runConflictCheck: string;
  /** "Checked Nov 16, 9:30 AM" */
  conflictCheckedAt: (date: string) => string;
  conflictNone: string;
  /** "1 conflict, 2 possible" */
  conflictSummary: (conflicts: number, possible: number) => string;
  conflictLevels: Record<"possible" | "conflict", string>;
  conflictClear: string;
  conflictDecline: string;
  conflictDecisions: Record<"cleared" | "declined", string>;
  rowsPerPage: string;
  /** "21–40 of 134" */
  rowRange: (from: string, to: string, total: string) => string;
  // @@KEYS
}

/** Strings several components share. */
export const SHARED_STRINGS: Pick<
  UIStrings,
  | "close"
  | "cancel"
  | "send"
  | "copy"
  | "copied"
  | "dismiss"
  | "remove"
  | "removeItem"
  | "search"
  | "edit"
  | "apply"
  | "undo"
  | "thinking"
  | "paused"
  | "status"
  | "preview"
  | "results"
  | "selectPlaceholder"
  | "model"
  | "back"
  | "columns"
  | "selectedCount"
  | "mainNavigation"
  | "lastDays"
  | "unread"
  | "agent"
  | "viewMap"
  | "enabled"
  | "more"
  | "text"
  | "hide"
  | "colName"
  | "net"
  | "total"
  | "role"
  | "all"
  | "next"
> = {
  close: "Close",
  cancel: "Cancel",
  send: "Send",
  copy: "Copy",
  copied: "Copied",
  dismiss: "Dismiss",
  remove: "Remove",
  removeItem: (name) => `Remove ${name}`,
  search: "Search",
  edit: "Edit",
  apply: "Apply",
  undo: "Undo",
  thinking: "Thinking…",
  paused: "Paused",
  status: "Status",
  preview: "Preview",
  results: "Results",
  selectPlaceholder: "Select…",
  model: "Model",
  back: "Back",
  columns: "Columns",
  selectedCount: (n, formatted) => `${formatted ?? n} selected`,
  mainNavigation: "Main",
  lastDays: (n) => `Last ${n} days`,
  unread: "Unread",
  agent: "Agent",
  viewMap: "Map",
  enabled: "Enabled",
  more: "More",
  text: "Text",
  hide: "Hide",
  colName: "Name",
  net: "Net",
  total: "Total",
  role: "Role",
  all: "All",
  next: "Next",
};

/** Strings of the components in `admin.tsx`. */
export const ADMIN_STRINGS: Pick<
  UIStrings,
  | "exportPrecheck"
  | "exportBookings"
  | "exportDraftsLeftOut"
  | "exportMissing"
  | "exportFix"
  | "exportLockPeriod"
  | "exportLockHint"
  | "minimum"
  | "maximum"
  | "min"
  | "max"
  | "live"
  | "newCount"
  | "resume"
  | "pause"
  | "waitingForEvents"
  | "balanceEmpty"
  | "balanceLow"
  | "balanceOk"
  | "perDay"
  | "lastsAbout"
  | "warnsBelow"
  | "topUp"
  | "recentDeliveries"
  | "retry"
  | "download"
  | "restore"
  | "searchBlocked"
  | "block"
  | "nothingBlocked"
  | "until"
  | "permanent"
  | "unblock"
  | "reviewState"
  | "verifiedPurchase"
  | "yourReply"
  | "writeReply"
  | "reply"
  | "postReply"
  | "publish"
  | "editReply"
  | "usedOf"
  | "used"
  | "validUntil"
  | "fromAmount"
  | "revenue"
  | "languages"
  | "missing"
  | "doneOf"
  | "copyFrom"
  | "translate"
  | "languageAndCurrency"
  | "language"
  | "currency"
  | "export"
  | "rowsMatch"
  | "format"
  | "period"
  | "allTime"
  | "exportProgress"
  | "preparingFile"
  | "fileReady"
  | "newExport"
  | "twoFactorSteps"
  | "qrCode"
  | "trustDevice"
  | "scanText"
  | "enterCode"
  | "codeFailed"
  | "codesText"
  | "savedCodes"
  | "turnOnTwoFactor"
  | "pickColour"
  | "contrastAgainst"
  | "contrastAA"
  | "contrastAALarge"
  | "contrastFails"
  | "switchWorkspace"
> = {
  switchWorkspace: "Switch workspace",
  minimum: "Minimum",
  maximum: "Maximum",
  min: "Min",
  max: "Max",
  live: "Live",
  newCount: (n) => `${n} new`,
  resume: "Resume",
  pause: "Pause",
  waitingForEvents: "Waiting for events…",
  balanceEmpty: "Empty",
  balanceLow: "Low",
  balanceOk: "OK",
  perDay: (amount) => `${amount} per day`,
  lastsAbout: (days) => `lasts about ${days} days`,
  warnsBelow: (amount) => `Warns below ${amount}`,
  topUp: "Top up",
  recentDeliveries: "Recent deliveries",
  retry: "Retry",
  download: "Download",
  restore: "Restore",
  searchBlocked: "Search blocked entries",
  block: "Block",
  nothingBlocked: "Nothing blocked.",
  until: (when) => `until ${when}`,
  permanent: "permanent",
  unblock: "Unblock",
  reviewState: {
    pending: "Waiting",
    published: "Published",
    hidden: "Hidden",
    flagged: "Flagged",
  },
  verifiedPurchase: "Verified purchase",
  yourReply: "Your reply",
  writeReply: "Write a public reply",
  reply: "Reply",
  postReply: "Post reply",
  publish: "Publish",
  editReply: "Edit reply",
  usedOf: (used, limit) => `${used} of ${limit} used`,
  used: (used) => `${used} used`,
  validUntil: (when) => `Valid until ${when}`,
  fromAmount: (amount) => `from ${amount}`,
  revenue: (amount) => `${amount} revenue`,
  languages: "Languages",
  missing: "Missing",
  doneOf: (done, total) => `${done} of ${total}`,
  copyFrom: (language) => `Copy from ${language}`,
  translate: "Translate",
  languageAndCurrency: "Language and currency",
  language: "Language",
  currency: "Currency",
  export: "Export",
  rowsMatch: (formatted) => `${formatted} rows match your filters.`,
  format: "Format",
  period: "Period",
  allTime: "All time",
  exportProgress: "Export progress",
  exportPrecheck: "Pre-check",
  exportBookings: (formatted, n) => `${formatted} ${n === 1 ? "booking" : "bookings"}`,
  exportDraftsLeftOut: (formatted, n) =>
    `${formatted} ${n === 1 ? "draft is" : "drafts are"} left out`,
  exportMissing: "Missing settings",
  exportFix: "Fix",
  exportLockPeriod: "Lock the month with the export",
  exportLockHint: "Bookings in it can no longer be changed.",
  preparingFile: "Preparing the file…",
  fileReady: "Your file is ready.",
  newExport: "New export",
  twoFactorSteps: ["Scan", "Confirm", "Save codes"],
  qrCode: "QR code",
  trustDevice: "Trust this device",
  scanText:
    "Scan the code with your authenticator app. If you can't scan it, enter the key by hand.",
  enterCode: "Enter the 6-digit code from the app.",
  codeFailed: "That code didn't work. Try the current one.",
  codesText: "Each code works once if you lose your phone. Keep them somewhere safe.",
  savedCodes: "I saved the recovery codes",
  turnOnTwoFactor: "Turn on two-factor",
  pickColour: "Pick a colour",
  contrastAgainst: (colour) => `Contrast against ${colour}`,
  contrastAA: "AA",
  contrastAALarge: "AA large",
  contrastFails: "Fails",
};

/** Strings of the components in `agents.tsx`. */
export interface UIStrings {
  approvalsCount: (n: number, formatted?: string) => string;
  chatFilters: string;
  approvalsFilter: string;
}
export const AGENTS_STRINGS: Pick<
  UIStrings,
  | "chatWith"
  | "costToday"
  | "lastAction"
  | "searchChats"
  | "noChatsMatch"
  | "nothingFound"
  | "needsYou"
  | "suggestions"
  | "budgetUsedUp"
  | "raiseBudget"
  | "budgetText"
  | "spentThisMonth"
  | "stillRunning"
  | "nothing"
  | "searchMemory"
  | "nothingRemembered"
  | "forget"
  | "discardOverride"
  | "moveToCode"
  | "runNow"
  | "listening"
  | "speaking"
  | "unmute"
  | "mute"
  | "endConversation"
  | "backToChats"
  | "resizeDetails"
  | "removeFilter"
  | "unreadCount"
  | "voiceWith"
  | "interrupted"
  | "interrupt"
  | "connecting"
  | "approvalsCount"
  | "chatFilters"
  | "approvalsFilter"
> = {
  approvalsCount: (n, formatted) =>
    n === 1 ? "1 open approval" : `${formatted ?? n} open approvals`,
  chatFilters: "Show chats",
  approvalsFilter: "Approvals",
  chatWith: (name) => `Chat with ${name}`,
  costToday: "Cost today",
  lastAction: "Last action",
  searchChats: "Search chats",
  noChatsMatch: "No chats match",
  nothingFound: "Nothing found",
  needsYou: "Needs you",
  suggestions: "Suggestions",
  budgetUsedUp: "Budget used up · agents paused",
  raiseBudget: "Raise budget",
  budgetText: "Everything is kept. Agents continue where they stopped once the budget allows it.",
  spentThisMonth: "Spent this month",
  stillRunning: "Still running",
  nothing: "Nothing",
  searchMemory: "Search memory",
  nothingRemembered: "Nothing remembered here yet.",
  forget: "Forget",
  discardOverride: "Discard override",
  moveToCode: "Move to code",
  runNow: "Run now",
  listening: "Listening…",
  speaking: "Speaking…",
  unmute: "Unmute",
  mute: "Mute",
  endConversation: "End conversation",
  backToChats: "Back to chats",
  resizeDetails: "Resize the details",
  removeFilter: (token) => `Remove ${token}`,
  unreadCount: (n, formatted) => `${formatted ?? n} unread`,
  voiceWith: (name) => `Voice conversation with ${name}`,
  interrupted: "Go ahead, I'm listening",
  interrupt: "Interrupt",
  connecting: "Connecting…",
};

/** Strings of the components in `app-chrome.tsx`. */
export interface UIStrings {
  /** MobileTabBar: title of the sheet behind "More". */
  morePages: string;
}
export const APP_CHROME_STRINGS: Pick<UIStrings, "coreModule" | "more" | "morePages"> = {
  coreModule: "Core module, always on",
  more: "More",
  morePages: "More pages",
};

/** Strings of the components in `approvals.tsx`. */
export interface UIStrings {
  pickVariant: string;
}
export interface UIStrings {
  filterCount: (n: number, formatted?: string) => string;
}
export const APPROVALS_STRINGS: Pick<
  UIStrings,
  | "approveAsShown"
  | "approveWithChange"
  | "whatShouldChange"
  | "discard"
  | "differentInstruction"
  | "whatInstead"
  | "approvalNeeded"
  | "riskFamily"
  | "approvals"
  | "nothingWaiting"
  | "needsPasskey"
  | "confirmWithPasskey"
  | "sendingAnswer"
  | "passkeyFailed"
  | "answerFailed"
  | "showPayload"
  | "hidePayload"
  | "inboxOpen"
  | "inboxDone"
  | "inboxView"
  | "inboxFilters"
  | "filterProject"
  | "filterFamily"
  | "filterAgent"
  | "allProjects"
  | "allFamilies"
  | "allAgents"
  | "escalatesSoon"
  | "nothingDecided"
  | "noApprovalMatches"
  | "decidedAs"
  | "pickVariant"
  | "filterCount"
> = {
  filterCount: (n, formatted) => (n ? `Filter (${formatted ?? n})` : "Filter"),
  pickVariant: "Pick a variant",
  approveAsShown: "Yes, run it as shown",
  approveWithChange: "Yes, with a change",
  whatShouldChange: "What should change?",
  discard: "No, discard",
  differentInstruction: "Different instruction",
  whatInstead: "What should happen instead?",
  approvalNeeded: "Approval needed",
  riskFamily: {
    money: "Money",
    infra: "Infrastructure",
    comms: "Communication",
    marketing: "Marketing",
    apps: "Own apps",
    legal: "Legal",
  },
  approvals: "Approvals",
  nothingWaiting: "Nothing waiting for you",
  needsPasskey: "Needs your passkey",
  confirmWithPasskey: "Confirm with passkey",
  sendingAnswer: "Sending your answer",
  passkeyFailed: "The passkey was not confirmed. Nothing ran; try again.",
  answerFailed: "Your answer did not go through. Nothing ran; try again.",
  showPayload: "Show what runs",
  hidePayload: "Hide what runs",
  inboxOpen: "Open",
  inboxDone: "Done",
  inboxView: "Show",
  inboxFilters: "Filter approvals",
  filterProject: "Project",
  filterFamily: "Risk family",
  filterAgent: "Agent",
  allProjects: "All projects",
  allFamilies: "All families",
  allAgents: "All agents",
  escalatesSoon: (n, formatted) =>
    n === 1 ? "1 approval escalates soon" : `${formatted ?? n} approvals escalate soon`,
  nothingDecided: "Nothing decided yet",
  noApprovalMatches: "No approval matches these filters",
  decidedAs: (key, label) => `${key} · ${label}`,
};

/** Strings of the components in `building-blocks.tsx`. */
export const BUILDING_BLOCKS_STRINGS: Pick<UIStrings, "loading" | "resizePanel"> = {
  loading: "Loading",
  resizePanel: (label, n) => `Resize ${label ?? `panel ${n}`}`,
};

/** Strings of the components in `charts.tsx`. */
export const CHARTS_STRINGS: Pick<
  UIStrings,
  | "barChart"
  | "lineChart"
  | "trend"
  | "breakdown"
  | "stackedBarChart"
  | "areaChart"
  | "heatmap"
  | "less"
  | "gaugeValue"
  | "gauge"
> = {
  barChart: "Bar chart",
  lineChart: "Line chart",
  trend: "Trend",
  breakdown: "Breakdown",
  stackedBarChart: "Stacked bar chart",
  areaChart: "Area chart",
  heatmap: "Heatmap",
  less: "Less",
  gaugeValue: (label, value, max) => `${label}: ${value} of ${max}`,
  gauge: "Gauge",
};

/** Strings of the components in `chat.tsx`. */
export interface UIStrings {
  openMessageTrace: (name?: string) => string;
}
export const CHAT_STRINGS: Pick<
  UIStrings,
  | "copyCode"
  | "working"
  | "you"
  | "copyReply"
  | "regenerate"
  | "regenerateReply"
  | "goodReply"
  | "badReply"
  | "toolInput"
  | "toolError"
  | "toolResult"
  | "thoughtFor"
  | "commands"
  | "messagePlaceholder"
  | "message"
  | "attachFiles"
  | "composerHint"
  | "stop"
  | "agentStatus"
  | "step"
  | "timeline"
  | "stepRunning"
  | "context"
  | "table"
  | "taskDone"
  | "taskOpen"
  | "copyMessage"
  | "editMessage"
  | "dictated"
  | "inVoice"
  | "downloadFile"
  | "openImage"
  | "trace"
  | "openTrace"
  | "mentionSuggestions"
  | "agentsGroup"
  | "peopleGroup"
  | "dictate"
  | "stopDictating"
  | "dictating"
  | "dictateOrHold"
  | "recordVoice"
  | "recordingVoice"
  | "slideToCancel"
  | "releaseToCancel"
  | "cancelRecording"
  | "sendVoice"
  | "micUnavailable"
  | "takePhoto"
  | "uploading"
  | "uploadFailed"
  | "good"
  | "notGood"
  | "thanksNoted"
  | "whatShouldBeDifferent"
  | "openMessageTrace"
> = {
  openMessageTrace: (name) =>
    name ? `Open the trace of ${name}'s answer` : "Open the trace of this answer",
  copyCode: "Copy code",
  working: "Working",
  you: "You",
  copyReply: "Copy reply",
  regenerate: "Regenerate",
  regenerateReply: "Regenerate reply",
  goodReply: "Good reply",
  badReply: "Bad reply",
  toolInput: "Input",
  toolError: "Error",
  toolResult: "Result",
  thoughtFor: (d) => `Thought for ${d || "a few seconds"}`,
  commands: "Commands",
  messagePlaceholder: "Message…",
  message: "Message",
  attachFiles: "Attach files",
  composerHint: "Enter to send · Shift+Enter for a new line",
  stop: "Stop",
  agentStatus: {
    Running: "Running",
    Thinking: "Thinking",
    "Waiting for approval": "Waiting for approval",
    Idle: "Idle",
    Paused: "Paused",
    Error: "Error",
  },
  step: "Step",
  timeline: (total) => `Timeline · ${total}`,
  stepRunning: "running…",
  context: "Context",
  table: "Table",
  taskDone: "Done",
  taskOpen: "Not done",
  copyMessage: "Copy message",
  editMessage: "Edit message",
  dictated: "Dictated",
  inVoice: "In voice conversation",
  downloadFile: (name) => `Download ${name}`,
  openImage: (name) => `Open ${name}`,
  trace: "Trace",
  openTrace: (name) => `Open the trace of ${name}`,
  mentionSuggestions: "Mention someone",
  agentsGroup: "Agents",
  peopleGroup: "People",
  dictate: "Dictate",
  stopDictating: "Stop dictating",
  dictating: "Listening…",
  dictateOrHold: "Tap to dictate, hold for a voice message",
  recordVoice: "Hold to record a voice message",
  recordingVoice: (elapsed) => `Recording ${elapsed}`,
  slideToCancel: "Slide away to cancel",
  releaseToCancel: "Release to cancel",
  cancelRecording: "Cancel recording",
  sendVoice: "Send voice message",
  micUnavailable: "No microphone available",
  takePhoto: "Take a photo",
  uploading: (percent) => `Uploading ${percent}`,
  uploadFailed: "Upload failed",
  good: "Good",
  notGood: "Not good",
  thanksNoted: "Thanks, noted",
  whatShouldBeDifferent: "What should be different?",
};

/** Strings of the components in `commerce.tsx`. */
export const COMMERCE_STRINGS: Pick<
  UIStrings,
  | "ratingLabel"
  | "outOfStock"
  | "lowStock"
  | "inStock"
  | "inStockCount"
  | "soldOut"
  | "addToCart"
  | "variantSoldOut"
  | "oneLess"
  | "oneMore"
  | "orderSummary"
  | "freeShippingIn"
  | "invalidCode"
  | "discountCode"
  | "subtotal"
  | "discount"
  | "shipping"
  | "free"
  | "inclVat"
  | "checkoutSteps"
  | "checkoutProgress"
  | "orderStatus"
  | "mostPopular"
  | "letsTalk"
  | "perSeatMonth"
  | "currentPlan"
  | "choosePlan"
> = {
  ratingLabel: (value, count) => `${value} out of 5` + (count != null ? `, ${count} reviews` : ""),
  outOfStock: "Out of stock",
  lowStock: (left) => `Low stock · ${left} left`,
  inStock: "In stock",
  inStockCount: (n) => `In stock · ${n}`,
  soldOut: "Sold out",
  addToCart: (name) => `Add ${name} to cart`,
  variantSoldOut: (variant) => `${variant} (sold out)`,
  oneLess: "One less",
  oneMore: "One more",
  orderSummary: "Order summary",
  freeShippingIn: (amount) => createElement(Fragment, null, "Add ", amount, " for free shipping"),
  invalidCode: "That code isn’t valid",
  discountCode: "Discount code",
  subtotal: "Subtotal",
  discount: "Discount",
  shipping: "Shipping",
  free: "Free",
  inclVat: (rate) => `incl. ${rate} VAT`,
  checkoutSteps: ["Cart", "Details", "Shipping", "Payment"],
  checkoutProgress: "Checkout progress",
  orderStatus: {
    Placed: "Placed",
    Paid: "Paid",
    Packed: "Packed",
    Shipped: "Shipped",
    Delivered: "Delivered",
    Refunded: "Refunded",
    Cancelled: "Cancelled",
  },
  mostPopular: "Most popular",
  letsTalk: "Let’s talk",
  perSeatMonth: "per seat / month",
  currentPlan: "Current plan",
  choosePlan: (name) => `Choose ${name}`,
};

/** Strings of the components in `data-display.tsx`. */
export const DATA_DISPLAY_STRINGS: Pick<
  UIStrings,
  "open" | "downloadItem" | "columnOptions" | "addCard" | "progress"
> = {
  open: "Open",
  downloadItem: (name) => `Download ${name}`,
  columnOptions: "Column options",
  addCard: "Add card",
  progress: "Progress",
};

/** Strings of the components in `data-table.tsx`. */
export const DATA_TABLE_STRINGS: Pick<
  UIStrings,
  | "removeFilter"
  | "addFilter"
  | "clearAll"
  | "chooseColumns"
  | "selectAllRows"
  | "expand"
  | "nothingMatchesFilters"
  | "selectRow"
  | "collapseRow"
  | "expandRow"
  | "bulkActions"
  | "clear"
  | "rowsPerPage"
  | "rowRange"
> = {
  removeFilter: (filter) => `Remove filter ${filter}`,
  addFilter: "Filter",
  clearAll: "Clear all",
  chooseColumns: "Choose columns",
  selectAllRows: "Select all rows",
  expand: "Expand",
  nothingMatchesFilters: "Nothing matches these filters.",
  selectRow: "Select row",
  collapseRow: "Collapse row",
  expandRow: "Expand row",
  bulkActions: "Bulk actions",
  clear: "Clear",
  rowsPerPage: "Rows per page",
  rowRange: (from, to, total) => `${from}–${to} of ${total}`,
};

/** Strings of the components in `developer.tsx`. */
export interface UIStrings {
  secretStored: string;
  secretReplace: string;
  secretLabel: string;
  secretSaving: string;
  secretSaveFailed: string;
}
export const DEVELOPER_STRINGS: Pick<
  UIStrings,
  | "reveal"
  | "rotate"
  | "vatRate"
  | "gross"
  | "keyboardShortcuts"
  | "daysAgo"
  | "secretStored"
  | "secretReplace"
  | "secretLabel"
  | "secretSaving"
  | "secretSaveFailed"
  | "save"
  | "cancel"
> = {
  secretStored: "Stored",
  secretReplace: "Replace",
  secretLabel: "Secret",
  secretSaving: "Saving…",
  secretSaveFailed: "It could not be stored.",
  save: "Save",
  cancel: "Cancel",
  reveal: "Reveal",
  rotate: "Rotate",
  vatRate: "VAT rate",
  gross: (amount) => `Gross ${amount}`,
  keyboardShortcuts: "Keyboard shortcuts",
  daysAgo: (n) => `${n} days ago`,
};

/** Strings of the components in `feedback.tsx`. */
export const FEEDBACK_STRINGS: Pick<UIStrings, "typeToConfirm" | "confirm"> = {
  typeToConfirm: (text) => createElement(Fragment, null, "Type ", text, " to confirm"),
  confirm: "Confirm",
};

/** Strings of the components in `form.tsx`. */
export const FORM_STRINGS: Pick<
  UIStrings,
  | "fieldRequired"
  | "invalidEmail"
  | "minLength"
  | "maxLength"
  | "minValue"
  | "maxValue"
  | "invalidFormat"
> = {
  fieldRequired: "This field is required",
  invalidEmail: "Enter a valid email address",
  minLength: (n) => `Use at least ${n} characters`,
  maxLength: (n) => `Use at most ${n} characters`,
  minValue: (n) => `Use ${n} or more`,
  maxValue: (n) => `Use ${n} or less`,
  invalidFormat: "Use the expected format",
};

/** Strings of the components in `forms.tsx`. */
export const FORMS_STRINGS: Pick<
  UIStrings,
  | "noMatches"
  | "createOption"
  | "tagPlaceholder"
  | "previousMonth"
  | "nextMonth"
  | "thisYear"
  | "pickRange"
  | "pickDate"
  | "decrease"
  | "increase"
  | "verificationCode"
  | "digitN"
  | "dropToUpload"
  | "dropFiles"
  | "dropHint"
  | "uploaded"
  | "cancelUpload"
  | "showPassword"
  | "hidePassword"
> = {
  noMatches: "No matches",
  showPassword: "Show password",
  hidePassword: "Hide password",
  createOption: (text) => `Create “${text}”`,
  tagPlaceholder: "Type and press Enter",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  thisYear: "This year",
  pickRange: "Pick a range",
  pickDate: "Pick a date",
  decrease: "Decrease",
  increase: "Increase",
  verificationCode: "Verification code",
  digitN: (n) => `Digit ${n}`,
  dropToUpload: "Drop to upload",
  dropFiles: "Drop files here or browse",
  dropHint: "PDF, PNG or JPG up to 10 MB",
  uploaded: (size) => `${size} · uploaded`,
  cancelUpload: "Cancel upload",
};

/** Strings of the components in `mail.tsx`. */
export interface UIStrings {
  mailUnsubscribe: string;
  mailUnsubscribed: string;
  mailNewsletterFrom: (sender: string) => string;
  mailNewsletter: string;
  mailSelectMessage: (subject: string) => string;
  mailStar: (subject: string) => string;
  mailUnstar: (subject: string) => string;
  mailHasAttachments: string;
  mailMessageActions: string;
}
export interface UIStrings {
  mailMessageMenu: (what: string) => string;
  mailThreadMenu: string;
  mailAttachmentMenu: (name: string) => string;
}
export interface UIStrings {
  mailAddresses: string;
  mailNoAddress: string;
}
export const MAIL_STRINGS: Pick<
  UIStrings,
  | "mailAddresses"
  | "mailNoAddress"
  | "allInboxes"
  | "addressCount"
  | "findAddress"
  | "company"
  | "phone"
  | "website"
  | "mailUnsubscribe"
  | "mailUnsubscribed"
  | "mailNewsletterFrom"
  | "mailNewsletter"
  | "mailSelectMessage"
  | "mailStar"
  | "mailUnstar"
  | "mailHasAttachments"
  | "mailMessageActions"
  | "mailMessageMenu"
  | "mailThreadMenu"
  | "mailAttachmentMenu"
> = {
  mailAddresses: "Addresses",
  mailNoAddress: "No address matches",
  mailMessageMenu: (what) => `More actions for ${what}`,
  mailThreadMenu: "More actions for this conversation",
  mailAttachmentMenu: (name) => `Actions for ${name}`,
  allInboxes: "All inboxes",
  addressCount: (n) => `${n} addresses`,
  findAddress: "Find an address",
  company: "Company",
  phone: "Phone",
  website: "Website",
  mailUnsubscribe: "Unsubscribe",
  mailUnsubscribed: "Unsubscribed",
  mailNewsletterFrom: (sender) => `Newsletter from ${sender}`,
  mailNewsletter: "This is a newsletter",
  mailSelectMessage: (subject) => `Select ${subject}`,
  mailStar: (subject) => `Star ${subject}`,
  mailUnstar: (subject) => `Remove star from ${subject}`,
  mailHasAttachments: "Has attachments",
  mailMessageActions: "Selected messages",
};

/** Strings of the components in `media.tsx`. */
export const MEDIA_STRINGS: Pick<
  UIStrings,
  | "variants"
  | "previousImage"
  | "nextImage"
  | "fullScreen"
  | "images"
  | "imageN"
  | "before"
  | "after"
  | "compareBeforeAfter"
> = {
  variants: "Variants",
  previousImage: "Previous image",
  nextImage: "Next image",
  fullScreen: "Full screen",
  images: "Images",
  imageN: (n) => `Image ${n}`,
  before: "Before",
  after: "After",
  compareBeforeAfter: "Compare before and after",
};

/** Strings of the components in `navigation.tsx`. */
export const NAVIGATION_STRINGS: Pick<
  UIStrings,
  | "breadcrumb"
  | "pagination"
  | "previousPage"
  | "nextPage"
  | "sidebar"
  | "filters"
  | "expandSidebar"
  | "collapseSidebar"
  | "openNavigation"
  | "closeNavigation"
  | "moreActionsFor"
  | "showPages"
  | "hidePages"
  | "opensInNewTab"
  | "newActivity"
  | "account"
> = {
  breadcrumb: "Breadcrumb",
  pagination: "Pagination",
  previousPage: "Previous page",
  nextPage: "Next page",
  sidebar: "Sidebar",
  filters: "Filters",
  expandSidebar: "Expand sidebar",
  collapseSidebar: "Collapse sidebar",
  openNavigation: "Open navigation",
  closeNavigation: "Close navigation",
  moreActionsFor: (label) => `More actions for ${label}`,
  showPages: (label) => `Show ${label} pages`,
  hidePages: (label) => `Hide ${label} pages`,
  opensInNewTab: "(opens in a new tab)",
  newActivity: "New activity",
  account: "Account",
};

/** Strings of the components in `operations.tsx`. */
export const OPERATIONS_STRINGS: Pick<
  UIStrings,
  | "offline"
  | "connectionLost"
  | "retryNow"
  | "unknown"
  | "deployPipeline"
  | "colType"
  | "colContent"
  | "colProxy"
  | "proxied"
  | "dnsOnly"
  | "actions"
  | "expires"
  | "daysCount"
  | "domain"
  | "colDate"
  | "colRef"
  | "colDescription"
  | "suggestedBy"
  | "colCategory"
  | "colProject"
  | "vat"
  | "grossLabel"
  | "notAReceipt"
  | "bookIt"
> = {
  offline: "Offline. Changes are kept and sent when you’re back.",
  connectionLost: (s) => `Connection lost. Retrying in ${s != null ? s : "…"} s`,
  retryNow: "Retry now",
  unknown: "Unknown",
  deployPipeline: "Deploy pipeline",
  colType: "Type",
  colContent: "Content",
  colProxy: "Proxy",
  proxied: "Proxied",
  dnsOnly: "DNS only",
  actions: "Actions",
  expires: "Expires",
  daysCount: (n) => `${n} days`,
  domain: "Domain",
  colDate: "Date",
  colRef: "Ref.",
  colDescription: "Description",
  suggestedBy: (who) => `Suggested by ${who}`,
  colCategory: "Category",
  colProject: "Project",
  vat: "VAT",
  grossLabel: "Gross",
  notAReceipt: "Not a receipt",
  bookIt: "Book it",
};

/** Strings of the components in `previews.tsx`. */
export const PREVIEWS_STRINGS: Pick<
  UIStrings,
  | "noSubject"
  | "device"
  | "desktop"
  | "mobile"
  | "emailPreview"
  | "adTooLong"
  | "sponsored"
  | "yourHeadline"
  | "yourDescription"
> = {
  noSubject: "(No subject)",
  device: "Device",
  desktop: "Desktop",
  mobile: "Mobile",
  emailPreview: "Email preview",
  adTooLong: (field, n, length, limit) =>
    `${field === "headlines" ? "Headline" : field === "descriptions" ? "Description" : "Path"} ${n} is ${length} characters, the limit is ${limit}`,
  sponsored: "Sponsored",
  yourHeadline: "Your headline",
  yourDescription: "Your description",
};

/** Strings of the components in `primitives.tsx`. */
export const PRIMITIVES_STRINGS: Pick<
  UIStrings,
  "slide" | "slideOf" | "previousSlide" | "goToSlide" | "nextSlide"
> = {
  slide: "slide",
  slideOf: (n, total) => `${n} of ${total}`,
  previousSlide: "Previous slide",
  goToSlide: (n) => `Go to slide ${n}`,
  nextSlide: "Next slide",
};

/** Strings of the components in `real-estate.tsx`. */
export const REAL_ESTATE_STRINGS: Pick<
  UIStrings,
  | "rooms"
  | "priceOnRequest"
  | "perMonth"
  | "isNew"
  | "select"
  | "removeFromSaved"
  | "save"
  | "privateSeller"
  | "phoneAvailable"
  | "deselectAll"
  | "selectAll"
  | "foundCount"
  | "workingEllipsis"
  | "sort"
  | "view"
  | "viewGrid"
  | "viewList"
  | "checkedAt"
  | "showResults"
  | "highConfidence"
  | "mediumConfidence"
  | "lowConfidence"
  | "estimatedValue"
  | "range"
  | "askingPrice"
  | "energyClass"
> = {
  rooms: (rooms) => `${rooms} rooms`,
  priceOnRequest: "Price on request",
  perMonth: "/ month",
  isNew: "New",
  select: "Select",
  removeFromSaved: "Remove from saved",
  save: "Save",
  privateSeller: "Private seller",
  phoneAvailable: "Phone number available",
  deselectAll: "Deselect all",
  selectAll: "Select all",
  foundCount: (_, formatted) => `${formatted} found`,
  workingEllipsis: "Working…",
  sort: "Sort",
  view: "View",
  viewGrid: "Grid",
  viewList: "List",
  checkedAt: (when) => `Checked ${when}`,
  showResults: "Show results",
  highConfidence: "High confidence",
  mediumConfidence: "Medium confidence",
  lowConfidence: "Low confidence",
  estimatedValue: "Estimated value",
  range: (low, high) => `Range ${low} to ${high}`,
  askingPrice: "Asking price",
  energyClass: (value) => `Energy class ${value}`,
};

/** Strings of the components in `rich-text-editor.tsx`. */
export const RICH_TEXT_EDITOR_STRINGS: Pick<
  UIStrings,
  | "bold"
  | "italic"
  | "underline"
  | "heading"
  | "quote"
  | "bulletedList"
  | "numberedList"
  | "link"
  | "redo"
  | "formatting"
  | "linkAddress"
  | "removeLink"
  | "insertField"
> = {
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  heading: "Heading",
  quote: "Quote",
  bulletedList: "Bulleted list",
  numberedList: "Numbered list",
  link: "Link",
  redo: "Redo",
  formatting: "Formatting",
  linkAddress: "Link address",
  removeLink: "Remove link",
  insertField: "Insert field",
};

/** Strings of the components in `select-menu.tsx`. */
export const SELECT_MENU_STRINGS: Pick<UIStrings, "options"> = {
  options: "Options",
};

/** Strings of the components in `shell.tsx`. */
export const SHELL_STRINGS: Pick<
  UIStrings,
  | "tools"
  | "quickActions"
  | "expandRail"
  | "collapseRail"
  | "expandPanel"
  | "collapsePanel"
  | "closeSearch"
  | "skipToContent"
  | "more"
  | "morePages"
> = {
  skipToContent: "Skip to content",
  more: "More",
  morePages: "More pages",
  tools: "Tools",
  quickActions: "Quick actions",
  expandRail: "Show names",
  collapseRail: "Icons only",
  expandPanel: "Expand panel",
  collapsePanel: "Collapse panel",
  closeSearch: "Close search",
};

export interface UIStrings {
  /** AppShell: the link that jumps past the navigation. */
  skipToContent: string;
}

/** Strings of the components in `appearance.tsx`. */
export interface UIStrings {
  appearanceColor: string;
  appearanceDefault: string;
  appearanceCustom: string;
  /** Names of the brand colour presets (`THEME_PRESETS`). */
  brandColors: {
    blue: string;
    violet: string;
    emerald: string;
    orange: string;
    rose: string;
    teal: string;
  };
}
export const APPEARANCE_STRINGS: Pick<
  UIStrings,
  | "appearance"
  | "appearanceHint"
  | "appearanceStyle"
  | "appearanceTheme"
  | "appearanceDensity"
  | "appearanceMotion"
  | "appearanceGlass"
  | "appearanceAuto"
  | "appearanceLight"
  | "appearanceDark"
  | "appearanceRoomy"
  | "appearanceCompact"
  | "appearanceNormal"
  | "appearanceLively"
  | "appearanceOff"
  | "appearanceColor"
  | "appearanceDefault"
  | "appearanceCustom"
  | "brandColors"
> = {
  appearanceColor: "Colour",
  appearanceDefault: "Default",
  appearanceCustom: "Custom colour",
  brandColors: {
    blue: "Blue",
    violet: "Violet",
    emerald: "Emerald",
    orange: "Orange",
    rose: "Rose",
    teal: "Teal",
  },
  appearance: "Appearance",
  appearanceHint: "Saved on this device",
  appearanceStyle: "Style",
  appearanceTheme: "Theme",
  appearanceDensity: "Density",
  appearanceMotion: "Motion",
  appearanceGlass: "Glass surfaces",
  appearanceAuto: "Auto",
  appearanceLight: "Light",
  appearanceDark: "Dark",
  appearanceRoomy: "Roomy",
  appearanceCompact: "Compact",
  appearanceNormal: "Normal",
  appearanceLively: "Lively",
  appearanceOff: "Off",
};

/** Strings of the components in `common.tsx`. */
export interface UIStrings {
  today: string;
  yesterday: string;
}
export const COMMON_STRINGS: Pick<UIStrings, "bulkActions" | "clear" | "today" | "yesterday"> = {
  bulkActions: "Bulk actions",
  clear: "Clear",
  today: "Today",
  yesterday: "Yesterday",
};

/** Strings of the components in `coordination.tsx`. */
export interface UIStrings {
  agentNetwork: string;
  agentNetworkStatus: Record<string, string>;
  approvalsWaiting: (n: number) => string;
  openAgent: string;
  zoomIn: string;
  zoomOut: string;
  fitToView: string;
  handoffAnnounce: (from: string, to: string, what?: string) => string;
  coordination: string;
  noActivity: string;
  to: string;
}
export interface UIStrings {
  showAgents: (n: number, lead: string) => string;
  hideAgents: (lead: string) => string;
  hiddenAgents: (n: number) => string;
}
export const COORDINATION_STRINGS: Pick<
  UIStrings,
  | "agentNetwork"
  | "agentNetworkStatus"
  | "approvalsWaiting"
  | "openAgent"
  | "zoomIn"
  | "zoomOut"
  | "fitToView"
  | "handoffAnnounce"
  | "coordination"
  | "noActivity"
  | "to"
  | "close"
  | "showAgents"
  | "hideAgents"
  | "hiddenAgents"
> = {
  showAgents: (n, lead) => (n === 1 ? `Show 1 agent of ${lead}` : `Show ${n} agents of ${lead}`),
  hideAgents: (lead) => `Hide the agents of ${lead}`,
  hiddenAgents: (n) => (n === 1 ? "1 agent hidden" : `${n} agents hidden`),
  agentNetwork: "Agent network",
  agentNetworkStatus: {
    idle: "Idle",
    running: "Working",
    signal: "Waiting for approval",
    warn: "Needs attention",
    danger: "Error",
    ok: "Done",
  },
  approvalsWaiting: (n) => (n === 1 ? "1 approval waiting" : `${n} approvals waiting`),
  openAgent: "Open",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  fitToView: "Fit to view",
  handoffAnnounce: (from, to, what) => `${from} handed ${what ? `"${what}"` : "work"} to ${to}.`,
  coordination: "Coordination",
  noActivity: "Nothing happening right now",
  to: "to",
  close: "Close",
};

/** Strings of the components in `frame.tsx`. */
export interface UIStrings {
  /** NotificationCenter: the bell's name with the unread count. */
  notificationsUnread: (n: number, formatted?: string) => string;
  /** Stepper: read after a step's name. */
  stepDone: string;
  stepError: string;
  /** Stepper: accessible name of the steps (default). */
  steps: string;
}
export const FRAME_STRINGS: Pick<
  UIStrings,
  | "notifications"
  | "notificationsUnread"
  | "markAllRead"
  | "allCaughtUp"
  | "stepOf"
  | "stepDone"
  | "stepError"
  | "steps"
> = {
  notifications: "Notifications",
  notificationsUnread: (n, formatted) => `Notifications, ${formatted ?? n} unread`,
  markAllRead: "Mark all read",
  allCaughtUp: "You are all caught up",
  stepOf: (n, total) => `Step ${n} of ${total}`,
  stepDone: "done",
  stepError: "needs attention",
  steps: "Steps",
};

/** Strings of the components in `approvals.tsx` (0.15). */
export interface UIStrings {
  needsPasskey: string;
  confirmWithPasskey: string;
  sendingAnswer: string;
  passkeyFailed: string;
  answerFailed: string;
  showPayload: string;
  hidePayload: string;
  inboxOpen: string;
  inboxDone: string;
  inboxView: string;
  inboxFilters: string;
  filterProject: string;
  filterFamily: string;
  filterAgent: string;
  allProjects: string;
  allFamilies: string;
  allAgents: string;
  escalatesSoon: (n: number, formatted?: string) => string;
  nothingDecided: string;
  noApprovalMatches: string;
  decidedAs: (key: string, label: string) => string;
}

/** Strings of the components in `approval-previews.tsx`. */
export interface UIStrings {
  previewField: string;
  previewBefore: string;
  previewAfter: string;
  previewChanged: string;
  previewEmpty: string;
  lineChanges: string;
  unchangedLines: (n: number, formatted?: string) => string;
  commandLabel: string;
  commandWords: string;
  serverLabel: string;
  riskLabel: string;
  commandRisk: { read: string; change: string; critical: string };
  stateBefore: string;
  timeoutLabel: string;
  seconds: (n: number, formatted?: string) => string;
  runsOnceAfterA: string;
  channelLabel: string;
  recipientLabel: string;
  senderLabel: string;
  replyWindow: string;
  windowOpenUntil: (until: string) => string;
  windowClosesAt: (until: string) => string;
  windowClosedSince: (since?: string) => string;
  lastMessages: string;
  messageFromCustomer: string;
  messageFromUs: string;
  textThatGoesOut: string;
  templateLabel: string;
  templateCategory: string;
  sentOnceAfterA: string;
  contactsLabel: string;
  moreContacts: (n: number, formatted?: string) => string;
  sourceLabel: string;
  firstSentence: string;
  scriptLabel: string;
  callingHours: string;
  budgetLabel: string;
  minutesShort: (n: number, formatted?: string) => string;
  booksInto: string;
  documentLabel: string;
  rangeLabel: string;
  cellLabel: string;
  openDocument: string;
  eventWhen: string;
  allDayLabel: string;
  placeLabel: string;
  calendarLabel: string;
  guestsLabel: string;
  guestStatus: { accepted: string; declined: string; tentative: string; open: string };
  conflictsLabel: string;
  amountLabel: string;
  referenceLabel: string;
  accountLabel: string;
  bookingsLabel: string;
  totalLabel: string;
  refundOf: string;
  needsFreshPasskey: string;
}
export interface UIStrings {
  taxLabel: string;
  bookingDate: string;
  bookingText: string;
}
export const APPROVAL_PREVIEWS_STRINGS: Pick<
  UIStrings,
  | "previewField"
  | "previewBefore"
  | "previewAfter"
  | "previewChanged"
  | "previewEmpty"
  | "lineChanges"
  | "unchangedLines"
  | "commandLabel"
  | "commandWords"
  | "serverLabel"
  | "riskLabel"
  | "commandRisk"
  | "stateBefore"
  | "timeoutLabel"
  | "seconds"
  | "runsOnceAfterA"
  | "channelLabel"
  | "recipientLabel"
  | "senderLabel"
  | "replyWindow"
  | "windowOpenUntil"
  | "windowClosesAt"
  | "windowClosedSince"
  | "lastMessages"
  | "messageFromCustomer"
  | "messageFromUs"
  | "textThatGoesOut"
  | "templateLabel"
  | "templateCategory"
  | "sentOnceAfterA"
  | "contactsLabel"
  | "moreContacts"
  | "sourceLabel"
  | "firstSentence"
  | "scriptLabel"
  | "callingHours"
  | "budgetLabel"
  | "minutesShort"
  | "booksInto"
  | "documentLabel"
  | "rangeLabel"
  | "cellLabel"
  | "openDocument"
  | "eventWhen"
  | "allDayLabel"
  | "placeLabel"
  | "calendarLabel"
  | "guestsLabel"
  | "guestStatus"
  | "conflictsLabel"
  | "amountLabel"
  | "referenceLabel"
  | "accountLabel"
  | "bookingsLabel"
  | "totalLabel"
  | "refundOf"
  | "needsFreshPasskey"
  | "taxLabel"
  | "grossLabel"
  | "bookingDate"
  | "bookingText"
  | "net"
> = {
  taxLabel: "Tax",
  grossLabel: "Gross",
  bookingDate: "Date",
  bookingText: "Booking",
  net: "Net",
  previewField: "Field",
  previewBefore: "Before",
  previewAfter: "After",
  previewChanged: "Changed",
  previewEmpty: "Empty",
  lineChanges: "Line changes",
  unchangedLines: (n, formatted) =>
    n === 1 ? "1 unchanged line" : `${formatted ?? n} unchanged lines`,
  commandLabel: "Command",
  commandWords: "Word by word",
  serverLabel: "Server",
  riskLabel: "Risk",
  commandRisk: { read: "Read only", change: "Changes", critical: "Critical" },
  stateBefore: "State before",
  timeoutLabel: "Timeout",
  seconds: (_n, formatted) => `${formatted} s`,
  runsOnceAfterA: "Runs once after A, never again on its own.",
  channelLabel: "Channel",
  recipientLabel: "Recipient",
  senderLabel: "From",
  replyWindow: "Reply window",
  windowOpenUntil: (until) => `Open until ${until}`,
  windowClosesAt: (until) => `Closes at ${until}`,
  windowClosedSince: (since) => (since ? `Closed since ${since}` : "Closed"),
  lastMessages: "Last messages",
  messageFromCustomer: "Customer",
  messageFromUs: "You",
  textThatGoesOut: "Text that goes out",
  templateLabel: "Template",
  templateCategory: "Category",
  sentOnceAfterA: "Goes out once after A, exactly as shown.",
  contactsLabel: "Contacts",
  moreContacts: (n, formatted) => `and ${formatted ?? n} more`,
  sourceLabel: "Source",
  firstSentence: "First sentence",
  scriptLabel: "Script",
  callingHours: "Calling hours",
  budgetLabel: "Budget",
  minutesShort: (_n, formatted) => `${formatted} min`,
  booksInto: "Books into",
  documentLabel: "Document",
  rangeLabel: "Range",
  cellLabel: "Cell",
  openDocument: "Open document",
  eventWhen: "When",
  allDayLabel: "All day",
  placeLabel: "Place",
  calendarLabel: "Calendar",
  guestsLabel: "Guests",
  guestStatus: {
    accepted: "Accepted",
    declined: "Declined",
    tentative: "Maybe",
    open: "No answer",
  },
  conflictsLabel: "Conflicts",
  amountLabel: "Amount",
  referenceLabel: "Reference",
  accountLabel: "Account",
  bookingsLabel: "Bookings",
  totalLabel: "Total",
  refundOf: "Refund of",
  needsFreshPasskey: "Needs a fresh passkey",
};

/** Strings of the components in `infra.tsx`. */
export interface UIStrings {
  allowedCommands: string;
  blockedCommands: string;
  noAllowedCommands: string;
  parametersLabel: string;
  needsApproval: string;
  runsWithoutApproval: string;
  expiresLabel: string;
  notOnFile: string;
  sslLabel: string;
  mailLabel: string;
  registrarLabel: string;
  dnsLabel: string;
  renewsAutomatically: string;
  daysLeft: (n: number, formatted?: string) => string;
  expired: string;
}
export const INFRA_STRINGS: Pick<
  UIStrings,
  | "allowedCommands"
  | "blockedCommands"
  | "noAllowedCommands"
  | "parametersLabel"
  | "needsApproval"
  | "runsWithoutApproval"
  | "commandRisk"
  | "riskLabel"
  | "expiresLabel"
  | "notOnFile"
  | "sslLabel"
  | "mailLabel"
  | "registrarLabel"
  | "dnsLabel"
  | "renewsAutomatically"
  | "daysLeft"
  | "expired"
> = {
  allowedCommands: "Allowed commands",
  blockedCommands: "Always blocked",
  noAllowedCommands: "No commands allowed on this server",
  parametersLabel: "Parameters",
  needsApproval: "Needs approval",
  runsWithoutApproval: "Runs without approval",
  commandRisk: { read: "Read only", change: "Changes", critical: "Critical" },
  riskLabel: "Risk",
  expiresLabel: "Expires",
  notOnFile: "Not on file",
  sslLabel: "SSL",
  mailLabel: "Mail",
  registrarLabel: "Registrar",
  dnsLabel: "DNS",
  renewsAutomatically: "Renews automatically",
  daysLeft: (n, formatted) => (n === 1 ? "1 day left" : `${formatted ?? n} days left`),
  expired: "Expired",
};

/** Strings added to the chat components (chat.tsx, agents.tsx, chat-thread.tsx). */
export interface UIStrings {
  table: string;
  taskDone: string;
  taskOpen: string;
  copyMessage: string;
  editMessage: string;
  dictated: string;
  inVoice: string;
  downloadFile: (name: string) => string;
  openImage: (name: string) => string;
  trace: string;
  openTrace: (name: string) => string;
  mentionSuggestions: string;
  agentsGroup: string;
  peopleGroup: string;
  dictate: string;
  stopDictating: string;
  dictating: string;
  dictateOrHold: string;
  recordVoice: string;
  recordingVoice: (elapsed: string) => string;
  slideToCancel: string;
  releaseToCancel: string;
  cancelRecording: string;
  sendVoice: string;
  micUnavailable: string;
  takePhoto: string;
  uploading: (percent: string) => string;
  uploadFailed: string;
  backToChats: string;
  resizeDetails: string;
  removeFilter: (token: string) => string;
  unreadCount: (n: number, formatted?: string) => string;
  voiceWith: (name: string) => string;
  interrupted: string;
  interrupt: string;
  connecting: string;
  editHint: string;
  previousVersion: string;
  nextVersion: string;
  versionOf: (index: string, count: string) => string;
  versionLabel: (index: string, count: string) => string;
  handedOverTo: string;
  play: string;
  voiceMessage: string;
  showTranscript: string;
  hideTranscript: string;
  voiceConversation: string;
  voiceTurns: (n: number, formatted?: string) => string;
  typingOne: (name: string) => string;
  typingTwo: (a: string, b: string) => string;
  typingMany: (n: number, formatted?: string) => string;
  readingAlong: string;
  stepIn: string;
  jumpToLatest: string;
  conversation: string;
}
/** Strings of the components in `chat-thread.tsx`. */
export const CHAT_THREAD_STRINGS: Pick<
  UIStrings,
  | "editHint"
  | "previousVersion"
  | "nextVersion"
  | "versionOf"
  | "versionLabel"
  | "handedOverTo"
  | "play"
  | "pause"
  | "voiceMessage"
  | "showTranscript"
  | "hideTranscript"
  | "voiceConversation"
  | "voiceTurns"
  | "typingOne"
  | "typingTwo"
  | "typingMany"
  | "readingAlong"
  | "stepIn"
  | "jumpToLatest"
  | "conversation"
  | "you"
> = {
  editHint: "The conversation runs again from here",
  previousVersion: "Previous version",
  nextVersion: "Next version",
  versionOf: (index, count) => `${index}/${count}`,
  versionLabel: (index, count) => `Version ${index} of ${count}`,
  handedOverTo: "handed over to",
  play: "Play",
  pause: "Pause",
  voiceMessage: "Voice message",
  showTranscript: "Show transcript",
  hideTranscript: "Hide transcript",
  voiceConversation: "Voice conversation",
  voiceTurns: (n, formatted) => `${formatted ?? n} ${n === 1 ? "turn" : "turns"}`,
  typingOne: (name) => `${name} is typing…`,
  typingTwo: (a, b) => `${a} and ${b} are typing…`,
  typingMany: (n, formatted) => `${formatted ?? n} people are typing…`,
  readingAlong: "You are reading along",
  stepIn: "Step in",
  jumpToLatest: "Jump to the latest message",
  conversation: "Conversation",
  you: "You",
};

/** Strings of the components in `calendar.tsx`. */
export interface UIStrings {
  calToday: string;
  calPrevious: string;
  calNext: string;
  calViews: string;
  calDay: string;
  calWeek: string;
  calMonth: string;
  calAgenda: string;
  calAllDay: string;
  calCalendars: string;
  calReadOnly: string;
  calNewEventAt: (when: string) => string;
  calMore: (n: number) => string;
  calNothingPlanned: string;
  calGuestSummary: (guests: number, accepted: number) => string;
  calGuestCount: (n: number) => string;
  calOrganizer: string;
  calAccepted: string;
  calDeclined: string;
  calTentative: string;
  calAwaiting: string;
  calGoing: string;
  calYes: string;
  calMaybe: string;
  calNo: string;
  calCancelled: string;
  calInvitation: (title: string) => string;
  calInvitationLabel: string;
  calAccept: string;
  calDecline: string;
  calAddToCalendar: string;
  calInYourCalendar: string;
  calRemoveFromCalendar: string;
  calUpdated: string;
  calUpdatedNote: string;
  calCancelledNote: string;
  calAlsoThen: string;
  calFreeThen: string;
  calYouReplied: (answer: string) => string;
}
export interface UIStrings {
  calPickCalendar: string;
}
export const CALENDAR_STRINGS: Pick<
  UIStrings,
  | "close"
  | "calToday"
  | "calPrevious"
  | "calNext"
  | "calViews"
  | "calDay"
  | "calWeek"
  | "calMonth"
  | "calAgenda"
  | "calAllDay"
  | "calCalendars"
  | "calReadOnly"
  | "calNewEventAt"
  | "calMore"
  | "calNothingPlanned"
  | "calGuestSummary"
  | "calGuestCount"
  | "calOrganizer"
  | "calAccepted"
  | "calDeclined"
  | "calTentative"
  | "calAwaiting"
  | "calGoing"
  | "calYes"
  | "calMaybe"
  | "calNo"
  | "calCancelled"
  | "calInvitation"
  | "calInvitationLabel"
  | "calAccept"
  | "calDecline"
  | "calAddToCalendar"
  | "calInYourCalendar"
  | "calRemoveFromCalendar"
  | "calUpdated"
  | "calUpdatedNote"
  | "calCancelledNote"
  | "calAlsoThen"
  | "calFreeThen"
  | "calYouReplied"
  | "calPickCalendar"
> = {
  calPickCalendar: "Calendar to add it to",
  close: "Close",
  calToday: "Today",
  calPrevious: "Previous",
  calNext: "Next",
  calViews: "View",
  calDay: "Day",
  calWeek: "Week",
  calMonth: "Month",
  calAgenda: "Agenda",
  calAllDay: "All day",
  calCalendars: "Calendars",
  calReadOnly: "Read only",
  calNewEventAt: (when) => `New event, ${when}`,
  calMore: (n) => `+${n} more`,
  calNothingPlanned: "Nothing planned",
  calGuestSummary: (guests, accepted) =>
    `${guests} ${guests === 1 ? "guest" : "guests"} · ${accepted} accepted`,
  calGuestCount: (n) => `${n} ${n === 1 ? "guest" : "guests"}`,
  calOrganizer: "Organizer",
  calAccepted: "Accepted",
  calDeclined: "Declined",
  calTentative: "Maybe",
  calAwaiting: "Awaiting reply",
  calGoing: "Going?",
  calYes: "Yes",
  calMaybe: "Maybe",
  calNo: "No",
  calCancelled: "Cancelled",
  calInvitation: (title) => `Invitation: ${title}`,
  calInvitationLabel: "Invitation",
  calAccept: "Accept",
  calDecline: "Decline",
  calAddToCalendar: "Add to calendar",
  calInYourCalendar: "In your calendar",
  calRemoveFromCalendar: "Remove from calendar",
  calUpdated: "Updated",
  calUpdatedNote: "The organizer changed this event.",
  calCancelledNote: "The organizer cancelled this event.",
  calAlsoThen: "Also in your calendar then",
  calFreeThen: "Nothing else in your calendar then",
  calYouReplied: (answer) => `Your reply: ${answer}`,
};

/** Strings of the components in `webmail.tsx`. */
export interface UIStrings {
  mailAccount: string;
  mailActArchive: string;
  mailActDelete: string;
  mailActForward: string;
  mailActHandoff: string;
  mailActMarkRead: string;
  mailActMove: string;
  mailActStar: string;
  mailActTarget: string;
  mailActType: string;
  mailAddAction: string;
  mailAddCondition: string;
  mailAddRoute: string;
  mailAddress: string;
  mailAgent: string;
  mailAlias: string;
  mailAllAccounts: string;
  mailAllDomains: string;
  mailAnyAgent: string;
  mailAttach: string;
  mailAttachments: string;
  mailAutoReply: string;
  mailAutoReplyHint: string;
  mailAutoReplyMessage: string;
  mailAutoReplyOff: string;
  mailAutoReplyOn: string;
  mailAutoReplySubject: string;
  mailAutoReplyUntil: (date: string) => string;
  mailBcc: string;
  mailBody: string;
  mailCc: string;
  mailChooseAgent: string;
  mailChooseFolder: string;
  mailClearFilters: (n: number) => string;
  mailCollapse: (folder: string) => string;
  mailCondField: string;
  mailCondOp: string;
  mailCondValue: string;
  mailContactsOnly: string;
  mailDate: string;
  mailDelete: string;
  mailDeleteFolder: string;
  mailDeleteRoute: (address: string) => string;
  mailDeleteRouteText: string;
  mailDeleteRule: (rule: string) => string;
  mailDeleteText: string;
  mailDeleteTitle: (folder: string) => string;
  mailDeliverTo: string;
  mailDiscard: string;
  mailDomain: string;
  mailEmptyFolder: string;
  mailEmptyText: string;
  mailEmptyTitle: (folder: string) => string;
  mailExpand: (folder: string) => string;
  mailFieldBody: string;
  mailFieldFrom: string;
  mailFieldSubject: string;
  mailFieldTo: string;
  mailFilters: string;
  mailFolderActions: (folder: string) => string;
  mailFolders: string;
  mailForward: string;
  mailForwardTo: string;
  mailFrom: string;
  mailFromDate: string;
  mailFromDevice: string;
  mailIf: string;
  mailImagesBlocked: (n: number) => string;
  mailInactive: string;
  mailInvalidRecipients: (n: number) => string;
  mailLoadImages: string;
  mailMatch: string;
  mailMatchAll: string;
  mailMatchAny: string;
  mailMessage: string;
  mailNewFolder: string;
  mailNewMessage: string;
  mailNewRule: string;
  mailNewSubfolder: string;
  mailNoRoutes: string;
  mailNoRules: string;
  mailNotAnAddress: string;
  mailOpContains: string;
  mailOpEndsWith: string;
  mailOpIs: string;
  mailOpNotContains: string;
  mailOpStartsWith: string;
  mailRemoveAction: string;
  mailRemoveCondition: string;
  mailRename: string;
  mailResultCount: (n: number) => string;
  mailRouteKind: string;
  mailRoutes: string;
  mailRuleN: (n: number) => string;
  mailRuleName: string;
  mailRuleOn: (rule: string) => string;
  mailSave: string;
  mailSaveFailed: string;
  mailSaveRules: string;
  mailSaved: string;
  mailSavedAt: (time: string) => string;
  mailSaving: string;
  mailSchedule: string;
  mailSendLater: string;
  mailSending: string;
  mailSent: string;
  mailSignature: string;
  mailStarred: string;
  mailSubject: string;
  mailThen: string;
  mailTime: string;
  mailTo: string;
  mailUnread: string;
  mailUnreadCount: (n: number) => string;
  mailUntilDate: string;
  mailUploading: (file: string) => string;
  mailWithAttachments: string;
}
export interface UIStrings {
  mailComposerMenu: string;
}
export interface UIStrings {
  mailTomorrowMorning: string;
  mailTomorrowAfternoon: string;
  mailMondayMorning: string;
  mailQuickChoices: string;
  mailCloseDraft: string;
  mailShowQuote: string;
  mailHideQuote: string;
  mailFolderParent: string;
  mailTopLevel: string;
  mailFolderFailed: string;
  mailRemoveFilter: (label: string) => string;
  mailRuleUp: (name: string) => string;
  mailRuleDown: (name: string) => string;
  mailRuleStop: string;
  mailBackToList: string;
  mailShowFolders: string;
  mailNoneOpen: string;
}
export const WEBMAIL_STRINGS: Pick<
  UIStrings,
  | "mailTomorrowMorning"
  | "mailTomorrowAfternoon"
  | "mailMondayMorning"
  | "mailQuickChoices"
  | "mailCloseDraft"
  | "mailShowQuote"
  | "mailHideQuote"
  | "mailFolderParent"
  | "mailTopLevel"
  | "mailFolderFailed"
  | "mailRemoveFilter"
  | "mailRuleUp"
  | "mailRuleDown"
  | "mailRuleStop"
  | "mailBackToList"
  | "mailShowFolders"
  | "mailNoneOpen"
  | "cancel"
  | "send"
  | "removeItem"
  | "mailAccount"
  | "mailActArchive"
  | "mailActDelete"
  | "mailActForward"
  | "mailActHandoff"
  | "mailActMarkRead"
  | "mailActMove"
  | "mailActStar"
  | "mailActTarget"
  | "mailActType"
  | "mailAddAction"
  | "mailAddCondition"
  | "mailAddRoute"
  | "mailAddress"
  | "mailAgent"
  | "mailAlias"
  | "mailAllAccounts"
  | "mailAllDomains"
  | "mailAnyAgent"
  | "mailAttach"
  | "mailAttachments"
  | "mailAutoReply"
  | "mailAutoReplyHint"
  | "mailAutoReplyMessage"
  | "mailAutoReplyOff"
  | "mailAutoReplyOn"
  | "mailAutoReplySubject"
  | "mailAutoReplyUntil"
  | "mailBcc"
  | "mailBody"
  | "mailCc"
  | "mailChooseAgent"
  | "mailChooseFolder"
  | "mailClearFilters"
  | "mailCollapse"
  | "mailCondField"
  | "mailCondOp"
  | "mailCondValue"
  | "mailContactsOnly"
  | "mailDate"
  | "mailDelete"
  | "mailDeleteFolder"
  | "mailDeleteRoute"
  | "mailDeleteRouteText"
  | "mailDeleteRule"
  | "mailDeleteText"
  | "mailDeleteTitle"
  | "mailDeliverTo"
  | "mailDiscard"
  | "mailDomain"
  | "mailEmptyFolder"
  | "mailEmptyText"
  | "mailEmptyTitle"
  | "mailExpand"
  | "mailFieldBody"
  | "mailFieldFrom"
  | "mailFieldSubject"
  | "mailFieldTo"
  | "mailFilters"
  | "mailFolderActions"
  | "mailFolders"
  | "mailForward"
  | "mailForwardTo"
  | "mailFrom"
  | "mailFromDate"
  | "mailFromDevice"
  | "mailIf"
  | "mailImagesBlocked"
  | "mailInactive"
  | "mailInvalidRecipients"
  | "mailLoadImages"
  | "mailMatch"
  | "mailMatchAll"
  | "mailMatchAny"
  | "mailMessage"
  | "mailNewFolder"
  | "mailNewMessage"
  | "mailNewRule"
  | "mailNewSubfolder"
  | "mailNoRoutes"
  | "mailNoRules"
  | "mailNotAnAddress"
  | "mailOpContains"
  | "mailOpEndsWith"
  | "mailOpIs"
  | "mailOpNotContains"
  | "mailOpStartsWith"
  | "mailRemoveAction"
  | "mailRemoveCondition"
  | "mailRename"
  | "mailResultCount"
  | "mailRouteKind"
  | "mailRoutes"
  | "mailRuleN"
  | "mailRuleName"
  | "mailRuleOn"
  | "mailSave"
  | "mailSaveFailed"
  | "mailSaveRules"
  | "mailSaved"
  | "mailSavedAt"
  | "mailSaving"
  | "mailSchedule"
  | "mailSendLater"
  | "mailSending"
  | "mailSent"
  | "mailSignature"
  | "mailStarred"
  | "mailSubject"
  | "mailThen"
  | "mailTime"
  | "mailTo"
  | "mailUnread"
  | "mailUnreadCount"
  | "mailUntilDate"
  | "mailUploading"
  | "mailWithAttachments"
  | "mailComposerMenu"
> = {
  mailTomorrowMorning: "Tomorrow morning",
  mailTomorrowAfternoon: "Tomorrow afternoon",
  mailMondayMorning: "Monday morning",
  mailQuickChoices: "Quick choices",
  mailCloseDraft: "Close and keep the draft",
  mailShowQuote: "Show quoted text",
  mailHideQuote: "Hide quoted text",
  mailFolderParent: "Inside",
  mailTopLevel: "Top level",
  mailFolderFailed: "The folder could not be saved.",
  mailRemoveFilter: (label) => `Remove filter ${label}`,
  mailRuleUp: (name) => `Move ${name} up`,
  mailRuleDown: (name) => `Move ${name} down`,
  mailRuleStop: "Don’t apply further rules after this one",
  mailBackToList: "Back to the list",
  mailShowFolders: "Folders",
  mailNoneOpen: "No message open",
  mailComposerMenu: "More actions for this message",
  cancel: "Cancel",
  send: "Send",
  removeItem: (name) => `Remove ${name}`,
  mailAccount: "Account",
  mailActArchive: "Archive",
  mailActDelete: "Delete",
  mailActForward: "Forward to",
  mailActHandoff: "Hand to agent",
  mailActMarkRead: "Mark as read",
  mailActMove: "Move to",
  mailActStar: "Star",
  mailActTarget: "Target",
  mailActType: "Action",
  mailAddAction: "Add action",
  mailAddCondition: "Add condition",
  mailAddRoute: "Add address",
  mailAddress: "Address",
  mailAgent: "Agent",
  mailAlias: "Alias",
  mailAllAccounts: "All",
  mailAllDomains: "All",
  mailAnyAgent: "Any",
  mailAttach: "Attach files",
  mailAttachments: "Attachments",
  mailAutoReply: "Automatic replies",
  mailAutoReplyHint: "Each sender gets the reply once per period.",
  mailAutoReplyMessage: "Message",
  mailAutoReplyOff: "Off",
  mailAutoReplyOn: "On",
  mailAutoReplySubject: "Out of office",
  mailAutoReplyUntil: (date) => `On until ${date}`,
  mailBcc: "Bcc",
  mailBody: "Message",
  mailCc: "Cc",
  mailChooseAgent: "Choose an agent",
  mailChooseFolder: "Choose a folder",
  mailClearFilters: (n) => `Clear ${n === 1 ? "filter" : "filters"}`,
  mailCollapse: (folder) => `Collapse ${folder}`,
  mailCondField: "Field",
  mailCondOp: "Condition",
  mailCondValue: "Value",
  mailContactsOnly: "Only reply to my contacts",
  mailDate: "Date",
  mailDelete: "Delete",
  mailDeleteFolder: "Delete folder",
  mailDeleteRoute: (address) => `Delete ${address}`,
  mailDeleteRouteText: "Mail to this address will no longer be delivered.",
  mailDeleteRule: (rule) => `Delete ${rule}`,
  mailDeleteText: "The folder and the messages in it are deleted.",
  mailDeleteTitle: (folder) => `Delete ${folder}?`,
  mailDeliverTo: "Deliver to",
  mailDiscard: "Discard draft",
  mailDomain: "Domain",
  mailEmptyFolder: "Empty folder",
  mailEmptyText: "Every message in it is deleted for good.",
  mailEmptyTitle: (folder) => `Empty ${folder}?`,
  mailExpand: (folder) => `Expand ${folder}`,
  mailFieldBody: "Text",
  mailFieldFrom: "From",
  mailFieldSubject: "Subject",
  mailFieldTo: "To",
  mailFilters: "Filters",
  mailFolderActions: (folder) => `Actions for ${folder}`,
  mailFolders: "Folders",
  mailForward: "Forward",
  mailForwardTo: "name@example.com",
  mailFrom: "From",
  mailFromDate: "From",
  mailFromDevice: "From this device",
  mailIf: "If",
  mailImagesBlocked: (n) =>
    `${n} remote ${n === 1 ? "image is" : "images are"} blocked to protect your privacy.`,
  mailInactive: "Inactive",
  mailInvalidRecipients: (n) =>
    n === 1 ? "One address is not valid." : `${n} addresses are not valid.`,
  mailLoadImages: "Load images",
  mailMatch: "Match",
  mailMatchAll: "all of these match",
  mailMatchAny: "any of these match",
  mailMessage: "Message",
  mailNewFolder: "New folder",
  mailNewMessage: "New message",
  mailNewRule: "New rule",
  mailNewSubfolder: "New folder inside",
  mailNoRoutes: "No aliases or forwards yet.",
  mailNoRules: "No rules yet.",
  mailNotAnAddress: "Not a valid address",
  mailOpContains: "contains",
  mailOpEndsWith: "ends with",
  mailOpIs: "is",
  mailOpNotContains: "doesn't contain",
  mailOpStartsWith: "starts with",
  mailRemoveAction: "Remove action",
  mailRemoveCondition: "Remove condition",
  mailRename: "Rename",
  mailResultCount: (n) => `${n} ${n === 1 ? "message" : "messages"}`,
  mailRouteKind: "Kind",
  mailRoutes: "Aliases and forwards",
  mailRuleN: (n) => `Rule ${n}`,
  mailRuleName: "Rule name",
  mailRuleOn: (rule) => `${rule} on`,
  mailSave: "Save",
  mailSaveFailed: "Draft not saved",
  mailSaveRules: "Save rules",
  mailSaved: "Draft saved",
  mailSavedAt: (time) => `Draft saved ${time}`,
  mailSaving: "Saving…",
  mailSchedule: "Schedule",
  mailSendLater: "Send later",
  mailSending: "Sending…",
  mailSent: "Message sent",
  mailSignature: "Signature",
  mailStarred: "Starred",
  mailSubject: "Subject",
  mailThen: "Then",
  mailTime: "Time",
  mailTo: "To",
  mailUnread: "Unread",
  mailUnreadCount: (n) => `${n} unread`,
  mailUntilDate: "Until",
  mailUploading: (file) => `Uploading ${file}`,
  mailWithAttachments: "With attachments",
};

/** Strings of ExportDialog's accounting pre-check (admin.tsx). */
export interface UIStrings {
  exportPrecheck: string;
  exportBookings: (formatted: string, n: number) => string;
  exportDraftsLeftOut: (formatted: string, n: number) => string;
  exportMissing: string;
  exportFix: string;
  exportLockPeriod: string;
  exportLockHint: string;
}

/** Strings of the components in `finance.tsx`. */
export interface UIStrings {
  invoiceCustomer: string;
  invoicePickCustomer: string;
  invoiceLines: string;
  invoiceDescription: string;
  invoiceDescriptionPlaceholder: string;
  invoiceQuantity: string;
  invoiceUnit: string;
  invoicePrice: string;
  invoiceLineDiscount: string;
  invoiceAmount: string;
  invoiceRemoveLine: (n: number) => string;
  invoiceNoLines: string;
  invoiceAddLine: string;
  invoiceNote: string;
  invoiceTotals: string;
  invoiceDiscountPct: string;
  invoiceVatOn: (rate: string, base: string) => string;
  invoiceEdit: string;
  invoiceViews: string;
  importTitle: string;
  importLinesN: (n: number) => string;
  importSelectLine: (text: string) => string;
  importDuplicate: string;
  importBooked: string;
  importCategoryFor: (text: string) => string;
  importConfidence: (pct: string) => string;
  importNoSuggestion: string;
  importEdit: (text: string) => string;
  importConfirmN: (n: number) => string;
  importConfirming: string;
  importFailed: string;
  periodOpen: string;
  periodLocked: string;
  periodOpenNote: string;
  periodLockedNote: string;
  periodLockedBy: (who: string) => string;
  periodLock: string;
  periodUnlock: string;
  periodWorking: string;
  periodLockTitle: (period: string) => string;
  periodUnlockTitle: (period: string) => string;
  periodLockText: string;
  periodUnlockText: string;
  periodConfirmPasskey: string;
  periodFailed: string;
}
export const FINANCE_STRINGS: Pick<
  UIStrings,
  | "invoiceCustomer"
  | "invoicePickCustomer"
  | "invoiceLines"
  | "invoiceDescription"
  | "invoiceDescriptionPlaceholder"
  | "invoiceQuantity"
  | "invoiceUnit"
  | "invoicePrice"
  | "invoiceLineDiscount"
  | "invoiceAmount"
  | "invoiceRemoveLine"
  | "invoiceNoLines"
  | "invoiceAddLine"
  | "invoiceNote"
  | "invoiceTotals"
  | "invoiceDiscountPct"
  | "invoiceVatOn"
  | "invoiceEdit"
  | "invoiceViews"
  | "importTitle"
  | "importLinesN"
  | "importSelectLine"
  | "importDuplicate"
  | "importBooked"
  | "importCategoryFor"
  | "importConfidence"
  | "importNoSuggestion"
  | "importEdit"
  | "importConfirmN"
  | "importConfirming"
  | "importFailed"
  | "periodOpen"
  | "periodLocked"
  | "periodOpenNote"
  | "periodLockedNote"
  | "periodLockedBy"
  | "periodLock"
  | "periodUnlock"
  | "periodWorking"
  | "periodLockTitle"
  | "periodUnlockTitle"
  | "periodLockText"
  | "periodUnlockText"
  | "periodConfirmPasskey"
  | "periodFailed"
  | "vat"
  | "subtotal"
  | "total"
  | "preview"
  | "selectAll"
> = {
  invoiceCustomer: "Customer",
  invoicePickCustomer: "Pick a customer",
  invoiceLines: "Line items",
  invoiceDescription: "Description",
  invoiceDescriptionPlaceholder: "What you delivered",
  invoiceQuantity: "Qty",
  invoiceUnit: "Unit",
  invoicePrice: "Unit price",
  invoiceLineDiscount: "Disc. %",
  invoiceAmount: "Amount",
  invoiceRemoveLine: (n) => `Remove line ${n}`,
  invoiceNoLines: "No line items yet.",
  invoiceAddLine: "Add line",
  invoiceNote: "Note on the invoice",
  invoiceTotals: "Totals",
  invoiceDiscountPct: "Discount %",
  invoiceVatOn: (rate, base) => `VAT ${rate} on ${base}`,
  invoiceEdit: "Edit",
  invoiceViews: "Invoice",
  importTitle: "Bank statement",
  importLinesN: (n) => `${n} ${n === 1 ? "line" : "lines"}`,
  importSelectLine: (text) => `Select ${text}`,
  importDuplicate: "Duplicate",
  importBooked: "Booked",
  importCategoryFor: (text) => `Category for ${text}`,
  importConfidence: (pct) => `${pct} sure`,
  importNoSuggestion: "No suggestion",
  importEdit: (text) => `Edit booking for ${text}`,
  importConfirmN: (n) => (n === 1 ? "Book 1 line" : `Book ${n} lines`),
  importConfirming: "Booking…",
  importFailed: "Booking failed. Try again.",
  periodOpen: "Open",
  periodLocked: "Locked",
  periodOpenNote: "Bookings can still be added and changed.",
  periodLockedNote: "Bookings can no longer be changed.",
  periodLockedBy: (who) => `Locked ${who}`,
  periodLock: "Lock",
  periodUnlock: "Unlock",
  periodWorking: "Working…",
  periodLockTitle: (period) => `Lock ${period}?`,
  periodUnlockTitle: (period) => `Unlock ${period}?`,
  periodLockText: "Bookings in this period can no longer be added, changed or deleted.",
  periodUnlockText:
    "Bookings in this period can be changed again. Exports already sent stay as they are.",
  periodConfirmPasskey: "Confirm with passkey",
  periodFailed: "That did not work. Try again.",
  vat: "VAT",
  subtotal: "Subtotal",
  total: "Total",
  preview: "Preview",
  selectAll: "Select all",
};

/** Strings of the components in `files.tsx`. */
export interface UIStrings {
  files: string;
  searchFiles: string;
  gridView: string;
  listView: string;
  newFolder: string;
  upload: string;
  uploads: string;
  uploadPart: (part: number, parts: number) => string;
  uploadPercent: (pct: number) => string;
  fileUploaded: string;
  uploadingFile: (name: string) => string;
  cancelUploadOf: (name: string) => string;
  itemsN: (n: number) => string;
  modified: string;
  size: string;
  loadingFiles: string;
  noFilesMatch: (query: string) => string;
  emptyFolder: string;
  filesDropHint: string;
  dropToUpload: string;
  selectItem: (name: string) => string;
  renameItem: (name: string) => string;
  actionsFor: (name: string) => string;
  rename: string;
  move: string;
  moveToTrash: string;
  previewOf: (name: string) => string;
  noPreview: string;
  create: string;
  folderName: string;
  moveItems: (n: number) => string;
  moveHere: string;
  chooseFolder: string;
  trashTitle: (n: number) => string;
  trashText: string;
}
export interface UIStrings {
  newMenu: string;
  folderTrail: string;
  allFolders: string;
  foldersFailed: string;
  loadingFolders: string;
  noSubfolders: string;
  openFolder: (name: string) => string;
}
export interface UIStrings {
  chooseFile: string;
  pick: string;
  pickPlaces: string;
  nothingHere: string;
}
export const FILES_STRINGS: Pick<
  UIStrings,
  | "chooseFile"
  | "pick"
  | "pickPlaces"
  | "nothingHere"
  | "files"
  | "searchFiles"
  | "gridView"
  | "listView"
  | "newFolder"
  | "upload"
  | "uploads"
  | "uploadPart"
  | "uploadPercent"
  | "fileUploaded"
  | "uploadingFile"
  | "cancelUploadOf"
  | "itemsN"
  | "modified"
  | "size"
  | "loadingFiles"
  | "noFilesMatch"
  | "emptyFolder"
  | "filesDropHint"
  | "dropToUpload"
  | "selectItem"
  | "renameItem"
  | "actionsFor"
  | "rename"
  | "move"
  | "moveToTrash"
  | "previewOf"
  | "noPreview"
  | "create"
  | "folderName"
  | "moveItems"
  | "moveHere"
  | "chooseFolder"
  | "trashTitle"
  | "trashText"
  | "open"
  | "download"
  | "moveTo"
  | "shared"
  | "view"
  | "selectAll"
  | "newMenu"
  | "folderTrail"
  | "allFolders"
  | "foldersFailed"
  | "loadingFolders"
  | "noSubfolders"
  | "openFolder"
> = {
  chooseFile: "Choose a file",
  pick: "Choose",
  pickPlaces: "Places",
  nothingHere: "Nothing here",
  newMenu: "New",
  folderTrail: "Folder path",
  allFolders: "All folders",
  foldersFailed: "The folders could not be loaded.",
  loadingFolders: "Loading folders",
  noSubfolders: "No folders here",
  openFolder: (name) => `Open ${name}`,
  files: "Files",
  searchFiles: "Search files",
  gridView: "Grid",
  listView: "List",
  newFolder: "New folder",
  upload: "Upload",
  uploads: "Uploads",
  uploadPart: (part, parts) => `Part ${part} of ${parts}`,
  uploadPercent: (pct) => `${pct}%`,
  fileUploaded: "Uploaded",
  uploadingFile: (name) => `Uploading ${name}`,
  cancelUploadOf: (name) => `Cancel upload of ${name}`,
  itemsN: (n) => `${n} ${n === 1 ? "item" : "items"}`,
  modified: "Modified",
  size: "Size",
  loadingFiles: "Loading files",
  noFilesMatch: (query) => `Nothing matches “${query}”`,
  emptyFolder: "This folder is empty",
  filesDropHint: "Drop files here or use Upload.",
  dropToUpload: "Drop to upload",
  selectItem: (name) => `Select ${name}`,
  renameItem: (name) => `New name for ${name}`,
  actionsFor: (name) => `Actions for ${name}`,
  rename: "Rename",
  move: "Move",
  moveToTrash: "Move to trash",
  previewOf: (name) => `Preview of ${name}`,
  noPreview: "No preview for this file",
  create: "Create",
  folderName: "Folder name",
  moveItems: (n) => (n === 1 ? "Move 1 item" : `Move ${n} items`),
  moveHere: "Move here",
  chooseFolder: "Choose a folder",
  trashTitle: (n) => (n === 1 ? "Move 1 item to the trash?" : `Move ${n} items to the trash?`),
  trashText: "You can restore them from the trash.",
  open: "Open",
  download: "Download",
  moveTo: "Move to",
  shared: "Shared",
  view: "View",
  selectAll: "Select all",
};

/** Strings of the components in `brand-studio.tsx`. */
export interface UIStrings {
  palette: string;
  hex: string;
  oklch: string;
  copyValue: (label: string, value: string) => string;
  onLight: string;
  onDark: string;
  contrastRatio: (ratio: string) => string;
  contrastFail: string;
  contrastLarge: string;
  assetQueued: string;
  assetGenerating: string;
  assetDone: string;
  assetFailed: string;
  watermark: string;
  versions: string;
  previousVersion: string;
  nextVersion: string;
  assetVersionOf: (n: number, total: number) => string;
  currentVersion: string;
  makeCurrent: string;
  prompt: string;
  generate: string;
  downloadVersion: (n: number) => string;
}
export const BRAND_STUDIO_STRINGS: Pick<
  UIStrings,
  | "palette"
  | "hex"
  | "oklch"
  | "copyValue"
  | "onLight"
  | "onDark"
  | "contrastRatio"
  | "contrastFail"
  | "contrastLarge"
  | "assetQueued"
  | "assetGenerating"
  | "assetDone"
  | "assetFailed"
  | "watermark"
  | "versions"
  | "previousVersion"
  | "nextVersion"
  | "assetVersionOf"
  | "currentVersion"
  | "makeCurrent"
  | "prompt"
  | "generate"
  | "downloadVersion"
  | "regenerate"
  | "copied"
> = {
  palette: "Palette",
  hex: "HEX",
  oklch: "OKLCH",
  copyValue: (label, value) => `Copy ${label} ${value}`,
  onLight: "On light",
  onDark: "On dark",
  contrastRatio: (ratio) => `${ratio} : 1`,
  contrastFail: "Fails",
  contrastLarge: "AA large",
  assetQueued: "Queued",
  assetGenerating: "Generating",
  assetDone: "Ready",
  assetFailed: "Failed",
  watermark: "Watermark",
  versions: "Versions",
  previousVersion: "Previous version",
  nextVersion: "Next version",
  assetVersionOf: (n, total) => `Version ${n} of ${total}`,
  currentVersion: "Current",
  makeCurrent: "Make current",
  prompt: "Prompt",
  generate: "Generate",
  downloadVersion: (n) => `Download version ${n}`,
  regenerate: "Regenerate",
  copied: "Copied",
};

/** Strings of the components in `creator-studio.tsx`. */
export interface UIStrings {
  creatorState: Record<string, string>;
  views: string;
  versionN: (formatted: string) => string;
  regenerateMode: string;
  modeKeep: string;
  modeEvolve: string;
  modeFresh: string;
  modeKeepHint: string;
  modeEvolveHint: string;
  modeFreshHint: string;
  compareVersions: string;
  closeCompare: string;
  compareLeft: string;
  compareRight: string;
  referenceRoles: Record<string, string>;
  referenceStrengths: Record<string, string>;
  references: string;
  referenceRole: string;
  referenceStrength: string;
  referenceUse: string;
  useReference: (name: string) => string;
  referenceOff: string;
  referenceUploading: string;
  referenceProgress: (percent: number) => string;
  removeReference: (name: string) => string;
  moveReference: (name: string) => string;
  referenceHowToMove: string;
  referenceGrabbed: (name: string, position: string, total: string) => string;
  referenceMoved: (name: string, position: string, total: string) => string;
  referenceDropped: (name: string, position: string, total: string) => string;
  referenceCancelled: (name: string) => string;
  addReference: string;
  addReferenceFor: (role: string) => string;
  dropReferences: string;
  noReferences: string;
  modelResults: string;
  pickWinner: string;
  enlargeResult: (model: string) => string;
  winner: string;
  durationLabel: string;
  costLabel: string;
  sizeLabel: string;
  durationSeconds: (formatted: string) => string;
  beforeOf: (model: string) => string;
  beforeAfterOf: (model: string) => string;
  usedVerbatim: string;
  insertFromLibrary: string;
  promptReplaced: (title: string) => string;
  variables: string;
  insertVariable: (name: string) => string;
  variableUsed: string;
  avoid: string;
  avoidHint: string;
  avoidPlaceholder: string;
  chars: (formatted: string) => string;
  charsOfMax: (formatted: string, max: string) => string;
  promptTooLong: (over: string) => string;
}
export const CREATOR_STUDIO_STRINGS: Pick<
  UIStrings,
  | "creatorState"
  | "views"
  | "versionN"
  | "currentVersion"
  | "makeCurrent"
  | "regenerate"
  | "generate"
  | "prompt"
  | "regenerateMode"
  | "modeKeep"
  | "modeEvolve"
  | "modeFresh"
  | "modeKeepHint"
  | "modeEvolveHint"
  | "modeFreshHint"
  | "compareVersions"
  | "closeCompare"
  | "compareLeft"
  | "compareRight"
  | "referenceRoles"
  | "referenceStrengths"
  | "references"
  | "referenceRole"
  | "referenceStrength"
  | "referenceUse"
  | "useReference"
  | "referenceOff"
  | "referenceUploading"
  | "referenceProgress"
  | "removeReference"
  | "moveReference"
  | "referenceHowToMove"
  | "referenceGrabbed"
  | "referenceMoved"
  | "referenceDropped"
  | "referenceCancelled"
  | "addReference"
  | "addReferenceFor"
  | "dropReferences"
  | "noReferences"
  | "modelResults"
  | "pickWinner"
  | "enlargeResult"
  | "winner"
  | "durationLabel"
  | "costLabel"
  | "sizeLabel"
  | "durationSeconds"
  | "beforeOf"
  | "beforeAfterOf"
  | "usedVerbatim"
  | "insertFromLibrary"
  | "promptReplaced"
  | "variables"
  | "insertVariable"
  | "variableUsed"
  | "avoid"
  | "avoidHint"
  | "avoidPlaceholder"
  | "chars"
  | "charsOfMax"
  | "promptTooLong"
> = {
  creatorState: {
    queued: "Queued",
    generating: "Generating",
    ready: "Ready",
    failed: "Failed",
  },
  views: "Views",
  versionN: (n) => `Version ${n}`,
  currentVersion: "Current",
  makeCurrent: "Make current",
  regenerate: "Regenerate",
  generate: "Generate",
  prompt: "Prompt",
  regenerateMode: "How much may change",
  modeKeep: "Keep",
  modeEvolve: "Evolve",
  modeFresh: "Fresh",
  modeKeepHint: "The same person in new pictures.",
  modeEvolveHint: "The same face; body, age and style may change.",
  modeFreshHint: "A new person from the prompt.",
  compareVersions: "Compare",
  closeCompare: "Close comparison",
  compareLeft: "Left version",
  compareRight: "Right version",
  referenceRoles: {
    face: "Face",
    body: "Body",
    hair: "Hair",
    outfit: "Outfit",
    pose: "Pose",
    location: "Location",
    lighting: "Lighting",
    style: "Style",
  },
  referenceStrengths: { loose: "Loose", normal: "Normal", exact: "Exact" },
  references: "References",
  referenceRole: "Role",
  referenceStrength: "Strength",
  referenceUse: "Use",
  useReference: (name) => `Use ${name}`,
  referenceOff: "Off",
  referenceUploading: "Uploading",
  referenceProgress: (percent) => `Uploading ${percent}%`,
  removeReference: (name) => `Remove ${name}`,
  moveReference: (name) => `Move ${name}`,
  referenceHowToMove:
    "Press Space to pick it up, the arrow keys to move it, Space to drop it and Escape to cancel. Or drag it.",
  referenceGrabbed: (name, position, total) =>
    `${name} picked up, position ${position} of ${total}.`,
  referenceMoved: (name, position, total) => `${name}, position ${position} of ${total}.`,
  referenceDropped: (name, position, total) =>
    `${name} dropped at position ${position} of ${total}.`,
  referenceCancelled: (name) => `${name} back in its place.`,
  addReference: "Add references",
  addReferenceFor: (role) => `Add ${role.toLowerCase()} references`,
  dropReferences: "Drop images or click",
  noReferences: "No references yet.",
  modelResults: "Results",
  pickWinner: "Pick winner",
  enlargeResult: (model) => `View larger: ${model}`,
  winner: "Winner",
  durationLabel: "Time",
  costLabel: "Cost",
  sizeLabel: "Size",
  durationSeconds: (n) => `${n} s`,
  beforeOf: (model) => `Before ${model}`,
  beforeAfterOf: (model) => `Before and after ${model}`,
  usedVerbatim: "Used word for word",
  insertFromLibrary: "Insert from library",
  promptReplaced: (title) => `Prompt replaced with “${title}”. Undo brings the old text back.`,
  variables: "Variables",
  insertVariable: (name) => `Insert ${name}`,
  variableUsed: "used",
  avoid: "Avoid",
  avoidHint: "What the result must not show.",
  avoidPlaceholder: "Add and press Enter",
  chars: (n) => `${n} characters`,
  charsOfMax: (n, max) => `${n} of ${max} characters`,
  promptTooLong: (over) => `${over} characters too long`,
};

/** Strings of the components in `creator-posts.tsx`. */
export interface UIStrings {
  postDraft: string;
  postReview: string;
  postScheduled: string;
  postPublishing: string;
  postLive: string;
  postFailed: string;
  postFeed: string;
  postSquare: string;
  postStory: string;
  postReel: string;
  postAd: string;
  postSelect: string;
  postNoCaption: string;
  postScheduledFor: (when: string) => string;
  postPublishedAt: (when: string) => string;
  postCaptionCount: (n: string, max: string) => string;
  postVerified: string;
  postMore: string;
  postLess: string;
  postPreviewView: string;
  postPreviewPost: string;
  postPreviewGrid: string;
  postProfileGrid: (name: string) => string;
  postPreviewOf: (format: string) => string;
  postThisPost: string;
  postSendMessage: string;
  ccalPrevMonth: string;
  ccalNextMonth: string;
  ccalToday: string;
  ccalNewPost: string;
  ccalNothingPlanned: string;
  ccalPostsCount: (n: number) => string;
  ccalMore: (n: number) => string;
  ccalAddOn: (day: string) => string;
  ccalMoveHint: string;
  ccalPickedUp: string;
  ccalMoved: (day: string) => string;
  ccalMoveCancelled: string;
  reelQueued: string;
  reelGenerating: string;
  reelReady: string;
  reelFailed: string;
  reelPlay: string;
  reelPause: string;
  reelMute: string;
  reelUnmute: string;
  reelSeek: string;
  reelTime: (time: string, total: string) => string;
  reelDuration: (d: string) => string;
  reelWatermark: string;
}
export const CREATOR_POSTS_STRINGS: Pick<
  UIStrings,
  | "postDraft"
  | "postReview"
  | "postScheduled"
  | "postPublishing"
  | "postLive"
  | "postFailed"
  | "postFeed"
  | "postSquare"
  | "postStory"
  | "postReel"
  | "postAd"
  | "postSelect"
  | "postNoCaption"
  | "postScheduledFor"
  | "postPublishedAt"
  | "postCaptionCount"
  | "postVerified"
  | "postMore"
  | "postLess"
  | "postPreviewView"
  | "postPreviewPost"
  | "postPreviewGrid"
  | "postProfileGrid"
  | "postPreviewOf"
  | "postThisPost"
  | "postSendMessage"
  | "ccalPrevMonth"
  | "ccalNextMonth"
  | "ccalToday"
  | "ccalNewPost"
  | "ccalNothingPlanned"
  | "ccalPostsCount"
  | "ccalMore"
  | "ccalAddOn"
  | "ccalMoveHint"
  | "ccalPickedUp"
  | "ccalMoved"
  | "ccalMoveCancelled"
  | "reelQueued"
  | "reelGenerating"
  | "reelReady"
  | "reelFailed"
  | "reelPlay"
  | "reelPause"
  | "reelMute"
  | "reelUnmute"
  | "reelSeek"
  | "reelTime"
  | "reelDuration"
  | "reelWatermark"
> = {
  postDraft: "Draft",
  postReview: "In review",
  postScheduled: "Scheduled",
  postPublishing: "Publishing",
  postLive: "Live",
  postFailed: "Failed",
  postFeed: "Feed",
  postSquare: "Square",
  postStory: "Story",
  postReel: "Reel",
  postAd: "Paid partnership",
  postSelect: "Select post",
  postNoCaption: "No caption yet",
  postScheduledFor: (when) => `Scheduled for ${when}`,
  postPublishedAt: (when) => `Published ${when}`,
  postCaptionCount: (n, max) => `${n} of ${max} characters`,
  postVerified: "Verified",
  postMore: "more",
  postLess: "less",
  postPreviewView: "Preview",
  postPreviewPost: "Post",
  postPreviewGrid: "Grid",
  postProfileGrid: (name) => `Profile grid of ${name}`,
  postPreviewOf: (format) => `${format} preview`,
  postThisPost: "This post",
  postSendMessage: "Send message",
  ccalPrevMonth: "Previous month",
  ccalNextMonth: "Next month",
  ccalToday: "Today",
  ccalNewPost: "New post",
  ccalNothingPlanned: "Nothing planned this month",
  ccalPostsCount: (n) => (n === 1 ? "1 post" : `${n} posts`),
  ccalMore: (n) => (n === 1 ? "1 more post" : `${n} more posts`),
  ccalAddOn: (day) => `New post on ${day}`,
  ccalMoveHint:
    "Press Space to pick the post up, the arrow keys to choose a day, Enter to drop it there, Escape to cancel.",
  ccalPickedUp: "Picked up. Choose a day with the arrow keys, then press Enter.",
  ccalMoved: (day) => `Moved to ${day}`,
  ccalMoveCancelled: "Not moved",
  reelQueued: "Queued",
  reelGenerating: "Generating",
  reelReady: "Ready",
  reelFailed: "Failed",
  reelPlay: "Play",
  reelPause: "Pause",
  reelMute: "Mute",
  reelUnmute: "Unmute",
  reelSeek: "Seek",
  reelTime: (time, total) => `${time} of ${total}`,
  reelDuration: (d) => `${d} long`,
  reelWatermark: "Preview",
};

/** Strings of the components in `creator-edit.tsx`. */
export interface UIStrings {
  maskMode: string;
  maskInpaint: string;
  maskOutpaint: string;
  maskTools: string;
  maskBrush: string;
  maskEraser: string;
  maskRect: string;
  maskBrushSize: string;
  maskPx: (formatted: string) => string;
  maskUndo: string;
  maskRedo: string;
  maskClear: string;
  maskQuickAreas: string;
  maskRegions: Record<string, string>;
  maskFramePresets: string;
  maskPresets: Record<string, string>;
  maskResetFrame: string;
  maskSides: Record<string, string>;
  maskExtendSide: (side: string, px: string, share: string) => string;
  maskCanvas: (status: string) => string;
  maskEmpty: string;
  maskCoverage: (share: string) => string;
  maskStrokes: (n: number) => string;
  maskNoPadding: string;
  maskNewSize: (width: string, height: string) => string;
  maskPrompt: string;
  maskPromptOutpaint: string;
  maskPromptPlaceholder: string;
  maskPromptOutpaintPlaceholder: string;
  maskKeys: string;
  maskOutpaintKeys: string;
  maskApply: string;
  maskCancel: string;
  maskWorking: string;
  overlayRole: string;
  overlayPosition: (x: string, y: string, width: string, degrees: string) => string;
  overlayKeys: string;
  overlaySize: string;
  overlayRotation: string;
  overlayOpacity: string;
  overlaySquash: string;
  overlayTilt: string;
  overlayPerspective: (squash: string, degrees: string) => string;
  maskPresetActive: (label: string) => string;
  maskSnapKeys: string;
  overlayDegrees: (formatted: string) => string;
  overlayConfidence: (share: string) => string;
  overlayNeedsReview: string;
  overlayReset: string;
  overlayApply: string;
  jobsTitle: string;
  jobsPill: string;
  jobsRunning: (n: number, formatted: string) => string;
  jobsQueued: (n: number, formatted: string) => string;
  jobsFailed: (n: number, formatted: string) => string;
  jobsAllDone: string;
  jobsNone: string;
  jobsEmpty: string;
  jobsClearFinished: string;
  jobStatus: Record<string, string>;
  jobProgress: (title: string) => string;
  jobCost: (money: string) => string;
  jobCostHint: string;
  jobCancel: (title: string) => string;
  jobRetry: (title: string) => string;
  jobDismiss: (title: string) => string;
  jobDoneSay: (title: string) => string;
  jobFailedSay: (title: string) => string;
}
export const CREATOR_EDIT_STRINGS: Pick<
  UIStrings,
  | "maskMode"
  | "maskInpaint"
  | "maskOutpaint"
  | "maskTools"
  | "maskBrush"
  | "maskEraser"
  | "maskRect"
  | "maskBrushSize"
  | "maskPx"
  | "maskUndo"
  | "maskRedo"
  | "maskClear"
  | "maskQuickAreas"
  | "maskRegions"
  | "maskFramePresets"
  | "maskPresets"
  | "maskResetFrame"
  | "maskSides"
  | "maskExtendSide"
  | "maskCanvas"
  | "maskEmpty"
  | "maskCoverage"
  | "maskStrokes"
  | "maskNoPadding"
  | "maskNewSize"
  | "maskPrompt"
  | "maskPromptOutpaint"
  | "maskPromptPlaceholder"
  | "maskPromptOutpaintPlaceholder"
  | "maskKeys"
  | "maskOutpaintKeys"
  | "maskApply"
  | "maskCancel"
  | "maskWorking"
  | "overlayRole"
  | "overlayPosition"
  | "overlayKeys"
  | "overlaySize"
  | "overlayRotation"
  | "overlayOpacity"
  | "overlaySquash"
  | "overlayTilt"
  | "overlayPerspective"
  | "maskPresetActive"
  | "maskSnapKeys"
  | "overlayDegrees"
  | "overlayConfidence"
  | "overlayNeedsReview"
  | "overlayReset"
  | "overlayApply"
  | "jobsTitle"
  | "jobsPill"
  | "jobsRunning"
  | "jobsQueued"
  | "jobsFailed"
  | "jobsAllDone"
  | "jobsNone"
  | "jobsEmpty"
  | "jobsClearFinished"
  | "jobStatus"
  | "jobProgress"
  | "jobCost"
  | "jobCostHint"
  | "jobCancel"
  | "jobRetry"
  | "jobDismiss"
  | "jobDoneSay"
  | "jobFailedSay"
> = {
  maskMode: "Edit mode",
  maskInpaint: "Repaint",
  maskOutpaint: "Extend frame",
  maskTools: "Mask tools",
  maskBrush: "Brush",
  maskEraser: "Eraser",
  maskRect: "Rectangle",
  maskBrushSize: "Brush size",
  maskPx: (f) => `${f} px`,
  maskUndo: "Undo",
  maskRedo: "Redo",
  maskClear: "Clear mask",
  maskQuickAreas: "Quick areas",
  maskRegions: {
    all: "Whole image",
    top: "Top half",
    bottom: "Bottom half",
    left: "Left half",
    right: "Right half",
    center: "Centre",
  },
  maskFramePresets: "Frame presets",
  maskPresets: {
    "zoom-1.5": "Zoom out 1.5×",
    "zoom-2": "Zoom out 2×",
    square: "Square 1:1",
    portrait: "Feed 4:5",
    story: "Story 9:16",
    landscape: "Wide 16:9",
  },
  maskResetFrame: "Reset frame",
  maskSides: { top: "top", right: "right", bottom: "bottom", left: "left" },
  maskExtendSide: (side, px, share) => `Extend ${side}: ${px} px (${share})`,
  maskCanvas: (status) => `Mask over the image. ${status}`,
  maskEmpty: "No mask yet: paint over the part to change, or pick a quick area.",
  maskCoverage: (share) => `The mask covers about ${share} of the image.`,
  maskStrokes: (n) => (n === 1 ? "1 stroke in the mask." : `${n} strokes in the mask.`),
  maskNoPadding: "Drag a side of the frame or pick a preset to extend the image.",
  maskNewSize: (w, h) => `New size: ${w} × ${h} px.`,
  maskPrompt: "What should change?",
  maskPromptOutpaint: "What should fill the new space?",
  maskPromptPlaceholder: "e.g. a red scarf instead of the blue one",
  maskPromptOutpaintPlaceholder: "e.g. more of the beach and the evening sky",
  maskKeys: "B brush · E eraser · R rectangle · [ ] size · ⌘Z undo · ⇧⌘Z redo",
  maskOutpaintKeys: "Focus a handle and use the arrow keys (Shift for bigger steps).",
  maskApply: "Apply",
  maskCancel: "Cancel",
  maskWorking: "Working…",
  overlayRole: "Overlay",
  overlayPosition: (x, y, w, deg) => `centre at ${x} across, ${y} down, ${w} wide, turned ${deg}°`,
  overlayKeys: "Arrows move · + − size · [ ] turn · Shift for bigger steps",
  overlaySize: "Size",
  overlayRotation: "Rotation",
  overlayOpacity: "Opacity",
  overlaySquash: "Squash",
  overlayTilt: "Tilt",
  overlayPerspective: (squash, deg) => `squashed to ${squash}, tilted ${deg}°`,
  maskPresetActive: (label) => `Preset: ${label}.`,
  maskSnapKeys: "Focus a handle and use the arrow keys to jump from preset to preset.",
  overlayDegrees: (f) => `${f}°`,
  overlayConfidence: (share) => `Confidence ${share}`,
  overlayNeedsReview: "Needs review",
  overlayReset: "Reset",
  overlayApply: "Apply",
  jobsTitle: "Jobs",
  jobsPill: "Jobs",
  jobsRunning: (n, f) => (n === 1 ? "1 running" : `${f} running`),
  jobsQueued: (n, f) => (n === 1 ? "1 queued" : `${f} queued`),
  jobsFailed: (n, f) => (n === 1 ? "1 failed" : `${f} failed`),
  jobsAllDone: "All done",
  jobsNone: "No jobs",
  jobsEmpty: "Nothing is running. Jobs you start show up here.",
  jobsClearFinished: "Clear finished",
  jobStatus: {
    queued: "Queued",
    running: "Running",
    done: "Done",
    failed: "Failed",
    cancelled: "Cancelled",
  },
  jobProgress: (title) => `Progress of ${title}`,
  jobCost: (money) => `~${money}`,
  jobCostHint: "Estimated cost",
  jobCancel: (title) => `Cancel ${title}`,
  jobRetry: (title) => `Retry ${title}`,
  jobDismiss: (title) => `Remove ${title} from the list`,
  jobDoneSay: (title) => `${title} is done.`,
  jobFailedSay: (title) => `${title} failed.`,
};

/** Strings of the components in `site.tsx`. */
export const SITE_STRINGS: Pick<
  UIStrings,
  | "assistant"
  | "closeAssistant"
  | "openAssistant"
  | "privacySettings"
  | "cookieText"
  | "alwaysOn"
  | "saveChoice"
  | "settings"
  | "onlyNecessary"
  | "acceptAll"
> = {
  assistant: "Assistant",
  closeAssistant: "Close assistant",
  openAssistant: "Open assistant",
  privacySettings: "Privacy settings",
  cookieText: "We use cookies to run this site and, with your consent, to measure and improve it.",
  alwaysOn: "Always on",
  saveChoice: "Save choice",
  settings: "Settings",
  onlyNecessary: "Only necessary",
  acceptAll: "Accept all",
};

/** Strings of the components in `workspace.tsx`. */
export interface UIStrings {
  notificationFilter: string;
}
export const WORKSPACE_STRINGS: Pick<
  UIStrings,
  | "subtotal"
  | "discount"
  | "sectionPages"
  | "commandPalette"
  | "paletteSearchPlaceholder"
  | "escKey"
  | "searching"
  | "nothingMatches"
  | "paletteMove"
  | "paletteOpen"
  | "paletteAnywhere"
  | "notifications"
  | "markAllRead"
  | "allCaughtUp"
  | "flowStep"
  | "flowRunning"
  | "waitingForYou"
  | "approve"
  | "reject"
  | "shared"
  | "setup"
  | "stepOf"
  | "permissionLevels"
  | "memberCount"
  | "invoice"
  | "billTo"
  | "issued"
  | "due"
  | "untitledLine"
  | "vatAt"
  | "totalDue"
  | "matchedTo"
  | "matched"
  | "match"
  | "noSuggestion"
  | "accept"
  | "notificationFilter"
> = {
  notificationFilter: "Filter notifications",
  subtotal: "Subtotal",
  discount: "Discount",
  sectionPages: (section) => `${section || "Section"} pages`,
  commandPalette: "Command palette",
  paletteSearchPlaceholder: "Search pages, actions and records…",
  escKey: "Esc",
  searching: "Searching…",
  nothingMatches: (query) => `Nothing matches “${query}”.`,
  paletteMove: "move",
  paletteOpen: "open",
  paletteAnywhere: "anywhere",
  notifications: "Notifications",
  markAllRead: "Mark all read",
  allCaughtUp: "You are all caught up",
  flowStep: {
    trigger: "When",
    condition: "If",
    agent: "Agent",
    approval: "Approval",
    action: "Then",
  },
  flowRunning: "running",
  waitingForYou: "waiting for you",
  approve: "Approve",
  reject: "Reject",
  shared: "Shared",
  setup: "Setup",
  stepOf: (n, total) => `Step ${n} of ${total}`,
  permissionLevels: ["None", "View", "Edit", "Full"],
  memberCount: (n) => (n === 1 ? "1 member" : `${n} members`),
  invoice: "Invoice",
  billTo: "Bill to",
  issued: "Issued",
  due: "Due",
  untitledLine: "Untitled line",
  vatAt: (rate) => `VAT ${rate}`,
  totalDue: "Total due",
  matchedTo: (ref) => `matched to ${ref}`,
  matched: "Matched",
  match: "Match",
  noSuggestion: "No suggestion yet.",
  accept: "Accept",
};

/** Strings of the components in `life.tsx`. */
export const LIFE_STRINGS: Pick<
  UIStrings,
  | "habits"
  | "habitStreak"
  | "markHabitDone"
  | "habitDone"
  | "habitMissed"
  | "habitNoData"
  | "howAreYou"
  | "moodLevels"
  | "inRange"
  | "belowRange"
  | "aboveRange"
  | "normalRange"
  | "activity"
  | "ofGoal"
  | "sleepStages"
  | "sleepStageNames"
  | "durationHm"
  | "totalSleep"
  | "medication"
  | "medTaken"
  | "medDue"
  | "medMissed"
  | "medUpcoming"
  | "markTaken"
  | "dueBy"
  | "whyInsight"
  | "insightAccept"
  | "insightSnooze"
  | "dataAccess"
  | "revokeAccess"
  | "lastUsed"
  | "notUsedYet"
  | "requiredScope"
  | "scopeLevels"
  | "asksFirst"
> = {
  habits: "Habits",
  habitStreak: (days) => `${days}-day streak`,
  markHabitDone: (habit) => `Mark ${habit} done today`,
  habitDone: "Done",
  habitMissed: "Missed",
  habitNoData: "No entry",
  howAreYou: "How are you feeling?",
  moodLevels: ["Awful", "Low", "Okay", "Good", "Great"],
  inRange: "In range",
  belowRange: "Below range",
  aboveRange: "Above range",
  normalRange: (low, high) => `Normal ${low}–${high}`,
  activity: "Activity",
  ofGoal: (value, goal) => `${value} of ${goal}`,
  sleepStages: "Sleep stages",
  sleepStageNames: { awake: "Awake", rem: "REM", light: "Light", deep: "Deep" },
  durationHm: (hours, minutes) =>
    hours ? (minutes ? `${hours} h ${minutes} min` : `${hours} h`) : `${minutes} min`,
  totalSleep: (duration) => `Asleep ${duration}`,
  medication: "Medication",
  medTaken: "Taken",
  medDue: "Due",
  medMissed: "Missed",
  medUpcoming: "Later",
  markTaken: (name) => `Mark ${name} as taken`,
  dueBy: (date) => `By ${date}`,
  whyInsight: "Why am I seeing this?",
  insightAccept: "Do it",
  insightSnooze: "Later",
  dataAccess: "Data access",
  revokeAccess: "Revoke access",
  lastUsed: (date) => `Last used ${date}`,
  notUsedYet: "Not used yet",
  requiredScope: "Required",
  scopeLevels: { read: "Read only", act: "Can act", money: "Money" },
  asksFirst: "asks first",
};

/** Strings of the components in `household.tsx`. */
export const HOUSEHOLD_STRINGS: Pick<
  UIStrings,
  | "budgets"
  | "budgetLeft"
  | "budgetOver"
  | "subscriptions"
  | "perMonthTotal"
  | "perYearTotal"
  | "manageItem"
  | "trialEnds"
  | "cancelledLabel"
  | "nextCharge"
  | "periodWord"
  | "netWorth"
  | "assetsLabel"
  | "liabilitiesLabel"
  | "deadlines"
  | "overdueBy"
  | "dueToday"
  | "dueIn"
  | "markDone"
  | "coverageLabel"
  | "covered"
  | "partlyCovered"
  | "notCovered"
  | "sumInsured"
  | "deductibleLabel"
  | "renewsOn"
  | "policyNo"
  | "policyStatus"
  | "claimAmount"
  | "documents"
  | "expired"
  | "expiresIn"
  | "expiresOn"
> = {
  budgets: "Budgets",
  budgetLeft: (amount) => `${amount} left`,
  budgetOver: (amount) => `${amount} over`,
  subscriptions: "Subscriptions",
  perMonthTotal: (amount) => `${amount} a month`,
  perYearTotal: (amount) => `${amount} a year`,
  manageItem: (name) => `Manage ${name}`,
  trialEnds: "Trial",
  cancelledLabel: "Cancelled",
  nextCharge: (date) => `Next on ${date}`,
  periodWord: { week: "week", month: "month", quarter: "quarter", year: "year" },
  netWorth: "Net worth",
  assetsLabel: "Assets",
  liabilitiesLabel: "Liabilities",
  deadlines: "Deadlines",
  overdueBy: (days) => (days === 1 ? "Overdue by 1 day" : `Overdue by ${days} days`),
  dueToday: "Today",
  dueIn: (days) => (days === 1 ? "Tomorrow" : `In ${days} days`),
  markDone: (title) => `Mark ${title} done`,
  coverageLabel: "Coverage",
  covered: "Covered",
  partlyCovered: "Partly",
  notCovered: "Not covered",
  sumInsured: "Sum insured",
  deductibleLabel: "Deductible",
  renewsOn: (date) => `Renews ${date}`,
  policyNo: "Policy no.",
  policyStatus: { active: "Active", pending: "Pending", expiring: "Expiring", lapsed: "Lapsed" },
  claimAmount: "Claimed",
  documents: "Documents",
  expired: "Expired",
  expiresIn: (days) => (days === 1 ? "Expires tomorrow" : `Expires in ${days} days`),
  expiresOn: (date) => `Valid until ${date}`,
};

export const CONNECTOR_STRINGS: Pick<
  UIStrings,
  | "serviceStates"
  | "connectors"
  | "connectionsLabel"
  | "manageAction"
  | "manageService"
  | "searchConnectors"
  | "allCategories"
  | "connect"
  | "connectService"
  | "openAction"
  | "openService"
  | "reconnect"
  | "reconnectService"
  | "comingSoon"
  | "noConnectorMatch"
  | "syncedAgo"
  | "syncingNow"
  | "syncFailed"
  | "syncPaused"
  | "neverSynced"
  | "nextSync"
  | "syncNow"
  | "agentActivity"
  | "actionKinds"
  | "actionStates"
  | "reviewAction"
> = {
  serviceStates: {
    connected: "Connected",
    syncing: "Syncing",
    error: "Needs attention",
    paused: "Paused",
    off: "Off",
  },
  connectors: "Connectors",
  connectionsLabel: "Connections",
  manageAction: "Manage",
  manageService: (name) => `Manage ${name}`,
  searchConnectors: "Search connectors",
  allCategories: "All",
  connect: "Connect",
  connectService: (name) => `Connect ${name}`,
  openAction: "Open",
  openService: (name) => `Open ${name}`,
  reconnect: "Reconnect",
  reconnectService: (name) => `Reconnect ${name}`,
  comingSoon: "Coming soon",
  noConnectorMatch: (q) => `No connector matches “${q}”`,
  syncedAgo: (when) => `Synced ${when}`,
  syncingNow: "Syncing…",
  syncFailed: "Sync failed",
  syncPaused: "Sync paused",
  neverSynced: "Not synced yet",
  nextSync: (when) => `Next ${when}`,
  syncNow: "Sync now",
  agentActivity: "Agent activity",
  actionKinds: { read: "Read", act: "Acted", money: "Money" },
  actionStates: {
    waiting: "Waiting for you",
    declined: "Declined",
    undone: "Undone",
    failed: "Failed",
  },
  reviewAction: "Review",
};

export const CONNECTED_DATA_STRINGS: Pick<
  UIStrings,
  | "deviceOn"
  | "deviceOff"
  | "deviceOffline"
  | "targetTemp"
  | "lowerTarget"
  | "raiseTarget"
  | "batteryLevel"
  | "chargingStates"
  | "chargeLimit"
  | "chargedBy"
  | "rangeLeft"
  | "lockedState"
  | "unlockedState"
  | "lockAction"
  | "climateLabel"
  | "climateOnLabel"
  | "climateOffLabel"
  | "insideTemp"
  | "playAction"
  | "pauseAction"
  | "nextTrack"
  | "previousTrack"
  | "playingOn"
  | "heartRateZones"
  | "zoneMinutes"
  | "avgHeartRate"
  | "caloriesLabel"
  | "distanceLabel"
  | "durationLabel"
  | "durationHm"
  | "calls"
  | "callDirections"
  | "callPerson"
  | "reservationStatus"
  | "bookingCode"
  | "scoreLabels"
  | "scoreNames"
  | "toPar"
  | "holdings"
  | "portfolioShare"
> = {
  deviceOn: "On",
  deviceOff: "Off",
  deviceOffline: "Offline",
  targetTemp: (v) => `Target ${v}`,
  lowerTarget: "Lower target",
  raiseTarget: "Raise target",
  batteryLevel: (p) => `Battery ${p}`,
  chargingStates: {
    charging: "Charging",
    complete: "Charged",
    plugged: "Plugged in",
    unplugged: "Not plugged in",
  },
  chargeLimit: (p) => `Limit ${p}`,
  chargedBy: (time) => `Done by ${time}`,
  rangeLeft: (d) => `${d} range`,
  lockedState: "Locked",
  unlockedState: "Unlocked",
  lockAction: "Lock",
  climateLabel: "Climate",
  climateOnLabel: "Climate on",
  climateOffLabel: "Climate off",
  insideTemp: (v) => `Inside ${v}`,
  playAction: "Play",
  pauseAction: "Pause",
  nextTrack: "Next",
  previousTrack: "Previous",
  playingOn: (d) => `Playing on ${d}`,
  heartRateZones: "Heart-rate zones",
  zoneMinutes: (zone, minutes) => `Zone ${zone}: ${minutes} min`,
  avgHeartRate: "Avg heart rate",
  caloriesLabel: "Calories",
  distanceLabel: "Distance",
  durationLabel: "Duration",
  durationHm: (hours, minutes) =>
    hours ? (minutes ? `${hours} h ${minutes} min` : `${hours} h`) : `${minutes} min`,
  calls: "Calls",
  callDirections: { incoming: "Incoming", outgoing: "Outgoing", missed: "Missed" },
  callPerson: (name) => `Call ${name}`,
  reservationStatus: {
    confirmed: "Confirmed",
    pending: "Pending",
    cancelled: "Cancelled",
    delayed: "Delayed",
    onTheWay: "On the way",
    delivered: "Delivered",
  },
  bookingCode: "Booking",
  scoreLabels: {
    hole: "Hole",
    par: "Par",
    score: "Score",
    putts: "Putts",
    out: "Out",
    in: "In",
    total: "Total",
  },
  scoreNames: {
    eagle: "Eagle or better",
    birdie: "Birdie",
    par: "Par",
    bogey: "Bogey",
    double: "Double bogey or worse",
  },
  toPar: (n) => (n === 0 ? "Even" : n > 0 ? `+${n}` : `−${-n}`),
  holdings: "Holdings",
  portfolioShare: (p) => `${p} of portfolio`,
};

export const CRM_STRINGS: Pick<
  UIStrings,
  | "ownedBy"
  | "detailsLabel"
  | "emptyValue"
  | "editField"
  | "activityLabel"
  | "entryTypes"
  | "allTypes"
  | "pinnedLabel"
  | "composerModes"
  | "composerPlaceholders"
  | "saveEntry"
  | "pipelineLabel"
  | "dealCount"
  | "weightedValue"
  | "closesOn"
  | "daysInStage"
  | "staleLabel"
  | "nextStep"
  | "moveTo"
  | "moveDeal"
  | "tasksLabel"
  | "taskGroups"
  | "completeTask"
  | "priorityLabels"
  | "dueOn"
  | "leadGrades"
  | "leadScoreLabel"
  | "scoreReasons"
  | "fieldLabel"
  | "mergeAction"
  | "mergeDiffers"
  | "mergeChoice"
  | "importColumn"
  | "importSamples"
  | "importField"
  | "importSkip"
  | "importRows"
  | "importMissing"
  | "importProblems"
  | "importRowProblem"
  | "importReady"
> = {
  ownedBy: (name) => `Owner ${name}`,
  detailsLabel: "Details",
  emptyValue: "—",
  editField: (label) => `Edit ${label}`,
  activityLabel: "Activity",
  entryTypes: {
    email: "Email",
    call: "Call",
    meeting: "Meeting",
    note: "Note",
    task: "Task",
    stage: "Stage",
    document: "Document",
    system: "System",
  },
  allTypes: "All",
  pinnedLabel: "Pinned",
  composerModes: { note: "Note", call: "Log call", task: "Task" },
  composerPlaceholders: {
    note: "Write a note…",
    call: "What did you talk about?",
    task: "What needs to happen?",
  },
  saveEntry: "Save",
  pipelineLabel: "Pipeline",
  dealCount: (n) => (n === 1 ? "1 deal" : `${n} deals`),
  weightedValue: (amount) => `${amount} weighted`,
  closesOn: (date) => `Closes ${date}`,
  daysInStage: (n) => (n === 1 ? "1 day in stage" : `${n} days in stage`),
  staleLabel: "Stale",
  nextStep: (step) => `Next: ${step}`,
  moveTo: "Move to",
  moveDeal: (title) => `Move ${title}`,
  tasksLabel: "Tasks",
  taskGroups: {
    overdue: "Overdue",
    today: "Today",
    upcoming: "Upcoming",
    nodate: "No date",
    done: "Done",
  },
  completeTask: (title) => `Complete ${title}`,
  priorityLabels: { high: "High", normal: "Normal", low: "Low" },
  dueOn: (date) => `Due ${date}`,
  leadGrades: { hot: "Hot", warm: "Warm", cold: "Cold" },
  leadScoreLabel: (score, grade) => `Lead score ${score} ${grade}`,
  scoreReasons: "Why this score",
  fieldLabel: "Field",
  mergeAction: "Merge records",
  mergeDiffers: "Differs",
  mergeChoice: (field, record) => `Keep ${field} from ${record}`,
  importColumn: "Column",
  importSamples: "Sample values",
  importField: "Import as",
  importSkip: "Don’t import",
  importRows: (n) => `${n} rows`,
  importMissing: (fields) => `Still to map: ${fields}`,
  importProblems: (n) => (n === 1 ? "1 row with a problem" : `${n} rows with problems`),
  importRowProblem: (row, message) => `Row ${row}: ${message}`,
  importReady: "Ready to import",
};

export const SALES_STRINGS: Pick<
  UIStrings,
  | "quoteLabel"
  | "quoteItem"
  | "quoteQuantity"
  | "quotePrice"
  | "quoteDiscount"
  | "quoteLineTotal"
  | "quoteSubtotal"
  | "quoteDiscounts"
  | "quoteTax"
  | "quoteTotal"
  | "quoteOptional"
  | "quoteInclude"
  | "quoteRemove"
  | "quoteEditField"
  | "quoteAdd"
  | "signedCount"
  | "signerStates"
  | "remindSigner"
  | "remindAction"
  | "voidDocument"
  | "signatureExpires"
  | "sequenceLabel"
  | "stepDay"
  | "stepTypes"
  | "stepSent"
  | "stepOpened"
  | "stepReplied"
  | "forecastLabel"
  | "forecastParts"
  | "quotaOf"
  | "attainment"
  | "forecastTotal"
  | "gapToQuota"
  | "overQuota"
  | "callStates"
  | "answerCall"
  | "muteCall"
  | "holdCall"
  | "recordCall"
  | "endCall"
  | "callNotes"
  | "callNotesPlaceholder"
  | "callOutcome"
  | "bookingLabel"
  | "bookingMinutes"
  | "bookingTimeZone"
  | "bookingNoSlots"
  | "bookingDayLabel"
  | "bookingTimeLabel"
  | "bookingPicked"
  | "bookingConfirm"
  | "trackerTask"
  | "trackerTaskPlaceholder"
  | "trackerProject"
  | "billable"
  | "startTimer"
  | "stopTimer"
  | "trackerToday"
  | "timesheetLabel"
  | "timesheetProject"
  | "timesheetTotal"
  | "timesheetCell"
  | "belowTarget"
  | "ganttLabel"
  | "ganttTask"
  | "ganttRange"
  | "ganttMilestone"
  | "todayLabel"
> = {
  quoteLabel: "Quote",
  quoteItem: "Item",
  quoteQuantity: "Qty",
  quotePrice: "Price",
  quoteDiscount: "Discount",
  quoteLineTotal: "Total",
  quoteSubtotal: "Subtotal",
  quoteDiscounts: "Discounts",
  quoteTax: (rate) => `VAT ${rate}`,
  quoteTotal: "Total",
  quoteOptional: "Optional",
  quoteInclude: (name) => `Include ${name}`,
  quoteRemove: (name) => `Remove ${name}`,
  quoteEditField: (field, name) => `${field} of ${name}`,
  quoteAdd: "Add line",
  signedCount: (signed, total) => `${signed} of ${total} signed`,
  signerStates: {
    waiting: "Waiting",
    sent: "Sent",
    viewed: "Viewed",
    signed: "Signed",
    declined: "Declined",
  },
  remindSigner: (name) => `Remind ${name}`,
  remindAction: "Remind",
  voidDocument: "Void",
  signatureExpires: (date) => `Expires ${date}`,
  sequenceLabel: "Sequence",
  stepDay: (day) => `Day ${day}`,
  stepTypes: { email: "Email", call: "Call", linkedin: "LinkedIn", task: "Task", wait: "Wait" },
  stepSent: (n) => `${n} sent`,
  stepOpened: (p) => `${p} opened`,
  stepReplied: (p) => `${p} replied`,
  forecastLabel: "Forecast",
  forecastParts: { won: "Won", commit: "Commit", bestCase: "Best case" },
  quotaOf: (amount) => `Quota ${amount}`,
  attainment: (p) => `${p} of quota`,
  forecastTotal: "Total",
  gapToQuota: (amount) => `${amount} to go`,
  overQuota: (amount) => `${amount} over quota`,
  callStates: { ringing: "Ringing", active: "On call", hold: "On hold", ended: "Call ended" },
  answerCall: "Answer",
  muteCall: "Mute",
  holdCall: "Hold",
  recordCall: "Record",
  endCall: "End call",
  callNotes: "Notes",
  callNotesPlaceholder: "What was said, what happens next…",
  callOutcome: "Outcome",
  bookingLabel: "Pick a time",
  bookingMinutes: (n) => `${n} min`,
  bookingTimeZone: (tz) => `Times in ${tz}`,
  bookingNoSlots: "No free times on this day",
  bookingDayLabel: "Day",
  bookingTimeLabel: "Time",
  bookingPicked: (date, time) => `${date} at ${time}`,
  bookingConfirm: "Confirm",
  trackerTask: "Task",
  trackerTaskPlaceholder: "What are you working on?",
  trackerProject: "Project",
  billable: "Billable",
  startTimer: "Start",
  stopTimer: "Stop",
  trackerToday: (duration) => `Today ${duration}`,
  timesheetLabel: "Timesheet",
  timesheetProject: "Project",
  timesheetTotal: "Total",
  timesheetCell: (project, day) => `Hours for ${project} on ${day}`,
  belowTarget: (target) => `Below ${target}`,
  ganttLabel: "Timeline",
  ganttTask: "Task",
  ganttRange: (name, from, to, progress) =>
    `${name}, ${from} to ${to}${progress ? `, ${progress} done` : ""}`,
  ganttMilestone: (name, date) => `${name}, milestone on ${date}`,
  todayLabel: "Today",
};

export const INDUSTRY_STRINGS: Pick<
  UIStrings,
  | "matchesLabel"
  | "matchScore"
  | "criteriaMet"
  | "criterionMissed"
  | "contactMatch"
  | "viewingsLabel"
  | "viewingStates"
  | "viewingAttendees"
  | "confirmViewing"
  | "addFeedback"
  | "viewingRating"
  | "conflictLabel"
  | "conflictParties"
  | "conflictPartiesPlaceholder"
  | "runConflictCheck"
  | "conflictCheckedAt"
  | "conflictNone"
  | "conflictSummary"
  | "conflictLevels"
  | "conflictClear"
  | "conflictDecline"
  | "conflictDecisions"
> = {
  matchesLabel: "Matches",
  matchScore: (p) => `${p} match`,
  criteriaMet: (met, total) => `${met} of ${total} criteria`,
  criterionMissed: "not met",
  contactMatch: "Contact",
  viewingsLabel: "Viewings",
  viewingStates: {
    requested: "Requested",
    confirmed: "Confirmed",
    done: "Done",
    cancelled: "Cancelled",
    noshow: "No-show",
  },
  viewingAttendees: (n) => (n === 1 ? "1 person" : `${n} people`),
  confirmViewing: "Confirm",
  addFeedback: "Add feedback",
  viewingRating: (n) => `Rated ${n} of 5`,
  conflictLabel: "Conflict check",
  conflictParties: "Parties",
  conflictPartiesPlaceholder: "Add a person or company…",
  runConflictCheck: "Run check",
  conflictCheckedAt: (date) => `Checked ${date}`,
  conflictNone: "No conflicts found",
  conflictSummary: (conflicts, possible) =>
    [
      conflicts ? `${conflicts} conflict${conflicts === 1 ? "" : "s"}` : "",
      possible ? `${possible} possible` : "",
    ]
      .filter(Boolean)
      .join(", "),
  conflictLevels: { possible: "Possible", conflict: "Conflict" },
  conflictClear: "Clear to proceed",
  conflictDecline: "Decline matter",
  conflictDecisions: { cleared: "Cleared to proceed", declined: "Matter declined" },
};

/** Strings of the components in `system.tsx` (0.16). */
export interface UIStrings {
  /** StatusScreen: the heading per `code` ("404", "500", "403", "maintenance", "offline"). */
  statusTitles: Record<string, string>;
  /** StatusScreen: the text under the heading per `code`. */
  statusTexts: Record<string, string>;
  /** StatusScreen: the default actions when `actions` is missing. */
  backToOverview: string;
  contactSupport: string;
  /** StatusScreen: the line with `reference` (a request id). */
  statusReference: (reference: string) => string;
}
export const SYSTEM_STRINGS: Pick<
  UIStrings,
  "statusTitles" | "statusTexts" | "backToOverview" | "contactSupport" | "statusReference"
> = {
  statusTitles: {
    "404": "Page not found",
    "500": "Something broke on our side",
    maintenance: "Back in a few minutes",
    offline: "You’re offline",
    "403": "You don’t have access",
  },
  statusTexts: {
    "404": "The link may be old, or the page moved. Nothing is broken on your side.",
    "500": "We’ve been notified and are on it. Your data is safe; try again in a minute.",
    maintenance: "We’re upgrading the database. Everything you saved is safe.",
    offline: "Changes are kept on this device and sync when you’re back.",
    "403": "Ask a workspace owner to invite you to this area.",
  },
  backToOverview: "Back to overview",
  contactSupport: "Contact support",
  statusReference: (reference) => `Reference ${reference}`,
};

/** The English defaults: every group together. */
export const DEFAULT_STRINGS: UIStrings = /* @__PURE__ */ Object.assign(
  {},
  SHARED_STRINGS,
  ADMIN_STRINGS,
  AGENTS_STRINGS,
  APP_CHROME_STRINGS,
  APPROVALS_STRINGS,
  BUILDING_BLOCKS_STRINGS,
  CHARTS_STRINGS,
  CHAT_STRINGS,
  COMMERCE_STRINGS,
  CONNECTED_DATA_STRINGS,
  CONNECTOR_STRINGS,
  CRM_STRINGS,
  SALES_STRINGS,
  INDUSTRY_STRINGS,
  DATA_DISPLAY_STRINGS,
  DATA_TABLE_STRINGS,
  DEVELOPER_STRINGS,
  FEEDBACK_STRINGS,
  FORM_STRINGS,
  FORMS_STRINGS,
  HOUSEHOLD_STRINGS,
  LIFE_STRINGS,
  MAIL_STRINGS,
  MEDIA_STRINGS,
  NAVIGATION_STRINGS,
  OPERATIONS_STRINGS,
  PREVIEWS_STRINGS,
  PRIMITIVES_STRINGS,
  REAL_ESTATE_STRINGS,
  RICH_TEXT_EDITOR_STRINGS,
  SELECT_MENU_STRINGS,
  SHELL_STRINGS,
  APPEARANCE_STRINGS,
  COMMON_STRINGS,
  CREATOR_STUDIO_STRINGS,
  CREATOR_POSTS_STRINGS,
  CREATOR_EDIT_STRINGS,
  COORDINATION_STRINGS,
  FRAME_STRINGS,
  APPROVAL_PREVIEWS_STRINGS,
  INFRA_STRINGS,
  CHAT_THREAD_STRINGS,
  CALENDAR_STRINGS,
  WEBMAIL_STRINGS,
  FINANCE_STRINGS,
  FILES_STRINGS,
  BRAND_STUDIO_STRINGS,
  SITE_STRINGS,
  WORKSPACE_STRINGS,
  SYSTEM_STRINGS,
);

/**
 * A partial set of strings for `UIProvider messages`. Groups (such as `agentStatus`) can be
 * partial too: what is left out keeps its value.
 */
export type UIMessages = {
  [K in keyof UIStrings]?: UIStrings[K] extends (...args: never[]) => unknown
    ? UIStrings[K]
    : UIStrings[K] extends object
      ? Partial<UIStrings[K]>
      : UIStrings[K];
};

const isGroup = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

/** `base` with `messages` applied; groups (such as `agentStatus`) are merged one level deep. */
export function mergeStrings(base: UIStrings, messages: UIMessages): UIStrings {
  return mergeMessages(base, messages) as UIStrings;
}

/** Two partial sets merged, the second on top (what nested `UIProvider`s do). */
export function mergeMessages(base: UIMessages, messages: UIMessages): UIMessages {
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(messages)) {
    if (v === undefined || v === null) continue;
    const prev = out[k];
    out[k] = isGroup(prev) && isGroup(v) ? { ...prev, ...v } : v;
  }
  return out as UIMessages;
}
