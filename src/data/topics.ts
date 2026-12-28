/* The fixed topic list (Blog Topic Taxonomy v1). Every article fits exactly one. */
export interface Topic { slug: string; name: string; description: string }

export const TOPICS: Topic[] = [
  { slug: 'warning-signs', name: 'Warning Signs', description: 'Signals at home that the current arrangement has stopped working.' },
  { slug: 'hard-conversations', name: 'Hard Conversations', description: 'Raising what nobody wants to raise, and what to do when the answer is no.' },
  { slug: 'care-options', name: 'Care Options', description: 'What each level of care actually provides, and which one matches the need.' },
  { slug: 'costs-and-contracts', name: 'Costs & Contracts', description: 'What care really costs, who pays for what, and the terms to settle before signing.' },
  { slug: 'choosing-a-community', name: 'Choosing a Community', description: 'Evaluating a community from the inside: what to ask, what to watch, whose advice to trust.' },
  { slug: 'after-the-move', name: 'After the Move', description: 'What good daily care looks like once your loved one has moved, and how to tell when it isn’t there.' },
  { slug: 'end-of-life', name: 'End of Life', description: 'Comfort-focused care, hospice, and the decisions that come last.' },
  { slug: 'caregiver-support', name: 'Caregiver Support', description: 'The toll on the person doing the caring, and the help that exists for them.' },
];

export const TOPIC_NAMES = TOPICS.map((t) => t.name) as [string, ...string[]];
export const topicByName = (name?: string) => TOPICS.find((t) => t.name === name);
