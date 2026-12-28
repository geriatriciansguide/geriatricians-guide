/*
 * The free tools. Each entry builds two pages: /<slug> (landing page with the Kit form)
 * and /<slug>/thanks (unlisted, holds the downloads). To add a tool: put the PDFs in
 * public/downloads, a cover image in public/images/tools, create the Kit form, and add
 * an entry here. An entry with an empty formId is not published.
 */
export interface Magnet {
  slug: string;
  formId: string;
  name: string;
  headline: string;        // the page's headline: what it does for the reader
  title: string;           // browser tab and search results, under 60 characters
  kind: string;            // small label above the headline, after the name
  description: string;     // search results and link previews
  card: string;            // one or two sentences on the home page
  cardLabel: string;
  lede: string;
  body: string;
  formLine: string;        // the sentence above the form
  insideLabel: string;
  inside: { title: string; text?: string }[];
  coverAlt: string;
  thanks: {
    title: string;
    intro: string;
    tip: string;
    files: { name: string; file: string; text: string }[];
    inbox: string;
    next: { title: string; text: string; href: string; button: string; image?: string; alt?: string; more?: string };
  };
}

const SENDER = 'dr.genualdi@geriatriciansguide.com';
const INBOX = (what: string) => `Confirm your email in the message from <strong>${SENDER}</strong> and I’ll send a link to ${what} there too, along with a few short follow-up notes. Not there in a few minutes? Check your spam or promotions folder.`;
const COVER_ALT = 'Cover of The Long Road: A Geriatrician’s Complete Guide to Senior Care Decisions, by Michael D. Genualdi, MD';

