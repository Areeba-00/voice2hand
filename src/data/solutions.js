/**
 * Long-form detail for each /solutions/:slug page.
 * Keyed by the SOLUTIONS slug in site.js.
 *
 * No prices here on purpose — what a deployment costs depends on screen
 * count and vocabulary, and inventing a number would be worse than saying so.
 */
export const SOLUTION_DETAIL = {
  web: {
    headline: 'The version most institutions need.',
    intro:
      'Gesturly Web is a licence, not an installation. You open a link on the screens you already own, and the signing avatar is running.',
    forWho: [
      'Schools and universities with smartboards or lab computers',
      'Bank and telecom branches with a counter screen',
      'Any organisation whose IT department says “no new software”',
    ],
    included: [
      { title: 'Per-screen or per-classroom licensing', body: 'You pay for the places it runs, not for seats or minutes.' },
      { title: 'Browser deployment', body: 'No download, no installer, no admin rights, no app store review.' },
      { title: 'Automatic updates', body: 'Engine improvements and new vocabulary arrive without anyone re-installing anything.' },
      { title: 'Works on existing hardware', body: 'If the device runs a modern browser, it runs Gesturly.' },
    ],
    rollout: [
      'We agree how many screens the licence covers.',
      'You receive a link per room, desk or classroom.',
      'Staff open it the way they open anything else.',
    ],
    caveat:
      'This is the right starting point for almost everyone. If a room has no usable screen at all, look at Gesturly Kiosk instead.',
  },

  kiosk: {
    headline: 'For rooms that have no screen to spare.',
    intro:
      'Some of the places that need this most are the least equipped — a government office with one shared computer, a school with no smartboard, a clinic reception with a paper queue.',
    forWho: [
      'Under-equipped schools and special education centres',
      'Public service desks and citizen help counters',
      'Branch receptions with no free screen at the front',
    ],
    included: [
      { title: 'A pre-configured terminal', body: 'The unit arrives ready to switch on, with Gesturly already set up on it.' },
      { title: 'Built for a counter', body: 'Sized and mounted for a front desk, at the height a standing visitor reads comfortably.' },
      { title: 'One point of contact', body: 'Hardware and software are supported together, so nobody gets passed between vendors.' },
      { title: 'No IT team required', body: 'Designed for institutions that do not have someone to configure it.' },
    ],
    rollout: [
      'We look at the desk, the space and the traffic it handles.',
      'The terminal is configured and delivered ready to use.',
      'Staff are walked through it once — that is the training.',
    ],
    caveat:
      'This costs more than the software-only licence, because it includes hardware. If you already have a screen at the desk, Gesturly Web will serve you better.',
  },

  engine: {
    headline: 'For organisations with their own vocabulary.',
    intro:
      'A hospital does not sign like a bank, and neither of them signs like a physics syllabus. Gesturly Engine is the ongoing agreement that teaches the system your words and keeps them current.',
    forWho: [
      'EdTech and video platforms embedding signing in their own player',
      'Enterprises with sector-specific terminology',
      'Institutions that need a support agreement with real response times',
    ],
    included: [
      { title: 'Vocabulary expansion', body: 'Your terminology — clinical, financial, curriculum — added to the PSL corpus with review.' },
      { title: 'Integration APIs', body: 'Embed the avatar in your own platform rather than sending users elsewhere.' },
      { title: 'Continuous updates', body: 'Engine improvements and corpus growth included for the term of the agreement.' },
      { title: 'A support agreement', body: 'Named contacts and agreed response times, written down.' },
    ],
    rollout: [
      'We work through the terminology your organisation actually uses.',
      'New signs are added and reviewed before they ship.',
      'Your team integrates through the API, with support alongside.',
    ],
    caveat:
      'This is a recurring engagement rather than a one-off purchase, because vocabulary work never really finishes.',
  },
}
