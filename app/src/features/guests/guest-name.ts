// Owner rule 2026-11-29: the booking name is preferred when it is complete; a profile name never hides it.
// NOT_NAME_PART and isCompleteName are a copy of supabase/functions/messenger-concierge/booking.ts (waves repo).
// Keep both the same; guest-name.test.ts pins the same accept and reject cases.

/** Words that never count as a part of a person's name: particles, suffixes, titles, placeholders and chat words parseName
 *  lets through ("got it", "send ko mamaya", "wala akong apelyido"). Short real surnames (Go, Uy, Sy, To) stay out of it. */
const NOT_NAME_PART = /^(de|del|dela|delos|la|las|los|da|di|van|von|san|santa|jr|sr|ii|iii|iv|mr|mrs|ms|dr|sir|maam|madam|atty|engr|guest|airbnb|messenger|reserved|blocked|wait|later|mamaya|send|got|it|here|there|same|again|wala|walang|akong|apelyido|surname|just|sorry|please|pls|noted|done|only|lang|po|ko|mo|ako|name|full)$/i;
/** Owner 2026-11-29: a complete name has at least a first and a last name. Initials ("D."), a leading "Ma." (Maria), short
 *  abbreviations and the words above do not count. A two-word first name ("Mary Jane") cannot be told apart and counts. */
export function isCompleteName(name: string | null | undefined): boolean {
  const parts = (name ?? '').trim().split(/[\s,]+/).filter(Boolean);
  return parts.filter((t, i) => {
    const w = t.replace(/[^\p{L}]/gu, '');
    return w.length >= 2 && !/\d/.test(t) && !(t.endsWith('.') && w.length <= 3) && !(i === 0 && /^ma$/i.test(w)) && !NOT_NAME_PART.test(w);
  }).length >= 2;
}

/** The name a guest is shown under: the booking name when it is complete or there is no profile name. */
export function shownGuestName(bookingName: string, profileName: string | null | undefined): string {
  return isCompleteName(bookingName) || !profileName?.trim() ? bookingName : profileName;
}
