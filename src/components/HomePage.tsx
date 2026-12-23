import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import {
  ALL_PROJECTS,
  CLUSTER1_PROJECTS,
  CLUSTER2_PROJECTS,
  CLUSTER3_PROJECTS,
  CLUSTER4_PROJECTS,
  CLUSTER5_PROJECTS,
  CLUSTER6_PROJECTS,
  CLUSTER7_PROJECTS,
  CLUSTER8_PROJECTS,
  CLUSTER9_PROJECTS,
  CLUSTER10_PROJECTS,
  CLUSTER11_PROJECTS,
  CLUSTER12_PROJECTS,
  CLUSTER13_PROJECTS,
  CLUSTER14_PROJECTS,
  CLUSTER15_PROJECTS,
  CLUSTER16_PROJECTS,
  CLUSTER17_PROJECTS,
  CLUSTER18_PROJECTS,
  CLUSTER19_PROJECTS,
  CLUSTER20_PROJECTS,
  CLUSTER21_PROJECTS,
  CLUSTER22_PROJECTS,
  CLUSTER23_PROJECTS,
  CLUSTER24_PROJECTS,
  CLUSTER25_PROJECTS,
  CLUSTER26_PROJECTS,
  CLUSTER27_PROJECTS,
  CLUSTER28_PROJECTS,
  CLUSTER29_PROJECTS,
  CLUSTER30_PROJECTS,
  CLUSTER31_PROJECTS,
  CLUSTER32_PROJECTS,
  CLUSTER33_PROJECTS,
  CLUSTER34_PROJECTS,
  CLUSTER35_PROJECTS,
  CLUSTER36_PROJECTS,
  CLUSTER37_PROJECTS,
  CLUSTER38_PROJECTS,
  CLUSTER39_PROJECTS,
  CLUSTER40_PROJECTS,
  CLUSTER41_PROJECTS,
  CLUSTER42_PROJECTS,
  CLUSTER43_PROJECTS,
  CLUSTER44_PROJECTS,
  CLUSTER45_PROJECTS,
  CLUSTER46_PROJECTS,
  CLUSTER47_PROJECTS,
  CLUSTER48_PROJECTS,
  CLUSTER49_PROJECTS,
  CLUSTER50_PROJECTS,
  CLUSTER51_PROJECTS,
  CLUSTER52_PROJECTS,
  CLUSTER53_PROJECTS,
  CLUSTER54_PROJECTS,
  CLUSTER55_PROJECTS,
  CLUSTER56_PROJECTS,
  CLUSTER57_PROJECTS,
  CLUSTER58_PROJECTS,
  CLUSTER59_PROJECTS,
  CLUSTER60_PROJECTS,
  CLUSTER61_PROJECTS,
  CLUSTER62_PROJECTS,
  CLUSTER63_PROJECTS,
  CLUSTER64_PROJECTS,
  CLUSTER65_PROJECTS,
  CLUSTER66_PROJECTS,
  CLUSTER67_PROJECTS,
  CLUSTER68_PROJECTS,
  CLUSTER69_PROJECTS,
  CLUSTER70_PROJECTS,
  CLUSTER71_PROJECTS,
  CLUSTER72_PROJECTS,
  CLUSTER73_PROJECTS,
  CLUSTER74_PROJECTS,
  CLUSTER75_PROJECTS,
  CLUSTER76_PROJECTS,
  CLUSTER77_PROJECTS,
  CLUSTER78_PROJECTS,
  CLUSTER79_PROJECTS,
  CLUSTER80_PROJECTS,
  CLUSTER81_PROJECTS,
  CLUSTER82_PROJECTS,
  CLUSTER83_PROJECTS,
  CLUSTER84_PROJECTS,
  CLUSTER85_PROJECTS,
  CLUSTER86_PROJECTS,
  CLUSTER87_PROJECTS,
  CLUSTER88_PROJECTS,
  CLUSTER_89_PROJECTS,
  CLUSTER_90_PROJECTS,
  CLUSTER_91_PROJECTS,
  CLUSTER_92_PROJECTS,
  CLUSTER_93_PROJECTS,
  CLUSTER_94_PROJECTS,
  CLUSTER_95_PROJECTS,
  CLUSTER_96_PROJECTS,
  CLUSTER_141_PROJECTS,
  CLUSTER_142_PROJECTS,
  CLUSTER_143_PROJECTS,
  CLUSTER_144_PROJECTS,
  CLUSTER_145_PROJECTS,
  CLUSTER_146_PROJECTS,
  CLUSTER_147_PROJECTS,
  CLUSTER_148_PROJECTS,
  CLUSTER_149_PROJECTS,
  CLUSTER_150_PROJECTS,
  CLUSTER_97_PROJECTS,
  CLUSTER_98_PROJECTS,
  CLUSTER_99_PROJECTS,
  CLUSTER_100_PROJECTS,
  CLUSTER_101_PROJECTS,
  CLUSTER_102_PROJECTS,
  CLUSTER_103_PROJECTS,
  CLUSTER_104_PROJECTS,
  CLUSTER_105_PROJECTS,
  CLUSTER_106_PROJECTS,
  CLUSTER_107_PROJECTS,
  CLUSTER_108_PROJECTS,
  CLUSTER_109_PROJECTS,
  CLUSTER_110_PROJECTS,
  CLUSTER_111_PROJECTS,
  CLUSTER_112_PROJECTS,
  GROUP1_PROJECTS,
  RESEARCH_PILLARS,
} from '../data/group1Projects';
import {
  CLUSTER_1_DESCRIPTION,
  CLUSTER_1_LABEL,
  CLUSTER_1_SHORT_LABEL,
} from '../data/cluster1Projects';
import {
  CLUSTER_2_DESCRIPTION,
  CLUSTER_2_LABEL,
  CLUSTER_2_SHORT_LABEL,
} from '../data/cluster2Projects';
import {
  CLUSTER_3_DESCRIPTION,
  CLUSTER_3_LABEL,
  CLUSTER_3_SHORT_LABEL,
} from '../data/cluster3Projects';
import {
  CLUSTER_4_DESCRIPTION,
  CLUSTER_4_LABEL,
  CLUSTER_4_SHORT_LABEL,
} from '../data/cluster4Projects';
import {
  CLUSTER_5_DESCRIPTION,
  CLUSTER_5_LABEL,
  CLUSTER_5_SHORT_LABEL,
} from '../data/cluster5Projects';
import {
  CLUSTER_6_DESCRIPTION,
  CLUSTER_6_LABEL,
  CLUSTER_6_SHORT_LABEL,
} from '../data/cluster6Projects';
import {
  CLUSTER_7_DESCRIPTION,
  CLUSTER_7_LABEL,
  CLUSTER_7_SHORT_LABEL,
} from '../data/cluster7Projects';
import {
  CLUSTER_8_DESCRIPTION,
  CLUSTER_8_LABEL,
  CLUSTER_8_SHORT_LABEL,
} from '../data/cluster8Projects';
import {
  CLUSTER_9_DESCRIPTION,
  CLUSTER_9_LABEL,
  CLUSTER_9_SHORT_LABEL,
} from '../data/cluster9Projects';
import {
  CLUSTER_10_DESCRIPTION,
  CLUSTER_10_LABEL,
  CLUSTER_10_SHORT_LABEL,
} from '../data/cluster10Projects';
import {
  CLUSTER_11_DESCRIPTION,
  CLUSTER_11_LABEL,
  CLUSTER_11_SHORT_LABEL,
} from '../data/cluster11Projects';
import {
  CLUSTER_12_DESCRIPTION,
  CLUSTER_12_LABEL,
  CLUSTER_12_SHORT_LABEL,
} from '../data/cluster12Projects';
import {
  CLUSTER_13_DESCRIPTION,
  CLUSTER_13_LABEL,
  CLUSTER_13_SHORT_LABEL,
} from '../data/cluster13Projects';
import {
  CLUSTER_14_DESCRIPTION,
  CLUSTER_14_LABEL,
  CLUSTER_14_SHORT_LABEL,
} from '../data/cluster14Projects';
import {
  CLUSTER_15_DESCRIPTION,
  CLUSTER_15_LABEL,
  CLUSTER_15_SHORT_LABEL,
} from '../data/cluster15Projects';
import {
  CLUSTER_16_DESCRIPTION,
  CLUSTER_16_LABEL,
  CLUSTER_16_SHORT_LABEL,
} from '../data/cluster16Projects';
import {
  CLUSTER_17_DESCRIPTION,
  CLUSTER_17_LABEL,
  CLUSTER_17_SHORT_LABEL,
} from '../data/cluster17Projects';
import {
  CLUSTER_18_DESCRIPTION,
  CLUSTER_18_LABEL,
  CLUSTER_18_SHORT_LABEL,
} from '../data/cluster18Projects';
import {
  CLUSTER_19_DESCRIPTION,
  CLUSTER_19_LABEL,
  CLUSTER_19_SHORT_LABEL,
} from '../data/cluster19Projects';
import {
  CLUSTER_20_DESCRIPTION,
  CLUSTER_20_LABEL,
  CLUSTER_20_SHORT_LABEL,
} from '../data/cluster20Projects';
import {
  CLUSTER_21_DESCRIPTION,
  CLUSTER_21_LABEL,
  CLUSTER_21_SHORT_LABEL,
} from '../data/cluster21Projects';
import {
  CLUSTER_22_DESCRIPTION,
  CLUSTER_22_LABEL,
  CLUSTER_22_SHORT_LABEL,
} from '../data/cluster22Projects';
import {
  CLUSTER_23_DESCRIPTION,
  CLUSTER_23_LABEL,
  CLUSTER_23_SHORT_LABEL,
} from '../data/cluster23Projects';
import {
  CLUSTER_24_DESCRIPTION,
  CLUSTER_24_LABEL,
  CLUSTER_24_SHORT_LABEL,
} from '../data/cluster24Projects';
import {
  CLUSTER_25_DESCRIPTION,
  CLUSTER_25_LABEL,
  CLUSTER_25_SHORT_LABEL,
} from '../data/cluster25Projects';
import {
  CLUSTER_26_DESCRIPTION,
  CLUSTER_26_LABEL,
  CLUSTER_26_SHORT_LABEL,
} from '../data/cluster26Projects';
import {
  CLUSTER_27_DESCRIPTION,
  CLUSTER_27_LABEL,
  CLUSTER_27_SHORT_LABEL,
} from '../data/cluster27Projects';
import {
  CLUSTER_28_DESCRIPTION,
  CLUSTER_28_LABEL,
  CLUSTER_28_SHORT_LABEL,
} from '../data/cluster28Projects';
import {
  CLUSTER_29_DESCRIPTION,
  CLUSTER_29_LABEL,
  CLUSTER_29_SHORT_LABEL,
} from '../data/cluster29Projects';
import {
  CLUSTER_30_DESCRIPTION,
  CLUSTER_30_LABEL,
  CLUSTER_30_SHORT_LABEL,
} from '../data/cluster30Projects';
import {
  CLUSTER_31_DESCRIPTION,
  CLUSTER_31_LABEL,
  CLUSTER_31_SHORT_LABEL,
} from '../data/cluster31Projects';
import {
  CLUSTER_32_DESCRIPTION,
  CLUSTER_32_LABEL,
  CLUSTER_32_SHORT_LABEL,
} from '../data/cluster32Projects';
import {
  CLUSTER_33_DESCRIPTION,
  CLUSTER_33_LABEL,
  CLUSTER_33_SHORT_LABEL,
} from '../data/cluster33Projects';
import {
  CLUSTER_34_DESCRIPTION,
  CLUSTER_34_LABEL,
  CLUSTER_34_SHORT_LABEL,
} from '../data/cluster34Projects';
import {
  CLUSTER_35_DESCRIPTION,
  CLUSTER_35_LABEL,
  CLUSTER_35_SHORT_LABEL,
} from '../data/cluster35Projects';
import {
  CLUSTER_36_DESCRIPTION,
  CLUSTER_36_LABEL,
  CLUSTER_36_SHORT_LABEL,
} from '../data/cluster36Projects';
import {
  CLUSTER_37_DESCRIPTION,
  CLUSTER_37_LABEL,
  CLUSTER_37_SHORT_LABEL,
} from '../data/cluster37Projects';
import {
  CLUSTER_38_DESCRIPTION,
  CLUSTER_38_LABEL,
  CLUSTER_38_SHORT_LABEL,
} from '../data/cluster38Projects';
import {
  CLUSTER_39_DESCRIPTION,
  CLUSTER_39_LABEL,
  CLUSTER_39_SHORT_LABEL,
} from '../data/cluster39Projects';
import {
  CLUSTER_40_DESCRIPTION,
  CLUSTER_40_LABEL,
  CLUSTER_40_SHORT_LABEL,
} from '../data/cluster40Projects';
import {
  CLUSTER_41_DESCRIPTION,
  CLUSTER_41_LABEL,
  CLUSTER_41_SHORT_LABEL,
} from '../data/cluster41Projects';
import {
  CLUSTER_42_DESCRIPTION,
  CLUSTER_42_LABEL,
  CLUSTER_42_SHORT_LABEL,
} from '../data/cluster42Projects';
import {
  CLUSTER_43_DESCRIPTION,
  CLUSTER_43_LABEL,
  CLUSTER_43_SHORT_LABEL,
} from '../data/cluster43Projects';
import {
  CLUSTER_44_DESCRIPTION,
  CLUSTER_44_LABEL,
  CLUSTER_44_SHORT_LABEL,
} from '../data/cluster44Projects';
import {
  CLUSTER_45_DESCRIPTION,
  CLUSTER_45_LABEL,
  CLUSTER_45_SHORT_LABEL,
} from '../data/cluster45Projects';
import {
  CLUSTER_46_DESCRIPTION,
  CLUSTER_46_LABEL,
  CLUSTER_46_SHORT_LABEL,
} from '../data/cluster46Projects';
import {
  CLUSTER_47_DESCRIPTION,
  CLUSTER_47_LABEL,
  CLUSTER_47_SHORT_LABEL,
} from '../data/cluster47Projects';
import {
  CLUSTER_48_DESCRIPTION,
  CLUSTER_48_LABEL,
  CLUSTER_48_SHORT_LABEL,
} from '../data/cluster48Projects';
import {
  CLUSTER_49_DESCRIPTION,
  CLUSTER_49_LABEL,
  CLUSTER_49_SHORT_LABEL,
} from '../data/cluster49Projects';
import {
  CLUSTER_50_DESCRIPTION,
  CLUSTER_50_LABEL,
  CLUSTER_50_SHORT_LABEL,
} from '../data/cluster50Projects';
import {
  CLUSTER_51_DESCRIPTION,
  CLUSTER_51_LABEL,
  CLUSTER_51_SHORT_LABEL,
} from '../data/cluster51Projects';
import {
  CLUSTER_52_DESCRIPTION,
  CLUSTER_52_LABEL,
  CLUSTER_52_SHORT_LABEL,
} from '../data/cluster52Projects';
import {
  CLUSTER_53_DESCRIPTION,
  CLUSTER_53_LABEL,
  CLUSTER_53_SHORT_LABEL,
} from '../data/cluster53Projects';
import {
  CLUSTER_54_DESCRIPTION,
  CLUSTER_54_LABEL,
  CLUSTER_54_SHORT_LABEL,
} from '../data/cluster54Projects';
import {
  CLUSTER_55_DESCRIPTION,
  CLUSTER_55_LABEL,
  CLUSTER_55_SHORT_LABEL,
} from '../data/cluster55Projects';
import {
  CLUSTER_56_DESCRIPTION,
  CLUSTER_56_LABEL,
  CLUSTER_56_SHORT_LABEL,
} from '../data/cluster56Projects';
import {
  CLUSTER_57_DESCRIPTION,
  CLUSTER_57_LABEL,
  CLUSTER_57_SHORT_LABEL,
} from '../data/cluster57Projects';
import {
  CLUSTER_58_DESCRIPTION,
  CLUSTER_58_LABEL,
  CLUSTER_58_SHORT_LABEL,
} from '../data/cluster58Projects';
import {
  CLUSTER_59_DESCRIPTION,
  CLUSTER_59_LABEL,
  CLUSTER_59_SHORT_LABEL,
} from '../data/cluster59Projects';
import {
  CLUSTER_60_DESCRIPTION,
  CLUSTER_60_LABEL,
  CLUSTER_60_SHORT_LABEL,
} from '../data/cluster60Projects';
import {
  CLUSTER_61_DESCRIPTION,
  CLUSTER_61_LABEL,
  CLUSTER_61_SHORT_LABEL,
} from '../data/cluster61Projects';
import {
  CLUSTER_62_DESCRIPTION,
  CLUSTER_62_LABEL,
  CLUSTER_62_SHORT_LABEL,
} from '../data/cluster62Projects';
import {
  CLUSTER_63_DESCRIPTION,
  CLUSTER_63_LABEL,
  CLUSTER_63_SHORT_LABEL,
} from '../data/cluster63Projects';
import {
  CLUSTER_64_DESCRIPTION,
  CLUSTER_64_LABEL,
  CLUSTER_64_SHORT_LABEL,
} from '../data/cluster64Projects';
import {
  CLUSTER_65_DESCRIPTION,
  CLUSTER_65_LABEL,
  CLUSTER_65_SHORT_LABEL,
} from '../data/cluster65Projects';
import {
  CLUSTER_66_DESCRIPTION,
  CLUSTER_66_LABEL,
  CLUSTER_66_SHORT_LABEL,
} from '../data/cluster66Projects';
import {
  CLUSTER_67_DESCRIPTION,
  CLUSTER_67_LABEL,
  CLUSTER_67_SHORT_LABEL,
} from '../data/cluster67Projects';
import {
  CLUSTER_68_DESCRIPTION,
  CLUSTER_68_LABEL,
  CLUSTER_68_SHORT_LABEL,
} from '../data/cluster68Projects';
import {
  CLUSTER_69_DESCRIPTION,
  CLUSTER_69_LABEL,
  CLUSTER_69_SHORT_LABEL,
} from '../data/cluster69Projects';
import {
  CLUSTER_70_DESCRIPTION,
  CLUSTER_70_LABEL,
  CLUSTER_70_SHORT_LABEL,
} from '../data/cluster70Projects';
import {
  CLUSTER_71_DESCRIPTION,
  CLUSTER_71_LABEL,
  CLUSTER_71_SHORT_LABEL,
} from '../data/cluster71Projects';
import {
  CLUSTER_72_DESCRIPTION,
  CLUSTER_72_LABEL,
  CLUSTER_72_SHORT_LABEL,
} from '../data/cluster72Projects';
import {
  CLUSTER_73_DESCRIPTION,
  CLUSTER_73_LABEL,
  CLUSTER_73_SHORT_LABEL,
} from '../data/cluster73Projects';
import {
  CLUSTER_74_DESCRIPTION,
  CLUSTER_74_LABEL,
  CLUSTER_74_SHORT_LABEL,
} from '../data/cluster74Projects';
import {
  CLUSTER_75_DESCRIPTION,
  CLUSTER_75_LABEL,
  CLUSTER_75_SHORT_LABEL,
} from '../data/cluster75Projects';
import {
  CLUSTER_76_DESCRIPTION,
  CLUSTER_76_LABEL,
  CLUSTER_76_SHORT_LABEL,
} from '../data/cluster76Projects';
import {
  CLUSTER_77_DESCRIPTION,
  CLUSTER_77_LABEL,
  CLUSTER_77_SHORT_LABEL,
} from '../data/cluster77Projects';
import {
  CLUSTER_78_DESCRIPTION,
  CLUSTER_78_LABEL,
  CLUSTER_78_SHORT_LABEL,
} from '../data/cluster78Projects';
import {
  CLUSTER_79_DESCRIPTION,
  CLUSTER_79_LABEL,
  CLUSTER_79_SHORT_LABEL,
} from '../data/cluster79Projects';
import {
  CLUSTER_80_DESCRIPTION,
  CLUSTER_80_LABEL,
  CLUSTER_80_SHORT_LABEL,
} from '../data/cluster80Projects';
import {
  CLUSTER_81_DESCRIPTION,
  CLUSTER_81_LABEL,
  CLUSTER_81_SHORT_LABEL,
} from '../data/cluster81Projects';
import {
  CLUSTER_82_DESCRIPTION,
  CLUSTER_82_LABEL,
  CLUSTER_82_SHORT_LABEL,
} from '../data/cluster82Projects';
import {
  CLUSTER_83_DESCRIPTION,
  CLUSTER_83_LABEL,
  CLUSTER_83_SHORT_LABEL,
} from '../data/cluster83Projects';
import {
  CLUSTER_84_DESCRIPTION,
  CLUSTER_84_LABEL,
  CLUSTER_84_SHORT_LABEL,
} from '../data/cluster84Projects';
import {
  CLUSTER_85_DESCRIPTION,
  CLUSTER_85_LABEL,
  CLUSTER_85_SHORT_LABEL,
} from '../data/cluster85Projects';
import {
  CLUSTER_86_DESCRIPTION,
  CLUSTER_86_LABEL,
  CLUSTER_86_SHORT_LABEL,
} from '../data/cluster86Projects';
import {
  CLUSTER_87_DESCRIPTION,
  CLUSTER_87_LABEL,
  CLUSTER_87_SHORT_LABEL,
} from '../data/cluster87Projects';
import {
  CLUSTER_88_DESCRIPTION,
  CLUSTER_88_LABEL,
  CLUSTER_88_SHORT_LABEL,
} from '../data/cluster88Projects';
import {
  CLUSTER_89_DESCRIPTION,
  CLUSTER_89_LABEL,
  CLUSTER_89_SHORT_LABEL,
} from '../data/cluster89Projects';
import {
  CLUSTER_90_DESCRIPTION,
  CLUSTER_90_LABEL,
  CLUSTER_90_SHORT_LABEL,
} from '../data/cluster90Projects';
import {
  CLUSTER_91_DESCRIPTION,
  CLUSTER_91_LABEL,
  CLUSTER_91_SHORT_LABEL,
} from '../data/cluster91Projects';
import {
  CLUSTER_92_DESCRIPTION,
  CLUSTER_92_LABEL,
  CLUSTER_92_SHORT_LABEL,
} from '../data/cluster92Projects';
import {
  CLUSTER_93_DESCRIPTION,
  CLUSTER_93_LABEL,
  CLUSTER_93_SHORT_LABEL,
} from '../data/cluster93Projects';
import {
  CLUSTER_94_DESCRIPTION,
  CLUSTER_94_LABEL,
  CLUSTER_94_SHORT_LABEL,
} from '../data/cluster94Projects';
import {
  CLUSTER_95_DESCRIPTION,
  CLUSTER_95_LABEL,
  CLUSTER_95_SHORT_LABEL,
} from '../data/cluster95Projects';
import {
  CLUSTER_96_DESCRIPTION,
  CLUSTER_96_LABEL,
  CLUSTER_96_SHORT_LABEL,
} from '../data/cluster96Projects';
import {
  CLUSTER_141_DESCRIPTION,
  CLUSTER_141_LABEL,
  CLUSTER_141_SHORT_LABEL,
} from '../data/cluster141Projects';
import {
  CLUSTER_142_DESCRIPTION,
  CLUSTER_142_LABEL,
  CLUSTER_142_SHORT_LABEL,
} from '../data/cluster142Projects';
import {
  CLUSTER_143_DESCRIPTION,
  CLUSTER_143_LABEL,
  CLUSTER_143_SHORT_LABEL,
} from '../data/cluster143Projects';
import {
  CLUSTER_144_DESCRIPTION,
  CLUSTER_144_LABEL,
  CLUSTER_144_SHORT_LABEL,
} from '../data/cluster144Projects';
import {
  CLUSTER_145_DESCRIPTION,
  CLUSTER_145_LABEL,
  CLUSTER_145_SHORT_LABEL,
} from '../data/cluster145Projects';
import {
  CLUSTER_146_DESCRIPTION,
  CLUSTER_146_LABEL,
  CLUSTER_146_SHORT_LABEL,
} from '../data/cluster146Projects';
import {
  CLUSTER_147_DESCRIPTION,
  CLUSTER_147_LABEL,
  CLUSTER_147_SHORT_LABEL,
} from '../data/cluster147Projects';
import {
  CLUSTER_148_DESCRIPTION,
  CLUSTER_148_LABEL,
  CLUSTER_148_SHORT_LABEL,
} from '../data/cluster148Projects';
import {
  CLUSTER_149_DESCRIPTION,
  CLUSTER_149_LABEL,
  CLUSTER_149_SHORT_LABEL,
} from '../data/cluster149Projects';
import {
  CLUSTER_150_DESCRIPTION,
  CLUSTER_150_LABEL,
  CLUSTER_150_SHORT_LABEL,
} from '../data/cluster150Projects';
import {
  CLUSTER_97_DESCRIPTION,
  CLUSTER_97_LABEL,
  CLUSTER_97_SHORT_LABEL,
} from '../data/cluster97Projects';
import {
  CLUSTER_98_DESCRIPTION,
  CLUSTER_98_LABEL,
  CLUSTER_98_SHORT_LABEL,
} from '../data/cluster98Projects';
import {
  CLUSTER_99_DESCRIPTION,
  CLUSTER_99_LABEL,
  CLUSTER_99_SHORT_LABEL,
} from '../data/cluster99Projects';
import {
  CLUSTER_100_DESCRIPTION,
  CLUSTER_100_LABEL,
  CLUSTER_100_SHORT_LABEL,
} from '../data/cluster100Projects';
import {
  CLUSTER_101_DESCRIPTION,
  CLUSTER_101_LABEL,
  CLUSTER_101_SHORT_LABEL,
} from '../data/cluster101Projects';
import {
  CLUSTER_102_DESCRIPTION,
  CLUSTER_102_LABEL,
  CLUSTER_102_SHORT_LABEL,
} from '../data/cluster102Projects';
import {
  CLUSTER_103_DESCRIPTION,
  CLUSTER_103_LABEL,
  CLUSTER_103_SHORT_LABEL,
} from '../data/cluster103Projects';
import {
  CLUSTER_104_DESCRIPTION,
  CLUSTER_104_LABEL,
  CLUSTER_104_SHORT_LABEL,
} from '../data/cluster104Projects';
import {
  CLUSTER_105_DESCRIPTION,
  CLUSTER_105_LABEL,
  CLUSTER_105_SHORT_LABEL,
} from '../data/cluster105Projects';
import {
  CLUSTER_106_DESCRIPTION,
  CLUSTER_106_LABEL,
  CLUSTER_106_SHORT_LABEL,
} from '../data/cluster106Projects';
import {
  CLUSTER_107_DESCRIPTION,
  CLUSTER_107_LABEL,
  CLUSTER_107_SHORT_LABEL,
} from '../data/cluster107Projects';
import {
  CLUSTER_108_DESCRIPTION,
  CLUSTER_108_LABEL,
  CLUSTER_108_SHORT_LABEL,
} from '../data/cluster108Projects';
import {
  CLUSTER_109_DESCRIPTION,
  CLUSTER_109_LABEL,
  CLUSTER_109_SHORT_LABEL,
} from '../data/cluster109Projects';
import {
  CLUSTER_110_DESCRIPTION,
  CLUSTER_110_LABEL,
  CLUSTER_110_SHORT_LABEL,
} from '../data/cluster110Projects';
import {
  CLUSTER_111_DESCRIPTION,
  CLUSTER_111_LABEL,
  CLUSTER_111_SHORT_LABEL,
} from '../data/cluster111Projects';
import {
  CLUSTER_112_DESCRIPTION,
  CLUSTER_112_LABEL,
  CLUSTER_112_SHORT_LABEL,
} from '../data/cluster112Projects';
import { GROUP1_AGENTS, PAPER_SECTION_META } from '../data/agents';
import { PillarId, ResearchProject } from '../types/research';
import { ProjectStatus, getSavedProgressSnapshot } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

