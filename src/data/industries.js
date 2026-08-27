/**
 * Long-form detail for each /industries/:slug page.
 * Keyed by the SECTORS slug in site.js.
 *
 * Deliberately free of compliance claims (HIPAA, GDPR, ADA and similar).
 * Gesturly has not been certified against any of them, and saying otherwise
 * to a bank or a hospital would be a promise we cannot keep.
 */
export const INDUSTRY_DETAIL = {
  education: {
    headline: 'A lecture nobody has to catch up on later.',
    intro:
      'A deaf student in a mainstream classroom is usually managing three things at once: watching the teacher, watching a screen, and reconstructing what was missed. Gesturly puts the signing where the lesson already is.',
    moment: {
      quote: 'I stopped putting my hand up, because by the time I understood the question the class had moved on.',
      attribution: 'The experience Gesturly is built to change',
    },
    challenges: [
      'One interpreter, if the school has one at all, cannot cover every class at once.',
      'Slides and captions assume fluent written literacy in a second language.',
      'Recorded lectures get published without any signing track at all.',
    ],
    inPractice: [
      {
        title: 'On the smartboard already in the room',
        body: 'Gesturly opens in the browser on the board the teacher is already using. The avatar signs alongside the slides, no second screen required.',
      },
      {
        title: 'On the student’s own laptop',
        body: 'A student can open the same session on their device and keep the signing where they can see it, at the size they want it.',
      },
      {
        title: 'Across recorded material too',
        body: 'The same engine runs over recorded lectures and course videos, so revision is not a downgrade from being in class.',
      },
    ],
    outcomes: [
      'Signing coverage stops depending on interpreter availability',
      'Comprehension and retention improve for signing-first students',
      'Accessibility becomes routine, not a special arrangement',
    ],
  },

  'telecom-banking': {
    headline: 'Nobody should have to bring a relative to their own bank account.',
    intro:
      'Front desks are built for speaking. When a deaf customer arrives, the branch improvises — a written note, a phone typed back and forth, or a family member translating something private.',
    moment: {
      quote: 'I brought my brother so he could explain my balance to me.',
      attribution: 'The experience Gesturly is built to change',
    },
    challenges: [
      'Onboarding, KYC and account queries all assume a spoken conversation.',
      'Written notes are slow, and they leak private financial detail across a counter.',
      'Accessibility obligations are met on paper, not at the branch.',
    ],
    inPractice: [
      {
        title: 'A signing counter screen',
        body: 'A screen at the desk signs what the officer is saying — balances, forms, next steps — without a third person in the conversation.',
      },
      {
        title: 'Sector vocabulary that actually fits',
        body: 'Banking and telecom terminology is added to the corpus, so account, instalment and tariff language is signed properly rather than fingerspelled.',
      },
      {
        title: 'The same setup across every branch',
        body: 'Because it is a browser link, rolling it out to a hundred branches is a licensing decision, not a hardware project.',
      },
    ],
    outcomes: [
      'Deaf customers can transact independently and privately',
      'Branch staff have a consistent way to serve them',
      'Accessibility commitments become visible at the counter',
    ],
  },

  healthcare: {
    headline: 'The one conversation that must not be guessed at.',
    intro:
      'In a clinic, miscommunication is not an inconvenience. Dosage, symptoms, consent and triage all depend on both people understanding each other exactly — and often at speed.',
    moment: {
      quote: 'I nodded because I did not want to hold up the queue. I took the wrong dose for a week.',
      attribution: 'The experience Gesturly is built to change',
    },
    challenges: [
      'Emergency intake moves faster than an interpreter can be summoned.',
      'Medical vocabulary is exactly where approximate signing becomes dangerous.',
      'Consent given without comprehension is not really consent.',
    ],
    inPractice: [
      {
        title: 'At the emergency and reception desk',
        body: 'A screen at intake signs instructions, queue position and questions immediately, at the moment they are asked.',
      },
      {
        title: 'In the consultation room',
        body: 'The doctor speaks; the avatar signs. Medication names, timings and follow-up instructions are delivered in the patient’s own language.',
      },
      {
        title: 'Medical vocabulary, deliberately built',
        body: 'Clinical terminology is expanded into the PSL corpus with review, rather than left to on-the-spot improvisation.',
      },
    ],
    outcomes: [
      'Fewer misunderstandings at triage and diagnosis',
      'Patients receive instructions they can actually act on',
      'Consent conversations happen in the patient’s first language',
    ],
  },

  edtech: {
    headline: 'A course you can only half follow is a course you paid half for.',
    intro:
      'Online learning platforms have solved distance, cost and scheduling. For deaf learners they have solved almost nothing, because the lecture is still audio with subtitles bolted on.',
    moment: {
      quote: 'I finish the videos. I do not always finish understanding them.',
      attribution: 'The experience Gesturly is built to change',
    },
    challenges: [
      'Re-recording a catalogue with a human interpreter is prohibitively expensive.',
      'Subtitles alone leave signing-first learners doing translation homework.',
      'An entire potential audience never signs up in the first place.',
    ],
    inPractice: [
      {
        title: 'An avatar layer over existing video',
        body: 'Gesturly renders alongside the player rather than inside the video file, so the back catalogue does not need reshooting.',
      },
      {
        title: 'Live classes too',
        body: 'The same pipeline runs on live sessions, so signing learners are not restricted to recorded content.',
      },
      {
        title: 'Embedded through the API',
        body: 'Platforms integrate it into their own player rather than sending learners somewhere else.',
      },
    ],
    outcomes: [
      'An untapped learner segment becomes reachable',
      'No per-video interpreter recording cost',
      'Accessibility becomes a platform feature, not a manual project',
    ],
  },

  government: {
    headline: 'An emergency announcement that arrives late is not an announcement.',
    intro:
      'Public communication is the clearest test of whether a country counts everyone. Broadcasts, civic notices and service desks all default to speech — and the people who miss them are the ones with least recourse.',
    moment: {
      quote: 'I found out about the evacuation from a neighbour, hours later.',
      attribution: 'The experience Gesturly is built to change',
    },
    challenges: [
      'Emergency broadcasts reach signing citizens last, if at all.',
      'Service counters have no consistent way to serve deaf citizens.',
      'Digital inclusion commitments rarely survive contact with a real office.',
    ],
    inPractice: [
      {
        title: 'On broadcast and streamed announcements',
        body: 'A signing avatar renders alongside the announcement, without needing a presenter booked in advance for every bulletin.',
      },
      {
        title: 'At citizen service desks',
        body: 'The same screen that displays a token number can sign the instruction that goes with it.',
      },
      {
        title: 'Across public portals',
        body: 'Government sites can carry the signing layer on the pages that matter most, through the same browser-based deployment.',
      },
    ],
    outcomes: [
      'Urgent information reaches signing citizens at the same time as everyone else',
      'Public services become usable without a companion or interpreter',
      'Inclusion commitments become something a citizen can actually see',
    ],
  },
}
