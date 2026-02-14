import { z } from 'zod';
import { Task } from 'kaibanjs';
import { trendingCompanyFinder } from '../agents/trendingCompanyFinder';

const TrendingCompanySchema = z.object({
    name: z.string().describe("The name of the company."),
    ticker: z.string().describe("The stock ticker symbol of the company."),
    reason: z.string().describe("The reason why this company was picked."),
});

export const findTrendingCompanies = new Task({
    id: 'findTrendingCompanies',
    description: 'Find the top trending companies in the news in {sector} by searching the latest news. Find new companies that you\'ve not found before.',
    expectedOutput: 'A list of trending companies in {sector}',
    outputSchema: z.array(TrendingCompanySchema),
    agent: trendingCompanyFinder,
});