export const MAGNETS: Magnet[] = [
  {
    slug: 'starting-the-conversation',
    formId: '9942293', // Kit tags starting-conversation-lead and sends the PDF
    name: 'Starting the Conversation',
    headline: 'How to tell a loved one it may be time for senior living',
    title: 'Talking to a Loved One About Senior Living: Free Guide',
    kind: 'Free guide',
    description: 'A free six-step guide to telling a loved one it may be time to consider senior living, from a geriatrician who has watched these conversations go well and badly.',
    card: 'How to raise a move with your loved one without it becoming an ultimatum.',
    cardLabel: 'Start the conversation',
    lede: 'The most important conversation in this whole process isn’t with your siblings, or the financial advisor, or the admissions director. It’s with your loved one.',
    body: 'This guide prepares you for one specific conversation: telling your loved one it may be time to consider senior living, and inviting them to think about it with you. It won’t script what you say. It gives you six steps, in the order they tend to come up, built from what I’ve seen work and what I’ve seen backfire in exam rooms and living rooms.',
    formLine: 'Enter your email and download the printable guide right away.',
    insideLabel: 'The six steps',
    inside: [
      { title: 'Choose the moment, when you can.', text: 'A calm setting with no clock running, before a crisis picks the moment for you.' },
      { title: 'Go in to listen, not to convince.', text: 'The goal of the first conversation isn’t a decision. It’s to open a door and leave it open.' },
      { title: 'Name the feeling before the facts.', text: 'What to say, and what not to say, so your loved one doesn’t feel accused.' },
      { title: 'Bring the assessment, but don’t lead with it.', text: 'Offer Is It Time? as something you did yourself, then compare answers.' },
      { title: 'Expect more than one conversation.', text: 'Planting the idea usually works better than pushing for an answer in one sitting.' },
      { title: 'When you’re met with resistance.', text: 'Three things that help when the answer is no.' },
    ],
    coverAlt: 'Cover of the Starting the Conversation guide',
    thanks: {
      title: 'Your guide is ready.',
      intro: 'Read it once straight through before your first conversation, then keep it close.',
      tip: 'One thing to do first: write down your actual opening sentence, and make sure it leads with your worry rather than their failures.',
      files: [{ name: 'Starting the Conversation', file: 'starting-the-conversation.pdf', text: 'Six steps, printable, with a prompt to write your opening sentence before you say it out loud.' }],
      inbox: INBOX('the guide'),
      next: {
        title: 'Before the conversation',
        text: 'Step 4 uses the Is It Time? assessment. Answer the ten questions yourself first, then invite your loved one to do the same, and compare.',
        href: '/is-it-time', button: 'Take the assessment',
        more: 'Already past the conversation? <a class="prose-link" href="/tour-kit">Get the Tour Day Kit</a>, or see what’s in <a class="prose-link" href="/the-long-road"><em>The Long Road</em></a>.',
      },
    },
  },
  {
    slug: 'tour-kit',
    formId: '9942300', // Kit tags tour-kit-lead and sends the four PDFs
    name: 'The Tour Day Kit',
    headline: '57 questions to ask before you choose a senior living community',
    title: 'Free Assisted Living Tour Checklist: 57 Questions to Ask',
    kind: 'Free download',
    description: 'Four free printable tools for touring a senior living community: a 57-question checklist, a pocket card, a notes sheet, and a scorecard to compare your finalists.',
    card: 'What to ask, what to watch for, and how to compare communities after the visits blur together.',
    cardLabel: 'Tour communities',
    lede: 'A tour is a sales presentation. The lighting, the route, the fresh cookies: none of it is an accident.',
    body: 'The Tour Day Kit helps you see past the presentation. One tool to study before you go, two to carry through the tour, and one to compare communities afterward, with the 57 questions a geriatrician would ask.',
    formLine: 'Enter your email and download all four tools right away.',
    insideLabel: 'What’s in the kit',
    inside: [
      { title: 'The Tour Day Checklist', text: 'All 57 questions, with what a strong answer sounds like and what a weak one signals. Read it before you schedule anything.' },
      { title: 'The Tour Day Card', text: 'The same questions on one folded page, so you’re not trying to hold all of it in your head while you walk.' },
      { title: 'The Tour Notes', text: 'Where you write down what you see and hear, section by section, before one community blurs into the next.' },
      { title: 'The Community Scorecard', text: 'A fresh one for each community. Score all seven criteria soon after the visit, then lay your finalists side by side.' },
    ],
    coverAlt: 'Cover of The Tour Day Checklist: the 57 questions a geriatrician would ask',
    thanks: {
      title: 'Your Tour Day Kit is ready.',
      intro: 'All four tools are below, ready to download and print.',
      tip: 'Read the Checklist before you schedule anything. Bring the Card and the Notes sheet on the tour. Fill out a fresh Scorecard within an hour of each visit.',
      files: [
        { name: 'The Tour Day Checklist', file: 'tour-day-checklist.pdf', text: 'All 57 questions, with the reasoning behind each one.' },
        { name: 'The Tour Day Card', file: 'tour-day-card.pdf', text: 'The pocket version. Print it, fold it, and carry it.' },
        { name: 'The Tour Notes', file: 'tour-notes.pdf', text: 'One sheet per community, filled in as you walk.' },
        { name: 'The Community Scorecard', file: 'community-scorecard.pdf', text: 'Fill one out soon after each tour, then compare.' },
      ],
      inbox: INBOX('all four tools'),
      next: {
        title: 'The rest of the decision',
        text: 'The Kit covers one day. The Long Road covers what surrounds it: what care costs, how to pay for it, what the contract really says, memory care, and everything after the move.',
        href: '/the-long-road', button: 'See what’s in The Long Road', image: '/images/the-long-road-cover.webp', alt: COVER_ALT,
      },
    },
  },
  {
    slug: 'medication-audit',
    formId: '9964133', // Kit tags medication-audit-lead; confirming the email sends the links
    name: 'The Medication Audit Kit',
    headline: 'Does every medication your loved one takes still have a reason?',
    title: 'Free Medication List and Review Checklist for Older Adults',
    kind: 'Free download',
    description: 'Two free printable tools for reviewing a loved one’s medications: the nine-step review a geriatrician runs with every new patient, and one complete medication list.',
    card: 'The nine-step review I run with every new patient, and one list for every prescription and supplement.',
    cardLabel: 'Check the medications',
    lede: 'Nothing has to be wrong for a medication to stop being appropriate. Bodies change, and a prescription started for a good reason years ago can outlast its purpose.',
    body: 'This is the review I run with every new patient, set down so you can prepare for one with your loved one’s doctor. Bring both tools to a medication review, a doctor’s visit, or a care plan meeting. Don’t stop or change a medication on your own: some are dangerous to stop suddenly.',
    formLine: 'Enter your email and download both tools right away.',
    insideLabel: 'What’s in the kit',
    inside: [
      { title: 'The Medication Audit', text: 'Nine steps. It starts with one complete list, then checks who’s managing it, what’s on the Beers Criteria (the American Geriatrics Society’s list of medications that deserve a second look in older adults), and whether what’s actually given matches what was ordered. It ends with how often to run it again.' },
      { title: 'The Medication List', text: 'One current record of every medication, dose, and prescriber, plus allergies and intolerances. Update it whenever something changes, and bring it to every appointment.' },
    ],
    coverAlt: 'First page of The Medication Audit',
    thanks: {
      title: 'Your Medication Audit Kit is ready.',
      intro: 'Both tools are below, ready to download and print.',
      tip: 'Read the Audit before the next appointment, fill out the List, and bring both with you. Raise any change with the prescriber before you make it.',
      files: [
        { name: 'The Medication Audit', file: 'medication-audit.pdf', text: 'Nine steps, from building the full list to deciding how often to run it again.' },
        { name: 'The Medication List', file: 'medication-list.pdf', text: 'Every medication, dose, and prescriber in one place.' },
      ],
      inbox: INBOX('both tools'),
      next: {
        title: 'The reasoning behind the Audit',
        text: 'Chapter 25 of The Long Road gives the reasoning behind the Audit. The rest of the book covers what surrounds it: whether it’s time to make a move, what care costs, how to choose well, and what to watch for once your loved one has moved in.',
        href: '/the-long-road', button: 'See what’s in The Long Road', image: '/images/the-long-road-cover.webp', alt: COVER_ALT,
      },
    },
  },
];

export const liveMagnets = MAGNETS.filter((m) => m.formId);
export const magnet = (slug: string) => liveMagnets.find((m) => m.slug === slug)!;
