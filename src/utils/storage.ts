import {
  ChatMessage,
  PaperSectionKey,
  PaperSections,
  ProjectStorageState,
  ResearchProject,
} from '../types/research';
import { PAPER_SECTION_META } from '../data/agents';

const STORAGE_PREFIX = 'riset_studio_group1:';

export type ProjectStatus = 'Not Started' | 'Draft in Progress' | 'Completed';

export function createEmptyPaperSections(): PaperSections {
  return {
    abstract: '',
    introduction: '',
    theoretical_framework: '',
    methodology_and_protocol: '',
    results_and_analysis: '',
    conclusion: '',
    references: '',
  };
}

export function createInitialProjectState(project: ResearchProject): ProjectStorageState {
  const welcomeMsg: ChatMessage = {
    id: `welcome-${project.id}`,
    role: 'system_welcome',
    content: project.welcomeMessage,
    createdAt: new Date().toISOString(),
  };

  return {
    messages: [welcomeMsg],
    paperSections: createEmptyPaperSections(),
    updatedAt: new Date().toISOString(),
    activeSuggestedPrompts: project.starterPrompts,
  };
}

export function getStorageKeyForSlug(slug: string): string {
  const cleanSlug = slug.startsWith('/') ? slug : `/${slug}`;
  return `${STORAGE_PREFIX}${cleanSlug}`;
}

export function loadProjectState(project: ResearchProject): ProjectStorageState {
  try {
    const raw = window.localStorage.getItem(getStorageKeyForSlug(project.slug));
    if (!raw) {
      return createInitialProjectState(project);
    }
    const parsed = JSON.parse(raw) as Partial<ProjectStorageState>;
    const empty = createEmptyPaperSections();
    const mergedSections: PaperSections = {
      ...empty,
      ...(parsed.paperSections ?? {}),
    };
    const hasUserTurns = (parsed.messages ?? []).some((m) => m.role === 'user');
    const messages =
      Array.isArray(parsed.messages) && parsed.messages.length > 0
        ? parsed.messages.map((m) =>
            m.role === 'system_welcome' && !hasUserTurns
              ? { ...m, content: project.welcomeMessage }
              : m
          )
        : createInitialProjectState(project).messages;
    const suggested =
      Array.isArray(parsed.activeSuggestedPrompts) &&
      parsed.activeSuggestedPrompts.length > 0 &&
      hasUserTurns
        ? parsed.activeSuggestedPrompts
        : project.starterPrompts;

    return {
      messages,
      paperSections: mergedSections,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      activeSuggestedPrompts: suggested,
    };
  } catch {
    return createInitialProjectState(project);
  }
}