export function HomePage() {
  const [activeCollection, setActiveCollection] = useState<
    | 'cluster112'
    | 'cluster111'
    | 'cluster110'
    | 'cluster109'
    | 'cluster108'
    | 'cluster107'
    | 'cluster106'
    | 'cluster105'
    | 'cluster104'
    | 'cluster103'
    | 'cluster102'
    | 'cluster101'
    | 'cluster100'
    | 'cluster99'
    | 'cluster98'
    | 'cluster97'
    | 'cluster150'
    | 'cluster149'
    | 'cluster148'
    | 'cluster147'
    | 'cluster146'
    | 'cluster145'
    | 'cluster144'
    | 'cluster143'
    | 'cluster142'
    | 'cluster141'
    | 'cluster96'
    | 'cluster95'
    | 'cluster94'
    | 'cluster93'
    | 'cluster92'
    | 'cluster91'
    | 'cluster90'
    | 'cluster89'
    | 'cluster88'
    | 'cluster87'
    | 'cluster86'
    | 'cluster85'
    | 'cluster84'
    | 'cluster83'
    | 'cluster82'
    | 'cluster81'
    | 'cluster80'
    | 'cluster79'
    | 'cluster78'
    | 'cluster77'
    | 'cluster76'
    | 'cluster75'
    | 'cluster74'
    | 'cluster73'
    | 'cluster72'
    | 'cluster71'
    | 'cluster70'
    | 'cluster69'
    | 'cluster68'
    | 'cluster67'
    | 'cluster66'
    | 'cluster65'
    | 'cluster64'
    | 'cluster63'
    | 'cluster62'
    | 'cluster61'
    | 'cluster60'
    | 'cluster59'
    | 'cluster58'
    | 'cluster57'
    | 'cluster56'
    | 'cluster55'
    | 'cluster54'
    | 'cluster53'
    | 'cluster52'
    | 'cluster51'
    | 'cluster50'
    | 'cluster49'
    | 'cluster48'
    | 'cluster47'
    | 'cluster46'
    | 'cluster45'
    | 'cluster44'
    | 'cluster43'
    | 'cluster42'
    | 'cluster41'
    | 'cluster40'
    | 'cluster39'
    | 'cluster38'
    | 'cluster37'
    | 'cluster36'
    | 'cluster35'
    | 'cluster34'
    | 'cluster33'
    | 'cluster32'
    | 'cluster31'
    | 'cluster30'
    | 'cluster29'
    | 'cluster28'
    | 'cluster27'
    | 'cluster26'
    | 'cluster25'
    | 'cluster24'
    | 'cluster23'
    | 'cluster22'
    | 'cluster21'
    | 'cluster20'
    | 'cluster19'
    | 'cluster18'
    | 'cluster17'
    | 'cluster16'
    | 'cluster15'
    | 'cluster14'
    | 'cluster13'
    | 'cluster12'
    | 'cluster11'
    | 'cluster10'
    | 'cluster9'
    | 'cluster8'
    | 'cluster7'
    | 'cluster6'
    | 'cluster5'
    | 'cluster4'
    | 'cluster3'
    | 'cluster2'
    | 'cluster1'
    | 'group1'
    | 'all'
  >('cluster112');
  const [activePillar, setActivePillar] = useState<'all' | PillarId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const progressBySlug = useMemo(() => {
    const map: Record<
      string,
      { filledCount: number; messageCount: number; updatedAt: string | null; status: ProjectStatus }
    > = {};
    for (const p of ALL_PROJECTS) {
      map[p.slug] = getSavedProgressSnapshot(p.slug);
    }
    return map;
  }, []);

  const stats = useMemo(() => {
    const vals = Object.values(progressBySlug);
    return {
      completed: vals.filter((v) => v.status === 'Completed').length,
      inProgress: vals.filter((v) => v.status === 'Draft in Progress').length,
      notStarted: vals.filter((v) => v.status === 'Not Started').length,
    };
  }, [progressBySlug]);

  const sourceProjects: ResearchProject[] = useMemo(() => {
    if (activeCollection === 'cluster112') return CLUSTER_112_PROJECTS;
    if (activeCollection === 'cluster111') return CLUSTER_111_PROJECTS;
    if (activeCollection === 'cluster110') return CLUSTER_110_PROJECTS;
    if (activeCollection === 'cluster109') return CLUSTER_109_PROJECTS;
    if (activeCollection === 'cluster108') return CLUSTER_108_PROJECTS;
    if (activeCollection === 'cluster107') return CLUSTER_107_PROJECTS;
    if (activeCollection === 'cluster106') return CLUSTER_106_PROJECTS;
    if (activeCollection === 'cluster105') return CLUSTER_105_PROJECTS;
    if (activeCollection === 'cluster104') return CLUSTER_104_PROJECTS;
    if (activeCollection === 'cluster103') return CLUSTER_103_PROJECTS;
    if (activeCollection === 'cluster102') return CLUSTER_102_PROJECTS;
    if (activeCollection === 'cluster101') return CLUSTER_101_PROJECTS;
    if (activeCollection === 'cluster100') return CLUSTER_100_PROJECTS;
    if (activeCollection === 'cluster99') return CLUSTER_99_PROJECTS;
    if (activeCollection === 'cluster98') return CLUSTER_98_PROJECTS;
    if (activeCollection === 'cluster97') return CLUSTER_97_PROJECTS;
    if (activeCollection === 'cluster150') return CLUSTER_150_PROJECTS;
    if (activeCollection === 'cluster149') return CLUSTER_149_PROJECTS;
    if (activeCollection === 'cluster148') return CLUSTER_148_PROJECTS;
    if (activeCollection === 'cluster147') return CLUSTER_147_PROJECTS;
    if (activeCollection === 'cluster146') return CLUSTER_146_PROJECTS;
    if (activeCollection === 'cluster145') return CLUSTER_145_PROJECTS;
    if (activeCollection === 'cluster144') return CLUSTER_144_PROJECTS;
    if (activeCollection === 'cluster143') return CLUSTER_143_PROJECTS;
    if (activeCollection === 'cluster142') return CLUSTER_142_PROJECTS;
    if (activeCollection === 'cluster141') return CLUSTER_141_PROJECTS;
    if (activeCollection === 'cluster96') return CLUSTER_96_PROJECTS;
    if (activeCollection === 'cluster95') return CLUSTER_95_PROJECTS;
    if (activeCollection === 'cluster94') return CLUSTER_94_PROJECTS;
    if (activeCollection === 'cluster93') return CLUSTER_93_PROJECTS;
    if (activeCollection === 'cluster92') return CLUSTER_92_PROJECTS;
    if (activeCollection === 'cluster91') return CLUSTER_91_PROJECTS;
    if (activeCollection === 'cluster90') return CLUSTER_90_PROJECTS;
    if (activeCollection === 'cluster89') return CLUSTER_89_PROJECTS;
    if (activeCollection === 'cluster88') return CLUSTER88_PROJECTS;
    if (activeCollection === 'cluster87') return CLUSTER87_PROJECTS;
    if (activeCollection === 'cluster86') return CLUSTER86_PROJECTS;
    if (activeCollection === 'cluster85') return CLUSTER85_PROJECTS;
    if (activeCollection === 'cluster84') return CLUSTER84_PROJECTS;
    if (activeCollection === 'cluster83') return CLUSTER83_PROJECTS;
    if (activeCollection === 'cluster82') return CLUSTER82_PROJECTS;
    if (activeCollection === 'cluster81') return CLUSTER81_PROJECTS;
    if (activeCollection === 'cluster80') return CLUSTER80_PROJECTS;
    if (activeCollection === 'cluster79') return CLUSTER79_PROJECTS;
    if (activeCollection === 'cluster78') return CLUSTER78_PROJECTS;
    if (activeCollection === 'cluster77') return CLUSTER77_PROJECTS;
    if (activeCollection === 'cluster76') return CLUSTER76_PROJECTS;
    if (activeCollection === 'cluster75') return CLUSTER75_PROJECTS;
    if (activeCollection === 'cluster74') return CLUSTER74_PROJECTS;
    if (activeCollection === 'cluster73') return CLUSTER73_PROJECTS;
    if (activeCollection === 'cluster72') return CLUSTER72_PROJECTS;
    if (activeCollection === 'cluster71') return CLUSTER71_PROJECTS;
    if (activeCollection === 'cluster70') return CLUSTER70_PROJECTS;
    if (activeCollection === 'cluster69') return CLUSTER69_PROJECTS;
    if (activeCollection === 'cluster68') return CLUSTER68_PROJECTS;
    if (activeCollection === 'cluster67') return CLUSTER67_PROJECTS;
    if (activeCollection === 'cluster66') return CLUSTER66_PROJECTS;
    if (activeCollection === 'cluster65') return CLUSTER65_PROJECTS;
    if (activeCollection === 'cluster64') return CLUSTER64_PROJECTS;
    if (activeCollection === 'cluster63') return CLUSTER63_PROJECTS;
    if (activeCollection === 'cluster62') return CLUSTER62_PROJECTS;
    if (activeCollection === 'cluster61') return CLUSTER61_PROJECTS;
    if (activeCollection === 'cluster60') return CLUSTER60_PROJECTS;
    if (activeCollection === 'cluster59') return CLUSTER59_PROJECTS;
    if (activeCollection === 'cluster58') return CLUSTER58_PROJECTS;
    if (activeCollection === 'cluster57') return CLUSTER57_PROJECTS;
    if (activeCollection === 'cluster56') return CLUSTER56_PROJECTS;
    if (activeCollection === 'cluster55') return CLUSTER55_PROJECTS;
    if (activeCollection === 'cluster54') return CLUSTER54_PROJECTS;
    if (activeCollection === 'cluster53') return CLUSTER53_PROJECTS;
    if (activeCollection === 'cluster52') return CLUSTER52_PROJECTS;
    if (activeCollection === 'cluster51') return CLUSTER51_PROJECTS;
    if (activeCollection === 'cluster50') return CLUSTER50_PROJECTS;
    if (activeCollection === 'cluster49') return CLUSTER49_PROJECTS;
    if (activeCollection === 'cluster48') return CLUSTER48_PROJECTS;
    if (activeCollection === 'cluster47') return CLUSTER47_PROJECTS;
    if (activeCollection === 'cluster46') return CLUSTER46_PROJECTS;
    if (activeCollection === 'cluster45') return CLUSTER45_PROJECTS;
    if (activeCollection === 'cluster44') return CLUSTER44_PROJECTS;
    if (activeCollection === 'cluster43') return CLUSTER43_PROJECTS;
    if (activeCollection === 'cluster42') return CLUSTER42_PROJECTS;
    if (activeCollection === 'cluster41') return CLUSTER41_PROJECTS;
    if (activeCollection === 'cluster40') return CLUSTER40_PROJECTS;
    if (activeCollection === 'cluster39') return CLUSTER39_PROJECTS;
    if (activeCollection === 'cluster38') return CLUSTER38_PROJECTS;
    if (activeCollection === 'cluster37') return CLUSTER37_PROJECTS;
    if (activeCollection === 'cluster36') return CLUSTER36_PROJECTS;
    if (activeCollection === 'cluster35') return CLUSTER35_PROJECTS;
    if (activeCollection === 'cluster34') return CLUSTER34_PROJECTS;
    if (activeCollection === 'cluster33') return CLUSTER33_PROJECTS;
    if (activeCollection === 'cluster32') return CLUSTER32_PROJECTS;
    if (activeCollection === 'cluster31') return CLUSTER31_PROJECTS;
    if (activeCollection === 'cluster30') return CLUSTER30_PROJECTS;
    if (activeCollection === 'cluster29') return CLUSTER29_PROJECTS;
    if (activeCollection === 'cluster28') return CLUSTER28_PROJECTS;
    if (activeCollection === 'cluster27') return CLUSTER27_PROJECTS;
    if (activeCollection === 'cluster26') return CLUSTER26_PROJECTS;
    if (activeCollection === 'cluster25') return CLUSTER25_PROJECTS;
    if (activeCollection === 'cluster24') return CLUSTER24_PROJECTS;
    if (activeCollection === 'cluster23') return CLUSTER23_PROJECTS;
    if (activeCollection === 'cluster22') return CLUSTER22_PROJECTS;
    if (activeCollection === 'cluster21') return CLUSTER21_PROJECTS;
    if (activeCollection === 'cluster20') return CLUSTER20_PROJECTS;
    if (activeCollection === 'cluster19') return CLUSTER19_PROJECTS;
    if (activeCollection === 'cluster18') return CLUSTER18_PROJECTS;
    if (activeCollection === 'cluster17') return CLUSTER17_PROJECTS;
    if (activeCollection === 'cluster16') return CLUSTER16_PROJECTS;
    if (activeCollection === 'cluster15') return CLUSTER15_PROJECTS;
    if (activeCollection === 'cluster14') return CLUSTER14_PROJECTS;
    if (activeCollection === 'cluster13') return CLUSTER13_PROJECTS;
    if (activeCollection === 'cluster12') return CLUSTER12_PROJECTS;
    if (activeCollection === 'cluster11') return CLUSTER11_PROJECTS;
    if (activeCollection === 'cluster10') return CLUSTER10_PROJECTS;
    if (activeCollection === 'cluster9') return CLUSTER9_PROJECTS;
    if (activeCollection === 'cluster8') return CLUSTER8_PROJECTS;
    if (activeCollection === 'cluster7') return CLUSTER7_PROJECTS;
    if (activeCollection === 'cluster6') return CLUSTER6_PROJECTS;
    if (activeCollection === 'cluster5') return CLUSTER5_PROJECTS;
    if (activeCollection === 'cluster4') return CLUSTER4_PROJECTS;
    if (activeCollection === 'cluster3') return CLUSTER3_PROJECTS;
    if (activeCollection === 'cluster2') return CLUSTER2_PROJECTS;
    if (activeCollection === 'cluster1') return CLUSTER1_PROJECTS;
    if (activeCollection === 'group1') return GROUP1_PROJECTS;
    return ALL_PROJECTS;
  }, [activeCollection]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceProjects.filter((project) => {
      if (activePillar !== 'all' && project.pillarId !== activePillar) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.shortTitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.slug.toLowerCase().includes(q)
      );
    });
  }, [sourceProjects, activePillar, searchQuery]);

  const groupedByPillar = useMemo(() => {
    return RESEARCH_PILLARS.map((pillar) => ({
      pillar,
      projects: filteredProjects.filter((p) => p.pillarId === pillar.id),
    })).filter((group) => group.projects.length > 0);
  }, [filteredProjects]);

  const countByPillar = useMemo(() => {
    const counts: Record<string, number> = { all: sourceProjects.length };
    for (const p of sourceProjects) {
      counts[p.pillarId] = (counts[p.pillarId] ?? 0) + 1;
    }
    return counts;
  }, [sourceProjects]);

  const getStatusLabelClass = (status: ProjectStatus) => {
    if (status === 'Completed') return 'text-[#14532D] font-semibold';
    if (status === 'Draft in Progress') return 'text-[#B45309] font-medium';
    return 'text-[#64748B]';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: 3 zones, gap-8, single-line controls */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            className="font-serif text-lg font-semibold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            Ruminant Research Studio
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
            <a
              href="#catalog"
              className="hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              Research Catalog
            </a>
            <a
              href="#highlights"
              className="hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              Core Themes
            </a>
            <a
              href="#agent-team"
              className="hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              Specialist Agents
            </a>
            <a
              href="#manuscript-structure"
              className="hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
            >
              Manuscript
            </a>
          </nav>

          <a
            href="/scaling-smallholder-dairy-stunting.html"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            Open Workspace 01
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1280px] mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-14">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#14532D] mb-4">
                    Interactive Research &amp; Study Workspace · {ALL_PROJECTS.length} URLs
                  </p>
                  <h1 className="font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.12] font-medium tracking-tight text-[#0F172A] max-w-xl">
                    Sustainable Cattle Systems, One Health &amp; Food Security
                  </h1>
                  <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569] max-w-[54ch]">
                    A standalone multi-page workspace directory organized into five thematic research pillars. Every title launches an isolated split-screen studio combining tailored 4-tab research instruments, a four-agent AI chatbox, and a live seven-section serif manuscript editor with multi-format export.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    Explore Catalog
                  </a>
                  <a
                    href="#agent-team"
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#0F172A] border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                  >
                    View 4 Agents
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] lg:min-h-[380px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9]">
                  <ResilientImage
                    src="/src/assets/images/hero_silvopastoral_dairy_1797919628178.jpg"
                    alt="Sustainable tropical highland silvopastoral dairy farm with open timber barn and solar panels"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 py-5">
                    <p className="font-serif text-sm text-white/95 italic">
                      Fig. 1 — Silvopastoral tropical grazing integrated with passive-cooling housing and rural solar infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-column summary strip */}
            <div className="mt-10 pt-7 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <p className="font-mono text-2xl font-medium text-[#0F172A] tabular-nums">
                  {ALL_PROJECTS.length}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Standalone URLs (C1–C88: 4,400 · G1: 20)</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[#0F172A] tabular-nums">4</p>
                <p className="mt-1 text-xs text-[#64748B]">Tailored research instruments + 4 AI agents</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[#14532D] tabular-nums">
                  {stats.completed} / {ALL_PROJECTS.length}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Completed manuscripts (7/7 sections)</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[#0F172A] tabular-nums">
                  {stats.inProgress} / {ALL_PROJECTS.length}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Drafts in progress (localStorage per URL)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 5-Pillar Catalog Directory */}
        <section id="catalog" className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="pb-7 border-b border-[#E2E8F0]">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#14532D] mb-2">
              Standalone Workspace Directory
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#0F172A]">
                  {activeCollection === 'cluster112'
                    ? CLUSTER_112_LABEL
                    : activeCollection === 'cluster111'
                    ? CLUSTER_111_LABEL
                    : activeCollection === 'cluster110'
                    ? CLUSTER_110_LABEL
                    : activeCollection === 'cluster109'
                    ? CLUSTER_109_LABEL
                    : activeCollection === 'cluster108'
                    ? CLUSTER_108_LABEL
                    : activeCollection === 'cluster107'
                    ? CLUSTER_107_LABEL
                    : activeCollection === 'cluster106'
                    ? CLUSTER_106_LABEL
                    : activeCollection === 'cluster105'
                    ? CLUSTER_105_LABEL
                    : activeCollection === 'cluster104'
                    ? CLUSTER_104_LABEL
                    : activeCollection === 'cluster103'
                    ? CLUSTER_103_LABEL
                    : activeCollection === 'cluster102'
                    ? CLUSTER_102_LABEL
                    : activeCollection === 'cluster101'
                    ? CLUSTER_101_LABEL
                    : activeCollection === 'cluster100'
                    ? CLUSTER_100_LABEL
                    : activeCollection === 'cluster99'
                    ? CLUSTER_99_LABEL
                    : activeCollection === 'cluster98'
                    ? CLUSTER_98_LABEL
                    : activeCollection === 'cluster97'
                    ? CLUSTER_97_LABEL
                    : activeCollection === 'cluster150'
                    ? CLUSTER_150_LABEL
                    : activeCollection === 'cluster149'
                    ? CLUSTER_149_LABEL
                    : activeCollection === 'cluster148'
                    ? CLUSTER_148_LABEL
                    : activeCollection === 'cluster147'
                    ? CLUSTER_147_LABEL
                    : activeCollection === 'cluster146'
                    ? CLUSTER_146_LABEL
                    : activeCollection === 'cluster145'
                    ? CLUSTER_145_LABEL
                    : activeCollection === 'cluster144'
                    ? CLUSTER_144_LABEL
                    : activeCollection === 'cluster143'
                    ? CLUSTER_143_LABEL
                    : activeCollection === 'cluster142'
                    ? CLUSTER_142_LABEL
                    : activeCollection === 'cluster141'
                    ? CLUSTER_141_LABEL
                    : activeCollection === 'cluster96'
                    ? CLUSTER_96_LABEL
                    : activeCollection === 'cluster95'
                    ? CLUSTER_95_LABEL
                    : activeCollection === 'cluster94'
                    ? CLUSTER_94_LABEL
                    : activeCollection === 'cluster93'
                    ? CLUSTER_93_LABEL
                    : activeCollection === 'cluster92'
                    ? CLUSTER_92_LABEL
                    : activeCollection === 'cluster91'
                    ? CLUSTER_91_LABEL
                    : activeCollection === 'cluster90'
                    ? CLUSTER_90_LABEL
                    : activeCollection === 'cluster89'
                    ? CLUSTER_89_LABEL
                    : activeCollection === 'cluster88'
                    ? CLUSTER_88_LABEL
                    : activeCollection === 'cluster87'
                    ? CLUSTER_87_LABEL
                    : activeCollection === 'cluster86'
                    ? CLUSTER_86_LABEL
                    : activeCollection === 'cluster85'
                    ? CLUSTER_85_LABEL
                    : activeCollection === 'cluster84'
                    ? CLUSTER_84_LABEL
                    : activeCollection === 'cluster83'
                    ? CLUSTER_83_LABEL
                    : activeCollection === 'cluster82'
                    ? CLUSTER_82_LABEL
                    : activeCollection === 'cluster81'
                    ? CLUSTER_81_LABEL
                    : activeCollection === 'cluster80'
                    ? CLUSTER_80_LABEL
                    : activeCollection === 'cluster79'
                    ? CLUSTER_79_LABEL
                    : activeCollection === 'cluster78'
                    ? CLUSTER_78_LABEL
                    : activeCollection === 'cluster77'
                    ? CLUSTER_77_LABEL
                    : activeCollection === 'cluster76'
                    ? CLUSTER_76_LABEL
                    : activeCollection === 'cluster75'
                    ? CLUSTER_75_LABEL
                    : activeCollection === 'cluster74'
                    ? CLUSTER_74_LABEL
                    : activeCollection === 'cluster73'
                    ? CLUSTER_73_LABEL
                    : activeCollection === 'cluster72'
                    ? CLUSTER_72_LABEL
                    : activeCollection === 'cluster71'
                    ? CLUSTER_71_LABEL
                    : activeCollection === 'cluster70'
                    ? CLUSTER_70_LABEL
                    : activeCollection === 'cluster69'
                    ? CLUSTER_69_LABEL
                    : activeCollection === 'cluster68'
                    ? CLUSTER_68_LABEL
                    : activeCollection === 'cluster67'
                    ? CLUSTER_67_LABEL
                    : activeCollection === 'cluster66'
                    ? CLUSTER_66_LABEL
                    : activeCollection === 'cluster65'
                    ? CLUSTER_65_LABEL
                    : activeCollection === 'cluster64'
                    ? CLUSTER_64_LABEL
                    : activeCollection === 'cluster63'
                    ? CLUSTER_63_LABEL
                    : activeCollection === 'cluster62'
                    ? CLUSTER_62_LABEL
                    : activeCollection === 'cluster61'
                    ? CLUSTER_61_LABEL
                    : activeCollection === 'cluster60'
                    ? CLUSTER_60_LABEL
                    : activeCollection === 'cluster59'
                    ? CLUSTER_59_LABEL
                    : activeCollection === 'cluster58'
                    ? CLUSTER_58_LABEL
                    : activeCollection === 'cluster57'
                    ? CLUSTER_57_LABEL
                    : activeCollection === 'cluster56'
                    ? CLUSTER_56_LABEL
                    : activeCollection === 'cluster55'
                    ? CLUSTER_55_LABEL
                    : activeCollection === 'cluster54'
                    ? CLUSTER_54_LABEL
                    : activeCollection === 'cluster53'
                    ? CLUSTER_53_LABEL
                    : activeCollection === 'cluster52'
                    ? CLUSTER_52_LABEL
                    : activeCollection === 'cluster51'
                    ? CLUSTER_51_LABEL
                    : activeCollection === 'cluster50'
                    ? CLUSTER_50_LABEL
                    : activeCollection === 'cluster49'
                    ? CLUSTER_49_LABEL
                    : activeCollection === 'cluster48'
                    ? CLUSTER_48_LABEL
                    : activeCollection === 'cluster47'
                    ? CLUSTER_47_LABEL
                    : activeCollection === 'cluster46'
                    ? CLUSTER_46_LABEL
                    : activeCollection === 'cluster45'
                    ? CLUSTER_45_LABEL
                    : activeCollection === 'cluster44'
                    ? CLUSTER_44_LABEL
                    : activeCollection === 'cluster43'
                    ? CLUSTER_43_LABEL
                    : activeCollection === 'cluster42'
                    ? CLUSTER_42_LABEL
                    : activeCollection === 'cluster41'
                    ? CLUSTER_41_LABEL
                    : activeCollection === 'cluster40'
                    ? CLUSTER_40_LABEL
                    : activeCollection === 'cluster39'
                    ? CLUSTER_39_LABEL
                    : activeCollection === 'cluster38'
                    ? CLUSTER_38_LABEL
                    : activeCollection === 'cluster37'
                    ? CLUSTER_37_LABEL
                    : activeCollection === 'cluster36'
                    ? CLUSTER_36_LABEL
                    : activeCollection === 'cluster35'
                    ? CLUSTER_35_LABEL
                    : activeCollection === 'cluster34'
                    ? CLUSTER_34_LABEL
                    : activeCollection === 'cluster33'
                    ? CLUSTER_33_LABEL
                    : activeCollection === 'cluster32'
                    ? CLUSTER_32_LABEL
                    : activeCollection === 'cluster31'
                    ? CLUSTER_31_LABEL
                    : activeCollection === 'cluster30'
                    ? CLUSTER_30_LABEL
                    : activeCollection === 'cluster29'
                    ? CLUSTER_29_LABEL
                    : activeCollection === 'cluster28'
                    ? CLUSTER_28_LABEL
                    : activeCollection === 'cluster27'
                    ? CLUSTER_27_LABEL
                    : activeCollection === 'cluster26'
                    ? CLUSTER_26_LABEL
                    : activeCollection === 'cluster25'
                    ? CLUSTER_25_LABEL
                    : activeCollection === 'cluster24'
                    ? CLUSTER_24_LABEL
                    : activeCollection === 'cluster23'
                    ? CLUSTER_23_LABEL
                    : activeCollection === 'cluster22'
                    ? CLUSTER_22_LABEL
                    : activeCollection === 'cluster21'
                    ? CLUSTER_21_LABEL
                    : activeCollection === 'cluster20'
                    ? CLUSTER_20_LABEL
                    : activeCollection === 'cluster19'
                    ? CLUSTER_19_LABEL
                    : activeCollection === 'cluster18'
                    ? CLUSTER_18_LABEL
                    : activeCollection === 'cluster17'
                    ? CLUSTER_17_LABEL
                    : activeCollection === 'cluster16'
                    ? CLUSTER_16_LABEL
                    : activeCollection === 'cluster15'
                    ? CLUSTER_15_LABEL
                    : activeCollection === 'cluster14'
                    ? CLUSTER_14_LABEL
                    : activeCollection === 'cluster13'
                    ? CLUSTER_13_LABEL
                    : activeCollection === 'cluster12'
                    ? CLUSTER_12_LABEL
                    : activeCollection === 'cluster11'
                    ? CLUSTER_11_LABEL
                    : activeCollection === 'cluster10'
                    ? CLUSTER_10_LABEL
                    : activeCollection === 'cluster9'
                    ? CLUSTER_9_LABEL
                    : activeCollection === 'cluster8'
                    ? CLUSTER_8_LABEL
                    : activeCollection === 'cluster7'
                    ? CLUSTER_7_LABEL
                    : activeCollection === 'cluster6'
                    ? CLUSTER_6_LABEL
                    : activeCollection === 'cluster5'
                    ? CLUSTER_5_LABEL
                    : activeCollection === 'cluster4'
                    ? CLUSTER_4_LABEL
                    : activeCollection === 'cluster3'
                    ? CLUSTER_3_LABEL
                    : activeCollection === 'cluster2'
                    ? CLUSTER_2_LABEL
                    : activeCollection === 'cluster1'
                    ? CLUSTER_1_LABEL
                    : activeCollection === 'group1'
                    ? 'Research Catalog Across 5 Main Pillars'
                    : 'Complete Standalone Research Catalog'}
                </h2>
                <p className="mt-2 text-sm text-[#475569] max-w-2xl">
                  {activeCollection === 'cluster112'
                    ? CLUSTER_112_DESCRIPTION
                    : activeCollection === 'cluster111'
                    ? CLUSTER_111_DESCRIPTION
                    : activeCollection === 'cluster110'
                    ? CLUSTER_110_DESCRIPTION
                    : activeCollection === 'cluster109'
                    ? CLUSTER_109_DESCRIPTION
                    : activeCollection === 'cluster108'
                    ? CLUSTER_108_DESCRIPTION
                    : activeCollection === 'cluster107'
                    ? CLUSTER_107_DESCRIPTION
                    : activeCollection === 'cluster106'
                    ? CLUSTER_106_DESCRIPTION
                    : activeCollection === 'cluster105'
                    ? CLUSTER_105_DESCRIPTION
                    : activeCollection === 'cluster104'
                    ? CLUSTER_104_DESCRIPTION
                    : activeCollection === 'cluster103'
                    ? CLUSTER_103_DESCRIPTION
                    : activeCollection === 'cluster102'
                    ? CLUSTER_102_DESCRIPTION
                    : activeCollection === 'cluster101'
                    ? CLUSTER_101_DESCRIPTION
                    : activeCollection === 'cluster100'
                    ? CLUSTER_100_DESCRIPTION
                    : activeCollection === 'cluster99'
                    ? CLUSTER_99_DESCRIPTION
                    : activeCollection === 'cluster98'
                    ? CLUSTER_98_DESCRIPTION
                    : activeCollection === 'cluster97'
                    ? CLUSTER_97_DESCRIPTION
                    : activeCollection === 'cluster150'
                    ? CLUSTER_150_DESCRIPTION
                    : activeCollection === 'cluster149'
                    ? CLUSTER_149_DESCRIPTION
                    : activeCollection === 'cluster148'
                    ? CLUSTER_148_DESCRIPTION
                    : activeCollection === 'cluster147'
                    ? CLUSTER_147_DESCRIPTION
                    : activeCollection === 'cluster146'
                    ? CLUSTER_146_DESCRIPTION
                    : activeCollection === 'cluster145'
                    ? CLUSTER_145_DESCRIPTION
                    : activeCollection === 'cluster144'
                    ? CLUSTER_144_DESCRIPTION
                    : activeCollection === 'cluster143'
                    ? CLUSTER_143_DESCRIPTION
                    : activeCollection === 'cluster142'
                    ? CLUSTER_142_DESCRIPTION
                    : activeCollection === 'cluster141'
                    ? CLUSTER_141_DESCRIPTION
                    : activeCollection === 'cluster96'
                    ? CLUSTER_96_DESCRIPTION
                    : activeCollection === 'cluster95'
                    ? CLUSTER_95_DESCRIPTION
                    : activeCollection === 'cluster94'
                    ? CLUSTER_94_DESCRIPTION
                    : activeCollection === 'cluster93'
                    ? CLUSTER_93_DESCRIPTION
                    : activeCollection === 'cluster92'
                    ? CLUSTER_92_DESCRIPTION
                    : activeCollection === 'cluster91'
                    ? CLUSTER_91_DESCRIPTION
                    : activeCollection === 'cluster90'
                    ? CLUSTER_90_DESCRIPTION
                    : activeCollection === 'cluster89'
                    ? CLUSTER_89_DESCRIPTION
                    : activeCollection === 'cluster88'
                    ? CLUSTER_88_DESCRIPTION
                    : activeCollection === 'cluster87'
                    ? CLUSTER_87_DESCRIPTION
                    : activeCollection === 'cluster86'
                    ? CLUSTER_86_DESCRIPTION
                    : activeCollection === 'cluster85'
                    ? CLUSTER_85_DESCRIPTION
                    : activeCollection === 'cluster84'
                    ? CLUSTER_84_DESCRIPTION
                    : activeCollection === 'cluster83'
                    ? CLUSTER_83_DESCRIPTION
                    : activeCollection === 'cluster82'
                    ? CLUSTER_82_DESCRIPTION
                    : activeCollection === 'cluster81'
                    ? CLUSTER_81_DESCRIPTION
                    : activeCollection === 'cluster80'
                    ? CLUSTER_80_DESCRIPTION
                    : activeCollection === 'cluster79'
                    ? CLUSTER_79_DESCRIPTION
                    : activeCollection === 'cluster78'
                    ? CLUSTER_78_DESCRIPTION
                    : activeCollection === 'cluster77'
                    ? CLUSTER_77_DESCRIPTION
                    : activeCollection === 'cluster76'
                    ? CLUSTER_76_DESCRIPTION
                    : activeCollection === 'cluster75'
                    ? CLUSTER_75_DESCRIPTION
                    : activeCollection === 'cluster74'
                    ? CLUSTER_74_DESCRIPTION
                    : activeCollection === 'cluster73'
                    ? CLUSTER_73_DESCRIPTION
                    : activeCollection === 'cluster72'
                    ? CLUSTER_72_DESCRIPTION
                    : activeCollection === 'cluster71'
                    ? CLUSTER_71_DESCRIPTION
                    : activeCollection === 'cluster70'
                    ? CLUSTER_70_DESCRIPTION
                    : activeCollection === 'cluster69'
                    ? CLUSTER_69_DESCRIPTION
                    : activeCollection === 'cluster68'
                    ? CLUSTER_68_DESCRIPTION
                    : activeCollection === 'cluster67'
                    ? CLUSTER_67_DESCRIPTION
                    : activeCollection === 'cluster66'
                    ? CLUSTER_66_DESCRIPTION
                    : activeCollection === 'cluster65'
                    ? CLUSTER_65_DESCRIPTION
                    : activeCollection === 'cluster64'
                    ? CLUSTER_64_DESCRIPTION
                    : activeCollection === 'cluster63'
                    ? CLUSTER_63_DESCRIPTION
                    : activeCollection === 'cluster62'
                    ? CLUSTER_62_DESCRIPTION
                    : activeCollection === 'cluster61'
                    ? CLUSTER_61_DESCRIPTION
                    : activeCollection === 'cluster60'
                    ? CLUSTER_60_DESCRIPTION
                    : activeCollection === 'cluster59'
                    ? CLUSTER_59_DESCRIPTION
                    : activeCollection === 'cluster58'
                    ? CLUSTER_58_DESCRIPTION
                    : activeCollection === 'cluster57'
                    ? CLUSTER_57_DESCRIPTION
                    : activeCollection === 'cluster56'
                    ? CLUSTER_56_DESCRIPTION
                    : activeCollection === 'cluster55'
                    ? CLUSTER_55_DESCRIPTION
                    : activeCollection === 'cluster54'
                    ? CLUSTER_54_DESCRIPTION
                    : activeCollection === 'cluster53'
                    ? CLUSTER_53_DESCRIPTION
                    : activeCollection === 'cluster52'
                    ? CLUSTER_52_DESCRIPTION
                    : activeCollection === 'cluster51'
                    ? CLUSTER_51_DESCRIPTION
                    : activeCollection === 'cluster50'
                    ? CLUSTER_50_DESCRIPTION
                    : activeCollection === 'cluster49'
                    ? CLUSTER_49_DESCRIPTION
                    : activeCollection === 'cluster48'
                    ? CLUSTER_48_DESCRIPTION
                    : activeCollection === 'cluster47'
                    ? CLUSTER_47_DESCRIPTION
                    : activeCollection === 'cluster46'
                    ? CLUSTER_46_DESCRIPTION
                    : activeCollection === 'cluster45'
                    ? CLUSTER_45_DESCRIPTION
                    : activeCollection === 'cluster44'
                    ? CLUSTER_44_DESCRIPTION
                    : activeCollection === 'cluster43'
                    ? CLUSTER_43_DESCRIPTION
                    : activeCollection === 'cluster42'
                    ? CLUSTER_42_DESCRIPTION
                    : activeCollection === 'cluster41'
                    ? CLUSTER_41_DESCRIPTION
                    : activeCollection === 'cluster40'
                    ? CLUSTER_40_DESCRIPTION
                    : activeCollection === 'cluster39'
                    ? CLUSTER_39_DESCRIPTION
                    : activeCollection === 'cluster38'
                    ? CLUSTER_38_DESCRIPTION
                    : activeCollection === 'cluster37'
                    ? CLUSTER_37_DESCRIPTION
                    : activeCollection === 'cluster36'
                    ? CLUSTER_36_DESCRIPTION
                    : activeCollection === 'cluster35'
                    ? CLUSTER_35_DESCRIPTION
                    : activeCollection === 'cluster34'
                    ? CLUSTER_34_DESCRIPTION
                    : activeCollection === 'cluster33'
                    ? CLUSTER_33_DESCRIPTION
                    : activeCollection === 'cluster32'
                    ? CLUSTER_32_DESCRIPTION
                    : activeCollection === 'cluster31'
                    ? CLUSTER_31_DESCRIPTION
                    : activeCollection === 'cluster30'
                    ? CLUSTER_30_DESCRIPTION
                    : activeCollection === 'cluster29'
                    ? CLUSTER_29_DESCRIPTION
                    : activeCollection === 'cluster28'
                    ? CLUSTER_28_DESCRIPTION
                    : activeCollection === 'cluster27'
                    ? CLUSTER_27_DESCRIPTION
                    : activeCollection === 'cluster26'
                    ? CLUSTER_26_DESCRIPTION
                    : activeCollection === 'cluster25'
                    ? CLUSTER_25_DESCRIPTION
                    : activeCollection === 'cluster24'
                    ? CLUSTER_24_DESCRIPTION
                    : activeCollection === 'cluster23'
                    ? CLUSTER_23_DESCRIPTION
                    : activeCollection === 'cluster22'
                    ? CLUSTER_22_DESCRIPTION
                    : activeCollection === 'cluster21'
                    ? CLUSTER_21_DESCRIPTION
                    : activeCollection === 'cluster20'
                    ? CLUSTER_20_DESCRIPTION
                    : activeCollection === 'cluster19'
                    ? CLUSTER_19_DESCRIPTION
                    : activeCollection === 'cluster18'
                    ? CLUSTER_18_DESCRIPTION
                    : activeCollection === 'cluster17'
                    ? CLUSTER_17_DESCRIPTION
                    : activeCollection === 'cluster16'
                    ? CLUSTER_16_DESCRIPTION
                    : activeCollection === 'cluster15'
                    ? CLUSTER_15_DESCRIPTION
                    : activeCollection === 'cluster14'
                    ? CLUSTER_14_DESCRIPTION
                    : activeCollection === 'cluster13'
                    ? CLUSTER_13_DESCRIPTION
                    : activeCollection === 'cluster12'
                    ? CLUSTER_12_DESCRIPTION
                    : activeCollection === 'cluster11'
                    ? CLUSTER_11_DESCRIPTION
                    : activeCollection === 'cluster10'
                    ? CLUSTER_10_DESCRIPTION
                    : activeCollection === 'cluster9'
                    ? CLUSTER_9_DESCRIPTION
                    : activeCollection === 'cluster8'
                    ? CLUSTER_8_DESCRIPTION
                    : activeCollection === 'cluster7'
                    ? CLUSTER_7_DESCRIPTION
                    : activeCollection === 'cluster6'
                    ? CLUSTER_6_DESCRIPTION
                    : activeCollection === 'cluster5'
                    ? CLUSTER_5_DESCRIPTION
                    : activeCollection === 'cluster4'
                    ? CLUSTER_4_DESCRIPTION
                    : activeCollection === 'cluster3'
                    ? CLUSTER_3_DESCRIPTION
                    : activeCollection === 'cluster2'
                    ? CLUSTER_2_DESCRIPTION
                    : activeCollection === 'cluster1'
                    ? CLUSTER_1_DESCRIPTION
                    : 'Every project stands alone at its own URL without forward or backward navigation arrows, isolating research instruments, chat transcripts, and manuscript drafts inside URL-keyed local storage.'}
                </p>
              </div>
              <p className="text-xs text-[#64748B] font-mono tabular-nums shrink-0">
                Showing {filteredProjects.length} of {sourceProjects.length} workspaces
              </p>
            </div>

            {/* Collection Switcher */}
            <div className="mt-6 flex items-center gap-6 border-b border-[#E2E8F0] overflow-x-auto max-w-full">
              {(
                [
                  { id: 'cluster112', label: CLUSTER_112_SHORT_LABEL },
                  { id: 'cluster111', label: CLUSTER_111_SHORT_LABEL },
                  { id: 'cluster110', label: CLUSTER_110_SHORT_LABEL },
                  { id: 'cluster109', label: CLUSTER_109_SHORT_LABEL },
                  { id: 'cluster108', label: CLUSTER_108_SHORT_LABEL },
                  { id: 'cluster107', label: CLUSTER_107_SHORT_LABEL },
                  { id: 'cluster106', label: CLUSTER_106_SHORT_LABEL },
                  { id: 'cluster105', label: CLUSTER_105_SHORT_LABEL },
                  { id: 'cluster104', label: CLUSTER_104_SHORT_LABEL },
                  { id: 'cluster103', label: CLUSTER_103_SHORT_LABEL },
                  { id: 'cluster102', label: CLUSTER_102_SHORT_LABEL },
                  { id: 'cluster101', label: CLUSTER_101_SHORT_LABEL },
                  { id: 'cluster100', label: CLUSTER_100_SHORT_LABEL },
                  { id: 'cluster99', label: CLUSTER_99_SHORT_LABEL },
                  { id: 'cluster98', label: CLUSTER_98_SHORT_LABEL },
                  { id: 'cluster97', label: CLUSTER_97_SHORT_LABEL },
                  { id: 'cluster150', label: CLUSTER_150_SHORT_LABEL },
                  { id: 'cluster149', label: CLUSTER_149_SHORT_LABEL },
                  { id: 'cluster148', label: CLUSTER_148_SHORT_LABEL },
                  { id: 'cluster147', label: CLUSTER_147_SHORT_LABEL },
                  { id: 'cluster146', label: CLUSTER_146_SHORT_LABEL },
                  { id: 'cluster145', label: CLUSTER_145_SHORT_LABEL },
                  { id: 'cluster144', label: CLUSTER_144_SHORT_LABEL },
                  { id: 'cluster143', label: CLUSTER_143_SHORT_LABEL },
                  { id: 'cluster142', label: CLUSTER_142_SHORT_LABEL },
                  { id: 'cluster141', label: CLUSTER_141_SHORT_LABEL },
                  { id: 'cluster96', label: CLUSTER_96_SHORT_LABEL },
                  { id: 'cluster95', label: CLUSTER_95_SHORT_LABEL },
                  { id: 'cluster94', label: CLUSTER_94_SHORT_LABEL },
                  { id: 'cluster93', label: CLUSTER_93_SHORT_LABEL },
                  { id: 'cluster92', label: CLUSTER_92_SHORT_LABEL },
                  { id: 'cluster91', label: CLUSTER_91_SHORT_LABEL },
                  { id: 'cluster90', label: CLUSTER_90_SHORT_LABEL },
                  { id: 'cluster89', label: CLUSTER_89_SHORT_LABEL },
                  { id: 'cluster88', label: CLUSTER_88_SHORT_LABEL },
                  { id: 'cluster87', label: CLUSTER_87_SHORT_LABEL },
                  { id: 'cluster86', label: CLUSTER_86_SHORT_LABEL },
                  { id: 'cluster85', label: CLUSTER_85_SHORT_LABEL },
                  { id: 'cluster84', label: CLUSTER_84_SHORT_LABEL },
                  { id: 'cluster83', label: CLUSTER_83_SHORT_LABEL },
                  { id: 'cluster82', label: CLUSTER_82_SHORT_LABEL },
                  { id: 'cluster81', label: CLUSTER_81_SHORT_LABEL },
                  { id: 'cluster80', label: CLUSTER_80_SHORT_LABEL },
                  { id: 'cluster79', label: CLUSTER_79_SHORT_LABEL },
                  { id: 'cluster78', label: CLUSTER_78_SHORT_LABEL },
                  { id: 'cluster77', label: CLUSTER_77_SHORT_LABEL },
                  { id: 'cluster76', label: CLUSTER_76_SHORT_LABEL },
                  { id: 'cluster75', label: CLUSTER_75_SHORT_LABEL },
                  { id: 'cluster74', label: CLUSTER_74_SHORT_LABEL },
                  { id: 'cluster73', label: CLUSTER_73_SHORT_LABEL },
                  { id: 'cluster72', label: CLUSTER_72_SHORT_LABEL },
                  { id: 'cluster71', label: CLUSTER_71_SHORT_LABEL },
                  { id: 'cluster70', label: CLUSTER_70_SHORT_LABEL },
                  { id: 'cluster69', label: CLUSTER_69_SHORT_LABEL },
                  { id: 'cluster68', label: CLUSTER_68_SHORT_LABEL },
                  { id: 'cluster67', label: CLUSTER_67_SHORT_LABEL },
                  { id: 'cluster66', label: CLUSTER_66_SHORT_LABEL },
                  { id: 'cluster65', label: CLUSTER_65_SHORT_LABEL },
                  { id: 'cluster64', label: CLUSTER_64_SHORT_LABEL },
                  { id: 'cluster63', label: CLUSTER_63_SHORT_LABEL },
                  { id: 'cluster62', label: CLUSTER_62_SHORT_LABEL },
                  { id: 'cluster61', label: CLUSTER_61_SHORT_LABEL },
                  { id: 'cluster60', label: CLUSTER_60_SHORT_LABEL },
                  { id: 'cluster59', label: CLUSTER_59_SHORT_LABEL },
                  { id: 'cluster58', label: CLUSTER_58_SHORT_LABEL },
                  { id: 'cluster57', label: CLUSTER_57_SHORT_LABEL },
                  { id: 'cluster56', label: CLUSTER_56_SHORT_LABEL },
                  { id: 'cluster55', label: CLUSTER_55_SHORT_LABEL },
                  { id: 'cluster54', label: CLUSTER_54_SHORT_LABEL },
                  { id: 'cluster53', label: CLUSTER_53_SHORT_LABEL },
                  { id: 'cluster52', label: CLUSTER_52_SHORT_LABEL },
                  { id: 'cluster51', label: CLUSTER_51_SHORT_LABEL },
                  { id: 'cluster50', label: CLUSTER_50_SHORT_LABEL },
                  { id: 'cluster49', label: CLUSTER_49_SHORT_LABEL },
                  { id: 'cluster48', label: CLUSTER_48_SHORT_LABEL },
                  { id: 'cluster47', label: CLUSTER_47_SHORT_LABEL },
                  { id: 'cluster46', label: CLUSTER_46_SHORT_LABEL },
                  { id: 'cluster45', label: CLUSTER_45_SHORT_LABEL },
                  { id: 'cluster44', label: CLUSTER_44_SHORT_LABEL },
                  { id: 'cluster43', label: CLUSTER_43_SHORT_LABEL },
                  { id: 'cluster42', label: CLUSTER_42_SHORT_LABEL },
                  { id: 'cluster41', label: CLUSTER_41_SHORT_LABEL },
                  { id: 'cluster40', label: CLUSTER_40_SHORT_LABEL },
                  { id: 'cluster39', label: CLUSTER_39_SHORT_LABEL },
                  { id: 'cluster38', label: CLUSTER_38_SHORT_LABEL },
                  { id: 'cluster37', label: CLUSTER_37_SHORT_LABEL },
                  { id: 'cluster36', label: CLUSTER_36_SHORT_LABEL },
                  { id: 'cluster35', label: CLUSTER_35_SHORT_LABEL },
                  { id: 'cluster34', label: CLUSTER_34_SHORT_LABEL },
                  { id: 'cluster33', label: CLUSTER_33_SHORT_LABEL },
                  { id: 'cluster32', label: CLUSTER_32_SHORT_LABEL },
                  { id: 'cluster31', label: CLUSTER_31_SHORT_LABEL },
                  { id: 'cluster30', label: CLUSTER_30_SHORT_LABEL },
                  { id: 'cluster29', label: CLUSTER_29_SHORT_LABEL },
                  { id: 'cluster28', label: CLUSTER_28_SHORT_LABEL },
                  { id: 'cluster27', label: CLUSTER_27_SHORT_LABEL },
                  { id: 'cluster26', label: CLUSTER_26_SHORT_LABEL },
                  { id: 'cluster25', label: CLUSTER_25_SHORT_LABEL },
                  { id: 'cluster24', label: CLUSTER_24_SHORT_LABEL },
                  { id: 'cluster23', label: CLUSTER_23_SHORT_LABEL },
                  { id: 'cluster22', label: CLUSTER_22_SHORT_LABEL },
                  { id: 'cluster21', label: CLUSTER_21_SHORT_LABEL },
                  { id: 'cluster20', label: CLUSTER_20_SHORT_LABEL },
                  { id: 'cluster19', label: CLUSTER_19_SHORT_LABEL },
                  { id: 'cluster18', label: CLUSTER_18_SHORT_LABEL },
                  { id: 'cluster17', label: CLUSTER_17_SHORT_LABEL },
                  { id: 'cluster16', label: CLUSTER_16_SHORT_LABEL },
                  { id: 'cluster15', label: CLUSTER_15_SHORT_LABEL },
                  { id: 'cluster14', label: CLUSTER_14_SHORT_LABEL },
                  { id: 'cluster13', label: CLUSTER_13_SHORT_LABEL },
                  { id: 'cluster12', label: CLUSTER_12_SHORT_LABEL },
                  { id: 'cluster11', label: CLUSTER_11_SHORT_LABEL },
                  { id: 'cluster10', label: CLUSTER_10_SHORT_LABEL },
                  { id: 'cluster9', label: CLUSTER_9_SHORT_LABEL },
                  { id: 'cluster8', label: CLUSTER_8_SHORT_LABEL },
                  { id: 'cluster7', label: CLUSTER_7_SHORT_LABEL },
                  { id: 'cluster6', label: CLUSTER_6_SHORT_LABEL },
                  { id: 'cluster5', label: CLUSTER_5_SHORT_LABEL },
                  { id: 'cluster4', label: CLUSTER_4_SHORT_LABEL },
                  { id: 'cluster3', label: CLUSTER_3_SHORT_LABEL },
                  { id: 'cluster2', label: CLUSTER_2_SHORT_LABEL },
                  { id: 'cluster1', label: CLUSTER_1_SHORT_LABEL },
                  { id: 'group1', label: 'Group 1: 5 Pillars (20)' },
                  { id: 'all', label: `All Workspaces (${ALL_PROJECTS.length})` },
                ] as const
              ).map((tab) => {
                const isActive = activeCollection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveCollection(tab.id);
                      setActivePillar('all');
                    }}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-[#14532D] text-[#14532D]'
                        : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Pillar Filter Tabs & Live Search */}
            <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto max-w-full"
                role="tablist"
                aria-label="Filter by research pillar"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePillar === 'all'}
                  onClick={() => setActivePillar('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePillar === 'all'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  All Pillars <span className="font-mono text-[11px] opacity-70 tabular-nums">({countByPillar.all})</span>
                </button>
                {RESEARCH_PILLARS.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillar(pillar.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {pillar.code}{' '}
                      <span className="font-mono text-[11px] opacity-70 tabular-nums">
                        ({countByPillar[pillar.id] ?? 0})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Live search title, topic, or URL..."
                  aria-label="Live search research projects"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                />
              </div>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-16 text-center bg-white border border-[#E2E8F0] rounded-xl mt-8">
              <p className="font-serif text-lg text-[#0F172A]">No matching research projects found</p>
              <p className="mt-1 text-sm text-[#475569]">
                Try clearing your search keyword or switching back to &ldquo;All Pillars&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActivePillar('all');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#14532D] border border-[#BBF7D0] bg-[#ECFDF5] rounded-lg hover:bg-[#D1FAE5] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          ) : activeCollection.startsWith('cluster') ? (
            <div className="grid md:grid-cols-2 gap-5 mt-8">
              {filteredProjects.map((project) => {
                const progress = progressBySlug[project.slug] ?? {
                  filledCount: 0,
                  messageCount: 0,
                  updatedAt: null,
                  status: 'Not Started' as ProjectStatus,
                };
                const formattedIndex = String(project.index).padStart(2, '0');
                const pillarMeta = RESEARCH_PILLARS.find((pl) => pl.id === project.pillarId);

                return (
                  <article
                    key={project.id}
                    className="group bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-xl p-6 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <p className="text-xs text-[#64748B] truncate">
                          <span className="font-mono text-[#14532D] font-medium tabular-nums mr-1.5">
                            {formattedIndex}.
                          </span>
                          <span className="font-mono text-[11px]">{project.slug}</span>
                        </p>
                        <span className="text-[11px] font-medium text-[#14532D] shrink-0">
                          {pillarMeta?.code ?? 'Cluster 1'}
                        </span>
                      </div>

                      <h4 className="font-serif text-[1.12rem] leading-[1.35] font-medium text-[#0F172A] group-hover:text-[#14532D] transition-colors">
                        <a
                          href={project.slug}
                          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                        >
                          {project.title}
                        </a>
                      </h4>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-4">
                      <p className="text-xs tabular-nums">
                        <span className={getStatusLabelClass(progress.status)}>
                          {progress.status}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">·</span>
                        <span className="text-[#64748B]">
                          {progress.filledCount}/7 sections
                        </span>
                      </p>

                      <a
                        href={project.slug}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 underline-offset-4 group-hover:underline"
                      >
                        Open Workspace
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-14 mt-10">
              {groupedByPillar.map(({ pillar, projects }) => (
                <section key={pillar.id}>
                  <div className="mb-5 pb-3 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-end justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#14532D] mb-1">
                        {pillar.code}
                      </p>
                      <h3 className="font-serif text-xl md:text-2xl font-medium text-[#0F172A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B] max-w-2xl">
                        {pillar.description}
                      </p>
                    </div>
                    <p className="text-xs font-mono text-[#64748B] tabular-nums shrink-0">
                      {projects.length} {projects.length === 1 ? 'workspace' : 'workspaces'}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    {projects.map((project) => {
                      const progress = progressBySlug[project.slug] ?? {
                        filledCount: 0,
                        messageCount: 0,
                        updatedAt: null,
                        status: 'Not Started' as ProjectStatus,
                      };
                      const formattedIndex = String(project.index).padStart(2, '0');

                      return (
                        <article
                          key={project.id}
                          className="group bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-xl p-6 flex flex-col justify-between transition-colors"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-3 mb-2">
                              <p className="text-xs text-[#64748B] truncate">
                                <span className="font-mono text-[#14532D] font-medium tabular-nums mr-1.5">
                                  {formattedIndex}.
                                </span>
                                <span className="font-mono text-[11px]">{project.slug}</span>
                              </p>
                              {project.isCoreFoundation && (
                                <span className="text-[11px] font-medium text-[#14532D] shrink-0">
                                  Core Foundation
                                </span>
                              )}
                            </div>

                            <h4 className="font-serif text-[1.12rem] leading-[1.35] font-medium text-[#0F172A] group-hover:text-[#14532D] transition-colors">
                              <a
                                href={project.slug}
                                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                              >
                                {project.title}
                              </a>
                            </h4>

                            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] line-clamp-2">
                              {project.summary}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-4">
                            <p className="text-xs tabular-nums">
                              <span className={getStatusLabelClass(progress.status)}>
                                {progress.status}
                              </span>
                              <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">·</span>
                              <span className="text-[#64748B]">
                                {progress.filledCount}/7 sections
                              </span>
                            </p>

                            <a
                              href={project.slug}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:text-[#166534] whitespace-nowrap shrink-0 underline-offset-4 group-hover:underline"
                            >
                              Open Workspace
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>

        {/* Field Documentation Highlights */}
        <section id="highlights" className="border-t border-[#E2E8F0] bg-white">
          <div className="max-w-[1280px] mx-auto px-6 py-14">
            <div className="mb-9">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#64748B] mb-2">
                Field Documentation
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#0F172A]">
                Integrated Rural Bioeconomy Systems
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              <article>
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] mb-4">
                  <ResilientImage
                    src="/src/assets/images/cluster_milk_chiller_1797919629548.jpg"
                    alt="Off-grid solar-thermal milk chilling unit inside a rural dairy collection cooperative"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#64748B] mb-1">Pillar 5 · Cold Chains &amp; Nutrition</p>
                <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                  Fresh Milk Supply &amp; Child Nutrition
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Off-grid solar-thermal chilling and decentralized farm-to-school logistics eliminating raw milk spoilage.
                </p>
              </article>

              <article>
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] mb-4">
                  <ResilientImage
                    src="/src/assets/images/cluster_research_samples_1797919629501.jpg"
                    alt="Samples of fermented rice straw, biochar pellets, red seaweed, curcuma slices, and fresh milk"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#64748B] mb-1">Pillars 1 &amp; 2 · Feed &amp; One Health</p>
                <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                  Low-Emission Rations &amp; Phytogenics
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Solid-state fungal straw fermentation, tropical biochar, red seaweed, probiotics, and botanical antiseptics.
                </p>
              </article>

              <article>
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] mb-4">
                  <ResilientImage
                    src="/src/assets/images/cluster_circular_biogas_1797919629036.jpg"
                    alt="Village anaerobic cattle manure biogas dome beside vermicompost beds and terraced fields"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#64748B] mb-1">Pillars 3 &amp; 4 · Energy &amp; Finance</p>
                <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                  Village Biogas &amp; Nutrient Loops
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  Closed-loop biodigesters, bio-slurry fertilizer substitution, and cooperative revenue engineering.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Team of 4 Specialist Agents */}
        <section id="agent-team" className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="max-w-[1280px] mx-auto px-6 py-16">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#64748B] mb-2">
                Multi-Agent Collaboration
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#0F172A]">
                Four Specialist Agents via @mention or Quick Controls
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Invoke any specialist directly in the chatbox or coordinate them automatically to draft and refine the structured manuscript sections.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {GROUP1_AGENTS.map((agent, idx) => (
                <div
                  key={agent.id}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs text-[#64748B] tabular-nums mb-3">
                      Agent {idx + 1}
                    </p>
                    <h3 className={`font-mono text-sm font-medium ${agent.accentText}`}>
                      {agent.handle}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#475569]">
                      {agent.shortRole}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {agent.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                    <p className="text-[11px] uppercase tracking-wider text-[#64748B] mb-1">
                      Target paperSections
                    </p>
                    <p className="font-mono text-[11px] text-[#0F172A] leading-relaxed">
                      {agent.targetSections.join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manuscript Structure Section */}
        <section id="manuscript-structure" className="border-t border-[#E2E8F0] bg-white">
          <div className="max-w-[1280px] mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#64748B] mb-2">
                  Live Manuscript Workspace
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#0F172A]">
                  Seven Structured Chapters Ready to Export
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Switch seamlessly between inline editing and formatted serif preview, then export as Markdown (<span className="font-mono text-xs">.md</span>), print-ready HTML (<span className="font-mono text-xs">.html</span>), Word (<span className="font-mono text-xs">.doc</span>), PDF, or full research backup (<span className="font-mono text-xs">.json</span>).
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {PAPER_SECTION_META.map((sec) => (
                  <div
                    key={sec.key}
                    className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#64748B] tabular-nums">
                        {sec.order}
                      </span>
                      <span className="font-medium text-sm text-[#0F172A]">{sec.title}</span>
                    </div>
                    <div className="sm:col-span-5 text-sm text-[#475569]">{sec.hint}</div>
                    <div className="sm:col-span-3 sm:text-right font-mono text-[11px] text-[#14532D]">
                      {sec.englishKey}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            <span className="font-serif text-sm font-medium text-[#0F172A] mr-2">
              Ruminant Research Studio
            </span>
            5 Pillars · {ALL_PROJECTS.length} Standalone Research Workspaces
          </p>
          <p>Manuscripts and chat logs are stored in URL-isolated browser localStorage.</p>
        </div>
      </footer>
    </div>
  );
}
