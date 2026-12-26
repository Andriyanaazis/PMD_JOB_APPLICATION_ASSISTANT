
/**
 * PMD JOB APPLICATION ASSISTANT
 * CV MATCHER VERSION 1.4.5
 *
 * Complete replacement for js/cv-matcher.js
 *
 * Fixes:
 * - Recognizes decorated OCR section headings (e.g. ✅ Requirements)
 * - Handles headings with or without colons
 * - Reassembles wrapped OCR bullet lines
 * - Separates mandatory, preferred and responsibility sections
 * - Compares vacancy criteria against the registered candidate evidence,
 *   NOT against keywords in the vacancy itself
 * - Prevents a strong-alignment label when requirements are not extracted
 * - Keeps the final CV choice manual
 *
 * This is a rule-based assessment of the experience profile encoded below.
 * It is not an AI assessment, ATS score or hiring prediction.
 * No email sending and no database writes are performed here.
 */

(function () {
  'use strict';

  const VERSION = '1.4.5';
  const $ = id => document.getElementById(id);
  window.PMD_MATCHER_VERSION = VERSION;

  // =====================================================
  // 1. REGISTERED CV FILES
  // =====================================================

  const CVS = {
    CV01: {
      track: 'DATA_ANALYST',
      region: 'JAKARTA',
      label: 'Data Analyst — Jakarta',
      filename: 'CV Data Analyst-Andriyana Abdullah Aziz.pdf'
    },
    CV02: {
      track: 'ADMINISTRATION',
      region: 'JAKARTA',
      label: 'Administration — Jakarta',
      filename: 'CV ADM Jkt_Andriyana Abdullah Aziz.pdf'
    },
    CV03: {
      track: 'ADMINISTRATION',
      region: 'KARAWANG',
      label: 'Administration — Karawang',
      filename: 'CV ADM Krw-Andriyana Abdullah Aziz.pdf'
    },
    CV04: {
      track: 'GENERAL_AFFAIRS',
      region: 'JAKARTA',
      label: 'General Affairs — Jakarta',
      filename: 'CV GA Jkt-Andriyana Abdullah Aziz.pdf'
    },
    CV05: {
      track: 'GENERAL_AFFAIRS',
      region: 'KARAWANG',
      label: 'General Affairs — Karawang',
      filename: 'CV GA Krw-Andriyana Abdullah Aziz.pdf'
    }
  };

  // =====================================================
  // 2. JOB FAMILY DEFINITIONS
  // =====================================================

  const TRACKS = {
    DATA_ANALYST: {
      label: 'Data Analyst / Data & Reporting',
      titles: [
        /\bdata analyst\b/i,
        /\bdata analytics?\b/i,
        /\bbusiness intelligence\b/i,
        /\breporting analyst\b/i,
        /\bdata management\b/i
      ],
      cvIds: ['CV01']
    },

    ADMINISTRATION: {
      label: 'Administration / Document Management',
      titles: [
        /\badministration officer\b/i,
        /\badministrative officer\b/i,
        /\badmin(istration)? staff\b/i,
        /\boffice administrator\b/i,
        /\bdocument controller\b/i,
        /\bdocument control\b/i,
        /\brecords management\b/i
      ],
      cvIds: ['CV02', 'CV03']
    },

    GENERAL_AFFAIRS: {
      label: 'General Affairs / Facility Management',
      titles: [
        /\bgeneral affairs?\b/i,
        /\bga administrator\b/i,
        /\bga officer\b/i,
        /\bfacility management\b/i,
        /\bfacilities officer\b/i,
        /\basset management\b/i,
        /\boffice operations\b/i,
        /\bworkplace operations\b/i
      ],
      cvIds: ['CV04', 'CV05']
    }
  };

  // =====================================================
  // 3. CANDIDATE EVIDENCE PROFILE
  // These evidence statements are structured summaries of the
  // experience registered for the CVs. They are NOT extracted live
  // from the PDF files by this GitHub Pages application.
  // =====================================================

  const EXPERIENCE = {
    DATA_ANALYST: [
      {
        key: 'data_analysis',
        label: 'Data analysis and processing',
        terms: [
          'data analysis',
          'data analytics',
          'data processing',
          'data cleaning',
          'historical data',
          'data trends'
        ],
        status: 'direct',
        evidence: 'Analyzed historical office-supply usage data, cleaned and consolidated records, and prepared operational reports.'
      },
      {
        key: 'data_validation',
        label: 'Data validation and verification',
        terms: [
          'data validation',
          'data verification',
          'vlookup',
          'xlookup',
          'data matching'
        ],
        status: 'direct',
        evidence: 'Used VLOOKUP and structured data matching to verify records before migration. VLOOKUP, XLOOKUP and Data Validation are listed skills.'
      },
      {
        key: 'forecasting',
        label: 'Forecasting',
        terms: [
          'forecasting',
          'forecast',
          'moving average',
          'time series'
        ],
        status: 'direct',
        evidence: 'Applied a 12-month moving average to forecast office-supply requirements for 2026.'
      },
      {
        key: 'reporting',
        label: 'Reporting and dashboards',
        terms: [
          'reporting',
          'dashboard',
          'looker studio',
          'data visualization',
          'business intelligence'
        ],
        status: 'direct',
        evidence: 'Developed Looker Studio dashboards for procurement monitoring and repository progress reporting.'
      },
      {
        key: 'database',
        label: 'Database management',
        terms: [
          'database',
          'database administration',
          'database management',
          'data repository'
        ],
        status: 'direct',
        evidence: 'Maintained procurement/vendor databases and operational data repositories.'
      },
      {
        key: 'excel',
        label: 'Microsoft Excel and Google Sheets',
        terms: [
          'excel',
          'microsoft office',
          'google sheets',
          'pivot table',
          'spreadsheet'
        ],
        status: 'direct',
        evidence: 'Excel, Google Sheets, Pivot Tables, VLOOKUP, XLOOKUP and Conditional Formatting are listed skills.'
      },
      {
        key: 'automation',
        label: 'Google Apps Script',
        terms: [
          'google apps script',
          'apps script',
          'workflow automation'
        ],
        status: 'direct',
        evidence: 'Developed an event-logistics dashboard using Google Apps Script.'
      }
    ],

    ADMINISTRATION: [
      {
        key: 'documents',
        label: 'Document management and digital archiving',
        terms: [
          'document management',
          'documentation',
          'administrative documentation',
          'digital archive',
          'digital archiving',
          'filing',
          'records management',
          'document classification',
          'document retrieval'
        ],
        status: 'direct',
        evidence: 'Managed more than 1,500 physical and digital documents. Developed a Document Management System and a document classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.'
      },
      {
        key: 'database',
        label: 'Database administration',
        terms: [
          'database',
          'database administration',
          'database management',
          'repository'
        ],
        status: 'direct',
        evidence: 'Maintained document repositories, procurement databases and vendor records.'
      },
      {
        key: 'procurement',
        label: 'Procurement documentation',
        terms: [
          'procurement documentation',
          'procurement records',
          'purchase orders',
          'vendor records',
          'goods receipt'
        ],
        status: 'direct',
        evidence: 'Maintained procurement/vendor databases and goods-receiving records.'
      },
      {
        key: 'inventory',
        label: 'Inventory and warehouse administration',
        terms: [
          'inventory',
          'warehouse',
          'wms',
          'stock movement',
          'quality control',
          'goods receipt'
        ],
        status: 'direct',
        evidence: 'Managed receiving records, quality control, storage and stock movements using a Warehouse Management System.'
      },
      {
        key: 'sop',
        label: 'SOP and workflow documentation',
        terms: [
          'sop',
          'standard operating procedure',
          'workflow',
          'document standards',
          'policies and procedures'
        ],
        status: 'direct',
        evidence: 'Contributed to SOPs and workflows and established document writing and formatting standards.'
      },
      {
        key: 'data_validation',
        label: 'Data verification',
        terms: [
          'data validation',
          'data verification',
          'vlookup',
          'data matching'
        ],
        status: 'direct',
        evidence: 'Used VLOOKUP and structured data matching to verify records before system migration.'
      },
      {
        key: 'reporting',
        label: 'Operational reporting',
        terms: [
          'reporting',
          'dashboard',
          'looker studio'
        ],
        status: 'direct',
        evidence: 'Prepared Looker Studio dashboards for procurement progress and repository monitoring.'
      },
      {
        key: 'excel',
        label: 'Microsoft Office and Excel',
        terms: [
          'excel',
          'microsoft office',
          'word',
          'powerpoint',
          'google sheets'
        ],
        status: 'direct',
        evidence: 'Microsoft Office, Excel, Word, PowerPoint and Google Workspace are listed skills.'
      }
    ],

    GENERAL_AFFAIRS: [
      {
        key: 'facility',
        label: 'Facility management',
        terms: [
          'facility management',
          'facilities',
          'company facilities',
          'office facilities',
          'building operations',
          'office maintenance',
          'general affairs operations'
        ],
        status: 'direct',
        evidence: 'Managed lockers, prayer room, warehouse and workspaces; coordinated facility operations and maintenance.'
      },
      {
        key: 'assets',
        label: 'Asset management',
        terms: [
          'asset management',
          'company assets',
          'fixed assets',
          'vehicle assets',
          'office assets',
          'asset records'
        ],
        status: 'direct',
        evidence: 'Built six operational databases including office and vehicle asset databases; managed asset records.'
      },
      {
        key: 'budget',
        label: 'Budget control and cost monitoring',
        terms: [
          'budget',
          'budget control',
          'budget management',
          'budget allocation',
          'budget reallocation',
          'operational budgets',
          'cost control',
          'cost efficiency',
          'budgeting'
        ],
        status: 'direct',
        evidence: 'Performed monthly GA budget control, prioritized expenditures and coordinated budget reallocation.'
      },
      {
        key: 'vendor',
        label: 'Vendor management and coordination',
        terms: [
          'vendor management',
          'vendor coordination',
          'supplier management',
          'supplier coordination',
          'contractor management',
          'contractor coordination'
        ],
        status: 'direct',
        evidence: 'Managed vendors and coordinated suppliers and technicians for office requirements and building maintenance. Formal vendor selection and evaluation scope should be reviewed separately.'
      },
      {
        key: 'procurement',
        label: 'Procurement',
        terms: [
          'procurement',
          'purchasing',
          'sourcing'
        ],
        status: 'direct',
        evidence: 'Handled procurement planning, receiving, QC, inventory and vendor records.'
      },
      {
        key: 'maintenance',
        label: 'Preventive and corrective maintenance',
        terms: [
          'preventive maintenance',
          'corrective maintenance',
          'maintenance',
          'repair',
          'office maintenance'
        ],
        status: 'direct',
        evidence: 'Coordinated preventive and corrective maintenance for AC units, fans, refrigerators, vehicles and office facilities.'
      },
      {
        key: 'inventory',
        label: 'Inventory and warehouse management',
        terms: [
          'inventory',
          'warehouse',
          'wms',
          'stock movement',
          'goods receipt',
          'quality control'
        ],
        status: 'direct',
        evidence: 'Managed procurement planning, goods receipt, QC, storage and stock movements using WMS.'
      },
      {
        key: 'events',
        label: 'Events and logistics',
        terms: [
          'event logistics',
          'logistics',
          'corporate events',
          'event management',
          'mover'
        ],
        status: 'direct',
        evidence: 'Planned corporate events, mover activities, document handovers and external meetings.'
      },
      {
        key: 'meeting',
        label: 'Meeting-room and workspace management',
        terms: [
          'meeting room',
          'room reservation',
          'space utilization',
          'space planning'
        ],
        status: 'direct',
        evidence: 'Developed a digital reservation system for five meeting rooms and managed shared facilities.'
      },
      {
        key: 'sop',
        label: 'Policies, procedures and SOP',
        terms: [
          'sop',
          'standard operating procedure',
          'policies',
          'procedures',
          'workflow'
        ],
        status: 'direct',
        evidence: 'Contributed to SOPs/workflows and developed document writing and formatting standards.'
      },
      {
        key: 'team',
        label: 'Team coordination',
        terms: [
          'team coordination',
          'office attendants',
          'driver coordination',
          'supervision',
          'team management'
        ],
        status: 'partial',
        evidence: 'Coordinated daily work and monitored three Office Attendants and two drivers. The CV does not establish 2–3 years of formal managerial tenure.'
      },
      {
        key: 'communication',
        label: 'Communication and stakeholder coordination',
        terms: [
          'communication',
          'interpersonal skills',
          'stakeholder coordination'
        ],
        status: 'partial',
        evidence: 'Communication skills and operational coordination involving teams, vendors and stakeholders are documented.'
      },
      {
        key: 'negotiation',
        label: 'Negotiation',
        terms: [
          'negotiation',
          'negotiate'
        ],
        status: 'partial',
        evidence: 'Negotiation is listed as a skill, but specific negotiation outcomes are not quantified.'
      },
      {
        key: 'safety',
        label: 'Workplace safety',
        terms: [
          'workplace safety',
          'k3',
          'apar',
          'fire extinguisher',
          'occupational safety'
        ],
        status: 'partial',
        evidence: 'Prepared office safety procedures based on references studied and coordinated APAR placement. No formal safety certification is claimed.'
      },
      {
        key: 'excel',
        label: 'Microsoft Office and Excel',
        terms: [
          'excel',
          'microsoft office',
          'word',
          'powerpoint',
          'spreadsheet'
        ],
        status: 'direct',
        evidence: 'Microsoft Office and Excel are listed in the registered CV skills.'
      }
    ]
  };

  // =====================================================
  // 4. VERIFIED PROFILE FACTS
  // =====================================================

  const EDUCATION = {
    degree: 'Bachelor of Law (Sharia Economic Law)',
    institution: 'IAIN Syekh Nurjati Cirebon',
    period: '2016–2021',
    gpa: '3.28/4.00'
  };

  const EXPERIENCE_SUMMARY = {
    DATA_ANALYST: 'The CV documents data cleaning, validation, procurement forecasting using a 12-month moving average and Looker Studio reporting. It does not establish a dedicated Data Analyst job title.',
    ADMINISTRATION: 'Digital Archive Staff (February 2023–December 2024), Procurement & General Affairs Staff (January 2025–June 2026), and General Affairs Officer (July–September 2026). These roles document substantial administration, records, database and procurement documentation responsibilities.',
    GENERAL_AFFAIRS: 'Procurement & General Affairs Staff (January 2025–June 2026) and General Affairs Officer (July–September 2026). Approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };

  // =====================================================
  // 5. BASIC UTILITIES
  // =====================================================

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function addText(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = String(text || '');
    if (className) element.className = className;
    parent.appendChild(element);
    return element;
  }

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // =====================================================
  // 6. OCR TEXT CLEANING AND SECTION PARSING
  // =====================================================

  const HEADING_PATTERNS = [
    { section: 'duties', regex: /^(?:job\s+)?responsibilities$|^key responsibilities$|^what you(?:'|’)ll do$|^what you will do$|^what you(?:'|’)ll work on$|^job description$|^tanggung jawab$|^uraian pekerjaan$|^deskripsi pekerjaan$|^your role$/i },
    { section: 'preferred', regex: /^preferred(?: qualifications?)?$|^preferred skills$|^nice to have$|^would be a plus$|^an advantage$|^nilai tambah$|^diutamakan$|^lebih disukai$/i },
    { section: 'must', regex: /^(?:job\s+)?requirements?$|^qualifications?$|^who we(?:'|’)re looking for$|^who we are looking for$|^what we(?:'|’)re looking for$|^what are we looking for$|^kualifikasi$|^persyaratan$|^syarat$|^minimum qualifications?$/i },
    { section: 'apply', regex: /^how to apply$|^apply now$|^interested$|^application process$|^selection process$|^cara melamar$|^proses seleksi$/i }
  ];

  function stripDecorations(line) {
    return String(line || '')
      .replace(/^\s*(?:[✅☑✔✓✦✧★☆📌📍🔹🔸🔻🔺👉➡️🟢🟡🔵📝📋🎯🚀•●▪◦‣]+\s*)+/u, '')
      .replace(/^\s*[-–—*]+\s*/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function detectHeadingLine(line) {
    const cleaned = stripDecorations(line)
      .replace(/[:：]+$/g, '')
      .trim();

    for (const item of HEADING_PATTERNS) {
      if (item.regex.test(cleaned)) return item.section;
    }

    return '';
  }

  function splitInlineHeadings(text) {
    const value = String(text || '').replace(/\r\n?/g, '\n');
    const headingNames = [
      'Preferred Qualifications', 'Key Responsibilities',
      "Who We're Looking For", 'Who We Are Looking For',
      "What We're Looking For", 'What Are We Looking For',
      'Job Responsibilities', 'Responsibilities',
      'Requirements', 'Requirement', 'Qualifications', 'Qualification',
      'Preferred', 'How to Apply', 'Apply Now', 'Interested'
    ];

    // Use ONE alternation, longest phrases first. This prevents a shorter
    // heading (e.g. "Responsibilities") from splitting a longer heading
    // (e.g. "Job Responsibilities") and leaving stray OCR fragments.
    const escaped = headingNames
      .sort((a, b) => b.length - a.length)
      .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    const alternatives = escaped.join('|');
    const marker = '[✅☑✔✓✦★☆📌📍🔹🔸📝📋🎯]*\\s*';
    const regex = new RegExp(
      '(^|\\s)(' + marker + '(?:' + alternatives + ')\\s*[:：]?)',
      'gim'
    );

    return value.replace(regex, '\n$2\n');
  }

  function isNoiseLine(line) {
    const value = stripDecorations(line);
    if (!value) return true;
    if (/^[>»|~_=]{1,4}$/.test(value)) return true;
    // These isolated fragments are common OCR artefacts in this poster.
    if (/^(?:th|4|»|>|\|)$/i.test(value)) return true;
    return false;
  }

  function startsBullet(line) {
    return /^\s*(?:[-–—•●▪◦‣*]|\d{1,2}[.)])\s*/.test(String(line || ''));
  }

  function removeBullet(line) {
    return String(line || '')
      .replace(/^\s*(?:[-–—•●▪◦‣*]|\d{1,2}[.)])\s*/, '')
      .trim();
  }

  function looksLikeContinuation(previous, current) {
    if (!previous || !current) return false;
    if (/[.!?;:]$/.test(previous)) return false;
    if (/^[a-z,;)]/.test(current)) return true;
    if (/^(?:and|or|with|for|to|of|in|on|by|from|within|including|ensuring|as well as)\b/i.test(current)) return true;
    // Wrapped OCR line: previous line ends with a connector.
    if (/(?:,|\band|\bor|\bwith|\bfor|\bto|\bof|\bin|\bthe)$/i.test(previous)) return true;
    return false;
  }

  function parseVacancySections(text) {
    const result = {
      must: [],
      preferred: [],
      duties: [],
      unclassified: [],
      headingsFound: { must: false, preferred: false, duties: false, apply: false },
      parserNotes: []
    };

    const prepared = splitInlineHeadings(text);
    const rawLines = prepared.split(/\n+/);
    let section = 'other';
    let currentItem = '';

    function pushCurrent() {
      if (!currentItem) return;
      const target = section === 'must' ? result.must
        : section === 'preferred' ? result.preferred
        : section === 'duties' ? result.duties
        : result.unclassified;
      target.push(currentItem.trim());
      currentItem = '';
    }

    for (let raw of rawLines) {
      const original = String(raw || '').trim();
      if (!original) continue;

      const heading = detectHeadingLine(original);
      if (heading) {
        pushCurrent();
        section = heading;
        result.headingsFound[heading] = true;
        continue;
      }

      if (section === 'apply') continue;
      if (isNoiseLine(original)) continue;

      let line = stripDecorations(original);
      const hasBullet = startsBullet(original);
      if (hasBullet) line = removeBullet(original);
      if (!line || isNoiseLine(line)) continue;

      // A heading and its first item may share a line in OCR output.
      const inlineHeader = line.match(/^(requirements?|qualifications?|preferred qualifications?|responsibilities|job responsibilities)\s*[:：]\s*(.*)$/i);
      if (inlineHeader) {
        pushCurrent();
        const name = inlineHeader[1].toLowerCase();
        section = name.startsWith('preferred') ? 'preferred'
          : name.includes('responsibilit') ? 'duties' : 'must';
        result.headingsFound[section] = true;
        line = (inlineHeader[2] || '').trim();
        if (!line) continue;
      }

      if (section === 'apply') continue;

      // Preferred language can appear as a bullet within Requirements.
      if (/\b(preferred|preferably|nice to have|would be a plus|an advantage|desirable|diutamakan|nilai tambah|lebih disukai)\b/i.test(line)) {
        pushCurrent();
        section = 'preferred';
      }

      if (hasBullet || !currentItem) {
        pushCurrent();
        currentItem = line;
      } else if (looksLikeContinuation(currentItem, line)) {
        currentItem += ' ' + line;
      } else {
        // New unbulleted line in a recognized section is a new item.
        pushCurrent();
        currentItem = line;
      }
    }

    pushCurrent();

    // Fallback: if heading was lost by OCR, identify clearly mandatory lines.
    if (!result.must.length) {
      const remaining = result.unclassified.slice();
      const inferred = remaining.filter(line =>
        /\b(?:minimum|min\.?|at least|required|must have|bachelor|degree|diploma|experience|years? of experience|proficient|proficiency|strong knowledge|excellent|ability to|able to|good communication|communication skills|wajib|minimal|persyaratan|kualifikasi)\b/i.test(line)
      );
      if (inferred.length) {
        result.must.push(...inferred);
        result.unclassified = remaining.filter(line => !inferred.includes(line));
        result.parserNotes.push('Mandatory criteria were inferred because the OCR heading was not detected. Verify the original vacancy.');
      }
    }

    for (const key of ['must', 'preferred', 'duties', 'unclassified']) {
      result[key] = [...new Set(result[key].map(x => x.trim()).filter(Boolean))];
    }

    // A heading with no detected items is still a low-confidence extraction.
    if (result.headingsFound.must && !result.must.length) {
      result.parserNotes.push('The Requirements heading was detected, but no requirement bullets were recovered.');
    }

    return result;
  }

  // =====================================================
  // 7. ROLE DETECTION
  // =====================================================

  function detectJobFamily(position, text) {
    const title = String(position || '');
    const content = normalize(text);

    if (/\bcrm\b|customer relationship management|customer service|customer success|after-sales|after sales|transport supervisor|hesc|haulage supervisor|fleet supervisor/i.test(title)) {
      return 'NOT_DIRECTLY_COVERED';
    }

    for (const [track, config] of Object.entries(TRACKS)) {
      if (config.titles.some(pattern => pattern.test(title))) return track;
    }

    const signals = {
      DATA_ANALYST: ['data analysis', 'data analytics', 'forecasting', 'moving average', 'looker studio', 'data validation'],
      ADMINISTRATION: ['document management', 'administration', 'filing', 'documentation', 'records management', 'document classification'],
      GENERAL_AFFAIRS: ['facility management', 'asset management', 'vendor management', 'preventive maintenance', 'budget control', 'office operations']
    };

    const ranked = Object.entries(signals)
      .map(([track, terms]) => ({ track, score: terms.filter(term => content.includes(term)).length }))
      .sort((a, b) => b.score - a.score);

    if (ranked[0].score >= 3 && ranked[0].score > ranked[1].score) return ranked[0].track;
    return 'UNCERTAIN';
  }

  // =====================================================
  // 8. REQUIREMENT ASSESSMENT AGAINST CANDIDATE EVIDENCE
  // =====================================================

  function containsTerm(text, term) {
    const value = normalize(text);
    const phrase = normalize(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Match whole words/phrases. This prevents "excellent" from
    // accidentally matching the skill keyword "excel".
    const pattern = new RegExp('(^|[^a-z0-9])' + phrase + '([^a-z0-9]|$)', 'i');
    return pattern.test(value);
  }

  function findEvidence(track, text) {
    const profile = EXPERIENCE[track] || [];
    return profile.filter(item =>
      item.terms.some(term => containsTerm(text, term))
    );
  }

  function assessEducation(requirement) {
    const value = normalize(requirement);
    const mentionsDegree = /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/.test(value);
    if (!mentionsDegree) return null;

    const asksSpecificField = /management|business administration|industrial engineering|engineering|computer science|information technology|accounting|finance|transportation management|logistics|supply chain/.test(value);
    const allowsRelated = /related field|relevant field|or related|or relevant|bidang terkait/.test(value);

    if (asksSpecificField || allowsRelated) {
      return {
        status: 'review',
        evidence: EDUCATION.degree + ', ' + EDUCATION.institution + ', GPA ' + EDUCATION.gpa + '. The vacancy specifies other fields or a related field; the employer must decide whether this degree qualifies.'
      };
    }

    return {
      status: 'supported',
      evidence: EDUCATION.degree + ', ' + EDUCATION.institution + ', GPA ' + EDUCATION.gpa + '. The degree level is documented.'
    };
  }

  function assessExperience(requirement, track) {
    const value = normalize(requirement);
    if (!/experience|pengalaman|years?|tahun/.test(value)) return null;

    const isManagerial = /managerial|supervisory|supervisor|manager position|leadership position/i.test(value);
    const range = value.match(/(?:minimum|min\.?|at least)?\s*(\d+)\s*[-–]\s*(\d+)\s*(?:years?|tahun)/i);
    const single = value.match(/(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/i);
    const minYears = range ? Number(range[1]) : single ? Number(single[1]) : null;

    if (isManagerial) {
      return {
        status: 'partial',
        evidence: 'The GA profile documents coordination of three Office Attendants and two drivers. The CV evidence does not establish the requested duration of formal managerial or supervisory tenure.'
      };
    }

    if (track === 'GENERAL_AFFAIRS') {
      if (minYears === null) {
        return { status: 'partial', evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS };
      }
      if (minYears <= 1) {
        return { status: 'supported', evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS };
      }
      if (minYears <= 2) {
        return { status: 'partial', evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS + ' Approximately 21 months is slightly below two full years.' };
      }
      return {
        status: 'gap',
        evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS + ' Approximately 21 months is below the stated minimum of ' + minYears + ' years. Earlier archive experience is transferable but is not counted as dedicated GA tenure.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return { status: 'partial', evidence: EXPERIENCE_SUMMARY.ADMINISTRATION + ' The total timeline includes related roles, not exclusively a dedicated Administration Officer title.' };
    }

    if (track === 'DATA_ANALYST') {
      return { status: 'partial', evidence: EXPERIENCE_SUMMARY.DATA_ANALYST };
    }

    return { status: 'review', evidence: 'Role-specific experience should be reviewed manually.' };
  }

  function assessRequirement(requirement, track) {
    const value = normalize(requirement);

    if (/fluent in english|fluent english|business-level english|professional working proficiency|fasih berbahasa inggris/.test(value)) {
      return { status: 'gap', evidence: 'The registered CVs describe English as Passive. Fluent or business-level English is not evidenced.' };
    }

    if (/english|bahasa inggris/.test(value)) {
      return { status: 'partial', evidence: 'The CVs describe English as Passive. Confirm the required proficiency level.' };
    }

    if (/crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)) {
      return { status: 'gap', evidence: 'Dedicated CRM platform administration, complaint handling or customer-service employment is not documented in the registered CVs.' };
    }

    if (/hesc|haulage|transport supervisor|fleet dispatch|route planning|transport operations/.test(value)) {
      return { status: 'partial', evidence: 'The GA CV documents coordination of two drivers and vehicle asset management, but not HESC/haulage operations, dispatch or route planning.' };
    }

    if (/bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b|education|pendidikan/.test(value)) {
      const education = assessEducation(requirement);
      if (education) return education;
    }

    if (/experience|pengalaman|years?|tahun/.test(value)) {
      const experience = assessExperience(requirement, track);
      if (experience) return experience;
    }

    if (/work independently|independently|manage multiple priorities/.test(value)) {
      return { status: 'review', evidence: 'The CV documents operational responsibilities, but independent working and management of multiple priorities are not separately quantified.' };
    }

    const matches = findEvidence(track, requirement);
    if (!matches.length) {
      return { status: 'gap', evidence: 'No direct evidence for this criterion was found in the registered candidate profile. This does not prove the skill is absent; verify the CV and add evidence only if accurate.' };
    }

    if (matches.some(item => item.status === 'direct')) {
      return { status: 'supported', evidence: matches.filter(item => item.status === 'direct').map(item => item.evidence).join(' ') };
    }

    if (matches.some(item => item.status === 'partial')) {
      return { status: 'partial', evidence: matches.map(item => item.evidence).join(' ') };
    }

    return { status: 'gap', evidence: 'No sufficiently direct evidence was found in the registered candidate profile.' };
  }

  function compareDuty(duty, track) {
    const value = normalize(duty);

    if (/oversee|manage all general affairs|lead.*general affairs|department-wide|all general affairs operations/.test(value) && track === 'GENERAL_AFFAIRS') {
      return {
        status: 'transfer', label: 'Transferable evidence',
        evidence: 'The CV documents Procurement & General Affairs Staff and General Affairs Officer responsibilities. Department-wide managerial ownership is not established.'
      };
    }

    if (/vendor selection|vendor performance evaluation|supplier evaluation|negotiate.*vendor|vendor negotiation/.test(value)) {
      return {
        status: 'transfer', label: 'Partial evidence',
        evidence: 'Vendor and supplier coordination is documented. Formal vendor selection, negotiation outcomes and performance evaluation are not fully evidenced.'
      };
    }

    if (/permits?|licenses?|licensing|operational compliance|regulatory compliance/.test(value)) {
      return {
        status: 'none', label: 'Not evidenced',
        evidence: 'Company permit, licensing and regulatory-compliance management is not clearly documented in the registered CV profile.'
      };
    }

    if (/lead|supervise|develop.*team|team leadership/.test(value) && track === 'GENERAL_AFFAIRS') {
      return {
        status: 'transfer', label: 'Transferable evidence',
        evidence: 'The CV documents coordination of three Office Attendants and two drivers. Formal multi-year managerial tenure is not established.'
      };
    }

    const matches = findEvidence(track, duty);
    if (matches.some(item => item.status === 'direct')) {
      return {
        status: 'direct', label: 'Direct evidence',
        evidence: matches.filter(item => item.status === 'direct').map(item => item.evidence).join(' ')
      };
    }
    if (matches.some(item => item.status === 'partial')) {
      return {
        status: 'transfer', label: 'Transferable evidence',
        evidence: matches.map(item => item.evidence).join(' ')
      };
    }
    return {
      status: 'none', label: 'Not evidenced',
      evidence: 'No matching responsibility is clearly documented in the registered candidate profile.'
    };
  }

  // =====================================================
  // 9. SCORE USING THE REQUIREMENTS, NOT VACANCY KEYWORDS
  // =====================================================

  function uniqueEvidenceForVacancy(track, requirements) {
    const found = new Map();
    const allCriteria = [
      ...requirements.must,
      ...requirements.preferred,
      ...requirements.duties
    ];

    allCriteria.forEach(item => {
      findEvidence(track, item).forEach(evidence => {
        if (!found.has(evidence.key)) found.set(evidence.key, evidence);
      });
    });

    return [...found.values()];
  }

  function scoreTrack(track, position, requirements) {
    const titleMatch = TRACKS[track].titles.some(pattern => pattern.test(position));

    const mandatory = requirements.must.map(item => ({
      text: item,
      result: assessRequirement(item, track)
    }));

    const preferred = requirements.preferred.map(item => ({
      text: item,
      result: assessRequirement(item, track)
    }));

    const duties = requirements.duties.map(item => ({
      text: item,
      result: compareDuty(item, track)
    }));

    const evidence = uniqueEvidenceForVacancy(track, requirements);

    return {
      track,
      titleMatch,
      evidence,
      directCount: evidence.filter(x => x.status === 'direct').length,
      partialCount: evidence.filter(x => x.status === 'partial').length,
      mustCount: mandatory.length,
      missing: mandatory.filter(x => x.result.status === 'gap').length,
      partialRequirements: mandatory.filter(x => x.result.status === 'partial').length,
      manualReview: mandatory.filter(x => x.result.status === 'review').length,
      supported: mandatory.filter(x => x.result.status === 'supported').length,
      mandatory,
      preferred,
      duties
    };
  }

  // =====================================================
  // 10. RECOMMENDATION LEVEL: FAIL SAFE
  // =====================================================

  function recommendationLevel(result, role) {
    if (role === 'NOT_DIRECTLY_COVERED') return 'closest-transferable-only';
    if (role === 'UNCERTAIN') return 'uncertain';
    if (result.mustCount === 0) return 'insufficient-vacancy-data';

    if (result.missing > 0 || result.partialRequirements > 0 || result.manualReview > 0) {
      return 'potential-with-gaps';
    }

    if (result.titleMatch && result.directCount >= 2 && result.supported > 0) {
      return 'strong-alignment';
    }

    if (result.titleMatch || result.directCount >= 2) return 'potential-alignment';
    return 'limited-alignment';
  }

  // =====================================================
  // 11. SAFE UI RENDERING
  // =====================================================

  function statusLabel(status) {
    return {
      supported: 'Evidence found',
      partial: 'Partial / transferable',
      gap: 'Not evidenced in CV',
      review: 'Manual review',
      direct: 'Direct evidence',
      transfer: 'Transferable evidence',
      none: 'Not evidenced'
    }[status] || 'Manual review';
  }

  function renderRequirementList(containerId, countId, items, track) {
    const container = $(containerId);
    const count = $(countId);
    if (!container || !count) throw new Error('Missing requirement UI: ' + containerId);

    container.replaceChildren();
    count.textContent = items.length + (items.length === 1 ? ' item' : ' items');

    if (!items.length) {
      addText(container, 'p', 'No separate requirement detected. Review the original vacancy text.', 'analysis-help');
      return;
    }

    items.forEach(item => {
      const result = assessRequirement(item, track);
      const card = document.createElement('div');
      card.className = 'criteria-item';
      const heading = document.createElement('div');
      heading.className = 'criteria-item-top';
      addText(heading, 'div', item, 'criteria-item-title');
      addText(heading, 'span', statusLabel(result.status), 'criteria-status ' + result.status);
      card.appendChild(heading);
      addText(card, 'div', result.evidence, 'criteria-evidence');
      container.appendChild(card);
    });
  }

  function renderDutyList(items, track) {
    const container = $('experience-evidence');
    if (!container) throw new Error('Missing experience-evidence element.');
    container.replaceChildren();

    if (!items.length) {
      addText(container, 'p', 'No separate responsibilities section was detected. Review the original vacancy text.', 'analysis-help');
      return;
    }

    const group = document.createElement('div');
    group.className = 'evidence-group';
    addText(group, 'h3', 'Comparison against documented CV experience');

    items.slice(0, 15).forEach(duty => {
      const result = compareDuty(duty, track);
      const row = document.createElement('div');
      row.className = 'evidence-row';
      addText(row, 'div', duty, 'evidence-duty');
      addText(row, 'div', result.evidence, 'evidence-detail');
      addText(row, 'div', result.label, 'evidence-status ' + result.status);
      group.appendChild(row);
    });

    container.appendChild(group);
  }

  function getCVVariants(track, region) {
    return (TRACKS[track]?.cvIds || []).map(id => {
      const cv = CVS[id];
      return {
        id,
        ...cv,
        regionMatch: ['JAKARTA', 'KARAWANG'].includes(region) ? cv.region === region : null
      };
    });
  }

  function renderRecommendations(results, region, role) {
    const container = $('cv-recommendations');
    if (!container) throw new Error('Missing cv-recommendations element.');
    container.replaceChildren();

    if (!results.length) {
      addText(container, 'p', 'No CV profile has sufficient documented evidence for a recommendation.', 'analysis-help');
      return;
    }

    results.forEach((result, index) => {
      const level = recommendationLevel(result, role);
      const card = document.createElement('div');
      card.className = 'recommendation-card ' +
        (index === 0 && level === 'strong-alignment' ? 'primary-recommendation ' : '') +
        (['potential-with-gaps', 'closest-transferable-only', 'insufficient-vacancy-data'].includes(level) ? 'no-strong-match' : '');

      const header = document.createElement('div');
      header.className = 'recommendation-card-header';
      addText(header, 'div', TRACKS[result.track].label, 'recommendation-card-title');

      const badges = {
        'strong-alignment': ['Best-aligned profile', 'best'],
        'potential-alignment': ['Potential alignment', 'caution'],
        'potential-with-gaps': ['Potential fit — gaps flagged', 'caution'],
        'closest-transferable-only': ['Closest transferable profile', 'caution'],
        'insufficient-vacancy-data': ['Insufficient vacancy data', 'caution'],
        'uncertain': ['Limited / uncertain', 'caution'],
        'limited-alignment': ['Limited alignment', 'caution']
      };

      const badge = badges[level] || badges.uncertain;
      addText(header, 'span', badge[0], 'recommendation-tag ' + badge[1]);
      card.appendChild(header);

      const summary =
        'Evidence matching vacancy criteria: ' + result.directCount + ' direct and ' + result.partialCount + ' transferable. ' +
        'Mandatory items: ' + result.mustCount + '; gaps: ' + result.missing +
        '; partial: ' + result.partialRequirements + '; manual review: ' + result.manualReview + '.';

      addText(card, 'p', summary);

      if (result.mustCount === 0) {
        addText(card, 'p', 'A recommendation cannot be rated strongly until mandatory requirements are extracted and reviewed.', 'analysis-help');
      }

      const list = document.createElement('ul');
      result.evidence.slice(0, 6).forEach(item => addText(list, 'li', item.label + ': ' + item.evidence));
      if (result.missing) addText(list, 'li', result.missing + ' mandatory requirement(s) are not evidenced in the candidate profile.');
      if (result.partialRequirements) addText(list, 'li', result.partialRequirements + ' mandatory requirement(s) have partial/transferable evidence.');
      if (result.manualReview) addText(list, 'li', result.manualReview + ' mandatory requirement(s) need human review.');
      card.appendChild(list);

      const variants = document.createElement('div');
      variants.className = 'recommendation-variants';

      getCVVariants(result.track, region).forEach(cv => {
        let label = cv.label;
        if (cv.regionMatch === true) label += ' · region match';
        else if (cv.regionMatch === false) label += ' · region differs';
        else label += ' · verify region';
        addText(variants, 'span', label, 'recommendation-variant');
      });

      card.appendChild(variants);
      container.appendChild(card);
    });
  }

  function renderOverallResult(role, results) {
    const best = results[0];

    if (role === 'NOT_DIRECTLY_COVERED') {
      $('match-category').textContent = 'No direct CV track match';
      $('match-score').textContent = 'Manual review required';
      $('match-file').textContent = 'Only transferable experience is shown. No CV is automatically selected.';
      $('match-method').textContent = 'The role is outside the three registered CV tracks. Review transferable evidence and qualification gaps.';
      return;
    }

    if (role === 'UNCERTAIN') {
      $('match-category').textContent = 'No strong match identified';
      $('match-score').textContent = 'Insufficient evidence';
      $('match-file').textContent = 'No automatic CV recommendation. Review the position and requirements manually.';
      $('match-method').textContent = 'The job family could not be classified confidently.';
      return;
    }

    $('match-category').textContent = TRACKS[role].label;

    if (!best || best.mustCount === 0) {
      $('match-score').textContent = 'Insufficient vacancy data';
      $('match-file').textContent = 'CV track is relevant by job title, but mandatory criteria were not extracted. Verify OCR before deciding.';
      $('match-method').textContent = 'No strong-fit label is permitted when mandatory requirements are missing from the analysis.';
      return;
    }

    const level = recommendationLevel(best, role);

    if (level === 'strong-alignment') {
      $('match-score').textContent = 'Strong evidence alignment';
      $('match-file').textContent = 'The extracted mandatory requirements are supported by the candidate profile. Choose the regional CV manually.';
    } else if (level === 'potential-with-gaps') {
      $('match-score').textContent = 'Potential fit — qualification gaps identified';
      $('match-file').textContent = 'Relevant experience is documented, but mandatory criteria require review.';
    } else {
      $('match-score').textContent = 'Manual review required';
      $('match-file').textContent = 'Some experience aligns, but evidence is insufficient for a strong recommendation.';
    }

    $('match-method').textContent = 'Rule-based comparison of vacancy criteria against registered candidate evidence. This is not an ATS score or hiring prediction.';
  }

  function renderReasons(results) {
    const container = $('match-reasons');
    container.replaceChildren();

    if (!results.length) {
      addText(container, 'li', 'No documented experience sufficiently matches the vacancy.');
      return;
    }

    const best = results[0];
    best.evidence.slice(0, 6).forEach(item => addText(container, 'li', item.label + ': ' + item.evidence));
    if (best.missing) addText(container, 'li', best.missing + ' mandatory requirement(s) are not evidenced.');
    if (best.partialRequirements) addText(container, 'li', best.partialRequirements + ' mandatory requirement(s) have partial evidence.');
    if (best.manualReview) addText(container, 'li', best.manualReview + ' mandatory requirement(s) require manual review.');
  }

  function renderWarnings(role, region, requirements, parser) {
    const container = $('analysis-warnings');
    const warnings = [...(window.PMD_EXTRACTION_WARNINGS || [])];

    if (!requirements.must.length) warnings.push('No must-have requirements detected. Verify the Requirements section in the original vacancy and correct OCR text.');
    if (!requirements.preferred.length) warnings.push('No separate preferred section detected. This may be correct if the vacancy has no preferred qualifications.');
    if (!requirements.duties.length) warnings.push('No responsibility items were recovered. Verify the Job Responsibilities section in the OCR text.');
    if (parser.parserNotes.length) warnings.push(...parser.parserNotes);
    if (role === 'NOT_DIRECTLY_COVERED') warnings.push('The position is outside the three registered CV tracks. Do not force a CV match.');
    if (role === 'UNCERTAIN') warnings.push('Job family is uncertain. Review the job title and responsibilities manually.');
    if (!region || region === 'OTHER') warnings.push('Vacancy location is not Jakarta or Karawang, or was not identified. Verify the CV region manually.');

    container.replaceChildren();
    [...new Set(warnings)].forEach(message => addText(container, 'li', message));
    container.classList.toggle('hidden', warnings.length === 0);
  }

  // =====================================================
  // 12. MAIN MATCHING RUN
  // =====================================================

  function runMatching(source) {
    const text = $('ocr-text')?.value?.trim() || '';
    const position = $('analysis-position')?.value?.trim() || '';
    const region = $('analysis-region')?.value || '';

    if (text.length < 20) throw new Error('Vacancy text is too short.');

    const requirements = parseVacancySections(text);
    const role = detectJobFamily(position, text);
    const comparisonTrack = ['NOT_DIRECTLY_COVERED', 'UNCERTAIN'].includes(role) ? 'GENERAL_AFFAIRS' : role;

    let results = Object.keys(TRACKS).map(track =>
      scoreTrack(track, position, requirements)
    );

    if (['NOT_DIRECTLY_COVERED', 'UNCERTAIN'].includes(role)) {
      results = results
        .sort((a, b) => b.directCount - a.directCount || b.partialCount - a.partialCount)
        .filter(item => item.directCount + item.partialCount > 0)
        .slice(0, 2);
    } else {
      const primary = results.find(item => item.track === role);
      const alternatives = results
        .filter(item => item.track !== role && item.directCount >= 3)
        .sort((a, b) => b.directCount - a.directCount)
        .slice(0, 1);

      results = [...(primary ? [primary] : []), ...alternatives];
    }

    renderRequirementList('must-have-results', 'must-have-count', requirements.must, comparisonTrack);
    renderRequirementList('preferred-results', 'preferred-count', requirements.preferred, comparisonTrack);
    renderDutyList(requirements.duties, comparisonTrack);

    $('detected-track').textContent = role === 'NOT_DIRECTLY_COVERED'
      ? 'Outside registered CV tracks'
      : role === 'UNCERTAIN'
        ? 'Uncertain — manual review'
        : TRACKS[role].label;

    renderRecommendations(results, region, role);
    renderOverallResult(role, results);
    renderReasons(results);
    renderWarnings(role, region, requirements, requirements);

    // Never auto-select a CV. A previous choice is cleared for a new vacancy analysis.
    $('cv-override').value = '';
    $('match-file').dataset.selected = '';
    $('analysis-panel').classList.remove('hidden');

    window.PMD_LAST_MATCH_RESULT = {
      version: VERSION,
      source: source || 'manual',
      position,
      role,
      region,
      must: requirements.must,
      preferred: requirements.preferred,
      duties: requirements.duties,
      unclassified: requirements.unclassified,
      headingsFound: requirements.headingsFound,
      parserNotes: requirements.parserNotes,
      recommendations: results,
      timestamp: new Date().toISOString()
    };

    console.log('PMD CV MATCHING COMPLETED', window.PMD_LAST_MATCH_RESULT);
    showToast('CV matching completed. Review the criteria and select your CV manually.');
  }

  // =====================================================
  // 13. MANUAL FINAL CV SELECTION
  // =====================================================

  function handleManualSelection() {
    const id = $('cv-override').value;
    const cv = CVS[id];

    if (!cv) {
      $('match-file').textContent = 'No final CV selected yet.';
      return;
    }

    $('match-file').textContent = 'Your manual choice: ' + cv.label + ' · ' + cv.filename;

    const region = $('analysis-region').value;

    if (region && region !== 'OTHER' && cv.region !== region) {
      showToast('Warning: selected CV region differs from vacancy location.');
    }
  }

  // =====================================================
  // 14. EVENTS AND INITIALIZATION
  // =====================================================

  function onVacancyExtracted() {
    try {
      runMatching('vacancy-extracted event');
    } catch (error) {
      console.error('PMD MATCHING ERROR:', error);
      showToast('CV matching failed: ' + error.message);
    }
  }

  function initialize() {
    const requiredIds = [
      'ocr-text', 'analysis-position', 'analysis-region', 'analysis-panel',
      'must-have-results', 'must-have-count', 'preferred-results', 'preferred-count',
      'experience-evidence', 'cv-recommendations', 'detected-track',
      'match-category', 'match-score', 'match-file', 'match-method',
      'match-reasons', 'analysis-warnings', 'cv-override'
    ];

    const missing = requiredIds.filter(id => !$(id));

    if (missing.length) {
      console.error('PMD MATCHER INITIALIZATION FAILED. Missing elements:', missing);
      return;
    }

    document.addEventListener('pmd:vacancy-extracted', onVacancyExtracted);
    $('cv-override').addEventListener('change', handleManualSelection);

    console.log('PMD CV Matcher v' + VERSION + ' initialized.');
    console.log('Five CV profiles registered.');
    console.log('Parser: OCR heading normalization + wrapped-line reconstruction.');
    console.log('Matching: vacancy criteria compared against candidate evidence profile.');
    console.log('Final CV selection: MANUAL.');
  }

  // =====================================================
  // 15. DIAGNOSTICS
  // =====================================================

  window.PMD_CV_MATCHER = {
    version: VERSION,
    cvs: CVS,
    tracks: TRACKS,
    experience: EXPERIENCE,

    status: function () {
      return {
        version: VERSION,
        initialized: Boolean($('cv-recommendations')),
        position: $('analysis-position')?.value || '',
        textLength: $('ocr-text')?.value?.length || 0,
        selectedCV: $('cv-override')?.value || '',
        lastResult: window.PMD_LAST_MATCH_RESULT || null
      };
    },

    run: function () {
      runMatching('manual diagnostic');
    },

    parse: function (text) {
      return parseVacancySections(text || $('ocr-text')?.value || '');
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

})();