export function saveProjectState(slug: string, state: ProjectStorageState): void {
  try {
    window.localStorage.setItem(getStorageKeyForSlug(slug), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProjectState(project: ResearchProject): ProjectStorageState {
  const fresh = createInitialProjectState(project);
  saveProjectState(project.slug, fresh);
  return fresh;
}

export function countFilledSections(sections: PaperSections): number {
  return PAPER_SECTION_META.filter((m) => (sections[m.key] ?? '').trim().length > 0).length;
}

export function countManuscriptWords(sections: PaperSections): number {
  const text = Object.values(sections).join(' ').trim();
  if (!text) return 0;
  return text.split(/\s+/).length;
}

export function deriveProjectStatus(filledCount: number, messageCount: number): ProjectStatus {
  if (filledCount >= PAPER_SECTION_META.length) {
    return 'Completed';
  }
  if (filledCount > 0 || messageCount > 0) {
    return 'Draft in Progress';
  }
  return 'Not Started';
}

export function getSavedProgressSnapshot(slug: string): {
  filledCount: number;
  messageCount: number;
  updatedAt: string | null;
  status: ProjectStatus;
} {
  try {
    const raw = window.localStorage.getItem(getStorageKeyForSlug(slug));
    if (!raw) {
      return { filledCount: 0, messageCount: 0, updatedAt: null, status: 'Not Started' };
    }
    const parsed = JSON.parse(raw) as Partial<ProjectStorageState>;
    const sections = { ...createEmptyPaperSections(), ...(parsed.paperSections ?? {}) };
    const filledCount = countFilledSections(sections);
    const userMessages = (parsed.messages ?? []).filter((m) => m.role === 'user').length;
    return {
      filledCount,
      messageCount: userMessages,
      updatedAt: parsed.updatedAt ?? null,
      status: deriveProjectStatus(filledCount, userMessages),
    };
  } catch {
    return { filledCount: 0, messageCount: 0, updatedAt: null, status: 'Not Started' };
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatManuscriptMarkdown(
  project: ResearchProject,
  sections: PaperSections
): string {
  const header = [
    `# ${project.title}`,
    '',
    `**Research Group:** ${project.groupName}`,
    `**Project Route:** \`${project.slug}\``,
    `**Export Date:** ${new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })}`,
    '',
    '---',
    '',
  ];

  const body = PAPER_SECTION_META.flatMap((meta) => {
    const content = (sections[meta.key as PaperSectionKey] ?? '').trim();
    return [
      `## ${meta.order}. ${meta.title}`,
      '',
      content || '*Not yet drafted. Start a discussion with the specialist agents to populate this section.*',
      '',
    ];
  });

  return [...header, ...body].join('\n');
}

export function formatManuscriptHtmlDocument(
  project: ResearchProject,
  sections: PaperSections,
  forWord = false
): string {
  const exportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const sectionsHtml = PAPER_SECTION_META.map((meta) => {
    const raw = (sections[meta.key as PaperSectionKey] ?? '').trim();
    const paragraphs = raw
      ? raw
          .split(/\n{2,}/)
          .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`)
          .join('\n')
      : `<p class="empty"><em>Not yet drafted.</em></p>`;

    return `
      <section>
        <h2><span class="idx">${meta.order}.</span> ${escapeHtml(meta.title)}</h2>
        ${paragraphs}
      </section>
    `;
  }).join('\n');

  const xmlNs = forWord
    ? ' xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"'
    : '';

  return `<!doctype html>
<html lang="en"${xmlNs}>
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(project.title)}</title>
  <style>
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #0f172a;
      max-width: 740px;
      margin: 48px auto;
      padding: 0 24px;
      line-height: 1.72;
      font-size: 11.5pt;
    }
    header {
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 20px;
      margin-bottom: 32px;
    }
    .kicker {
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 9pt;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #14532d;
      margin: 0 0 8px 0;
    }
    h1 {
      font-size: 20pt;
      line-height: 1.25;
      margin: 0 0 12px 0;
      color: #0f172a;
    }
    .meta {
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 9pt;
      color: #475569;
      margin: 0;
    }
    section {
      margin-bottom: 26px;
    }
    h2 {
      font-size: 13pt;
      color: #14532d;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 0 0 10px 0;
    }
    .idx {
      font-family: monospace;
      color: #64748b;
      font-size: 10pt;
    }
    p {
      margin: 0 0 12px 0;
      text-align: justify;
    }
    .empty {
      color: #94a3b8;
    }
    @media print {
      body { margin: 20px auto; }
    }
  </style>
</head>
<body>
  <header>
    <p class="kicker">${escapeHtml(project.groupName)}</p>
    <h1>${escapeHtml(project.title)}</h1>
    <p class="meta">Route: ${escapeHtml(project.slug)} &nbsp;&middot;&nbsp; Exported: ${escapeHtml(exportDate)}</p>
  </header>
  ${sectionsHtml}
</body>
</html>`;
}

export function formatProjectBackupJson(
  project: ResearchProject,
  state: ProjectStorageState
): string {
  return JSON.stringify(
    {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      project: {
        index: project.index,
        id: project.id,
        slug: project.slug,
        title: project.title,
        pillarId: project.pillarId,
      },
      data: state,
    },
    null,
    2
  );
}

export function parseProjectBackupJson(
  rawJson: string,
  project: ResearchProject
): ProjectStorageState {
  const parsed = JSON.parse(rawJson) as {
    data?: Partial<ProjectStorageState>;
    paperSections?: Partial<PaperSections>;
    messages?: ChatMessage[];
  };
  const source = parsed.data ?? parsed;
  const empty = createEmptyPaperSections();
  const mergedSections: PaperSections = {
    ...empty,
    ...(source.paperSections ?? {}),
  };
  const messages =
    Array.isArray(source.messages) && source.messages.length > 0
      ? source.messages
      : createInitialProjectState(project).messages;

  return {
    messages,
    paperSections: mergedSections,
    updatedAt: new Date().toISOString(),
    activeSuggestedPrompts: project.starterPrompts,
  };
}
