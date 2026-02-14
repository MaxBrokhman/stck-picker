import { z } from 'zod';
import { Task } from 'kaibanjs';
import { financialResearcher } from '../agents/financialResearcher';

const CompanyResearchSchema = z.object({
    name: z.string().describe("The name of the company."),
    marketPosition: z.string().describe("Current market position and competitive analysis."),
    futureOutlook: z.string().describe("Future outlook and growth prospects."),
    investmentPotential: z.string().describe("Investment potential and suitability for investment."),
});

export const researchTrendingCompanies = new Task({
    id: 'researchTrendingCompanies',
    description: 'Given the list of trending companies found in the previous task, provide detailed analysis of each company in a report by searching online',
    expectedOutput: 'A report containing detailed analysis of each company',
    outputSchema: z.array(CompanyResearchSchema),
    agent: financialResearcher,
});
