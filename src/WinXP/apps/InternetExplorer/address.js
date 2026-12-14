export const HOME = 'https://www.google.com.tw';
const SEARCH = `${HOME}/search?q=`;

export function searchAddress(query) {
  return SEARCH + encodeURIComponent(query);
}

// Turns what was typed into a history entry: the built-in home page, a search
// on it, or a web page to frame. Only http(s) pages are ever framed.
export function parseAddress(input) {
  const text = input.trim();
  if (!text || text === HOME || text === `${HOME}/`) return { route: 'main' };
  if (text.startsWith(SEARCH))
    return {
      route: 'search',
      query: decodeURIComponent(text.slice(SEARCH.length)),
    };
  const hasScheme = /^https?:\/\//i.test(text);
  const looksLikeHost = /^(localhost|[\w-]+(\.[\w-]+)+)(:\d+)?([/?#]\S*)?$/i;
  if (!hasScheme && !looksLikeHost.test(text))
    return { route: 'search', query: text };
  try {
    return {
      route: 'page',
      url: new URL(hasScheme ? text : `https://${text}`).href,
    };
  } catch (e) {
    return { route: 'search', query: text };
  }
}

export function formatAddress({ route, query, url }) {
  if (route === 'page') return url;
  if (route === 'search') return searchAddress(query);
  return HOME;
}
