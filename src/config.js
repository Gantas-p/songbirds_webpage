// ---------------------------------------------------------------------------
// Histon Songbirds — site settings
//
// This is the one file to edit for day-to-day changes. You do not need to
// touch anything else to update the booking link, contact address, or the
// practical details of the session. See CONTENT.md for a plain-language guide.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'Histon Songbirds',
  // Short line that sits under the name. Keep it calm and plain.
  tagline: 'Community singing circles in Histon, near Cambridge',
  // The live address of the site. Used for SEO links — change only if the
  // domain changes.
  url: 'https://histonsongbirds.com',
  locale: 'en_GB',
}

// When the Women’s Singing circle meets. These feed Google's structured data
// (they are not shown on the page), so keep them accurate.
export const SESSION = {
  // 24-hour times:
  startTime: '19:30',
  endTime: '21:00',
  weekday: 'https://schema.org/Monday',
}

// Where the Women’s Singing circle meets. Used in Google's structured data; the
// address is not shown on the page (the booking page has venue details).
export const VENUE = {
  name: 'St Andrew’s Centre',
  streetAddress: 'School Hill',
  locality: 'Histon',
  postTown: 'Cambridge', // Royal Mail post town for the address line
  region: 'Cambridgeshire', // county, used in the structured data
  postalCode: 'CB24 9JE',
  country: 'GB',
  // A plain link to a map (opens in a new tab). No tracking embed.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=St+Andrew%27s+Centre+School+Hill+Histon+CB24+9JE',
}

// The contact form is handled by Formspree (formspree.io). Messages are
// forwarded to whatever email address the form is set to in the Formspree
// dashboard — change recipients there, not here. This is just the form's ID,
// the last part of its endpoint URL (https://formspree.io/f/THIS).
export const FORMSPREE_ID = 'xbgjlpwl'

// The booking page (currently TicketTailor). Paste the full link between the
// quotes. While it is empty, the site shows a calm "Booking opens soon" note
// and hides the Book button instead of showing a broken link.
export const BOOKING_URL = 'https://www.tickettailor.com/events/histonsongbirds'

// Social pages, if/when they exist. Leave as empty strings to hide them.
export const SOCIAL = {
  instagram: 'https://www.instagram.com/histonsongbirds/',
  facebook: '',
}
