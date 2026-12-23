export interface ProblemHypothesisForm {
  regionalResearchGap: string;
  researchQuestions: string;
  interventionHypothesis: string;
  farmerSampleCriteria: string;
  childCohortCriteria: string;
}

export interface LiteratureMatrixRow {
  id: string;
  authorYear: string;
  region: string;
  interventionType: string;
  hazWazImpact: string;
  studyGap: string;
}

export interface UpstreamDairyRow {
  id: string;
  villageGroupId: string;
  lactatingCows: string;
  baselineYieldLiters: string;
  interventionYieldLiters: string;
  spoilagePercent: string;
}

export interface DownstreamNutritionRow {
  id: string;
  cohortPostId: string;
  ageGroup: '6–11 mo' | '12–23 mo' | '24–35 mo' | '36–59 mo';
  milkIntakeMl: string;
  baselineHaz: string;
  endlineHaz: string;
}

export interface StakeholderRow {
  id: string;
  organization: string;
  roleResponsibility: string;
  focalPoint: string;
  coordinationCadence: string;
}

export interface EthicsChecklistItem {
  id: string;
  key: 'ethical_clearance' | 'informed_consent' | 'tool_calibration' | 'aflatoxin_testing';
  label: string;
  description: string;
  completed: boolean;
  verificationNote: string;
}

export interface DairyStuntingInstrumentsState {
  problemForm: ProblemHypothesisForm;
  literatureMatrix: LiteratureMatrixRow[];
  upstreamLogs: UpstreamDairyRow[];
  downstreamLogs: DownstreamNutritionRow[];
  stakeholders: StakeholderRow[];
  ethicsChecklist: EthicsChecklistItem[];
  updatedAt: string;
}
