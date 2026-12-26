# MausamSanket

**Turn an India Meteorological Department (IMD) weather warning into a household action plan.**

Paste the warning text you received (IMD bulletin, news headline, WhatsApp forward). MausamSanket reads it on your device and returns, in English, Kannada or Marathi:

- the IMD colour level it carries (green / yellow / orange / red) and what that level means in plain words,
- the hazards it names (heavy rainfall, thunderstorm, heat wave, cold wave, strong winds, fog, flooding, cyclone) with a short plain-language note,
- the districts and dates it read from the text,
- a level-matched household readiness checklist that saves your ticks locally,
- verified emergency numbers for Karnataka (112, 108, 1077, and the Dharwad district disaster cell).

Built for families in Hubballi-Dharwad, Karnataka, where multilingual IMD bulletins routinely outpace plain-language explanation. Entries: [live app](https://alonefounder.github.io/mausamsanket/) · try `?demo=1` for a pre-filled sample warning.

## Why it exists

IMD colour codes are standard, but what "orange alert" means for *your household tonight* is not written anywhere for most families. TV alerts arrive in headlines; WhatsApp forwards arrive without context. The gap between "warning issued" and "what do we actually do" is where avoidable harm happens. MausamSanket closes that gap with a deterministic, offline, no-account tool that would rather say "I could not read the colour code" than guess.

## How it works

1. The warning text is parsed by deterministic rules in your browser (no server, no network call at use time): colour level by keyword context, hazards by pattern list, districts by a Karnataka alias table (Hubli→Dharwad, Belgaum→Belagavi, ...), dates by a pattern match.
2. If a hazard is found but no colour code, the app says so and asks the user to confirm the level from the original bulletin instead of guessing.
3. The matched level drives a templated action card in three languages, plus a level-appropriate checklist (yellow: stay updated; orange: prepare; red: act now).
4. A self-check suite of 23 assertions runs on every page load; the pass count is shown in the header.

## Verified sources

- IMD colour-coded warning system (Green – no warning; Yellow – watch; Orange – alert; Red – warning): [IMD, Major Science Innovation](https://mausam.imd.gov.in/event/innovation.php) and [IMD About Us note](https://mausam.imd.gov.in/delhiums/mcdata/Aboutus.pdf)
- Emergency numbers: [Hubballi-Dharwad City Police contact page](https://hubballidharwadcitypolice.karnataka.gov.in/page/Contact+us/en) (112) and [Karnataka district emergency contacts](https://www.karnataka.com/govt/emergency-contact-numbers-in-karnataka/) (district disaster cell 0836-2233840; 1077 toll-free at the DC office).

## Where it stops (honest limitations)

- It is an explainer, not a forecaster: it interprets the text you paste, it does not fetch live IMD feeds.
- The parser is rule-based; complex bulletins, two districts in one line, or unusual wording can be misread, and the app states its uncertainty rather than guessing.
- Standing emergency numbers can change; during a live event the district administration's own announcements take precedence.

## AI disclosure

Per the hackathon rules: significant generative AI assistance (Fo, an AI assistant) drafted the plain-language wording, the Kannada and Marathi translations, the code and this write-up. All colour-code claims trace to IMD's own pages; emergency numbers trace to the linked public sources; anything else is marked as generic preparedness guidance. No AI model runs at app use time and no user data leaves the device.

## Run it

Open the live site, or serve locally: any static file server pointed at this folder (for example `python3 -m http.server`). No build step, no keys, no accounts.

## License

MIT.
