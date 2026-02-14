import { Task } from 'kaibanjs';
import { financialResearcher } from '../agents/financialResearcher';

export const researchTrendingCompanies = new Task({
    id: 'researchTrendingCompanies',
    description: 'Given the list of trending companies found in the previous task, provide detailed analysis of each company in a report by searching online',
    expectedOutput: 'A report containing detailed analysis of each company',
    agent: financialResearcher,
});
