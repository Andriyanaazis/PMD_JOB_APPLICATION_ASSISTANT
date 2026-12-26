
/**
 * PMD JOB APPLICATION ASSISTANT
 * CV MATCHER VERSION 1.4.4
 *
 * FULL MATCHING ENGINE
 *
 * - Administration classification
 * - General Affairs classification
 * - Data Analyst classification
 * - Mandatory vs preferred requirements
 * - Actual experience evidence
 * - Job responsibilities comparison
 * - Education assessment
 * - Experience duration assessment
 * - Regional CV recommendations
 * - Manual CV selection only
 *
 * No AI API.
 * No automatic CV selection.
 * No email sending.
 */

(function () {
  'use strict';

  const VERSION = '1.4.4';

  // =====================================================
  // 1. DOM HELPER
  // =====================================================

  const get = id => document.getElementById(id);

  window.PMD_MATCHER_VERSION = VERSION;

  // =====================================================
  // 2. CV DATABASE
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
  // 3. TRACK DEFINITIONS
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

      signals: [
        'data analysis',
        'data analytics',
        'data cleaning',
        'data validation',
        'forecasting',
        'moving average',
        'looker studio',
        'data visualization',
        'data reporting',
        'pivot table',
        'xlookup',
        'vlookup'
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

      signals: [
        'administrative support',
        'administration',
        'documentation',
        'document management',
        'digital archive',
        'filing',
        'records management',
        'document classification',
        'database administration',
        'procurement documentation',
        'inventory records',
        'data verification',
        'sop',
        'workflow',
        'wms',
        'goods receipt',
        'quality control',
        'stock movement'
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

      signals: [
        'facility management',
        'asset management',
        'space planning',
        'space utilization',
        'preventive maintenance',
        'corrective maintenance',
        'budget control',
        'vendor management',
        'inventory',
        'warehouse',
        'procurement',
        'event logistics',
        'event management',
        'meeting room reservation',
        'workplace safety',
        'k3',
        'apar',
        'office attendants',
        'driver coordination'
      ],

      cvIds: ['CV04', 'CV05']
    }
  };

  // =====================================================
  // 4. EXPERIENCE EVIDENCE
  // =====================================================

  const EXPERIENCE = {

    DATA_ANALYST: [
      {
        key: 'data',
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
        evidence:
          'Analyzed historical office-supply usage data, cleaned and consolidated records, and prepared operational reports.'
      },
      {
        key: 'validation',
        label: 'Data validation and verification',
        terms: [
          'data validation',
          'data verification',
          'vlookup',
          'xlookup',
          'data matching'
        ],
        status: 'direct',
        evidence:
          'Used VLOOKUP and structured data matching to verify records before migration. Lists VLOOKUP, XLOOKUP and Data Validation.'
      },
      {
        key: 'forecast',
        label: 'Forecasting',
        terms: [
          'forecasting',
          'forecast',
          'moving average',
          'time series'
        ],
        status: 'direct',
        evidence:
          'Applied a 12-month moving average to forecast office-supply requirements for 2026.'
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
        evidence:
          'Developed Looker Studio dashboards for procurement monitoring and repository progress reporting.'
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
        evidence:
          'Maintained procurement/vendor databases and operational data repositories.'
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
        evidence:
          'Lists Excel, Google Sheets, Pivot Tables, VLOOKUP, XLOOKUP and Conditional Formatting.'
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
        evidence:
          'Developed an event-logistics dashboard using Google Apps Script.'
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
        evidence:
          'Managed more than 1,500 physical and digital documents. Developed a Document Management System and a document classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.'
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
        evidence:
          'Maintained document repositories, procurement databases and vendor records.'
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
        evidence:
          'Maintained procurement/vendor databases and goods-receiving records.'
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
        evidence:
          'Managed receiving records, quality control, storage and stock movements using a Warehouse Management System.'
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
        evidence:
          'Contributed to SOPs and workflows and established document writing and formatting standards.'
      },
      {
        key: 'validation',
        label: 'Data verification',
        terms: [
          'data validation',
          'data verification',
          'vlookup',
          'data matching'
        ],
        status: 'direct',
        evidence:
          'Used VLOOKUP and structured data matching to verify records before system migration.'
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
        evidence:
          'Prepared Looker Studio dashboards for procurement progress and repository monitoring.'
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
        evidence:
          'Lists Microsoft Office, Excel, Word, PowerPoint and Google Workspace.'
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
        evidence:
          'Managed lockers, prayer room, warehouse and workspaces; coordinated facility operations and maintenance.'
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
        evidence:
          'Built six operational databases including office and vehicle asset databases; managed asset records.'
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
        evidence:
          'Performed monthly GA budget control, prioritized expenditures and coordinated budget reallocation.'
      },
      {
        key: 'vendor',
        label: 'Vendor management',
        terms: [
          'vendor management',
          'vendor coordination',
          'supplier management',
          'supplier coordination',
          'vendor performance',
          'vendor selection',
          'contractor management',
          'contractor coordination'
        ],
        status: 'direct',
        evidence:
          'Managed vendors and coordinated suppliers and technicians for office requirements and building maintenance. Formal vendor selection and evaluation scope should be reviewed separately.'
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
        evidence:
          'Handled procurement planning, receiving, QC, inventory and vendor records.'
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
        evidence:
          'Coordinated preventive and corrective maintenance for AC units, fans, refrigerators, vehicles and office facilities.'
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
        evidence:
          'Managed procurement planning, goods receipt, QC, storage and stock movements using WMS.'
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
        evidence:
          'Planned corporate events, mover activities, document handovers and external meetings.'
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
        evidence:
          'Developed a digital reservation system for five meeting rooms and managed shared facilities.'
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
        evidence:
          'Contributed to SOPs/workflows and developed document writing and formatting standards.'
      },
      {
        key: 'team',
        label: 'Team coordination and supervision',
        terms: [
          'team coordination',
          'office attendants',
          'driver coordination',
          'supervision',
          'team management',
          'team leadership'
        ],
        status: 'partial',
        evidence:
          'Coordinated daily work and monitored three Office Attendants and two drivers. The CV does not establish 2–3 years of formal managerial tenure.'
      },
      {
        key: 'communication',
        label: 'Communication and negotiation',
        terms: [
          'communication',
          'negotiation',
          'interpersonal skills',
          'stakeholder coordination'
        ],
        status: 'partial',
        evidence:
          'Communication and negotiation are listed as skills, with coordination involving teams, vendors and stakeholders. Specific negotiation outcomes are not quantified.'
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
        evidence:
          'Prepared office safety procedures based on references studied and coordinated APAR placement. No formal safety certification is claimed.'
      },
      {
        key: 'transport',
        label: 'Transport coordination',
        terms: [
          'transport supervisor',
          'hesc',
          'haulage',
          'fleet dispatch',
          'route planning',
          'transport operations'
        ],
        status: 'partial',
        evidence:
          'Coordinated two drivers and managed vehicle assets, but HESC/haulage operations, dispatch and route planning are not documented.'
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
        evidence:
          'Microsoft Office and Excel are listed in the registered CV skills.'
      }
    ]
  };

  // =====================================================
  // 5. EDUCATION AND EXPERIENCE
  // =====================================================

  const EDUCATION = {
    degree: 'Bachelor of Law (Sharia Economic Law)',
    institution: 'IAIN Syekh Nurjati Cirebon',
    period: '2016–2021',
    gpa: '3.28/4.00'
  };

  const EXPERIENCE_SUMMARY = {
    DATA_ANALYST:
      'The CV documents data cleaning, validation, procurement forecasting using a 12-month moving average and Looker Studio reporting. It does not establish a dedicated Data Analyst job title.',

    ADMINISTRATION:
      'Digital Archive Staff (February 2023–December 2024), Procurement & General Affairs Staff (January 2025–June 2026), and General Affairs Officer (July–September 2026). These roles document substantial administration, records, database and procurement documentation responsibilities.',

    GENERAL_AFFAIRS:
      'Procurement & General Affairs Staff (January 2025–June 2026) and General Affairs Officer (July–September 2026). Approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };

  // =====================================================
  // 6. UTILITIES
  // =====================================================

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function addText(parent, tag, text, className) {
    const node = document.createElement(tag);

    node.textContent = String(text || '');

    if (className) {
      node.className = className;
    }

    parent.appendChild(node);

    return node;
  }

  function showToast(message) {
    const toast = get('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // =====================================================
  // 7. REQUIREMENT PARSER
  // =====================================================

  function prepareLines(text) {
    let value = String(text || '')
      .replace(/\r\n?/g, '\n');

    const headings = [
      'Job Responsibilities',
      'Responsibilities',
      'Key Responsibilities',
      'Requirements',
      'Qualifications',
      'Preferred Qualifications',
      'Who We Are Looking For',
      "Who We're Looking For",
      'What We Are Looking For',
      "What We're Looking For",
      'How to Apply',
      'Interested'
    ];

    headings.forEach(heading => {
      const escaped = heading.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      value = value.replace(
        new RegExp('(' + escaped + ')\\s*:', 'gi'),
        '\n$1:\n'
      );
    });

    value = value
      .replace(/[•●▪◦‣]/g, '\n- ')
      .replace(/\s+-\s+(?=[A-Za-z0-9])/g, '\n- ');

    return value
      .split(/\n+/)
      .map(line =>
        line.replace(/^\s*[-–—•●▪◦‣]+\s*/, '').trim()
      )
      .filter(Boolean);
  }

  function identifyHeading(line) {
    const value = line
      .replace(/[:：]+$/g, '')
      .trim()
      .toLowerCase();

    if (
      /^(job responsibilities|responsibilities|key responsibilities|what you'll do|what you will do|what you'll work on|tanggung jawab|uraian pekerjaan|deskripsi pekerjaan|your role)$/.test(value)
    ) {
      return 'duties';
    }

    if (
      /^(preferred qualifications?|preferred|nice to have|would be a plus|an advantage|nilai tambah|diutamakan|lebih disukai)$/.test(value)
    ) {
      return 'preferred';
    }

    if (
      /^(requirements?|qualifications?|who we're looking for|who we are looking for|what we're looking for|what are we looking for|kualifikasi|persyaratan|syarat|minimum qualifications?)$/.test(value)
    ) {
      return 'must';
    }

    if (
      /^(how to apply|apply now|interested|application process|selection process|cara melamar|proses seleksi)$/.test(value)
    ) {
      return 'apply';
    }

    return '';
  }

  function isPreferred(line) {
    return /\b(preferred|preferably|nice to have|would be a plus|an advantage|a plus|desirable|diutamakan|nilai tambah|lebih disukai|fresh graduates?\s+(?:are\s+)?welcome|fresh graduate welcome|lulusan baru dipersilakan)\b/i.test(line);
  }

  function splitRequirements(text) {
    const result = {
      must: [],
      preferred: [],
      duties: [],
      unclassified: []
    };

    let section = 'other';

    const lines = prepareLines(text);

    for (let line of lines) {
      const heading = identifyHeading(line);

      if (heading) {
        section = heading;
        continue;
      }

      if (section === 'apply') continue;

      const inline = line.match(
        /^(requirements?|qualifications?|preferred qualifications?|job responsibilities|responsibilities)\s*:\s*(.+)$/i
      );

      if (inline) {
        const title = inline[1].toLowerCase();
        line = inline[2].trim();

        section = title.startsWith('preferred')
          ? 'preferred'
          : title.includes('responsibilities') || title.includes('job')
            ? 'duties'
            : 'must';
      }

      if (!line) continue;

      if (isPreferred(line)) {
        result.preferred.push(line);
      } else if (section === 'preferred') {
        result.preferred.push(line);
      } else if (section === 'duties') {
        result.duties.push(line);
      } else if (section === 'must') {
        result.must.push(line);
      } else {
        result.unclassified.push(line);
      }
    }

    result.unclassified.forEach(line => {
      if (
        /\b(required|must have|minimum|min\.?|at least|wajib|harus|minimal)\b/i.test(line)
      ) {
        result.must.push(line);
      }
    });

    result.must = [...new Set(result.must)];
    result.preferred = [...new Set(result.preferred)];
    result.duties = [...new Set(result.duties)];

    return result;
  }

  // =====================================================
  // 8. JOB FAMILY DETECTION
  // =====================================================

  function detectJobFamily(position, text) {
    const title = String(position || '');
    const content = normalize(text);

    if (
      /\bcrm\b|customer relationship management|customer service|customer success|after-sales|after sales|transport supervisor|hesc|haulage supervisor|fleet supervisor/i.test(title)
    ) {
      return 'NOT_DIRECTLY_COVERED';
    }

    for (const [track, config] of Object.entries(TRACKS)) {
      if (config.titles.some(pattern => pattern.test(title))) {
        return track;
      }
    }

    const signals = {
      DATA_ANALYST: [
        'data analysis',
        'data analytics',
        'forecasting',
        'moving average',
        'looker studio',
        'data validation'
      ],

      ADMINISTRATION: [
        'document management',
        'administration',
        'filing',
        'documentation',
        'records management',
        'document classification'
      ],

      GENERAL_AFFAIRS: [
        'facility management',
        'asset management',
        'vendor management',
        'preventive maintenance',
        'budget control',
        'office operations'
      ]
    };

    const ranking = Object.entries(signals)
      .map(([track, terms]) => ({
        track,
        score: terms.filter(term =>
          content.includes(normalize(term))
        ).length
      }))
      .sort((a, b) => b.score - a.score);

    if (
      ranking[0].score >= 3 &&
      ranking[0].score > ranking[1].score
    ) {
      return ranking[0].track;
    }

    return 'UNCERTAIN';
  }

  // =====================================================
  // 9. MATCH EVIDENCE
  // =====================================================

  function findEvidence(track, requirement) {
    const value = normalize(requirement);
    const profile = EXPERIENCE[track] || [];

    return profile.filter(item =>
      item.terms.some(term =>
        value.includes(normalize(term))
      )
    );
  }

  // =====================================================
  // 10. EDUCATION ASSESSMENT
  // =====================================================

  function assessEducation(requirement) {
    const value = normalize(requirement);

    const related =
      /related field|relevant field|or related|or relevant|bidang terkait/.test(value);

    const specific =
      /management|business administration|industrial engineering|engineering|computer science|information technology|accounting|finance|transportation management|logistics|supply chain/.test(value);

    if (related && specific) {
      return {
        status: 'review',
        evidence:
          EDUCATION.degree + ', ' +
          EDUCATION.institution + ', GPA ' +
          EDUCATION.gpa +
          '. The employer must confirm whether this degree qualifies as a related field.'
      };
    }

    if (specific) {
      return {
        status: 'gap',
        evidence:
          EDUCATION.degree +
          '. The documented degree is not the specifically named field.'
      };
    }

    if (
      /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/.test(value)
    ) {
      return {
        status: 'supported',
        evidence:
          EDUCATION.degree + ', ' +
          EDUCATION.institution + ', GPA ' +
          EDUCATION.gpa + '.'
      };
    }

    return null;
  }

  // =====================================================
  // 11. EXPERIENCE ASSESSMENT
  // =====================================================

  function assessExperience(requirement, track) {
    const value = normalize(requirement);

    const managerial =
      /managerial|supervisory|manager|supervisor|leadership experience/.test(value);

    const range = value.match(
      /(?:minimum|min\.?|at least)?\s*(\d+)\s*[-–]\s*(\d+)\s*(?:years?|tahun)/
    );

    const single = value.match(
      /(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/
    );

    const minimum = range
      ? Number(range[1])
      : single
        ? Number(single[1])
        : null;

    if (
      minimum === null &&
      !/experience|pengalaman|years? of|tahun pengalaman/.test(value)
    ) {
      return null;
    }

    if (managerial) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. The duration of formal managerial or supervisory tenure is not established.'
      };
    }

    if (track === 'GENERAL_AFFAIRS') {
      if (minimum === null) {
        return {
          status: 'partial',
          evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS
        };
      }

      if (minimum <= 1) {
        return {
          status: 'supported',
          evidence: EXPERIENCE_SUMMARY.GENERAL_AFFAIRS
        };
      }

      if (minimum <= 2) {
        return {
          status: 'partial',
          evidence:
            EXPERIENCE_SUMMARY.GENERAL_AFFAIRS +
            ' The explicitly titled GA / Procurement & GA experience is approximately 21 months.'
        };
      }

      return {
        status: 'gap',
        evidence:
          EXPERIENCE_SUMMARY.GENERAL_AFFAIRS +
          ' This is below a strict minimum of ' +
          minimum +
          ' years. Earlier archive work is transferable but is not counted as dedicated GA tenure.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY.ADMINISTRATION +
          ' The timeline includes substantial administrative duties, but not every month was in a dedicated Administration Officer position.'
      };
    }

    if (track === 'DATA_ANALYST') {
      return {
        status: 'partial',
        evidence: EXPERIENCE_SUMMARY.DATA_ANALYST
      };
    }

    return {
      status: 'review',
      evidence: 'Review role-specific experience manually.'
    };
  }

  // =====================================================
  // 12. ASSESS REQUIREMENTS
  // =====================================================

  function assessRequirement(requirement, track) {
    const value = normalize(requirement);

    if (
      /crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'Dedicated CRM platform administration, complaint handling or customer-service employment is not documented in the five registered CVs.'
      };
    }

    if (
      /hesc|haulage|transport supervisor|fleet dispatch|route planning|transport operations/.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents two-driver coordination and vehicle asset management, but not HESC/haulage operations, dispatch or route planning.'
      };
    }

    if (
      /managerial|supervisory|supervision|leadership experience/.test(value) &&
      /years?|tahun|experience|pengalaman/.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers, but does not establish the requested formal managerial tenure.'
      };
    }

    if (
      /bachelor|degree|diploma|\bsma\b|\bsmk\b|\bs1\b|\bd3\b|\bd4\b|education|pendidikan/.test(value)
    ) {
      const education = assessEducation(requirement);
      if (education) return education;
    }

    if (
      /experience|pengalaman|years? of|tahun pengalaman|at least|minimum|min\.?\s*\d/.test(value)
    ) {
      const experience = assessExperience(requirement, track);
      if (experience) return experience;
    }

    if (
      /fluent in english|fluent english|business-level english|professional working proficiency|fasih berbahasa inggris/.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The registered CVs describe English as Passive. Fluent or business-level English is not evidenced.'
      };
    }

    if (/english|bahasa inggris/.test(value)) {
      return {
        status: 'partial',
        evidence:
          'The CVs describe English as Passive. Confirm the required proficiency level.'
      };
    }

    if (
      /leadership|lead.*team|develop.*team|supervise.*team|interpersonal/.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. Formal managerial tenure is not established.'
      };
    }

    if (/negotiation|negotiate/.test(value)) {
      return {
        status: 'partial',
        evidence:
          'Negotiation is listed as a skill and vendor coordination is documented. Specific negotiation outcomes are not quantified.'
      };
    }

    if (
      /work independently|independently|manage multiple priorities/.test(value)
    ) {
      return {
        status: 'review',
        evidence:
          'Operational responsibilities are documented, but independent working and multiple-priority management are not separately quantified.'
      };
    }

    const matches = findEvidence(track, requirement);

    if (!matches.length) {
      return {
        status: 'gap',
        evidence:
          'No direct evidence for this criterion was found in the registered CV. Add supporting experience only if accurate.'
      };
    }

    const direct = matches.filter(
      item => item.status === 'direct'
    );

    const partial = matches.filter(
      item => item.status === 'partial'
    );

    if (direct.length) {
      return {
        status: 'supported',
        evidence: direct.map(item => item.evidence).join(' ')
      };
    }

    if (partial.length) {
      return {
        status: 'partial',
        evidence: partial.map(item => item.evidence).join(' ')
      };
    }

    return {
      status: 'gap',
      evidence: matches.map(item => item.evidence).join(' ')
    };
  }

  // =====================================================
  // 13. RESPONSIBILITY COMPARISON
  // =====================================================

  function compareDuty(duty, track) {
    const value = normalize(duty);

    if (
      /oversee|manage all general affairs|lead.*general affairs|ga operations/.test(value) &&
      track === 'GENERAL_AFFAIRS'
    ) {
      return {
        status: 'transfer',
        label: 'Transferable evidence',
        evidence:
          'The CV documents Procurement & General Affairs Staff and General Affairs Officer responsibilities. Department-wide managerial ownership is not established.'
      };
    }

    if (
      /vendor selection|vendor performance evaluation|supplier evaluation|negotiate.*vendor|vendor negotiation/.test(value)
    ) {
      return {
        status: 'transfer',
        label: 'Partial evidence',
        evidence:
          'Vendor and supplier coordination is documented. Formal vendor selection, negotiation outcomes and performance evaluation are not fully evidenced.'
      };
    }

    if (
      /permits?|licenses?|licensing|operational compliance|regulatory compliance/.test(value)
    ) {
      return {
        status: 'none',
        label: 'Not evidenced',
        evidence:
          'Company permit, licensing and regulatory-compliance management is not clearly documented in the CVs.'
      };
    }

    if (
      /lead|supervise|develop.*team|team leadership/.test(value) &&
      track === 'GENERAL_AFFAIRS'
    ) {
      return {
        status: 'transfer',
        label: 'Transferable evidence',
        evidence:
          'The CV documents coordination of three Office Attendants and two drivers. Formal multi-year managerial tenure is not established.'
      };
    }

    const matches = findEvidence(track, duty);

    const direct = matches.filter(x => x.status === 'direct');
    const partial = matches.filter(x => x.status === 'partial');

    if (direct.length) {
      return {
        status: 'direct',
        label: 'Direct evidence',
        evidence: direct.map(x => x.evidence).join(' ')
      };
    }

    if (partial.length) {
      return {
        status: 'transfer',
        label: 'Transferable evidence',
        evidence: partial.map(x => x.evidence).join(' ')
      };
    }

    return {
      status: 'none',
      label: 'Not evidenced',
      evidence:
        'No matching responsibility is clearly documented in this CV profile.'
    };
  }

  // =====================================================
  // 14. STATUS LABELS
  // =====================================================

  function statusLabel(status) {
    return {
      supported: 'Evidence found',
      partial: 'Partial / transferable',
      gap: 'Not evidenced in CV',
      review: 'Manual review'
    }[status] || 'Manual review';
  }

  // =====================================================
  // 15. RENDER REQUIREMENTS
  // =====================================================

  function renderRequirements(
    containerId,
    countId,
    items,
    track
  ) {
    const container = get(containerId);
    const count = get(countId);

    if (!container || !count) {
      throw new Error(
        'Requirement UI missing: ' + containerId
      );
    }

    container.replaceChildren();

    count.textContent =
      items.length + (items.length === 1 ? ' item' : ' items');

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate requirement detected. Review the original vacancy.',
        'analysis-help'
      );
      return;
    }

    items.forEach(item => {
      const result = assessRequirement(item, track);

      const card = document.createElement('div');
      card.className = 'criteria-item';

      const heading = document.createElement('div');
      heading.className = 'criteria-item-top';

      addText(
        heading,
        'div',
        item,
        'criteria-item-title'
      );

      addText(
        heading,
        'span',
        statusLabel(result.status),
        'criteria-status ' + result.status
      );

      card.appendChild(heading);

      addText(
        card,
        'div',
        result.evidence,
        'criteria-evidence'
      );

      container.appendChild(card);
    });
  }

  // =====================================================
  // 16. RENDER DUTIES
  // =====================================================

  function renderDuties(items, track) {
    const container = get('experience-evidence');

    if (!container) {
      throw new Error('Experience evidence container missing.');
    }

    container.replaceChildren();

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate responsibilities section was detected. Review the original vacancy.',
        'analysis-help'
      );
      return;
    }

    const group = document.createElement('div');
    group.className = 'evidence-group';

    addText(
      group,
      'h3',
      'Comparison against documented CV experience'
    );

    items.slice(0, 12).forEach(duty => {
      const result = compareDuty(duty, track);

      const row = document.createElement('div');
      row.className = 'evidence-row';

      addText(row, 'div', duty, 'evidence-duty');
      addText(row, 'div', result.evidence, 'evidence-detail');

      addText(
        row,
        'div',
        result.label,
        'evidence-status ' + result.status
      );

      group.appendChild(row);
    });

    container.appendChild(group);
  }

  // =====================================================
  // 17. TRACK SCORING
  // =====================================================

  function scoreTrack(track, position, text, mandatory) {
    const titleMatch = TRACKS[track].titles.some(
      pattern => pattern.test(position)
    );

    const value = normalize(text);

    const matched = EXPERIENCE[track].filter(item =>
      item.terms.some(term =>
        value.includes(normalize(term))
      )
    );

    const assessments = mandatory.map(item =>
      assessRequirement(item, track)
    );

    return {
      track,
      titleMatch,
      matched,

      directCount: matched.filter(
        x => x.status === 'direct'
      ).length,

      partialCount: matched.filter(
        x => x.status === 'partial'
      ).length,

      missing: assessments.filter(
        x => x.status === 'gap'
      ).length,

      partialRequirements: assessments.filter(
        x => x.status === 'partial'
      ).length,

      supported: assessments.filter(
        x => x.status === 'supported'
      ).length,

      manualReview: assessments.filter(
        x => x.status === 'review'
      ).length
    };
  }

  // =====================================================
  // 18. RECOMMENDATION LEVEL
  // =====================================================

  function recommendationLevel(result, role) {
    if (role === 'NOT_DIRECTLY_COVERED') {
      return 'closest-transferable-only';
    }

    if (role === 'UNCERTAIN') {
      return 'uncertain';
    }

    if (
      result.missing > 0 ||
      result.partialRequirements > 0 ||
      result.manualReview > 0
    ) {
      return 'potential-with-gaps';
    }

    if (
      result.titleMatch &&
      (result.directCount >= 2 || result.supported > 0)
    ) {
      return 'strong-alignment';
    }

    if (result.titleMatch || result.directCount >= 2) {
      return 'potential-alignment';
    }

    return 'limited-alignment';
  }

  // =====================================================
  // 19. CV REGION VARIANTS
  // =====================================================

  function getCVVariants(track, region) {
    return TRACKS[track].cvIds.map(id => {
      const cv = CVS[id];

      return {
        id,
        ...cv,

        regionMatch:
          region === 'JAKARTA' || region === 'KARAWANG'
            ? cv.region === region
            : null
      };
    });
  }

  // =====================================================
  // 20. RENDER RECOMMENDATIONS
  // =====================================================

  function renderRecommendations(results, region, role) {
    const container = get('cv-recommendations');

    container.replaceChildren();

    if (!results.length) {
      addText(
        container,
        'p',
        'No CV profile has sufficient documented evidence for a responsible recommendation.',
        'analysis-help'
      );
      return;
    }

    results.forEach((result, index) => {
      const level = recommendationLevel(result, role);

      const card = document.createElement('div');

      card.className =
        'recommendation-card ' +
        (
          index === 0 && level === 'strong-alignment'
            ? 'primary-recommendation '
            : ''
        ) +
        (
          level === 'potential-with-gaps' ||
          level === 'closest-transferable-only'
            ? 'no-strong-match'
            : ''
        );

      const header = document.createElement('div');
      header.className = 'recommendation-card-header';

      addText(
        header,
        'div',
        TRACKS[result.track].label,
        'recommendation-card-title'
      );

      let badge = 'Alternative profile';
      let badgeClass = '';

      if (level === 'strong-alignment') {
        badge = 'Best-aligned profile';
        badgeClass = 'best';
      } else if (level === 'potential-with-gaps') {
        badge = 'Potential fit — gaps flagged';
        badgeClass = 'caution';
      } else if (level === 'closest-transferable-only') {
        badge = 'Closest transferable profile';
        badgeClass = 'caution';
      } else {
        badge = 'Limited / uncertain';
        badgeClass = 'caution';
      }

      addText(
        header,
        'span',
        badge,
        'recommendation-tag ' + badgeClass
      );

      card.appendChild(header);

      const description =
        'Direct evidence: ' + result.directCount +
        '; transferable evidence: ' + result.partialCount +
        '; mandatory gaps: ' + result.missing +
        '; partial requirements: ' + result.partialRequirements +
        '; manual review: ' + result.manualReview +
        '. ' +
        (
          result.titleMatch
            ? 'The job title directly matches this CV track.'
            : 'The title is not a direct match; similarities are based on duties and skills.'
        );

      addText(card, 'p', description);

      const reasons = document.createElement('ul');

      result.matched.slice(0, 6).forEach(item => {
        addText(
          reasons,
          'li',
          item.label + ': ' + item.evidence
        );
      });

      if (result.missing) {
        addText(
          reasons,
          'li',
          result.missing +
          ' mandatory requirement(s) are not evidenced.'
        );
      }

      if (result.partialRequirements) {
        addText(
          reasons,
          'li',
          result.partialRequirements +
          ' mandatory requirement(s) have partial evidence.'
        );
      }

      card.appendChild(reasons);

      const variants = document.createElement('div');
      variants.className = 'recommendation-variants';

      getCVVariants(result.track, region).forEach(cv => {
        let label = cv.label;

        if (cv.regionMatch === true) {
          label += ' · region match';
        } else if (cv.regionMatch === false) {
          label += ' · region differs';
        } else {
          label += ' · verify region';
        }

        addText(
          variants,
          'span',
          label,
          'recommendation-variant'
        );
      });

      card.appendChild(variants);

      container.appendChild(card);
    });
  }

  // =====================================================
  // 21. OVERALL MATCH RESULT
  // =====================================================

  function renderOverallResult(role, results) {
    const best = results[0];

    if (role === 'NOT_DIRECTLY_COVERED') {
      get('match-category').textContent =
        'No direct CV track match';

      get('match-score').textContent =
        'Manual review required';

      get('match-file').textContent =
        'Only transferable experience is shown. No CV is automatically selected.';

      get('match-method').textContent =
        'The role is outside the three registered CV tracks. Review transferable evidence and qualification gaps.';

      return;
    }

    if (role === 'UNCERTAIN') {
      get('match-category').textContent =
        'No strong match identified';

      get('match-score').textContent =
        'Insufficient evidence';

      get('match-file').textContent =
        'No automatic CV recommendation. Review the position and requirements manually.';

      get('match-method').textContent =
        'The job family could not be classified confidently.';

      return;
    }

    if (!best) {
      get('match-category').textContent =
        'No CV recommendation';

      get('match-score').textContent =
        'Insufficient evidence';

      get('match-file').textContent =
        'Review the vacancy and CV profiles manually.';

      return;
    }

    const level = recommendationLevel(best, role);

    get('match-category').textContent =
      TRACKS[role].label;

    if (level === 'strong-alignment') {
      get('match-score').textContent =
        'Strong evidence alignment';

      get('match-file').textContent =
        'The CV track aligns with the vacancy. Choose the regional PDF manually.';

    } else if (level === 'potential-with-gaps') {
      get('match-score').textContent =
        'Potential fit — qualification gaps identified';

      get('match-file').textContent =
        'Relevant experience is documented, but one or more criteria require review.';

    } else {
      get('match-score').textContent =
        'Manual review required';

      get('match-file').textContent =
        'Some experience aligns, but the evidence is insufficient for a strong recommendation.';
    }

    get('match-method').textContent =
      'Evidence-based comparison against registered CV experience. This is not an ATS score or hiring prediction.';
  }

  // =====================================================
  // 22. WARNINGS
  // =====================================================

  function renderWarnings(role, region, requirements) {
    const container = get('analysis-warnings');

    const warnings = [
      ...(window.PMD_EXTRACTION_WARNINGS || [])
    ];

    if (!requirements.must.length) {
      warnings.push(
        'No must-have requirements detected. Verify the Requirements section in the original vacancy.'
      );
    }

    if (!requirements.preferred.length) {
      warnings.push(
        'No separate preferred section detected. This is acceptable if the vacancy contains no preferred qualifications.'
      );
    }

    if (role === 'NOT_DIRECTLY_COVERED') {
      warnings.push(
        'The position is outside the three registered CV tracks. Do not force a CV recommendation.'
      );
    }

    if (role === 'UNCERTAIN') {
      warnings.push(
        'Job family is uncertain. Review title and responsibilities manually.'
      );
    }

    if (!region || region === 'OTHER') {
      warnings.push(
        'Vacancy location is not Jakarta or Karawang, or was not identified. Verify CV region manually.'
      );
    }

    container.replaceChildren();

    [...new Set(warnings)].forEach(message => {
      addText(container, 'li', message);
    });

    container.classList.toggle(
      'hidden',
      warnings.length === 0
    );
  }

  // =====================================================
  // 23. MATCH REASONS
  // =====================================================

  function renderReasons(results) {
    const container = get('match-reasons');

    container.replaceChildren();

    if (!results.length) {
      addText(
        container,
        'li',
        'No documented experience sufficiently matches the vacancy.'
      );

      return;
    }

    const best = results[0];

    best.matched.slice(0, 6).forEach(item => {
      addText(
        container,
        'li',
        item.label + ': ' + item.evidence
      );
    });

    if (best.missing) {
      addText(
        container,
        'li',
        best.missing + ' mandatory requirement(s) are not evidenced.'
      );
    }

    if (best.partialRequirements) {
      addText(
        container,
        'li',
        best.partialRequirements + ' mandatory requirement(s) have partial evidence.'
      );
    }
  }

  // =====================================================
  // 24. MAIN MATCHING
  // =====================================================

  function runMatching(source) {
    const text = get('ocr-text').value.trim();

    const position =
      get('analysis-position').value.trim();

    const region =
      get('analysis-region').value;

    if (text.length < 20) {
      throw new Error('Vacancy text is too short.');
    }

    const requirements = splitRequirements(text);

    const role = detectJobFamily(position, text);

    const comparisonTrack =
      role === 'NOT_DIRECTLY_COVERED' ||
      role === 'UNCERTAIN'
        ? 'GENERAL_AFFAIRS'
        : role;

    let results = Object.keys(TRACKS).map(track =>
      scoreTrack(
        track,
        position,
        text,
        requirements.must
      )
    );

    if (
      role === 'NOT_DIRECTLY_COVERED' ||
      role === 'UNCERTAIN'
    ) {
      results = results
        .sort((a, b) =>
          b.directCount - a.directCount ||
          b.partialCount - a.partialCount
        )
        .filter(item =>
          item.directCount + item.partialCount > 0
        )
        .slice(0, 2);

    } else {
      const main = results.find(item => item.track === role);

      const alternatives = results
        .filter(item =>
          item.track !== role &&
          item.directCount >= 3
        )
        .sort((a, b) => b.directCount - a.directCount)
        .slice(0, 1);

      results = [
        ...(main ? [main] : []),
        ...alternatives
      ];
    }

    // Must-have.
    renderRequirements(
      'must-have-results',
      'must-have-count',
      requirements.must,
      comparisonTrack
    );

    // Preferred.
    renderRequirements(
      'preferred-results',
      'preferred-count',
      requirements.preferred,
      comparisonTrack
    );

    // Responsibilities.
    renderDuties(
      requirements.duties,
      comparisonTrack
    );

    // Detected job family.
    get('detected-track').textContent =
      role === 'NOT_DIRECTLY_COVERED'
        ? 'Outside registered CV tracks'
        : role === 'UNCERTAIN'
          ? 'Uncertain — manual review'
          : TRACKS[role].label;

    renderRecommendations(
      results,
      region,
      role
    );

    renderOverallResult(
      role,
      results
    );

    renderReasons(results);

    renderWarnings(
      role,
      region,
      requirements
    );

    // Final choice is always manual.
    get('cv-override').value = '';

    get('match-file').dataset.selected = '';

    get('analysis-panel').classList.remove('hidden');

    window.PMD_LAST_MATCH_RESULT = {
      version: VERSION,
      source: source || 'manual',
      position,
      role,
      region,
      must: requirements.must,
      preferred: requirements.preferred,
      duties: requirements.duties,
      recommendations: results,
      timestamp: new Date().toISOString()
    };

    console.log(
      'PMD CV MATCHING COMPLETED',
      window.PMD_LAST_MATCH_RESULT
    );

    showToast('CV matching completed. Review the result.');
  }

  // =====================================================
  // 25. MANUAL CV SELECTION
  // =====================================================

  function handleManualSelection() {
    const id = get('cv-override').value;
    const cv = CVS[id];

    if (!cv) {
      get('match-file').textContent =
        'No final CV selected yet.';
      return;
    }

    get('match-file').textContent =
      'Your manual choice: ' +
      cv.label +
      ' · ' +
      cv.filename;

    const region = get('analysis-region').value;

    if (
      region &&
      region !== 'OTHER' &&
      cv.region !== region
    ) {
      showToast(
        'Warning: selected CV region differs from vacancy location.'
      );
    }
  }

  // =====================================================
  // 26. CUSTOM EVENT
  // =====================================================

  function onVacancyExtracted(event) {
    try {
      runMatching('vacancy-extracted event');
    } catch (error) {
      console.error(
        'PMD MATCHING ERROR:',
        error
      );

      showToast(
        'CV matching failed: ' + error.message
      );
    }
  }

  // =====================================================
  // 27. INITIALIZATION
  // =====================================================

  function initialize() {
    const requiredElements = [
      'ocr-text',
      'analysis-position',
      'analysis-region',
      'analysis-panel',
      'must-have-results',
      'must-have-count',
      'preferred-results',
      'preferred-count',
      'experience-evidence',
      'cv-recommendations',
      'detected-track',
      'match-category',
      'match-score',
      'match-file',
      'match-method',
      'match-reasons',
      'analysis-warnings',
      'cv-override',
      'analyze-details-btn'
    ];

    const missing = requiredElements.filter(
      id => !get(id)
    );

    if (missing.length) {
      console.error(
        'PMD MATCHER INITIALIZATION FAILED:',
        missing
      );
      return;
    }

    // Main event from app.js.
    // This event occurs only after OCR extraction has populated fields.
    document.addEventListener(
      'pmd:vacancy-extracted',
      onVacancyExtracted
    );

    // Manual CV choice.
    get('cv-override').addEventListener(
      'change',
      handleManualSelection
    );

    console.log(
      'PMD CV Matcher v' + VERSION + ' initialized.'
    );

    console.log(
      'Five CV profiles registered.'
    );

    console.log(
      'Waiting for pmd:vacancy-extracted event.'
    );

    console.log(
      'Final CV selection: MANUAL.'
    );
  }

  // =====================================================
  // 28. DIAGNOSTICS
  // =====================================================

  window.PMD_CV_MATCHER = {
    version: VERSION,

    cvs: CVS,

    tracks: TRACKS,

    experience: EXPERIENCE,

    status: function () {
      return {
        version: VERSION,

        initialized: Boolean(get('cv-recommendations')),

        position:
          get('analysis-position')?.value || '',

        textLength:
          get('ocr-text')?.value?.length || 0,

        selectedCV:
          get('cv-override')?.value || '',

        lastResult:
          window.PMD_LAST_MATCH_RESULT || null
      };
    },

    run: function () {
      runMatching('manual diagnostic');
    }
  };

  // =====================================================
  // START MATCHER
  // =====================================================

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initialize
    );
  } else {
    initialize();
  }

})();
