export type FieldColumnType = 'text' | 'number' | 'select';

export interface InstrumentColumnDef {
  key: string;
  label: string;
  type: FieldColumnType;
  placeholder?: string;
  options?: string[];
  step?: string;
  min?: string;
  max?: string;
  mono?: boolean;
  multiline?: boolean;
  widthClass?: string;
}

export type MetricAggregation =
  | {
      kind: 'sum';
      source: 'upstream' | 'downstream';
      key: string;
      label: string;
      unit?: string;
      digits?: number;
    }
  | {
      kind: 'avg';
      source: 'upstream' | 'downstream';
      key: string;
      label: string;
      unit?: string;
      digits?: number;
    }
  | {
      kind: 'delta_pct';
      source: 'upstream' | 'downstream';
      baseKey: string;
      nextKey: string;
      label: string;
    }
  | {
      kind: 'mean_diff';
      source: 'upstream' | 'downstream';
      baseKey: string;
      nextKey: string;
      label: string;
      unit?: string;
      digits?: number;
    };

export interface ProjectInstrumentConfig {
  slug: string;
  problemLabels: {
    gapPlaceholder: string;
    questionPlaceholder: string;
    hypothesisLabel: string;
    hypothesisPlaceholder: string;
    sampleALabel: string;
    sampleADefault: string;
    sampleBLabel: string;
    sampleBDefault: string;
  };
  literatureColumns: [
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef
  ];
  upstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  downstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  summaryMetrics: [MetricAggregation, MetricAggregation, MetricAggregation, MetricAggregation];
  defaultStakeholders: Array<{
    organization: string;
    roleResponsibility: string;
    coordinationCadence: string;
  }>;
  defaultEthics: Array<{
    label: string;
    description: string;
  }>;
}

export interface GenericTableRow {
  id: string;
  values: Record<string, string>;
}

export interface GenericInstrumentsState {
  problemForm: {
    regionalResearchGap: string;
    researchQuestions: string;
    interventionHypothesis: string;
    sampleACriteria: string;
    sampleBCriteria: string;
  };
  literatureRows: GenericTableRow[];
  upstreamRows: GenericTableRow[];
  downstreamRows: GenericTableRow[];
  stakeholders: Array<{
    id: string;
    organization: string;
    roleResponsibility: string;
    focalPoint: string;
    coordinationCadence: string;
  }>;
  ethicsChecklist: Array<{
    id: string;
    label: string;
    description: string;
    completed: boolean;
    verificationNote: string;
  }>;
  updatedAt: string;
}
