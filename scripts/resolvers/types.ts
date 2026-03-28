export type Host = 'claude' | 'codex';

export interface HostPaths {
  skillRoot: string;
  localSkillRoot: string;
  binDir: string;
  browseDir: string;
}

export const HOST_PATHS: Record<Host, HostPaths> = {
  claude: {
    skillRoot: '~/.claude/skills/wemoo',
    localSkillRoot: '.claude/skills/wemoo',
    binDir: '$HOME/.claude/skills/wemoo/bin',
    browseDir: '$HOME/.claude/skills/wemoo/browse/dist',
  },
  codex: {
    skillRoot: '$WEMOO_ROOT',
    localSkillRoot: '.agents/skills/wemoo',
    binDir: '$WEMOO_BIN',
    browseDir: '$WEMOO_BROWSE',
  },
};

export interface TemplateContext {
  skillName: string;
  tmplPath: string;
  benefitsFrom?: string[];
  host: Host;
  paths: HostPaths;
  preambleTier?: number;  // 1-4, controls which preamble sections are included
}
