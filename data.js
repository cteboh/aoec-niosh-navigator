// Single source of truth: institutions, programs, ERC centers and grant references.
window.TRAINING_DATA = {
  "metadata": {
    "version": "2 release candidate",
    "auditDate": "2026-12-30",
    "originalOEMSnapshot": "2026-09",
    "cdcCounts": {
      "erc": 18,
      "tpg": 30
    },
    "closedAndHeld": 5,
    "federalListingEvidence": 38,
    "scope": "Research pilot; not an official directory. Training areas are provider-described, not independently verified for recruitment or funding. Center coordinates are approximate.",
    "directorySources": {
      "ERC directory": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html",
      "TPG directory": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html",
      "FY2025 Annual report": "https://www.cdc.gov/niosh/extramural-programs/php/data-research/2025-annual-report.html",
      "HHS TAGGS": "https://taggs.hhs.gov/",
      "NIH RePORTER": "https://reporter.nih.gov/",
      "AAMC ERAS 2027 OEM directory": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
    },
    "erasReviewDate": "2026-12-30",
    "erasSnapshot": {
      "totalAAMCListings": 20,
      "participating": 15,
      "noLongerAccepting": 1,
      "notParticipating": 4,
      "source": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
    }
  },
  "institutions": {
    "r01": {
      "id": "r01",
      "name": "Loma Linda University",
      "city": "Loma Linda",
      "state": "California",
      "coordinates": [
        34.0483,
        -117.2612
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r02": {
      "id": "r02",
      "name": "University of California, Irvine",
      "city": "Irvine",
      "state": "California",
      "coordinates": [
        33.6846,
        -117.8265
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r03": {
      "id": "r03",
      "name": "University of California, San Francisco",
      "city": "San Francisco",
      "state": "California",
      "coordinates": [
        37.7631,
        -122.4586
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r04": {
      "id": "r04",
      "name": "University of Colorado School of Medicine",
      "city": "Aurora",
      "state": "Colorado",
      "coordinates": [
        39.742,
        -104.8379
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r05": {
      "id": "r05",
      "name": "Yale University",
      "city": "New Haven",
      "state": "Connecticut",
      "coordinates": [
        41.3083,
        -72.9279
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r06": {
      "id": "r06",
      "name": "University of Illinois Chicago",
      "city": "Chicago",
      "state": "Illinois",
      "coordinates": [
        41.8781,
        -87.6298
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r07": {
      "id": "r07",
      "name": "Johns Hopkins Bloomberg School of Public Health",
      "city": "Baltimore",
      "state": "Maryland",
      "coordinates": [
        39.2904,
        -76.6122
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r08": {
      "id": "r08",
      "name": "Harvard T.H. Chan School of Public Health",
      "city": "Boston",
      "state": "Massachusetts",
      "coordinates": [
        42.3601,
        -71.0589
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r09": {
      "id": "r09",
      "name": "Rutgers Health / Robert Wood Johnson Medical School",
      "city": "Piscataway",
      "state": "New Jersey",
      "coordinates": [
        40.5549,
        -74.4643
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r10": {
      "id": "r10",
      "name": "Icahn School of Medicine at Mount Sinai",
      "city": "New York",
      "state": "New York",
      "coordinates": [
        40.7901,
        -73.9533
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r11": {
      "id": "r11",
      "name": "Duke University Hospital",
      "city": "Durham",
      "state": "North Carolina",
      "coordinates": [
        36.0014,
        -78.9382
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r12": {
      "id": "r12",
      "name": "University of Cincinnati",
      "city": "Cincinnati",
      "state": "Ohio",
      "coordinates": [
        39.1031,
        -84.512
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r13": {
      "id": "r13",
      "name": "University of Pennsylvania",
      "city": "Philadelphia",
      "state": "Pennsylvania",
      "coordinates": [
        39.9526,
        -75.1652
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r14": {
      "id": "r14",
      "name": "Meharry Medical College",
      "city": "Nashville",
      "state": "Tennessee",
      "coordinates": [
        36.1667,
        -86.7833
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r15": {
      "id": "r15",
      "name": "UTHealth Houston",
      "city": "Houston",
      "state": "Texas",
      "coordinates": [
        29.7604,
        -95.3698
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r16": {
      "id": "r16",
      "name": "UT Tyler",
      "city": "Tyler",
      "state": "Texas",
      "coordinates": [
        32.3513,
        -95.3011
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r17": {
      "id": "r17",
      "name": "University of Utah Health",
      "city": "Salt Lake City",
      "state": "Utah",
      "coordinates": [
        40.7608,
        -111.891
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r18": {
      "id": "r18",
      "name": "University of Washington",
      "city": "Seattle",
      "state": "Washington",
      "coordinates": [
        47.6062,
        -122.3321
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r19": {
      "id": "r19",
      "name": "National Capital Consortium / Uniformed Services University",
      "city": "Bethesda",
      "state": "Maryland",
      "coordinates": [
        38.9807,
        -77.1003
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r20": {
      "id": "r20",
      "name": "Fort Rucker — Army Aerospace & Occupational Medicine",
      "city": "Fort Rucker",
      "state": "Alabama",
      "coordinates": [
        31.336,
        -85.7111
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r21": {
      "id": "r21",
      "name": "Deep South Center — University of Alabama at Birmingham",
      "city": "Birmingham",
      "state": "Alabama",
      "coordinates": [
        33.52,
        -86.8
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r22": {
      "id": "r22",
      "name": "Northern California ERC — UC Berkeley",
      "city": "Berkeley",
      "state": "California",
      "coordinates": [
        37.87,
        -122.27
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r23": {
      "id": "r23",
      "name": "Southern California ERC — UCLA / UC Irvine",
      "city": "Los Angeles",
      "state": "California",
      "coordinates": [
        34.05,
        -118.24
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r28": {
      "id": "r28",
      "name": "New York and New Jersey ERC",
      "city": "New York",
      "state": "New York",
      "coordinates": [
        40.7901,
        -73.9533
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r29": {
      "id": "r29",
      "name": "Heartland Center — University of Iowa",
      "city": "Iowa City",
      "state": "Iowa",
      "coordinates": [
        41.66,
        -91.53
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r31": {
      "id": "r31",
      "name": "Central Appalachian Regional ERC — University of Kentucky",
      "city": "Lexington",
      "state": "Kentucky",
      "coordinates": [
        38.04,
        -84.5
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r32": {
      "id": "r32",
      "name": "Center for Occupational Health and Safety Engineering — University of Michigan",
      "city": "Ann Arbor",
      "state": "Michigan",
      "coordinates": [
        42.28,
        -83.74
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r33": {
      "id": "r33",
      "name": "Midwest Center — University of Minnesota",
      "city": "Minneapolis",
      "state": "Minnesota",
      "coordinates": [
        44.98,
        -93.27
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r34": {
      "id": "r34",
      "name": "North Carolina ERC — UNC Chapel Hill",
      "city": "Chapel Hill",
      "state": "North Carolina",
      "coordinates": [
        35.91,
        -79.06
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r35": {
      "id": "r35",
      "name": "Sunshine ERC — University of South Florida",
      "city": "Tampa",
      "state": "Florida",
      "coordinates": [
        27.95,
        -82.46
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r39": {
      "id": "r39",
      "name": "Montana Technological University",
      "city": "Butte",
      "state": "Montana",
      "coordinates": [
        46,
        -112.53
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r40": {
      "id": "r40",
      "name": "Murray State University",
      "city": "Murray",
      "state": "Kentucky",
      "coordinates": [
        36.61,
        -88.31
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r41": {
      "id": "r41",
      "name": "Ohio State University",
      "city": "Columbus",
      "state": "Ohio",
      "coordinates": [
        39.96,
        -83
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r42": {
      "id": "r42",
      "name": "Ohio University",
      "city": "Athens",
      "state": "Ohio",
      "coordinates": [
        39.33,
        -82.1
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r43": {
      "id": "r43",
      "name": "University at Buffalo (SUNY)",
      "city": "Buffalo",
      "state": "New York",
      "coordinates": [
        42.89,
        -78.88
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r44": {
      "id": "r44",
      "name": "Texas A&M University",
      "city": "College Station",
      "state": "Texas",
      "coordinates": [
        30.63,
        -96.33
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r46": {
      "id": "r46",
      "name": "Purdue University",
      "city": "West Lafayette",
      "state": "Indiana",
      "coordinates": [
        40.43,
        -86.91
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r47": {
      "id": "r47",
      "name": "Tulane University",
      "city": "New Orleans",
      "state": "Louisiana",
      "coordinates": [
        29.95,
        -90.07
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r48": {
      "id": "r48",
      "name": "University of Arizona",
      "city": "Tucson",
      "state": "Arizona",
      "coordinates": [
        32.22,
        -110.97
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r49": {
      "id": "r49",
      "name": "University of North Alabama",
      "city": "Florence",
      "state": "Alabama",
      "coordinates": [
        34.8,
        -87.68
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r50": {
      "id": "r50",
      "name": "University of Oklahoma Health Sciences Center",
      "city": "Oklahoma City",
      "state": "Oklahoma",
      "coordinates": [
        35.47,
        -97.52
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r51": {
      "id": "r51",
      "name": "University of Puerto Rico",
      "city": "San Juan",
      "state": "Puerto Rico",
      "coordinates": [
        18.4,
        -66.07
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r52": {
      "id": "r52",
      "name": "University of Toledo",
      "city": "Toledo",
      "state": "Ohio",
      "coordinates": [
        41.65,
        -83.54
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r53": {
      "id": "r53",
      "name": "West Virginia University",
      "city": "Morgantown",
      "state": "West Virginia",
      "coordinates": [
        39.63,
        -79.96
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r59": {
      "id": "r59",
      "name": "Millersville University",
      "city": "Millersville",
      "state": "Pennsylvania",
      "coordinates": [
        40,
        -76.35
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r60": {
      "id": "r60",
      "name": "Portland State University",
      "city": "Portland",
      "state": "Oregon",
      "coordinates": [
        45.52,
        -122.68
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r61": {
      "id": "r61",
      "name": "University of Connecticut",
      "city": "Storrs",
      "state": "Connecticut",
      "coordinates": [
        41.81,
        -72.25
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r62": {
      "id": "r62",
      "name": "University of Massachusetts Lowell",
      "city": "Lowell",
      "state": "Massachusetts",
      "coordinates": [
        42.63,
        -71.32
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r63": {
      "id": "r63",
      "name": "University of Wisconsin–Stout",
      "city": "Menomonie",
      "state": "Wisconsin",
      "coordinates": [
        44.88,
        -91.92
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r64": {
      "id": "r64",
      "name": "Virginia Tech",
      "city": "Blacksburg",
      "state": "Virginia",
      "coordinates": [
        37.23,
        -80.41
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r65": {
      "id": "r65",
      "name": "Western Kentucky University",
      "city": "Bowling Green",
      "state": "Kentucky",
      "coordinates": [
        36.97,
        -86.48
      ],
      "locationNote": "Approximate center/primary campus anchor; individual training sites may differ."
    },
    "r66": {
      "id": "r66",
      "name": "Alaska Marine Safety Education Association",
      "city": "Multiple sites",
      "state": "Alaska",
      "coordinates": null,
      "locationNote": "Multiple training locations; no single pin."
    },
    "r67": {
      "id": "r67",
      "name": "AOEC — Occupational Health Internship Program",
      "city": "Multiple sites",
      "state": "United States",
      "coordinates": null,
      "locationNote": "Multiple training locations; no single pin."
    },
    "r68": {
      "id": "r68",
      "name": "International Association of Fire Fighters",
      "city": "Multiple sites",
      "state": "United States",
      "coordinates": null,
      "locationNote": "Multiple training locations; no single pin."
    },
    "history-mn": {
      "id": "history-mn",
      "name": "HealthPartners Institute / Regions Hospital (University of Minnesota partner)",
      "city": "St. Louis Park",
      "state": "Minnesota",
      "coordinates": null,
      "locationNote": "Historical record only; not plotted."
    }
  },
  "programs": {
    "r01": {
      "id": "r01",
      "institutionId": "r01",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r01"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://lluh.org/health-professionals/gme/resident-fellow/occupational-environmental-medicine-residency",
      "notes": [
        "AAMC-listed accreditation identifier: 3820577123. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://res-medical-center.lluh.org/health-professionals/gme/resident-fellow/occupational-environmental-medicine-residency"
        },
        {
          "label": "Current provider program page",
          "url": "https://lluh.org/health-professionals/gme/resident-fellow/occupational-environmental-medicine-residency"
        },
        {
          "label": "Provider application instructions",
          "url": "https://lluh.org/health-professionals/gme/resident-fellow/occupational-environmental-medicine-residency/program-overview/application-process"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3820577123",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r02": {
      "id": "r02",
      "institutionId": "r02",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r23"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r02"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://erc.ucla.edu/occupational-and-environmental-medicine-residency",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3820577058. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://publichealth.uci.edu/degrees-programs/occupational-medicine-residency-program/"
        },
        {
          "label": "ERC training areas",
          "url": "https://erc.ucla.edu/"
        },
        {
          "label": "Current provider program page",
          "url": "https://erc.ucla.edu/occupational-and-environmental-medicine-residency"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3820577058",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r03": {
      "id": "r03",
      "institutionId": "r03",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r22"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r03"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://oecm.ucsf.edu/residency-and-other-education/residency-program",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3820577059. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://oecm.ucsf.edu/oem-residency"
        },
        {
          "label": "ERC training areas",
          "url": "https://www.coeh.berkeley.edu/node/154"
        },
        {
          "label": "Current provider program page",
          "url": "https://oecm.ucsf.edu/residency-and-other-education/residency-program"
        },
        {
          "label": "Provider application instructions",
          "url": "https://oecm.ucsf.edu/residency-and-other-education/residency-program/how-apply"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3820577059",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r04": {
      "id": "r04",
      "institutionId": "r04",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r25"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r04"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://coloradosph.cuanschutz.edu/education/degrees-and-programs/residency-fellowship-programs/occupational-environmental-medicine-residency",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3820777060. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://coloradosph.cuanschutz.edu/education/degrees-and-programs/residency-fellowship-programs/occupational-environmental-medicine-residency/welcome-from-the-director"
        },
        {
          "label": "ERC training areas",
          "url": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe"
        },
        {
          "label": "Current provider program page",
          "url": "https://coloradosph.cuanschutz.edu/education/degrees-and-programs/residency-fellowship-programs/occupational-environmental-medicine-residency"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3820777060",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r05": {
      "id": "r05",
      "institutionId": "r05",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008607"
      ],
      "sourceRecordIds": [
        "r05",
        "r58"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://medicine.yale.edu/internal-medicine/occmed/education/",
      "notes": [
        "Yale institutional OEM program page; FY2026 award renewed. Confirm residency intake separately.",
        "AAMC-listed accreditation identifier: 3820877062. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://medicine.yale.edu/internal-medicine/occmed/education/"
        },
        {
          "label": "Institutional evidence",
          "url": "https://medicine.yale.edu/internal-medicine/occmed/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3820877062",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r06": {
      "id": "r06",
      "institutionId": "r06",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r27"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r06"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://publichealth.uic.edu/academics/public-health-degrees/master-public-health/residency-in-occupational-medicine/occupational-medicine-application-process/",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3821677066. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://publichealth.uic.edu/academics/public-health-degrees/master-public-health/residency-in-occupational-medicine/"
        },
        {
          "label": "ERC training areas",
          "url": "https://glcohs.uic.edu/programs/"
        },
        {
          "label": "Current provider program page",
          "url": "https://publichealth.uic.edu/academics/public-health-degrees/master-public-health/residency-in-occupational-medicine/occupational-medicine-application-process/"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3821677066",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r07": {
      "id": "r07",
      "institutionId": "r07",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r07"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: not participating. Apply via SOPHAS; confirm current cycle availability.",
      "website": "https://publichealth.jhu.edu/academics/occupational-and-environmental-medicine-residency",
      "notes": [
        "AAMC-listed accreditation identifier: 3822377072. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://publichealth.jhu.edu/academics/occupational-and-environmental-medicine-residency"
        },
        {
          "label": "Provider application instructions",
          "url": "https://publichealth.jhu.edu/academics/occupational-and-environmental-medicine-residency/admissions-info"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3822377072",
      "eras2027": "Not Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r08": {
      "id": "r08",
      "institutionId": "r08",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r26"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r08"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: not participating. SOPHAS + residency application; published 2027 entrance deadline October 15, 2026.",
      "website": "https://hsph.harvard.edu/fellowship-special-program/occupational-environmental-medicine/",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3822477074. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://hsph.harvard.edu/fellowship-special-program/occupational-environmental-medicine/"
        },
        {
          "label": "ERC training areas",
          "url": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/"
        },
        {
          "label": "Provider application instructions",
          "url": "https://hsph.harvard.edu/fellowship-special-program/occupational-environmental-medicine/application/how-to-apply/"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3822477074",
      "eras2027": "Not Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r09": {
      "id": "r09",
      "institutionId": "r09",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r28"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r09"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://eohsi.rutgers.edu/oemapplication/",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3823377081. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://eohsi.rutgers.edu/aboutoemeohsi/"
        },
        {
          "label": "ERC training areas",
          "url": "https://nynjerc.org/"
        },
        {
          "label": "Current provider program page",
          "url": "https://eohsi.rutgers.edu/oemapplication/"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3823377081",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r10": {
      "id": "r10",
      "institutionId": "r10",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r28"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r10"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://icahn.mssm.edu/education/residencies-fellowships/list/msh-occupational-environmental-residency",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3823577082. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://icahn.mssm.edu/education/residencies-fellowships/list/msh-occupational-environmental-residency"
        },
        {
          "label": "ERC training areas",
          "url": "https://nynjerc.org/"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3823577082",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r11": {
      "id": "r11",
      "institutionId": "r11",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r11"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://fmch.duke.edu/education-training/graduate-medical-education/residencies/occupational-environmental-medicine",
      "notes": [
        "AAMC-listed accreditation identifier: 3823677084. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://fmch.duke.edu/education-training/graduate-medical-education/residencies/occupational-environmental-medicine"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3823677084",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r12": {
      "id": "r12",
      "institutionId": "r12",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r24"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r12"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://www.med.uc.edu/depart/eh/divisions/occmed/residency/apply",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3823877085. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://med.uc.edu/depart/eh/divisions/occmed/residency"
        },
        {
          "label": "ERC training areas",
          "url": "https://med.uc.edu/depart/eh/centers/erc/programs"
        },
        {
          "label": "Current provider program page",
          "url": "https://www.med.uc.edu/depart/eh/divisions/occmed/residency/apply"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3823877085",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r13": {
      "id": "r13",
      "institutionId": "r13",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008628"
      ],
      "sourceRecordIds": [
        "r13",
        "r55"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "recruitment": "ERAS 2027: no longer accepting applications. Program remains listed; ask provider about future cycles.",
      "website": "https://departments.med.upenn.edu/academic-departments/department-of-emergency-medicine/education-and-training/oem-residency-program",
      "notes": [
        "Penn residency page describes OEM training. Use updated program URL; no separate duplicate OEM card.",
        "AAMC-listed accreditation identifier: 3824177124. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://www.med.upenn.edu/oem/"
        },
        {
          "label": "Institutional evidence",
          "url": "https://departments.med.upenn.edu/academic-departments/department-of-emergency-medicine/education-and-training/oem-residency-program"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3824177124",
      "eras2027": "No Longer Accepting Applications",
      "applicationReviewDate": "2026-12-30"
    },
    "r14": {
      "id": "r14",
      "institutionId": "r14",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009406"
      ],
      "sourceRecordIds": [
        "r14",
        "r54"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://meharry.edu/residency-program/occupational-and-environmental-medicine/",
      "notes": [
        "Residency page supports current program description; confirm application cycle independently.",
        "AAMC-listed accreditation identifier: 3824777088. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://meharry.edu/residency-program/occupational-and-environmental-medicine/"
        },
        {
          "label": "Institutional evidence",
          "url": "https://meharry.edu/residency-program/occupational-and-environmental-medicine/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3824777088",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r15": {
      "id": "r15",
      "institutionId": "r15",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r36"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r15"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/occupational-environmental-medicine-residency",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3824877090. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/occupational-environmental-medicine-residency"
        },
        {
          "label": "ERC training areas",
          "url": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3824877090",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r16": {
      "id": "r16",
      "institutionId": "r16",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009221"
      ],
      "sourceRecordIds": [
        "r16",
        "r56"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://www.uttyler.edu/academics/colleges-schools/medicine/departments/graduate-medical-education/occupational-environmental-medicine-residency/",
      "notes": [
        "UT Tyler program site and 2026 renewal support residency. Replace obsolete UTHCT link.",
        "AAMC-listed accreditation identifier: 3824877091. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://www.uttyler.edu/academics/colleges-schools/medicine/departments/graduate-medical-education/occupational-environmental-medicine-residency/"
        },
        {
          "label": "Institutional evidence",
          "url": "https://www.uttyler.edu/academics/colleges-schools/medicine/departments/graduate-medical-education/occupational-environmental-medicine-residency/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3824877091",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r17": {
      "id": "r17",
      "institutionId": "r17",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r37"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r17"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://prod.medicine.utah.edu/occupational-environmental-health/residency",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3824977092. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://medicine.utah.edu/occupational-environmental-health/residency"
        },
        {
          "label": "ERC training areas",
          "url": "https://rmcoeh.com/students/academic-programs"
        },
        {
          "label": "Current provider program page",
          "url": "https://prod.medicine.utah.edu/occupational-environmental-health/residency"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3824977092",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r18": {
      "id": "r18",
      "institutionId": "r18",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "ERC"
      ],
      "centerIds": [
        "r38"
      ],
      "awardIds": [],
      "sourceRecordIds": [
        "r18"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "ERAS 2027: participating (AAMC). Confirm current deadlines and vacancy directly.",
      "website": "https://oem.deohs.washington.edu/residencyfellowship-program",
      "notes": [
        "Named occupational medicine training area at the associated ERC; individual funding and intake not confirmed.",
        "AAMC-listed accreditation identifier: 3825477093. AAMC ERAS participation is not a guarantee that applications remain open or that positions are available."
      ],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://oem.deohs.washington.edu/residencyfellowship-program"
        },
        {
          "label": "ERC training areas",
          "url": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Provider program page reviewed; ERAS 2027 status checked against AAMC. Current vacancies and accreditation status are not independently verified.",
      "acgmeId": "3825477093",
      "eras2027": "Participating",
      "applicationReviewDate": "2026-12-30"
    },
    "r19": {
      "id": "r19",
      "institutionId": "r19",
      "title": "Occupational & Environmental Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r19"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "Military tri-service OEM residency in Bethesda; consult service GME selection requirements. Not a civilian ERAS route.",
      "website": "https://www.health.mil/Education-and-Training/DHA-GME/Institutions/NCC/Programs/occmed",
      "notes": [],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://medschool.usuhs.edu/pmb/education/residency"
        },
        {
          "label": "Defense Health Agency GME program",
          "url": "https://www.health.mil/Education-and-Training/DHA-GME/Institutions/NCC/Programs/occmed"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Defense Health Agency program description reviewed. Current military selection availability unconfirmed.",
      "applicationReviewDate": "2026-12-30"
    },
    "r20": {
      "id": "r20",
      "institutionId": "r20",
      "title": "Combined Aerospace & Occupational Medicine Residency",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r20"
      ],
      "status": "listed",
      "fundingEvidence": "Not independently established",
      "recruitment": "Military combined aerospace and occupational medicine training, three years; confirm service selection requirements. Not a civilian ERAS route.",
      "website": "https://www.health.mil/Education-and-Training/DHA-GME/Institutions/DAM/Programs/aeromed-occmed",
      "notes": [],
      "sources": [
        {
          "label": "Prior prototype",
          "url": "https://cteboh.github.io/aoec-oem-prototype/"
        },
        {
          "label": "Program website (carried over)",
          "url": "https://medcoe.army.mil/saam-rams/"
        },
        {
          "label": "Defense Health Agency GME program",
          "url": "https://www.health.mil/Education-and-Training/DHA-GME/Institutions/DAM/Programs/aeromed-occmed"
        }
      ],
      "reviewDate": "2026-12-30",
      "programEvidence": "Defense Health Agency program description reviewed. Current military selection availability unconfirmed.",
      "applicationReviewDate": "2026-12-30"
    },
    "r39": {
      "id": "r39",
      "institutionId": "r39",
      "title": "Occupational safety",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008630"
      ],
      "sourceRecordIds": [
        "r39"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.mtech.edu/academics/programs/osh/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "OSH BS program advertised. Same institutional TPG award candidate as IH; assignment to specific student support still requires confirmation."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.mtech.edu/academics/programs/osh/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r40": {
      "id": "r40",
      "institutionId": "r40",
      "title": "Occupational safety",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008437"
      ],
      "sourceRecordIds": [
        "r40"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://murraystate.edu/academics/CollegesDepartments/CollegeOfScienceEngineeringandTechnology/CollegeOfSciencePrograms/OSH/index.aspx",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Occupational safety and health degree tracks and admissions advertised."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://murraystate.edu/academics/CollegesDepartments/CollegeOfScienceEngineeringandTechnology/CollegeOfSciencePrograms/OSH/index.aspx"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r41": {
      "id": "r41",
      "institutionId": "r41",
      "title": "Occupational safety",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008847"
      ],
      "sourceRecordIds": [
        "r41"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://ise.osu.edu/news/2025/11/ise-interns-provide-immediate-impact-industry-through-niosh-training-project",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "2025 institution article establishes training project; 2026 award renewed. Original CDC link failed."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://ise.osu.edu/news/2025/11/ise-interns-provide-immediate-impact-industry-through-niosh-training-project"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r42": {
      "id": "r42",
      "institutionId": "r42",
      "title": "Occupational Safety Training Project",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009841"
      ],
      "sourceRecordIds": [
        "r42"
      ],
      "status": "hold",
      "fundingEvidence": "Expired record; renewal unverified",
      "website": "https://www.ohio.edu/engineering/ise/labs/ergonomics-niosh-tpg-project",
      "programEvidence": "Historical page; current intake unconfirmed",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Provider page recruitment refers to Fall 2022 / Spring 2023; retrieved award ended June 30, 2026, with zero FY2026 issue subtotal. Do not advertise current traineeships without direct confirmation."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.ohio.edu/engineering/ise/labs/ergonomics-niosh-tpg-project"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r43": {
      "id": "r43",
      "institutionId": "r43",
      "title": "Occupational Safety and Health Training Project",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008849"
      ],
      "sourceRecordIds": [
        "r43"
      ],
      "status": "listed",
      "fundingEvidence": "Recipient-reported support",
      "website": "https://www.buffalo.edu/grad/programs/occupational-safety-and-health-ac.html",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC labels University at Buffalo but links to SUNY Buffalo State campus EHS office. SUNY research registry identifies active University at Buffalo project. Use UB program link; grant-to-certificate relation requires confirmation."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.buffalo.edu/grad/programs/occupational-safety-and-health-ac.html"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://environmentalhealth.buffalostate.edu/"
        },
        {
          "label": "Additional evidence",
          "url": "https://researchconnect.suny.edu/en/projects/university-at-buffalo-suny-occupational-safety-and-health-trainin-3/"
        },
        {
          "label": "Additional evidence",
          "url": "https://www.highergov.com/grant-opportunity/occupational-safety-and-health-training-project-grants-t03-355722/"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r44": {
      "id": "r44",
      "institutionId": "r44",
      "title": "Occupational safety",
      "discipline": "Occupational safety",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009410"
      ],
      "sourceRecordIds": [
        "r44"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://public-health.tamu.edu/departments/eoh/index.html",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Environmental and Occupational Health department describes NIOSH trainees and relevant education."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://public-health.tamu.edu/departments/eoh/index.html"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r45": {
      "id": "r45",
      "institutionId": "r39",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008630"
      ],
      "sourceRecordIds": [
        "r45"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.mtech.edu/academics/programs/industrial-hygiene-ms/index.html",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Industrial Hygiene MS advertised; same institution award as OSH listing, not a separate independently identified grant."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.mtech.edu/academics/programs/industrial-hygiene-ms/index.html"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r46": {
      "id": "r46",
      "institutionId": "r46",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008615"
      ],
      "sourceRecordIds": [
        "r46"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.purdue.edu/hhs/hsci/students/graduate/programs/industrial-hygiene/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "OEHS graduate program includes industrial hygiene specialization."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.purdue.edu/hhs/hsci/students/graduate/programs/industrial-hygiene/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r47": {
      "id": "r47",
      "institutionId": "r47",
      "title": "MS in Occupational & Environmental Health Sciences",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r47"
      ],
      "status": "listed",
      "fundingEvidence": "Funding unresolved",
      "website": "https://sph.tulane.edu/enhs/ms-oeih",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC points to legacy MSPH page. Current MS in Occupational & Environmental Health Sciences provides IH education (online). Legacy NIOSH support is documented, but current award and trainee eligibility not independently verified."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://sph.tulane.edu/enhs/ms-oeih"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://sph.tulane.edu/enhs/msph-ih"
        },
        {
          "label": "Additional evidence",
          "url": "https://sph.tulane.edu/enhs/online-msph-industrial-hygiene"
        },
        {
          "label": "Additional evidence",
          "url": "https://catalog.tulane.edu//public-health-tropical-medicine/environmental-health-sciences/occupational-and-environmental-health-sciences-ms/"
        },
        {
          "label": "Additional evidence",
          "url": "https://stacks.cdc.gov/view/cdc/218946/cdc_218946_DS1.pdf#page=5"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r48": {
      "id": "r48",
      "institutionId": "r48",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009631"
      ],
      "sourceRecordIds": [
        "r48"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://publichealth.arizona.edu/academics/masters/mph/eoh",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "MPH EOH program includes IH training expertise; determine precise degree/traineeship eligibility from department."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://publichealth.arizona.edu/academics/masters/mph/eoh"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r49": {
      "id": "r49",
      "institutionId": "r49",
      "title": "BSET — Occupational and Environmental Health and Safety",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008624"
      ],
      "sourceRecordIds": [
        "r49"
      ],
      "status": "listed",
      "fundingEvidence": "Recipient-reported support",
      "website": "https://qr.una.edu/engineering-industrial-professions/academic-programs/oehs-niosh-training-project-grant.html",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Catalog states Occupational Health Science BA/BS is being reorganized; applicants should apply to BSET Occupational and Environmental Health and Safety. New page claims NIOSH TPG support; current federal record unverified."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://qr.una.edu/engineering-industrial-professions/academic-programs/oehs-niosh-training-project-grant.html"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://catalog.una.edu/undergraduate/colleges-programs/arts-sciences/school-science-engineering-mathematics/engineering-industrial-professions/ba-bs-ohs/"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r50": {
      "id": "r50",
      "institutionId": "r50",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008614"
      ],
      "sourceRecordIds": [
        "r50"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://publichealth.ouhsc.edu/Academics/Departments/Occupational-Environmental-Health",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Department lists MS Industrial Hygiene & Environmental Health Sciences."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://publichealth.ouhsc.edu/Academics/Departments/Occupational-Environmental-Health"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r51": {
      "id": "r51",
      "institutionId": "r51",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008619"
      ],
      "sourceRecordIds": [
        "r51"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://rcm1.rcm.upr.edu/sp/maestria-en-ciencias-de-higiene-industrial/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "UPR lists industrial hygiene master’s curriculum; keep Spanish program title and Puerto Rico map coverage."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://rcm1.rcm.upr.edu/sp/maestria-en-ciencias-de-higiene-industrial/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r52": {
      "id": "r52",
      "institutionId": "r52",
      "title": "Industrial hygiene",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008605"
      ],
      "sourceRecordIds": [
        "r52"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.utoledo.edu/programs/grad/occupational-health-industrial-hygiene/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "University advertises occupational health–industrial hygiene MS and NIOSH training funding."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.utoledo.edu/programs/grad/occupational-health-industrial-hygiene/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r53": {
      "id": "r53",
      "institutionId": "r53",
      "title": "MS in Industrial Hygiene (terminated)",
      "discipline": "Industrial hygiene",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008431"
      ],
      "sourceRecordIds": [
        "r53"
      ],
      "status": "closed",
      "fundingEvidence": "Historical award only",
      "website": "https://bog.wvu.edu/files/d/42e528df-d3ce-4574-bb82-9c2ae3c9fc66/february-21-2025-regular-meeting-minutes.pdf",
      "programEvidence": "Closed / terminated",
      "recruitment": "Closed / terminated",
      "notes": [
        "WVU Board of Governors approved termination of MS in Industrial Hygiene on February 21, 2025. Agenda specifies effective Fall 2025, closed to enrollment, no enrolled students."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://bog.wvu.edu/files/d/42e528df-d3ce-4574-bb82-9c2ae3c9fc66/february-21-2025-regular-meeting-minutes.pdf"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://wvutoday.wvu.edu/files/d/ae17b03b-ac13-45c7-a72f-5ff0a1c230c9/bog-february-21-2025-regular-meeting-agenda-booklet.pdf"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r57": {
      "id": "r57",
      "institutionId": "r53",
      "title": "OEM residency (closed)",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008431"
      ],
      "sourceRecordIds": [
        "r57"
      ],
      "status": "closed",
      "fundingEvidence": "Historical award only",
      "website": "https://publichealth.wvu.edu/post-residency-records/",
      "programEvidence": "Closed / terminated",
      "recruitment": "Closed / terminated",
      "notes": [
        "University explicitly states OEM residency permanently closed. Historical grant shared with IH; no current grant presumed."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://publichealth.wvu.edu/post-residency-records/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r59": {
      "id": "r59",
      "institutionId": "r59",
      "title": "Occupational Safety & Environmental Health",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008622"
      ],
      "sourceRecordIds": [
        "r59"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.millersville.edu/aest/degrees/oseh/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Occupational Safety and Environmental Health degree offered; grant renewal documented."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.millersville.edu/aest/degrees/oseh/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r60": {
      "id": "r60",
      "institutionId": "r60",
      "title": "Occupational Health Psychology / Total Worker Health",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008435"
      ],
      "sourceRecordIds": [
        "r60"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://sites.google.com/pdx.edu/occupational-health-psychology",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Institutional program page for Occupational Health Psychology / Total Worker Health; grant renewal documented."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://sites.google.com/pdx.edu/occupational-health-psychology"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r61": {
      "id": "r61",
      "institutionId": "r61",
      "title": "Occupational Health Psychology",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008610"
      ],
      "sourceRecordIds": [
        "r61"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://psychology.uconn.edu/graduate/occupational-health-psychology-certificate/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC link is campus EHS tag page, not training. University graduate occupational health psychology certificate and NIH RePORTER project match discipline."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://psychology.uconn.edu/graduate/occupational-health-psychology-certificate/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://ehs.uconn.edu/tag/occupational-health-and-safety/"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r62": {
      "id": "r62",
      "institutionId": "r62",
      "title": "Work Environment graduate programs",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008424",
        "T03OH013071"
      ],
      "sourceRecordIds": [
        "r62"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.uml.edu/Engineering/Biomedical/Programs/Graduate/Work-Environment.aspx",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Work Environment graduate programs and NIOSH traineeships advertised. Two relevant FY2026 grants found: renewed occupational epidemiology and new safety/ergonomics; verify program-level relationships."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.uml.edu/Engineering/Biomedical/Programs/Graduate/Work-Environment.aspx"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r63": {
      "id": "r63",
      "institutionId": "r63",
      "title": "Risk Control and Safety Management",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008402"
      ],
      "sourceRecordIds": [
        "r63"
      ],
      "status": "listed",
      "fundingEvidence": "Award identified; current funds unverified",
      "website": "https://www.uwstout.edu/programs/ms-risk-control-safety-management",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "MS Risk Control and Safety Management advertised. Federal award ID located; secondary award record shows 2026–2031 period. Positive current federal action not independently established."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.uwstout.edu/programs/ms-risk-control-safety-management"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://www.highergov.com/grant/T03OH008402/"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r64": {
      "id": "r64",
      "institutionId": "r64",
      "title": "Occupational Safety & Ergonomics",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008613"
      ],
      "sourceRecordIds": [
        "r64"
      ],
      "status": "listed",
      "fundingEvidence": "Recipient-reported support",
      "website": "https://oshrc.centers.vt.edu/training.html",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC links campus safety office; actual graduate safety and ergonomics TPG page found. Historical grant retrieved, but not positive FY2026 action."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://oshrc.centers.vt.edu/training.html"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://ehs.vt.edu/programs/occupational-safety.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r65": {
      "id": "r65",
      "institutionId": "r65",
      "title": "Environmental & Occupational Health Science",
      "discipline": "Allied disciplines",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH010637"
      ],
      "sourceRecordIds": [
        "r65"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.wku.edu/cewh/wku_niosh_tpg.php",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC links campus EHS office; university has specific NIOSH TPG training page. Correct link."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.wku.edu/cewh/wku_niosh_tpg.php"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://www.wku.edu/school-of-health-and-social-services/programs/graduate/environmental-occupational-health-science/index.php"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r66": {
      "id": "r66",
      "institutionId": "r66",
      "title": "Commercial fishing safety training",
      "discipline": "Nonacademic training",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH008631",
        "T03OH012984",
        "T03OH013093"
      ],
      "sourceRecordIds": [
        "r66"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.amsea.org/commercial-fishermen",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "Marine safety courses offered. Base TPG renewal plus two new commercial-fishing-specific awards; verify scope and keep national/multisite geography rather than three independent pins."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.amsea.org/commercial-fishermen"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r67": {
      "id": "r67",
      "institutionId": "r67",
      "title": "Occupational Health Internship Program (OHIP)",
      "discipline": "Nonacademic training",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "r67"
      ],
      "status": "listed",
      "fundingEvidence": "Recipient-reported support",
      "website": "https://www.ohipintern.org/apply",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Summer 2027 application page advertises open",
      "notes": [
        "Summer 2027 application page says open; organization says AOEC receives NIOSH TPG. Award number/period not separately established."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.ohipintern.org/apply"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://www.ohipintern.org/about-organization"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "r68": {
      "id": "r68",
      "institutionId": "r68",
      "title": "Emergency responder training",
      "discipline": "Nonacademic training",
      "type": "TPG directory listing",
      "affiliations": [
        "TPG"
      ],
      "centerIds": [],
      "awardIds": [
        "T03OH009230"
      ],
      "sourceRecordIds": [
        "r68"
      ],
      "status": "listed",
      "fundingEvidence": "FY2026 federal evidence",
      "website": "https://www.iaff.org/hazmat-training/",
      "programEvidence": "Provider page supports listing",
      "recruitment": "Current cycle not independently confirmed",
      "notes": [
        "CDC emergency responder program and IAFF training pages corroborate nonacademic training; funded through FY2026, not a degree."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.iaff.org/hazmat-training/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/tpgs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/emergency-responder-training.html"
        }
      ],
      "reviewDate": "2026-12-30"
    },
    "history-mn-oem": {
      "id": "history-mn-oem",
      "institutionId": "history-mn",
      "title": "Occupational & Environmental Medicine Residency (closed)",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "history-mn-oem"
      ],
      "status": "closed",
      "fundingEvidence": "Not independently established",
      "recruitment": "Closed June 30, 2026; AAMC ERAS 2027: not participating.",
      "website": "https://www.healthpartners.com/institute/education/ohpe/gme/occupational/",
      "programEvidence": "Closure documented by institution",
      "notes": [
        "HealthPartners announced its program closure; the separate University of Minnesota Midwest ERC continues to be listed.",
        "AAMC-listed accreditation identifier: 3822677079. Retained for research, not current recruitment."
      ],
      "sources": [
        {
          "label": "Institutional closure evidence",
          "url": "https://www.healthpartners.com/institute/education/ohpe/gme/occupational/"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "applicationReviewDate": "2026-12-30",
      "acgmeId": "3822677079",
      "eras2027": "Not Participating"
    },
    "history-ky-oem": {
      "id": "history-ky-oem",
      "institutionId": "r31",
      "title": "Occupational & Environmental Medicine Residency (closed)",
      "discipline": "Occupational medicine",
      "type": "OEM residency",
      "affiliations": [],
      "centerIds": [],
      "awardIds": [],
      "sourceRecordIds": [
        "history-ky-oem"
      ],
      "status": "closed",
      "fundingEvidence": "Not independently established",
      "recruitment": "Closed 2022; AAMC ERAS 2027: not participating.",
      "website": "https://cph.uky.edu/sites/default/files/2023-08/ADPR%20Self%20Study_%20Department%20of%20Epidemiology%20and%20Environmental%20Health_2023.pdf#page=7",
      "programEvidence": "Closure documented by institution",
      "notes": [
        "University of Kentucky College of Public Health department self-study (2023) records the residency closure in 2022. The separate CARERC is not the closed residency.",
        "AAMC-listed accreditation identifier: 3822077070. Retained for research, not current recruitment."
      ],
      "sources": [
        {
          "label": "Institutional closure evidence",
          "url": "https://cph.uky.edu/sites/default/files/2023-08/ADPR%20Self%20Study_%20Department%20of%20Epidemiology%20and%20Environmental%20Health_2023.pdf#page=7"
        },
        {
          "label": "AAMC — ERAS 2027 program status",
          "url": "https://systems.aamc.org/eras/erasstats/par/display.cfm?NAV_ROW=PAR&SPEC_CD=382"
        }
      ],
      "reviewDate": "2026-12-30",
      "applicationReviewDate": "2026-12-30",
      "acgmeId": "3822077070",
      "eras2027": "Not Participating"
    }
  },
  "centers": {
    "r21": {
      "id": "r21",
      "institutionId": "r21",
      "title": "Deep South Center — University of Alabama at Birmingham",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://www.dpo.uab.edu/soph/home/graduate/programs/msph-industrial-hygiene"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://www.ccts.cme.uab.edu/nursing/home/research/areas/nursing-education"
        }
      ],
      "areaEvidence": "Two areas corroborated by UAB pages; not the full center inventory.",
      "areaSource": "https://www.dpo.uab.edu/soph/home/graduate/programs/msph-industrial-hygiene",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008436"
      ],
      "website": "https://www.dpo.uab.edu/soph/home/graduate/programs/msph-industrial-hygiene",
      "notes": [
        "UAB identifies its industrial hygiene program as part of Deep South ERC. CDC center link could not be retrieved; use institutional alternative."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.dpo.uab.edu/soph/home/graduate/programs/msph-industrial-hygiene"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r22": {
      "id": "r22",
      "institutionId": "r22",
      "title": "Northern California ERC — UC Berkeley",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene (UC Berkeley)",
          "source": "https://www.coeh.berkeley.edu/node/154"
        },
        {
          "discipline": "Occupational safety",
          "label": "Human Factors and Ergonomics (UCB / UCSF)",
          "source": "https://www.coeh.berkeley.edu/node/154"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational and Environmental Epidemiology (UCB)",
          "source": "https://www.coeh.berkeley.edu/node/154"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational and Environmental Health Nursing (UCSF)",
          "source": "https://www.coeh.berkeley.edu/node/154"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational and Environmental Medicine (UCSF)",
          "source": "https://www.coeh.berkeley.edu/node/154"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation. This consortium includes additional campus locations; map shows the inherited center anchor.",
      "areaSource": "https://www.coeh.berkeley.edu/node/154",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008429"
      ],
      "website": "https://www.coeh.berkeley.edu/",
      "notes": [
        "COEH site includes NIOSH and training information. Center renewal documented."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.coeh.berkeley.edu/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r23": {
      "id": "r23",
      "institutionId": "r23",
      "title": "Southern California ERC — UCLA / UC Irvine",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene (UCLA)",
          "source": "https://erc.ucla.edu/industrial-hygiene"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational and Environmental Health Nursing (UCLA)",
          "source": "https://erc.ucla.edu/occupational-health-nursing"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational and Environmental Medicine Residency (UCI)",
          "source": "https://erc.ucla.edu/occupational-and-environmental-medicine-residency"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology",
          "source": "https://erc.ucla.edu/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation. This consortium includes additional campus locations; map shows the inherited center anchor.",
      "areaSource": "https://erc.ucla.edu/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008412"
      ],
      "website": "https://erc.ucla.edu/",
      "notes": [
        "Shared UCLA/UCI center; training pages include IH, nursing and OEM. Do not count campuses as separate ERCs."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://erc.ucla.edu/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r24": {
      "id": "r24",
      "institutionId": "r12",
      "title": "University of Cincinnati ERC",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Environmental and Industrial Hygiene",
          "source": "https://med.uc.edu/depart/eh/centers/erc/programs"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://med.uc.edu/depart/eh/centers/erc/programs"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine Residency",
          "source": "https://med.uc.edu/depart/eh/centers/erc/programs"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety and Health Engineering",
          "source": "https://med.uc.edu/depart/eh/centers/erc/programs"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://med.uc.edu/depart/eh/centers/erc/programs",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008432"
      ],
      "website": "https://med.uc.edu/depart/eh/centers/erc/home",
      "notes": [
        "Center describes IH, nursing, OEM and engineering. Old TAGGS period conflicts with institution renewal; see award note."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://med.uc.edu/depart/eh/centers/erc/home"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r25": {
      "id": "r25",
      "institutionId": "r04",
      "title": "Mountain and Plains ERC — University of Colorado",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene (Colorado State University)",
          "source": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe/map-erc-programs/industrial-hygiene"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational and Environmental Medicine",
          "source": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe"
        },
        {
          "discipline": "Occupational safety",
          "label": "Ergonomics",
          "source": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health Psychology (Colorado State University)",
          "source": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe/map-erc-programs/occupational-health-psychology"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Health Physics (Colorado State University)",
          "source": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe/map-erc-programs/health-physics"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation. This consortium includes additional campus locations; map shows the inherited center anchor.",
      "areaSource": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH009229"
      ],
      "website": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe",
      "notes": [
        "MAP ERC partners operate across Colorado campuses; award renewed, period field needs reconciliation."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://coloradosph.cuanschutz.edu/research-and-practice/centers-programs/chwe"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://ohsonline.com/articles/2026/09/23/niosh-awards-%248.5-million-for-occupational-safety-and-health-training.aspx"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r26": {
      "id": "r26",
      "institutionId": "r08",
      "title": "Harvard T.H. Chan ERC",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Occupational Hygiene",
          "source": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine",
          "source": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/occupational-medicine/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology",
          "source": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Targeted Research Training",
          "source": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://hsph.harvard.edu/research/education-research-occupational-health/training-programs/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008416"
      ],
      "website": "https://hsph.harvard.edu/research/education-research-occupational-health/",
      "notes": [
        "Harvard ERC institutional page supports multidisciplinary training."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://hsph.harvard.edu/research/education-research-occupational-health/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r27": {
      "id": "r27",
      "institutionId": "r06",
      "title": "Great Lakes Center — University of Illinois Chicago",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://glcohs.uic.edu/programs/"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety",
          "source": "https://glcohs.uic.edu/programs/"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine Residency",
          "source": "https://glcohs.uic.edu/programs/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational and Environmental Epidemiology",
          "source": "https://glcohs.uic.edu/programs/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://glcohs.uic.edu/programs/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008672"
      ],
      "website": "https://glcohs.uic.edu/",
      "notes": [
        "Great Lakes Center site supports center identity and training activity."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://glcohs.uic.edu/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r28": {
      "id": "r28",
      "institutionId": "r28",
      "title": "New York and New Jersey ERC",
      "trainingAreas": [
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine (Mount Sinai / Rutgers)",
          "source": "https://nynjerc.org/"
        },
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene (CUNY)",
          "source": "https://nynjerc.org/"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety and Health Engineering (NJIT)",
          "source": "https://nynjerc.org/"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://nynjerc.org/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation. This consortium includes additional campus locations; map shows the inherited center anchor.",
      "areaSource": "https://nynjerc.org/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "Recipient-reported support",
      "awardIds": [
        "T42OH008422"
      ],
      "website": "https://nynjerc.org/",
      "notes": [
        "Center describes training and 2026 activity. Rutgers identifies federal award; recent federal award action not independently obtained."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://nynjerc.org/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://rutgerstraining.sph.rutgers.edu/ercannualmeeting/"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r29": {
      "id": "r29",
      "institutionId": "r29",
      "title": "Heartland Center — University of Iowa",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety",
          "source": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        },
        {
          "discipline": "Occupational safety",
          "label": "Ergonomics",
          "source": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Agricultural Safety and Health",
          "source": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Injury Prevention",
          "source": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        }
      ],
      "areaEvidence": "Training areas from the center’s 2022–23 report; current area list needs confirmation.",
      "areaSource": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008491"
      ],
      "website": "https://catalog.registrar.uiowa.edu/public-health/occupational-environmental-health/",
      "notes": [
        "Iowa catalog corroborates occupational and environmental health graduate training; original Heartland site could not be retrieved."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://catalog.registrar.uiowa.edu/public-health/occupational-environmental-health/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        },
        {
          "label": "Additional evidence",
          "url": "https://heartland.public-health.uiowa.edu/wp-content/uploads/2024/03/IOWA-ERC-8491-2022-2023.pdf#page=2"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r30": {
      "id": "r30",
      "institutionId": "r07",
      "title": "Johns Hopkins ERC",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Occupational and Environmental Hygiene",
          "source": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/graduate-programs-grants/erc-occupational-and-environmental-hygiene-program"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology and Biomarkers",
          "source": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/erc-graduate-programs-in-occupational-safety-and-health"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Injury Epidemiology and Prevention",
          "source": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/erc-graduate-programs-in-occupational-safety-and-health"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health Psychology",
          "source": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/erc-graduate-programs-in-occupational-safety-and-health"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/erc-graduate-programs-in-occupational-safety-and-health",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008428"
      ],
      "website": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/about-the-johns-hopkins-erc",
      "notes": [
        "JHU identifies its NIOSH-sponsored ERC and four academic programs."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://publichealth.jhu.edu/johns-hopkins-education-and-research-center-for-occupational-safety-and-health/about-the-johns-hopkins-erc"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r31": {
      "id": "r31",
      "institutionId": "r31",
      "title": "Central Appalachian Regional ERC — University of Kentucky",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational & Environmental Health Nursing",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety and Health Education and Evaluation",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Agricultural Safety & Health",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Mining Safety & Health",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology",
          "source": "https://www.kyerc.com/programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Athletic Training",
          "source": "https://www.kyerc.com/programs"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://www.kyerc.com/programs",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH010278"
      ],
      "website": "https://www.kyerc.com/",
      "notes": [
        "CARERC website has training programs and 2026 center activity.",
        "University of Kentucky documented closure of its OEM residency in 2022; do not confuse it with the still-listed ERC."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://www.kyerc.com/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        },
        {
          "label": "University of Kentucky departmental self-study, 2023",
          "url": "https://cph.uky.edu/sites/default/files/2023-08/ADPR%20Self%20Study_%20Department%20of%20Epidemiology%20and%20Environmental%20Health_2023.pdf#page=7"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r32": {
      "id": "r32",
      "institutionId": "r32",
      "title": "Center for Occupational Health and Safety Engineering — University of Michigan",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://cohse.umich.edu/academics/"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://cohse.umich.edu/academics/"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety Engineering and Ergonomics",
          "source": "https://cohse.umich.edu/academics/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational & Environmental Epidemiology",
          "source": "https://cohse.umich.edu/academics/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://cohse.umich.edu/academics/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008455"
      ],
      "website": "https://cohse.umich.edu/",
      "notes": [
        "Michigan COHSE site lists IH, OH nursing, safety/ergonomics and other programs."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://cohse.umich.edu/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r33": {
      "id": "r33",
      "institutionId": "r33",
      "title": "Midwest Center — University of Minnesota",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Occupational Hygiene",
          "source": "https://mcohs.umn.edu/occupational-hygiene/"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational and Environmental Health Nursing",
          "source": "https://mcohs.umn.edu/occupational-and-environmental-health-nursing-oehn/"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety",
          "source": "https://mcohs.umn.edu/academic-programs/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational and Environmental Epidemiology",
          "source": "https://mcohs.umn.edu/academic-programs/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Injury Prevention",
          "source": "https://mcohs.umn.edu/academic-programs/"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://mcohs.umn.edu/academic-programs/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008434"
      ],
      "website": "https://mcohs.umn.edu/",
      "notes": [
        "ERC remains separate from the OEM residency closure. University registry shows renewal through 2031; do not infer that every previously listed discipline remains open.",
        "HealthPartners confirmed the partnered OEM residency closed June 30, 2026. This does not establish that other ERC training areas closed."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://mcohs.umn.edu/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        },
        {
          "label": "HealthPartners residency closure notice",
          "url": "https://www.healthpartners.com/institute/education/ohpe/gme/occupational/"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r34": {
      "id": "r34",
      "institutionId": "r34",
      "title": "North Carolina ERC — UNC Chapel Hill",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://sph.unc.edu/osherc/osherc/"
        },
        {
          "discipline": "Occupational safety",
          "label": "Safety and Ergonomics",
          "source": "https://sph.unc.edu/osherc/osherc/"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine",
          "source": "https://sph.unc.edu/osherc/osherc/"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology",
          "source": "https://sph.unc.edu/osherc/osherc/"
        }
      ],
      "areaEvidence": "Areas from center description in the audit; current detailed listing needs reconfirmation.",
      "areaSource": "https://sph.unc.edu/osherc/osherc/",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008673"
      ],
      "website": "https://sph.unc.edu/osherc/osherc/",
      "notes": [
        "UNC center lists multidisciplinary training mission."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://sph.unc.edu/osherc/osherc/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r35": {
      "id": "r35",
      "institutionId": "r35",
      "title": "Sunshine ERC — University of South Florida",
      "trainingAreas": [
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://health.usf.edu/publichealth/research/erc/academic-programs"
        },
        {
          "discipline": "Occupational safety",
          "label": "Occupational Safety Management",
          "source": "https://health.usf.edu/publichealth/research/erc/academic-programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health Psychology",
          "source": "https://health.usf.edu/publichealth/research/erc/academic-programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Health, Safety & Environment",
          "source": "https://health.usf.edu/publichealth/research/erc/academic-programs"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://health.usf.edu/publichealth/research/erc/academic-programs",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008438"
      ],
      "website": "https://health.usf.edu/publichealth/research/erc/overview",
      "notes": [
        "USF identifies its NIOSH-funded Sunshine ERC."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://health.usf.edu/publichealth/research/erc/overview"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r36": {
      "id": "r36",
      "institutionId": "r15",
      "title": "Southwest Center — UTHealth Houston",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational & Environmental Medicine Residency",
          "source": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Epidemiology",
          "source": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Total Worker Health",
          "source": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://sph.uth.edu/research/centers/swcoeh/academic-programs/index.htm",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008421"
      ],
      "website": "https://sph.uth.edu/research/centers/swcoeh/",
      "notes": [
        "UTHealth Houston identifies its NIOSH center; old TAGGS period reconciled with institution-hosted CV reporting renewal."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://sph.uth.edu/research/centers/swcoeh/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r37": {
      "id": "r37",
      "institutionId": "r17",
      "title": "Rocky Mountain Center — University of Utah / Weber State",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene",
          "source": "https://rmcoeh.com/students/academic-programs"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://rmcoeh.com/students/academic-programs"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine Residency",
          "source": "https://rmcoeh.com/students/academic-programs"
        },
        {
          "discipline": "Occupational safety",
          "label": "Ergonomics and Safety",
          "source": "https://rmcoeh.com/students/academic-programs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health Psychology",
          "source": "https://rmcoeh.com/students/academic-programs"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation. This consortium includes additional campus locations; map shows the inherited center anchor.",
      "areaSource": "https://rmcoeh.com/students/academic-programs",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008414"
      ],
      "website": "https://rmcoeh.com/",
      "notes": [
        "Joint University of Utah/Weber State center; site describes degree programs and residency."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://rmcoeh.com/"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    },
    "r38": {
      "id": "r38",
      "institutionId": "r18",
      "title": "Northwest Center — University of Washington",
      "trainingAreas": [
        {
          "discipline": "Industrial hygiene",
          "label": "Industrial Hygiene / Exposure Science",
          "source": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "discipline": "Occupational health nursing",
          "label": "Occupational Health Nursing",
          "source": "https://nwcohs.deohs.washington.edu/training-programs/occ-health-nursing"
        },
        {
          "discipline": "Occupational medicine",
          "label": "Occupational Medicine Residency",
          "source": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health Services Research",
          "source": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Occupational Health at the Human-Animal Interface",
          "source": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "discipline": "Allied disciplines",
          "label": "Work and Health Graduate Certificate",
          "source": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        }
      ],
      "areaEvidence": "Provider pages identify these training areas; exact campus, admission cycle and eligibility require confirmation.",
      "areaSource": "https://nwcohs.deohs.washington.edu/about-nwcohs",
      "areaReviewDate": "2026-12-30",
      "fundingEvidence": "FY2026 federal evidence",
      "awardIds": [
        "T42OH008433"
      ],
      "website": "https://nwcohs.deohs.washington.edu/about-nwcohs",
      "notes": [
        "UW identifies NIOSH-affiliated center; FY2026 support in NIH RePORTER. Exact project term unresolved."
      ],
      "sources": [
        {
          "label": "Institutional evidence",
          "url": "https://nwcohs.deohs.washington.edu/about-nwcohs"
        },
        {
          "label": "CDC directory",
          "url": "https://www.cdc.gov/niosh/extramural-programs/php/about/ercs.html"
        }
      ],
      "reviewDate": "2026-12-30",
      "status": "listed"
    }
  },
  "awards": {
    "T03OH008402": {
      "award_id": "T03OH008402",
      "title": "UW-Stout M.S. Risk Control and Safety Management Program Enhancement",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://taggs.hhs.gov/Detail/CFDADetail?arg_CFDA_NUM=93262",
      "source_type": "HHS TAGGS listing + secondary award data",
      "evidence": "Federal listing identified the award and $0 action; HigherGov reports a 2026–2031 period. Positive FY2026 federal funding amount not independently established."
    },
    "T03OH008424": {
      "award_id": "T03OH008424",
      "title": "Occupational Epidemiology Training Program",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$149,999",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008424&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF MASSACHUSETTS LOWELL 220 Pawtucket Street, Suite 400 Lowell MA 01854 MIDDLESEX USA Occupational Safety and Health Program 00 21 8/17/2026 COMPETING CONTINUATION $149,999"
    },
    "T03OH008431": {
      "award_id": "T03OH008431",
      "title": "Appalachian Training Program in Occupational Health and Safety",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://www.highergov.com/grant/T03OH008431/",
      "source_type": "Secondary historical award record",
      "evidence": "Historical award lead covering WVU; no positive current funding independently confirmed. Both listed training programs have documented termination."
    },
    "T03OH008435": {
      "award_id": "T03OH008435",
      "title": "Graduate Training in Occupational Health Psychology and Total Worker Health",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008435&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 PORTLAND STATE UNIVERSITY 1600 SW 4TH AVE PORTLAND OR 97201 MULTNOMAH USA Occupational Safety and Health Program 00 21 8/17/2026 COMPETING CONTINUATION $150,000"
    },
    "T03OH008437": {
      "award_id": "T03OH008437",
      "title": "Occupational Safety and Health Program Improvement",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008437&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 MURRAY STATE UNIVERSITY 200 SPARKS HALL MURRAY KY 42071 CALLOWAY USA Occupational Safety and Health Program 00 21 8/17/2026 COMPETING CONTINUATION $150,000"
    },
    "T03OH008605": {
      "award_id": "T03OH008605",
      "title": "NIOSH Training Project Grant (TPG): Industrial Hygiene - University of Toledo",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$63,896",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008605&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF TOLEDO 3000 Arlington Ave Toledo OH 43614 LUCAS USA Occupational Safety and Health Program 00 20 8/17/2026 COMPETING CONTINUATION $63,896"
    },
    "T03OH008607": {
      "award_id": "T03OH008607",
      "title": "Occupational Safety and Health Training Project Grants [T03 ]",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$250,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008607&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 YALE UNIV 150 MUNSON ST NEW HAVEN CT 06511 SOUTH CENTRAL CT USA Occupational Safety and Health Program 00 22 8/17/2026 COMPETING CONTINUATION $250,000"
    },
    "T03OH008610": {
      "award_id": "T03OH008610",
      "title": "Occupational Health Psychology Training Grant",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": true,
      "source": "https://reporter.nih.gov/quickSearch/T03OH008610",
      "source_type": "NIH RePORTER",
      "evidence": "NIH RePORTER search record reports FY2026 NIOSH total cost $150,000, University of Connecticut Storrs."
    },
    "T03OH008613": {
      "award_id": "T03OH008613",
      "title": "Virginia Tech occupational safety and ergonomics training",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://reporter.nih.gov/project-details/10850519",
      "source_type": "NIH RePORTER (historical)",
      "evidence": "Historical NIH RePORTER project record (5T03OH008613-20); FY2026 continuation not established."
    },
    "T03OH008614": {
      "award_id": "T03OH008614",
      "title": "Great Plains Training for Industrial Hygiene Practice and Research",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$149,999",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008614&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF OKLAHOMA 865 Research Pkwy Ste 560 Oklahoma City OK 73104 OKLAHOMA USA Occupational Safety and Health Program 00 23 6/18/2026 NON-COMPETING CONTINUATION $150,000"
    },
    "T03OH008615": {
      "award_id": "T03OH008615",
      "title": "Occupational Safety and Health Training Grant",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008615&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 PURDUE UNIVERSITY 2550 NORTHWESTERN AVE # 1100 WEST LAFAYETTE IN 47906 TIPPECANOE USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $150,000"
    },
    "T03OH008619": {
      "award_id": "T03OH008619",
      "title": "University of Puerto Rico Caribbean Center for Professional Industrial Hygiene Training",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$131,595",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008619&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF PUERTO RICO MEDICAL SCIENCES CAMPUS B622 MAIN BUILDING FLR 6 SAN JUAN PR 00935 SAN JUAN USA Occupational Safety and Health Program 00 20 8/17/2026 COMPETING CONTINUATION $149,960"
    },
    "T03OH008622": {
      "award_id": "T03OH008622",
      "title": "Millersville University NIOSH Training Program Grant",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$49,956",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008622&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 MILLERSVILLE UNIVERSITY OF PENNSYLVANIA 1 S GEORGE ST MILLERSVILLE PA 17551 LANCASTER USA Occupational Safety and Health Program 00 20 8/17/2026 COMPETING CONTINUATION $49,956"
    },
    "T03OH008624": {
      "award_id": "T03OH008624",
      "title": "University of North Alabama occupational health science / industrial hygiene",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://stacks.cdc.gov/view/cdc/219173",
      "source_type": "Historical CDC report",
      "evidence": "Historical CDC final report supports program history; current university TPG page identifies support. Current award ID/period not independently confirmed. Historical identifier is a lead."
    },
    "T03OH008628": {
      "award_id": "T03OH008628",
      "title": "Training the Next Generation of Occupational and Environmental Physicians",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$249,999",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008628&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 Trustees of the University of Pennsylvania, The 3451 Walnut St Philadelphia PA 19104 PHILADELPHIA USA Occupational Safety and Health Program 00 22 6/18/2026 NON-COMPETING CONTINUATION $249,999"
    },
    "T03OH008630": {
      "award_id": "T03OH008630",
      "title": "Montana Tech Training Project Grant Application",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$145,840",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008630&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 MONTANA TECHNOLOGICAL UNIVERSITY 1300 W Park St Butte MT 59701 SILVER BOW USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $145,840"
    },
    "T03OH008631": {
      "award_id": "T03OH008631",
      "title": "Commercial Fishing Safety Training for Commercial Fish Workers in Alaska and the West Coast",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$163,992",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008631&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 ALASKA MARINE SAFETY EDUCATION ASSOCIATION 2924 HALIBUT POINT RD SITKA AK 99835 SITKA USA Occupational Safety and Health Program 00 22 8/17/2026 COMPETING CONTINUATION $163,992"
    },
    "T03OH008847": {
      "award_id": "T03OH008847",
      "title": "Occupational Safety and Health Training Grant : MS ISE/ Safety and Ergonomics",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$84,860",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH008847&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 OHIO STATE UNIVERSITY, THE 1960 Kenny Rd Columbus OH 43210 FRANKLIN USA Occupational Safety and Health Program 00 21 8/17/2026 COMPETING CONTINUATION $84,860"
    },
    "T03OH008849": {
      "award_id": "T03OH008849",
      "title": "University at Buffalo, SUNY occupational safety and health training project",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://researchconnect.suny.edu/en/projects/university-at-buffalo-suny-occupational-safety-and-health-trainin-3/",
      "source_type": "Recipient research registry",
      "evidence": "University research registry reports active CDC project 2026-09-01 to 2031-08-31. Award identifier corroborated by HigherGov; federal award action not independently retrieved."
    },
    "T03OH009221": {
      "award_id": "T03OH009221",
      "title": "Innovative Training Experiences for Occ Med Residents in Non-Urban & Ag Settings",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$235,834",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009221&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 THE UNIVERSITY OF TEXAS HEALTH SCIENCE CENTER AT TYLER 11937 US HIGHWAY 271 TYLER TX 75708 SMITH USA Occupational Safety and Health Program 00 19 8/17/2026 COMPETING CONTINUATION $235,834"
    },
    "T03OH009230": {
      "award_id": "T03OH009230",
      "title": "International Association of Fire Fighters' Emergency Responder Training Program",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$1,137,600",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009230&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 INTERNATIONAL ASSOCIATION OF FIREFIGHTERS 1750 NEW YORK AVE NW WASHINGTON DC 20006 DISTRICT OF COLUMBIA USA Occupational Safety and Health Program 00 20 6/18/2026 NON-COMPETING CONTINUATION $1,137,600"
    },
    "T03OH009406": {
      "award_id": "T03OH009406",
      "title": "Meharry Occupational Medicine Residency Training Program",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$162,512",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009406&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "TAGGS FY2026 issue-year subtotal $162,512; funding-year allocation requires separate check."
    },
    "T03OH009410": {
      "award_id": "T03OH009410",
      "title": "Texas A&M University Health Science Center Occupational Safety and Health Training Program",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009410&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 TEXAS A & M UNIVERSITY SYSTEM HEALTH SCIENCE CENTER 6003 TAMU COLLEGE STATION TX 77843 BRAZOS USA Occupational Safety and Health Program 00 17 6/18/2026 NON-COMPETING CONTINUATION $150,000"
    },
    "T03OH009631": {
      "award_id": "T03OH009631",
      "title": "Graduate Industrial Hygiene Training Program Grant, University of Arizona",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009631&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF ARIZONA 845 N PARK AVE RM 538 TUCSON AZ 85721 PIMA USA Occupational Safety and Health Program 00 17 6/18/2026 NON-COMPETING CONTINUATION $150,000"
    },
    "T03OH009841": {
      "award_id": "T03OH009841",
      "title": "Ohio University Training Project Grant in Occupational Safety",
      "period_start": "07/01/2020",
      "period_end": "06/30/2026",
      "fy2026_issue_net": "$0",
      "positive_fy2026": false,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH009841&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "TAGGS FY2026 issue-year subtotal $0; funding-year allocation requires separate check."
    },
    "T03OH010637": {
      "award_id": "T03OH010637",
      "title": "The Environmental and Occupational Health Science Program at Western Kentucky University",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$198,583",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH010637&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 WESTERN KENTUCKY UNIVERSITY 1906 COLLEGE HEIGHTS BLVD # 11002 BOWLING GREEN KY 42101 WARREN USA Occupational Safety and Health Program 00 13 6/18/2026 NON-COMPETING CONTINUATION $198,583"
    },
    "T03OH012984": {
      "award_id": "T03OH012984",
      "title": "First Aid and Opioid Overdose Response Commercial Fishing Safety Training",
      "period_start": "09/01/2026",
      "period_end": "08/31/2029",
      "fy2026_issue_net": "$548,086",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH012984&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 ALASKA MARINE SAFETY EDUCATION ASSOCIATION 2924 HALIBUT POINT RD SITKA AK 99835 SITKA USA Occupational Safety and Health Program 00 1 8/25/2026 NEW $548,086 ..."
    },
    "T03OH013071": {
      "award_id": "T03OH013071",
      "title": "Occupational Safety and Ergonomics Training Program",
      "period_start": "09/01/2026",
      "period_end": "08/31/2029",
      "fy2026_issue_net": "$150,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH013071&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF MASSACHUSETTS LOWELL 220 Pawtucket St Ste 400 Lowell MA 01854 MIDDLESEX USA Occupational Safety and Health Program 00 1 8/26/2026 NEW $150,000"
    },
    "T03OH013093": {
      "award_id": "T03OH013093",
      "title": "Commercial Fishing Safety Training Program: Building Safety Capacity Including Remote Fishing Communities Through Training, Wearable PFD Promotion, and Injury Prevention",
      "period_start": "09/01/2026",
      "period_end": "08/31/2029",
      "fy2026_issue_net": "$731,247",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T03OH013093&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 ALASKA MARINE SAFETY EDUCATION ASSOCIATION 2924 HALIBUT POINT RD SITKA AK 99835 SITKA USA Occupational Safety and Health Program 00 1 8/26/2026 NEW $731,247 ..."
    },
    "T42OH008412": {
      "award_id": "T42OH008412",
      "title": "Southern California Education and Research Center",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$1,800,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008412&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "FY2026 positive non-competing continuation, 2026-06-18."
    },
    "T42OH008414": {
      "award_id": "T42OH008414",
      "title": "Rocky Mountain Center for Occupational and Enviromental Health",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$1,785,799",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008414&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF UTAH 201 South Presidents Circle SALT LAKE CITY UT 84112 SALT LAKE USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $1,785,799"
    },
    "T42OH008416": {
      "award_id": "T42OH008416",
      "title": "Harvard TH Chan Education and Research Center for Occupational Safety and Health",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$1,800,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008416&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 PRESIDENT AND FELLOWS OF HARVARD COLLEGE 1033 Massachusetts Ave Ste 3 Cambridge MA 02138 MIDDLESEX USA Occupational Safety and Health Program 00 22 6/18/2026 NON-COMPETING CONTINUATION $1,800,000"
    },
    "T42OH008421": {
      "award_id": "T42OH008421",
      "title": "Southwest Center for Occupational and Environmental Health",
      "period_start": "07/01/2020",
      "period_end": "08/31/2026",
      "fy2026_issue_net": "$1,700,109",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008421&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF TEXAS HEALTH SCIENCE CENTER AT HOUSTON 7000 FANNIN ST FL 9 HOUSTON TX 77030 HARRIS USA Occupational Safety and Health Program 00 19 8/3/2026 COMPETING CONTINUATION $1,700,109",
      "period_note": "Institution-hosted investigator CV reports renewal 2026-09-01 through 2031-08-31; TAGGS displays old period.",
      "supplemental_source": "https://web.sph.uth.edu/cv/sfelknor.pdf?timestampe=20261024045509#page=15"
    },
    "T42OH008422": {
      "award_id": "T42OH008422",
      "title": "New York–New Jersey ERC",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": false,
      "source": "https://rutgerstraining.sph.rutgers.edu/ercannualmeeting/",
      "source_type": "Recipient website",
      "evidence": "Institution identifies this award. No positive FY2026 action independently established."
    },
    "T42OH008428": {
      "award_id": "T42OH008428",
      "title": "Johns Hopkins ERC",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$1,600,566",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008428&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "FY2026 positive non-competing continuation, 2026-06-18."
    },
    "T42OH008429": {
      "award_id": "T42OH008429",
      "title": "The Northern California Occupational Safety and Health Education and Research Center",
      "period_start": "08/01/2026",
      "period_end": "07/31/2031",
      "fy2026_issue_net": "$1,700,109",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008429&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "TAGGS FY2026 issue-year subtotal $1,700,109; funding-year allocation requires separate check."
    },
    "T42OH008432": {
      "award_id": "T42OH008432",
      "title": "Education and Research Center (ERC - Cincinnati)",
      "period_start": "07/01/2021",
      "period_end": "08/31/2026",
      "fy2026_issue_net": "$1,700,109",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008432&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 CINCINNATI UNIV OF 2600 CLIFTON AVE CINCINNATI OH 45220 HAMILTON USA Occupational Safety and Health Program 00 21 8/6/2026 COMPETING CONTINUATION $1,700,109",
      "period_note": "TAGGS still displays previous period; University of Cincinnati research project page reports renewal 2026-09-01 through 2031-08-31.",
      "supplemental_source": "https://med12.uc.edu/depart/eh/centers/ccch/research-project"
    },
    "T42OH008433": {
      "award_id": "T42OH008433",
      "title": "Northwest Center for Occupational Health and Safety",
      "period_start": null,
      "period_end": null,
      "fy2026_issue_net": null,
      "positive_fy2026": true,
      "source": "https://reporter.nih.gov/quickSearch/T42OH008433",
      "source_type": "NIH RePORTER",
      "evidence": "NIH RePORTER search record reports FY2026 NIOSH total cost $1,700,109. Exact period end not established."
    },
    "T42OH008434": {
      "award_id": "T42OH008434",
      "title": "OCCUPATIONAL SAFETY AND HEALTH EDUCATION AND RESEARCH CENTERS (T42)",
      "period_start": "07/01/2020",
      "period_end": "08/30/2026",
      "fy2026_issue_net": "$1,510,241",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008434&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "TAGGS FY2026 issue-year subtotal $1,510,241; funding-year allocation requires separate check.",
      "period_note": "University research registry documents new active period 2026-09-01 through 2031-08-31; TAGGS displayed old period.",
      "supplemental_source": "https://experts.umn.edu/en/projects/midwest-center-for-occupational-health-and-safety-mcohs-training-/"
    },
    "T42OH008436": {
      "award_id": "T42OH008436",
      "title": "Deep South Occupational Safety and Health Education and Research Center",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$1,800,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008436&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF ALABAMA AT BIRMINGHAM 701 S 20TH STREET BIRMINGHAM AL 35294 JEFFERSON USA Occupational Safety and Health Program 00 22 6/18/2026 NON-COMPETING CONTINUATION $1,800,000"
    },
    "T42OH008438": {
      "award_id": "T42OH008438",
      "title": "Sunshine Education and Research Center",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$1,422,623",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008438&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF SOUTH FLORIDA 4202 East Fowler Ave. Tampa FL 33620 HILLSBOROUGH USA Occupational Safety and Health Program 00 22 6/18/2026 NON-COMPETING CONTINUATION $1,422,969"
    },
    "T42OH008455": {
      "award_id": "T42OH008455",
      "title": "University of Michigan ERC",
      "period_start": "07/01/2023",
      "period_end": "06/30/2028",
      "fy2026_issue_net": "$1,800,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008455&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "FY2026 positive non-competing continuation, 2026-06-18."
    },
    "T42OH008491": {
      "award_id": "T42OH008491",
      "title": "The Heartland Center for Occupational Health and Safety Education and Research Center",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$1,799,999",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008491&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 THE UNIVERSITY OF IOWA 100 Gilmore Hall Iowa City IA 52242 JOHNSON USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $1,800,000"
    },
    "T42OH008672": {
      "award_id": "T42OH008672",
      "title": "Great Lakes Center for Occupational Health and Safety",
      "period_start": "07/01/2024",
      "period_end": "06/30/2029",
      "fy2026_issue_net": "$1,424,738",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008672&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF ILLINOIS 809 S. Marshfield Avenue Chicago IL 60612 COOK USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $1,424,738"
    },
    "T42OH008673": {
      "award_id": "T42OH008673",
      "title": "North Carolina Occupational Safety and Health Education and Research Centers",
      "period_start": "07/01/2022",
      "period_end": "06/30/2027",
      "fy2026_issue_net": "$1,800,000",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH008673&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 UNIVERSITY OF NORTH CAROLINA AT CHAPEL HILL 104 AIRPORT DR STE 2200 CHAPEL HILL NC 27599 ORANGE USA Occupational Safety and Health Program 00 21 6/18/2026 NON-COMPETING CONTINUATION $1,800,000"
    },
    "T42OH009229": {
      "award_id": "T42OH009229",
      "title": "Mountain and Plains Education and Research Center",
      "period_start": "07/01/2020",
      "period_end": "08/31/2026",
      "fy2026_issue_net": "$1,700,109",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH009229&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "FY2026 competing continuation 2026-08-03; displayed period ends 2026-08-31. Center funding announcement and other reporting confirm continued support through 2031.",
      "period_note": "TAGGS displays previous period; center reported five-year award through 2031.",
      "supplemental_source": "https://www.linkedin.com/posts/chwe_funding-announcement-the-mountain-and-activity-7501669248772124673-cEkE"
    },
    "T42OH010278": {
      "award_id": "T42OH010278",
      "title": "Central Appalachian Regional Educational Research Center",
      "period_start": "09/01/2026",
      "period_end": "08/31/2031",
      "fy2026_issue_net": "$1,700,109",
      "positive_fy2026": true,
      "source": "https://taggs.hhs.gov/Detail/AwardDetail?arg_AwardNum=T42OH010278&arg_ProgOfficeCode=90",
      "source_type": "HHS TAGGS",
      "evidence": "2026 2026 University of Kentucky Research Foundation, The 500 S LIMESTONE LEXINGTON KY 40526 FAYETTE USA Occupational Safety and Health Program 00 13 8/3/2026 COMPETING CONTINUATION $1,700,109"
    }
  },
  "researchLeads": [
    {
      "name": "Marshall University",
      "award_id": "T03OH013069",
      "note": "New FY2026 T03 training award; not on supplied CDC TPG list. Confirm EHS degree/training details, recruitment and affiliation with NIOSH workforce-development staff before adding."
    },
    {
      "name": "Fishing Partnership Health Plan Corporation",
      "award_id": "T03OH012987",
      "note": "New FY2026 T03 commercial fishing safety award; not on supplied list. Confirm whether to include this separately administered program in scope."
    }
  ]
};
