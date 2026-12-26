const normalizeRepoName = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]/g, '');

const PROPOSAL_MAP: Array<{ aliases: string[]; file: string }> = [
  {
    aliases: ['7rakni', '7rakniaistudio', '7raknistudio'],
    file: '7rakni_AI_Studio_Proposal.pptx',
  },
  {
    aliases: ['goldenboarding', 'boardingpro', 'boarding'],
    file: 'GoldenBoarding_Proposal.pptx',
  },
  {
    aliases: ['makeuse', 'recommerce', 'recommonmarketplace', 'recomme', 'recommerce-marketplace', 'bob'],
    file: 'MakeUse_Investor_Proposal.pptx',
  },
  {
    aliases: ['complyarc', 'comply'],
    file: 'ComplyArc_Proposal.pptx',
  },
  {
    aliases: ['e7nalocal', 'e7na', 'ehnalocal'],
    file: 'e7na_Local_Investment_Proposal.pptx',
  },
  {
    aliases: ['saascore', 'frappe', 'whatsappcore', 'saascoreaiwhatsapp'],
    file: 'SaaS_Core_AI_WhatsApp_Proposal.pptx',
  },
  {
    aliases: ['go', 'golaunchos', 'launchos'],
    file: 'GO_Launch_OS_Proposal.pptx',
  },
  {
    aliases: ['rivers', 'riversmarketplace'],
    file: 'Rivers_Executive_Proposal.pptx',
  },
  {
    aliases: ['seonexus', 'seo'],
    file: 'SEO_Nexus_Proposal.pptx',
  },
  {
    aliases: ['sj', 'sjproductions', 'sjdigitalcreatures', 'aiincubator'],
    file: 'SJ_Productions_Company_Presentation.pptx',
  },
  {
    aliases: ['socialbomb'],
    file: 'Social_Bomb_Proposal.pptx',
  },
  {
    aliases: ['sonowhatsapp', 'sonowhatsappbot', 'sonowhatappbot'],
    file: 'Sono_WhatsApp_Proposal.pptx',
  },
  {
    aliases: ['sonosblender', 'sonosblenderai', 'blenderai'],
    file: 'Sonos_Blender_AI_Proposal.pptx',
  },
  {
    aliases: ['nichecontentengine', 'pulse', 'thescrapper', 'contentengine'],
    file: 'Niche_Content_Engine_Proposal.pptx',
  },
  {
    aliases: ['trendhunt', 'thetrendhunt'],
    file: 'TrendHunt_Proposal.pptx',
  },
  {
    aliases: ['repurposeai', 'youtubethreadhunt'],
    file: 'RepurposeAI_Proposal.pptx',
  },
  {
    aliases: ['testnexus'],
    file: 'Test Nexus Proposition.pptx',
  },
];

export function getCustomTitle(repoName: string): string {
  const normalized = normalizeRepoName(repoName);
  if (normalized === 'horus') {
    return 'Clouds';
  }
  return repoName;
}

export function getCustomDescription(repoName: string): string | null {
  const normalized = normalizeRepoName(repoName);
  if (['go', 'golaunchos', 'launchos'].includes(normalized)) {
    return 'Your entire Go-To-Market plan in one unified command center — combining delivery planning, marketing & visuals planning, AI-generated posts and blogs, targeted marketing messages & WhatsApp campaigns, and a built-in automated testing layer to take every launch from idea to live revenue.';
  }
  return null;
}

export function getProposalUrl(repoName: string): string | null {
  const normalized = normalizeRepoName(repoName);
  if (!normalized) return null;

  // Exact alias match first
  for (const entry of PROPOSAL_MAP) {
    if (entry.aliases.includes(normalized)) {
      return `/proposals/${encodeURIComponent(entry.file)}`;
    }
  }

  // Fallback substring match for longer descriptive repo names
  for (const entry of PROPOSAL_MAP) {
    if (entry.aliases.some((alias) => alias.length >= 4 && (normalized.includes(alias) || alias.includes(normalized)))) {
      return `/proposals/${encodeURIComponent(entry.file)}`;
    }
  }

  return null;
}
