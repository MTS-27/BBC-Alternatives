# Independent Alternatives to BBC Digital Services

With the UK TV licence fee set at £180 a year and ongoing discussions around mandatory fees for streaming households, British media consumption does not need to revolve around the BBC.

This project is a lightweight, zero-tracker, static directory spotlighting independent, free, public-service, and open-access alternatives to BBC products across news, weather, audio, education, and regional UK coverage.

**Live Directory:** [https://bbcalternatives.vercel.app/](https://bbcalternatives.vercel.app/)

---

## Why Independent Alternatives?

Many rely on BBC digital products purely out of habit:

- **Weather:** The BBC relies on commercial third-party modeling; the UK Met Office provides official, hyper-local public forecasts for free.
- **News & Coverage:** Independent global wire services (AP, Reuters) and non-profit public channels report without paywalls or mandatory household levies.
- **Audio & Podcasts:** Open standard RSS feeds, independent community stations, and platforms like Radio Garden bypass walled-garden audio apps.
- **Education:** Independent, syllabus-aligned learning hubs (Oak National Academy, Khan Academy) offer structured resources outside Bitesize.

---

## Deployment

Hosted on Vercel at [bbcalternatives.vercel.app](https://bbcalternatives.vercel.app/). 

Because the project contains no build step or node bundling, updates deploy instantly upon pushing to the connected repository or via the Vercel CLI:

```sh
npx vercel --prod
