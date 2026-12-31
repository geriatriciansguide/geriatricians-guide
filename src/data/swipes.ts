/*
 * Instagram swipe posts shown on the article they match. The slides are copies of the approved posts
 * (without the last "link in bio" slide), served from this site so no Instagram code loads here.
 * To add one: put its slides in public/images/swipes/<folder>/ as 1.webp, 2.webp... and list the alt text.
 */
export const swipes: Record<string, { folder: string; slides: string[] }> = {
  'signs-someone-shouldnt-live-alone': {
    folder: '01-the-sibling-who-visits',
    slides: [
      'The sibling who visits twice a year might be right.',
      'They see the change all at once. After months away, it stands out. For the sibling who’s there every week, it happened a little at a time.',
      'The one who’s there every week is right, too. They know which days are hard, and how much work it takes to get through them.',
      '“Could we each write down what we’ve seen, then compare?” You can paste this in the group chat.',
      'Compare notes on: Falls, or getting lost. Repeated stories, missed dates. Meals, bathing, pills, bills. How the main caregiver is doing. A sudden change, over hours or days, needs medical care the same day.',
    ],
  },
  'assisted-living-red-flags': {
    folder: '02-first-ten-minutes',
    slides: [
      'Enjoy the chandelier. Then look past it.',
      'Listen for names. When aides and residents greet each other by name, the staff have usually stayed long enough to notice when something’s wrong.',
      'See what residents are doing. Some will be resting, and that’s fine. Look for others who are up, talking, and busy with something they enjoy.',
      'Watch one table at lunch. Find someone who needs help eating. You’d hope to see an aide sitting at eye level, letting them set the pace.',
      'Notice what happens when someone’s upset. A good sign is a staff member who slows down, speaks calmly, and tries to work out what’s wrong.',
    ],
  },
  'placement-agency-vs-care-manager': {
    folder: '03-who-pays-the-advisor',
    slides: [
      'Free senior living help? Ask who pays for it.',
      'Usually, the community does. A placement agency gets a fee when someone moves in. It’s often tied to the first month of rent and care.',
      'The list is a partial map. It usually starts with the communities that pay the agency. A good one nearby may not be on it.',
      '“This is free for me, so how does your service get paid?” A good advisor will be comfortable answering this.',
      'Then ask: Which communities near me do you work with? Are there good ones nearby that you don’t work with? How do you help people decide if it’s time to move at all?',
      'Look up each one yourself. Search your state’s name with “assisted living licensing” to find the inspection reports.',
      'You can also hire your own advisor. A geriatric care manager is paid by you. They can help you decide if a move is the right call, and help you through it.',
    ],
  },
  'does-medicare-cover-assisted-living': {
    folder: '04-medicare-does-not-pay',
    slides: [
      'Medicare won’t pay for assisted living.',
      'Medicare pays for medical care. That continues after a move to assisted living: doctors, hospital stays and hospice care, with the usual deductibles and copays.',
      'Daily help is different. Help with bathing, dressing, meals and pills is called custodial care. If that’s all someone needs, Medicare doesn’t cover it.',
      'It also won’t pay for: Memory care. Long-term nursing home care. An aide for daily help only. Some Medicare Advantage plans and dementia programs offer limited help.',
      'What might help pay: A long-term care policy. Military service, theirs or a spouse’s. Medicaid, if income and savings are limited. Medicaid rules depend on your state.',
      '“What have you already planned for, if you ever need more help?” Ask early, while there’s time to find the paperwork and go through it together.',
    ],
  },
  'how-to-talk-about-assisted-living': {
    folder: '05-first-lines',
    slides: [
      'Don’t start with “We need to talk.”',
      'Skip: “We need to talk.” Try: “I worry about you here alone. Can we figure it out together?”',
      'Skip: “I found a great place.” Try: “I don’t have a plan. I want us to make one together.”',
      'Skip: “It’s only temporary.” Try: “I want you to decide this, before an emergency does.”',
      'Say it, then wait. Give them time to answer, even if the silence feels long.',
      'You may hear a no. That’s alright. Today, you only have to open the subject.',
    ],
  },
};
