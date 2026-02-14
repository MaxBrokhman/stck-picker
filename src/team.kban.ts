import { Team } from 'kaibanjs';
import { trendingCompanyFinder } from './agents/trendingCompanyFinder';
import { financialResearcher } from './agents/financialResearcher';
import { stockPicker } from './agents/stockPicker';
import { manager } from './agents/manager';
import { findTrendingCompanies } from './tasks/findTrendingCompanies';
import { researchTrendingCompanies } from './tasks/researchTrendingCompanies';
import { pickBestCompany } from './tasks/pickBestCompany';

const team = new Team({
  name: 'Stock Picking Team',
  agents: [trendingCompanyFinder, financialResearcher, stockPicker, manager],
  tasks: [findTrendingCompanies, researchTrendingCompanies, pickBestCompany],
  inputs: {
    sector: 'AI'
  },
  env: {
    GOOGLE_API_KEY: import.meta.env.VITE_GOOGLE_API_KEY || 'YOUR_GOOGLE_API_KEY_HERE'
  }
});

export default team;
