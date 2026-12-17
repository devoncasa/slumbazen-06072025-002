/** Preserve enquiry context when an old hash URL becomes a language path.
 * @param {string} hash
 * @param {string} search
 * @returns {string|null}
 */
export function legacyDestination(hash, search) {
 if (!/^#\/(zh-hant|th|en|zh|ar|hi|nl|fr|lo|vi|de|ja|ko|id|ms|es)(?:\/|\?|#|$)/.test(hash)) return null;
 const destination = new URL(hash.slice(1), 'https://www.slumbazen.com');
 // Dot segments and backslashes are normalized by URL. Recheck the resulting
 // path so a value such as /en/..//host cannot become a scheme-relative link.
 if (destination.origin !== 'https://www.slumbazen.com' || !/^\/(zh-hant|th|en|zh|ar|hi|nl|fr|lo|vi|de|ja|ko|id|ms|es)(?:\/|$)/.test(destination.pathname)) return null;
 const innerKeys = new Set(destination.searchParams.keys());
 for (const [key, value] of new URLSearchParams(search)) {
  if (!innerKeys.has(key)) destination.searchParams.append(key, value);
 }
 return destination.pathname + destination.search + destination.hash;
}
