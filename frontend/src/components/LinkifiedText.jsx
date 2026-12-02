const URL_PATTERN = /https?:\/\/[^\s<>"'`]+|www\.[^\s<>"'`]+|(?<![@\w.-])(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}(?::\d+)?(?:[/?#][^\s<>"'`]*)?/gi;
const TRAILING_PUNCTUATION = /[.,!?;:]+$/;

function trimUrlPunctuation(value) {
  let url = value;

  while (TRAILING_PUNCTUATION.test(url)) {
    url = url.slice(0, -1);
  }

  for (const [closing, opening] of [[")", "("], ["]", "["], ["}", "{"]]) {
    while (url.endsWith(closing)) {
      const closingCount = [...url].filter((character) => character === closing).length;
      const openingCount = [...url].filter((character) => character === opening).length;
      if (closingCount <= openingCount) break;
      url = url.slice(0, -1);
    }
  }

  return url;
}

export default function LinkifiedText({ children, linkClassName = "" }) {
  const text = String(children ?? "");
  const matches = [...text.matchAll(URL_PATTERN)];

  if (matches.length === 0) return text;

  const parts = [];
  let lastIndex = 0;

  for (const [index, match] of matches.entries()) {
    const rawUrl = match[0];
    const start = match.index;
    const url = trimUrlPunctuation(rawUrl);

    if (!url) continue;

    parts.push(text.slice(lastIndex, start));

    const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    let isWebUrl = false;
    try {
      const parsedUrl = new URL(href);
      isWebUrl = parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
    } catch {
      // Keep malformed URL-like text as plain text.
    }

    if (isWebUrl) {
      parts.push(
        <a
          key={`url-${index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`break-all underline underline-offset-2 decoration-current/50 hover:decoration-current focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${linkClassName}`}
        >
          {url}
        </a>
      );
    } else {
      parts.push(url);
    }

    parts.push(rawUrl.slice(url.length));
    lastIndex = start + rawUrl.length;
  }

  parts.push(text.slice(lastIndex));
  return parts;
}
