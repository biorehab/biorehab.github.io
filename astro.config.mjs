import { defineConfig } from 'astro/config';

// Old Jekyll URLs → their new homes, so existing links and search results keep working.
const oldProjectPages = [
  'research_update/arebo', 'research_update/arimu', 'research_update/armbo',
  'research_update/armuse', 'research_update/armuseassessment', 'research_update/emgintent',
  'research_update/flamos', 'research_update/handyo', 'research_update/hypercube',
  'research_update/mobbo', 'research_update/nemo', 'research_update/pluto',
  'research_update/romiu', 'research_update/sitar', 'research_update/smoothness',
  'research/handymeter', 'research/icuweight', 'research/lvs', 'research/rimtcimt',
  'research/wheelchair', 'research/wound',
];

export default defineConfig({
  site: 'https://biorehab.github.io',
  build: { format: 'directory' },
  redirects: {
    '/team': '/people/',
    '/team_main': '/people/',
    '/open_science': '/open-science/',
    '/vacancies': '/join/',
    '/publications/arm_use': '/publications/',
    '/research_update': '/research/',
    '/collaborations': '/research/',
    '/pictures': '/people/',
    '/neurorehack': '/news/',
    // (old *.html URLs are plain redirect files in public/)
    ...Object.fromEntries(oldProjectPages.map((p) => [`/${p}`, '/research/'])),
  },
});
