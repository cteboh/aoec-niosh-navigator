AOEC / NIOSH OCCUPATIONAL HEALTH & SAFETY TRAINING NAVIGATOR
PROTOTYPE 2 — RELEASE CANDIDATE — Independent research concept (December 30, 2026)

OPEN IT ON YOUR MAC
1. Extract the ZIP by double-clicking it in Finder.
2. If the previous local server is running, press Control+C in Terminal.
3. In Terminal, type "cd " and drag the extracted aoec-niosh-release folder
   into Terminal. Press Return, then run:
        ruby -run -e httpd . -p 8000
   Open http://localhost:8000 in Chrome. Stop the server with Control+C.
   If Ruby is unavailable, try "python3 -m http.server 8000" instead.
   The Leaflet runtime is bundled locally; the OpenStreetMap basemap needs
   internet and may reject requests from a direct file opening.
4. Click a numbered map cluster to zoom in. Then try Occupational Health
   Nursing, Industrial Hygiene, and TPG affiliation. Search "Yale" and
   expand the evidence to see how one residency is linked to one TPG grant
   without two copies of the program.


ARCHITECTURE
index.html     Page structure, semantic navigation, accessible filters.
styles.css     Responsive, visually distinct styling and map marker legend.
data.js        Single editable data source. Contains:
                 institutions: organization names / approximate location
                 programs: training resource records linked by institutionId
                 centers: ERC records, provider-described training areas
                 awards: distinct award IDs and evidence
                 metadata: dates, sources, audit caveats
                 researchLeads: candidates not shown in the directory
script.js      Reads data.js, filters and groups records, renders cards/map,
               links map markers to cards, and expands evidence.
               Nearby map anchors cluster by screen distance and zoom.
vendor/leaflet Local Leaflet runtime and license information.

VERSION 2.1 MAP REFINEMENTS
A slightly taller map and fractional zoom fit matching locations more tightly,
including Puerto Rico without losing plotted anchors. Numbered clusters count
locations, not training programs. Click a cluster to zoom in; at maximum zoom
a remaining cluster opens its location list. The Show on map action opens the
selected institution even if it is in a cluster. Data is unchanged from 2.0.

VERSION 2.2 USABILITY REFINEMENTS
Mobile navigation remains visible, controls have larger touch areas, and
small screens use stacked filters and wrapped card headings. View matches
skips the map and moves focus to the results heading. The skip link opens
search; markers have descriptive names, Enter/Space activation, and
keyboard focus outlines. Location popups support Escape to dismiss and
return focus. Map motion respects reduced-motion settings. Dataset unchanged.

DATA MODEL
One institutional group can contain multiple resource records. A program
can list an ERC association and/or TPG listing. One award can link to multiple
records, and a record can reference multiple awards. IDs connect records.
This is a normalized, relational-style JavaScript data model, not yet a live
SQL database or API. The four OEM/TPG duplicate records are merged.

HOW TO UPDATE
Update the appropriate record in data.js; the filters/cards/map use that
single source of truth. Do not change a source's review date until its
actual evidence has been reviewed. When a program closes, set status to
"closed" instead of deleting audit history. "hold" means it is excluded from
default results pending confirmation. Limit updates to a separate test copy.

SCOPE / COUNTS
20 original OEM records rechecked against provider or DHA pages;
AAMC 2027 application status checked for 18 original civilian programs.
Two additional institutional closure records retained for research.
18 ERC centers and 81 provider-described training area labels
30 original TPG directory category entries, four merged into OEM resources
48 training resource records including four closures and one held listing
18 ERC center records, not separate grant/program counts
55 institution/center groups; default 52 groups with 43 training resources
and 18 ERC centers; 48 approximate plotted locations in default view.
11 centers return under the occupational health nursing filter.

VERIFICATION LIMITS
The first-pass desk audit established positive FY2026 federal funding
evidence for 38 of 48 CDC directory entries. A center's federal grant is not
a guarantee that a specific applicant is eligible for support. Center
training areas are sourced from provider descriptions; some are historical
or need reconfirmation. They do not represent independently verified active
degree programs or current admissions. AAMC ERAS status was checked December 30, 2026: 15 participating, one no
longer accepting applications, four not participating out of 20 AAMC entries.
Participation does not establish current vacancies or accreditation. Two military
records are separate from the AAMC list. Kentucky and HealthPartners closures
were documented by the institutions, separate from their respective ERCs.
Center anchors are inherited from the research draft, approximate rather
than exact campus locations; consortia involve multiple sites. National
nonacademic programs are list-only. Marshall University and commercial
fishing grant leads are not included as new active directory records.

TESTING
JavaScript syntax, relationships, HTML references, and simulated DOM/map
interaction tests passed: default counts, nursing/TPG/ERC/OEM filters,
Yale deduplication, grant evidence, search, closed/held visibility,
map-popup/card navigation, no results, and reset. Version 2.1 also passed
Mercator-projection cluster simulations and zoom/count tests; data.js is
byte-for-byte identical to version 2.0. Version 2.2 passed simulated
keyboard navigation, popup dismissal and focus, results shortcut, narrow
popup sizing, static HTML references, and selected color contrast checks.
These are not a full WCAG conformance audit. A local Chromium launcher
was present but the executable was missing; real-browser visual, mobile,
keyboard and live OpenStreetMap tile QA remain to be completed on your Mac.
The original live GitHub Pages prototype and AOEC website are unchanged.

PRIMARY SOURCES
https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382
https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html
https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html
https://www.cdc.gov/niosh/extramural-programs/php/data-research/2025-annual-report.html
https://taggs.hhs.gov/
https://reporter.nih.gov/
Individual ERC, TPG, award and program sources are linked inside the directory.

For an official deployment, complete direct institutional confirmation, accessibility
and browser testing, map tile service review, dependency update/security review,
AOEC branding approval, and ownership/hosting authorization first.
