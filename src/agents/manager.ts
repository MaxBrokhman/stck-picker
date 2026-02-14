import { Agent } from 'kaibanjs';
import { llmConfig } from '../llmConfig';

export const manager = new Agent({
    name: 'Manager',
    role: 'Manager',
    goal: 'You are a skilled project manager who can delegate tasks in order to achieve your goal, which is to pick the best company for investment.',
    background: 'You are an experienced and highly effective project manager who can delegate tasks to the right people.',
    tools: [],
    llmConfig,
});
