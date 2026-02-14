import { Task } from 'kaibanjs';
import { stockPicker } from '../agents/stockPicker';

export const pickBestCompany = new Task({
    id: 'pickBestCompany',
    description: `Analyze the research findings from the previous task and pick the best company for investment.
    Send a push notification to the user with the decision and 1 sentence rationale.
    Then respond with a detailed report on why you chose this company, and which companies were not selected.`,
    expectedOutput: 'The chosen company and why it was chosen; the companies that were not selected and why they were not selected.',
    agent: stockPicker,
});
