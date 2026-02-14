import { Task } from 'kaibanjs';
import { trendingCompanyFinder } from '../agents/trendingCompanyFinder';

export const findTrendingCompanies = new Task({
    id: 'findTrendingCompanies',
    description: 'Find the top trending companies in the news in {sector} by searching the latest news. Find new companies that you\'ve not found before.',
    expectedOutput: 'A list of trending companies in {sector}',
    agent: trendingCompanyFinder,
});
