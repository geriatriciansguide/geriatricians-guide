/* The fixed topic list (Blog Topic Taxonomy v1). Every article fits exactly one. */
/* `tool`: the free tool offered on the topic's page. */
export interface Topic { slug: string; name: string; description: string; tool: { text: string; button: string; href: string } }

const ASSESS = { text: 'Ten questions, and a plain answer about what to do next.', button: 'Take the Is It Time? assessment', href: '/is-it-time' };
const BOOK = { text: 'One book for every stage, from the first signs through hospice.', button: 'See what’s in The Long Road', href: '/the-long-road' };

export const TOPICS: Topic[] = [
  { slug: 'warning-signs', name: 'Warning Signs', description: 'Signals at home that the current arrangement has stopped working.', tool: ASSESS },
  { slug: 'hard-conversations', name: 'Hard Conversations', description: 'Raising what nobody wants to raise, and what to do when the answer is no.', tool: { text: 'Six steps for raising a move with your loved one.', button: 'Get Starting the Conversation', href: '/starting-the-conversation' } },
  { slug: 'care-options', name: 'Care Options', description: 'What each level of care actually provides, and which one matches the need.', tool: ASSESS },
  { slug: 'costs-and-contracts', name: 'Costs & Contracts', description: 'What care really costs, who pays for what, and the terms to settle before signing.', tool: { text: 'What senior care actually costs, from The Long Road.', button: 'Read Chapter 11 free', href: '/the-long-road#free-chapter' } },
  { slug: 'choosing-a-community', name: 'Choosing a Community', description: 'Evaluating a community from the inside: what to ask, what to watch, whose advice to trust.', tool: { text: '57 questions, a pocket card, a notes sheet, and a scorecard.', button: 'Get the Tour Day Kit', href: '/tour-kit' } },
  { slug: 'after-the-move', name: 'After the Move', description: 'What good daily care looks like once your loved one has moved, and how to tell when it isn’t there.', tool: { text: 'A nine-step review and one list for every prescription.', button: 'Get the Medication Audit Kit', href: '/medication-audit' } },
  { slug: 'end-of-life', name: 'End of Life', description: 'Comfort-focused care, hospice, and the decisions that come last.', tool: BOOK },
  { slug: 'caregiver-support', name: 'Caregiver Support', description: 'The toll on the person doing the caring, and the help that exists for them.', tool: ASSESS },
];

export const TOPIC_NAMES = TOPICS.map((t) => t.name) as [string, ...string[]];
export const topicByName = (name?: string) => TOPICS.find((t) => t.name === name);
