export type ModuleId =
  | 'dashboard'
  | 'commands'
  | 'packages'
  | 'errors'
  | 'drivers'
  | 'learning'
  | 'community'
  | 'about';

export interface Distro {
  id: string;
  name: string;
  family: string;
  packageManager: 'apt' | 'dnf' | 'pacman' | 'zypper';
  updateCmd: string;
  upgradeCmd: string;
  installPrefix: string;
  searchCmd: string;
  removeCmd: string;
  cleanCmd: string;
  flatpakSetup: string;
  snapSupport: string;
  releaseModel: string;
  beginnerLevel: string;
  tagline: string;
  badge: string;
}

export interface PackageSources {
  apt: string | null;
  dnf: string | null;
  pacman: string | null;
  zypper: string | null;
  flatpak: string | null;
  snap: string | null;
}

export interface LinuxPackage {
  id: string;
  name: string;
  category: string;
  description: string;
  website: string;
  license: string;
  recent: boolean;
  slmDiscovered?: boolean;
  discoveredAt?: string;
  packages: PackageSources;
  notes: Record<string, string>;
}

export interface PackageBundle {
  id: string;
  name: string;
  description: string;
  packageIds: string[];
}

export interface SlmModelMetrics {
  modelName: string;
  architecture: string;
  vocabSize: number;
  embedDim: number;
  numHeads: number;
  parameters: number;
  corpusSize: number;
  trainLoss: number;
  accuracyPct: number;
  lastTrainedAt: string;
}

export interface SlmPrediction {
  intent: string;
  confidence: number;
  topPredictions: { intent: string; score: number }[];
  embeddingNorm: number;
  attentionTokens: number;
  latencyMs: number;
}

export interface SlmSyncEvent {
  timestamp: string;
  distro: string;
  prompt: string;
  matchedPackageIds: string[];
  newlyAddedToLPF: string[];
  slmPrediction: SlmPrediction;
}

export interface SlmCheckupReport {
  id: string;
  timestamp: string;
  trigger: string;
  status: 'healthy' | 'warning';
  totalPackages: number;
  dynamicSlmPackages: number;
  verifiedPackages: number;
  missingSourceWarnings: number;
  distroCount: number;
  slmProbeAccuracyPct: number;
  durationMs: number;
  summary: string;
}

export interface SlmStatus {
  model: SlmModelMetrics;
  totalCommandSyncs: number;
  recentCommandPackages: string[];
  syncEvents: SlmSyncEvent[];
  checkups: SlmCheckupReport[];
  dynamicPackagesCount: number;
  schedulerActive: boolean;
  checkupIntervalSec: number;
}

export interface SlmSyncResult {
  syncedCount: number;
  matchedPackageIds: string[];
  newlyAddedToLPF: string[];
  recentCommandPackages: string[];
  slmPrediction: SlmPrediction;
}

export interface ErrorStep {
  title: string;
  command: string;
  note: string;
}

export interface ErrorTemplate {
  id: string;
  title: string;
  patternKeywords: string[];
  sampleInput: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  distros: string[];
  summary: string;
  causes: string[];
  steps: ErrorStep[];
  risk: string;
}

export interface DriverEntry {
  id: string;
  category: string;
  hardware: string;
  summary: string;
  kernelNote: string;
  diagnosticCmd: string;
  commandsByDistro: Record<string, string>;
  tips: string[];
}

export interface GamingTitle {
  title: string;
  rating: string;
  antiCheat: string;
  launcher: string;
  recommendedProton: string;
  launchOptions: string;
  notes: string;
}

export interface GamingOptimization {
  name: string;
  command: string;
  impact: string;
  description: string;
}

export interface LearningLesson {
  cmd: string;
  explain: string;
}

export interface LearningQuiz {
  question: string;
  options: string[];
  answerIndex: number;
}

export interface LearningModule {
  id: string;
  title: string;
  level: string;
  duration: string;
  summary: string;
  lessons: LearningLesson[];
  quiz: LearningQuiz;
}

export interface PopularCommand {
  title: string;
  description: string;
  byDistro: Record<string, string>;
}

export interface CommunityPost {
  id: string;
  title: string;
  author: string;
  distro: string;
  category: string;
  votes: number;
  createdAt: string;
  summary: string;
  command: string;
  steps: string[];
}

export interface BootstrapData {
  distros: Distro[];
  packages: LinuxPackage[];
  packageBundles: PackageBundle[];
  errorTemplates: ErrorTemplate[];
  drivers: DriverEntry[];
  gamingTitles: GamingTitle[];
  gamingOptimizations: GamingOptimization[];
  learningModules: LearningModule[];
  popularCommands: PopularCommand[];
  communityPosts: CommunityPost[];
  slmStatus: SlmStatus;
  networkIps: string[];
}

export interface CommandResponse {
  ok: boolean;
  error?: string;
  intent: string;
  distro: Distro;
  distroDetectedInPrompt: boolean;
  command: string;
  syntax: string;
  explanation: string;
  breakdown: { token: string; meaning: string }[];
  steps: string[];
  riskLevel: 'low' | 'medium' | 'high';
  risks: string[];
  alternatives: { label: string; command: string }[];
  validated: boolean;
  slmSync?: SlmSyncResult;
  packages?: LinuxPackage[];
  slmStatus?: SlmStatus;
}

export interface PackageScriptResponse {
  ok: boolean;
  error?: string;
  distro: Distro;
  count: number;
  script: string;
  oneLiner: string;
  instructions: string[];
  warnings: string[];
}

export interface ErrorDecodeResponse {
  ok: boolean;
  error?: string;
  matched: boolean;
  distro: Distro;
  id?: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  category: string;
  summary: string;
  causes: string[];
  steps: ErrorStep[];
  risk: string;
  related?: { id: string; title: string; category: string }[];
  slmPrediction?: SlmPrediction;
}

export interface SearchResultItem {
  type: string;
  module: ModuleId;
  id: string;
  title: string;
  subtitle: string;
}
