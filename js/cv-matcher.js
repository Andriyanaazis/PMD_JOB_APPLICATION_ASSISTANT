
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * CV MATCHING ENGINE — VERSION 1.4.3
 *
 * FIXED:
 * - No dependency on global $
 * - Correct event synchronization with app.js
 * - Reliable Must-have / Preferred parser
 * - Evidence-based matching
 * - Responsibility comparison
 * - Manual final CV selection
 *
 * No external AI API.
 * No automatic CV selection.
 * No email sending.
 * No database writes.
 */

(function () {
  'use strict';

  // =====================================================
  // 1. DOM HELPER
  // =====================================================

  function get(id) {
    return document.getElementById(id);
  }

  window.PMD_MATCHER_VERSION = '1.4.3';

  // =====================================================
  // 2. FIVE REGISTERED CVS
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
  // 3. JOB FAMILY CONFIGURATION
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
  // 4. ACTUAL CV EXPERIENCE EVIDENCE
  // =====================================================

  const EXPERIENCE = {

    // ---------------------------------------------------
    // DATA ANALYST
    // ---------------------------------------------------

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
        key: 'forecasting',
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
      },

      {
        key: 'crm',
        label: 'CRM experience',

        terms: [
          'crm',
          'customer relationship management',
          'salesforce',
          'hubspot'
        ],

        status: 'none',

        evidence:
          'Dedicated CRM platform administration or a CRM job role is not documented in this CV.'
      }
    ],

    // ---------------------------------------------------
    // ADMINISTRATION
    // ---------------------------------------------------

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
          'Managed 1,500+ physical and digital documents. Developed a Document Management System and document classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.'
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

    // ---------------------------------------------------
    // GENERAL AFFAIRS
    // ---------------------------------------------------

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
          'Built six operational databases, including office and vehicle asset databases; managed asset records.'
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
          'Managed vendors and coordinated suppliers and technicians for office requirements and building maintenance. Formal vendor-selection and performance-evaluation scope should be reviewed separately.'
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
          'Communication and negotiation are listed as skills, with coordination involving teams, vendors and stakeholders. Specific negotiation results are not quantified.'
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
        key: 'crm',
        label: 'CRM and customer relationship management',

        terms: [
          'crm',
          'customer relationship management',
          'salesforce',
          'hubspot'
        ],

        status: 'none',

        evidence:
          'Dedicated CRM platform administration is not documented in this CV.'
      }
    ]
  };

  // =====================================================
  // 5. EDUCATION PROFILE
  // =====================================================

  const EDUCATION = {
    degree: 'Bachelor of Law (Sharia Economic Law)',
    institution: 'IAIN Syekh Nurjati Cirebon',
    period: '2016–2021',
    gpa: '3.28/4.00'
  };

  // =====================================================
  // 6. EXPERIENCE PROFILE
  // =====================================================

  const EXPERIENCE_SUMMARY = {
    DATA_ANALYST:
      'The CV documents data cleaning, data validation, procurement forecasting using a 12-month moving average and Looker Studio reporting. A dedicated Data Analyst job title is not established.',

    ADMINISTRATION:
      'Digital Archive Staff (February 2023–December 2024), Procurement & General Affairs Staff (January 2025–June 2026), and General Affairs Officer (July–September 2026). These roles document substantial administration, records, database and procurement documentation responsibilities.',

    GENERAL_AFFAIRS:
      'Procurement & General Affairs Staff (January 2025–June 2026) and General Affairs Officer (July–September 2026). Approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };

  // =====================================================
  // 7. REQUIREMENT SECTION HEADINGS
  // =====================================================

  function getHeading(line) {
    const clean = line
      .replace(/[:：]+$/g, '')
      .trim()
      .toLowerCase();

    if (
      /^(job responsibilities|responsibilities|key responsibilities|what you'll do|what you will do|what you'll work on|tanggung jawab|uraian pekerjaan|deskripsi pekerjaan|your role)$/.test(clean)
    ) {
      return 'duties';
    }

    if (
      /^(preferred qualifications?|preferred|nice to have|would be a plus|an advantage|nilai tambah|diutamakan|lebih disukai)$/.test(clean)
    ) {
      return 'preferred';
    }

    if (
      /^(requirements?|qualifications?|who we're looking for|who we are looking for|what we're looking for|what are we looking for|kualifikasi|persyaratan|syarat|minimum qualifications?)$/.test(clean)
    ) {
      return 'must';
    }

    if (
      /^(how to apply|apply now|interested|application process|selection process|cara melamar|proses seleksi)$/.test(clean)
    ) {
      return 'apply';
    }

    return '';
  }

  // =====================================================
  // 8. PREPARE OCR LINES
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

      const regex = new RegExp(
        '(' + escaped + ')\\s*:',
        'gi'
      );

      value = value.replace(regex, '\n$1:\n');
    });

    // Split OCR text that contains inline bullets.
    value = value
      .replace(/[•●▪◦‣]/g, '\n- ')
      .replace(/\s+-\s+(?=[A-Za-z0-9])/g, '\n- ');

    return value
      .split(/\n+/)
      .map(line =>
        line
          .replace(/^\s*[-–—•●▪◦‣]+\s*/, '')
          .trim()
      )
      .filter(Boolean);
  }

  // =====================================================
  // 9. PREFERRED IDENTIFICATION
  // =====================================================

  function isPreferred(line) {
    return /\b(preferred|preferably|nice to have|would be a plus|an advantage|a plus|desirable|diutamakan|nilai tambah|lebih disukai|fresh graduates?\s+(?:are\s+)?welcome|fresh graduate welcome|lulusan baru dipersilakan)\b/i.test(line);
  }

  // =====================================================
  // 10. SPLIT MUST-HAVE / PREFERRED / DUTIES
  // =====================================================

  function splitRequirements(text) {
    const result = {
      must: [],
      preferred: [],
      duties: [],
      unclassified: []
    };

    const lines = prepareLines(text);

    let currentSection = 'other';

    for (let line of lines) {
      const heading = getHeading(line);

      if (heading) {
        currentSection = heading;
        continue;
      }

      if (currentSection === 'apply') {
        continue;
      }

      // Handle OCR with heading and text on one line.
      const inlineHeading = line.match(
        /^(requirements?|qualifications?|preferred qualifications?|job responsibilities|responsibilities)\s*:\s*(.+)$/i
      );

      if (inlineHeading) {
        const label = inlineHeading[1].toLowerCase();

        line = inlineHeading[2].trim();

        if (label.startsWith('preferred')) {
          currentSection = 'preferred';
        } else if (
          label.includes('responsibilities') ||
          label.includes('job')
        ) {
          currentSection = 'duties';
        } else {
          currentSection = 'must';
        }
      }

      if (!line) continue;

      if (isPreferred(line)) {
        result.preferred.push(line);
        continue;
      }

      if (currentSection === 'preferred') {
        result.preferred.push(line);
      } else if (currentSection === 'duties') {
        result.duties.push(line);
      } else if (currentSection === 'must') {
        result.must.push(line);
      } else {
        result.unclassified.push(line);
      }
    }

    // Promote explicit must-have statements that were outside
    // a recognized section.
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
  // 11. JOB FAMILY DETECTION
  // =====================================================

  function detectJobFamily(position, text) {
    const title = String(position || '');
    const content = normalize(text);

    // Specialist roles not directly represented by registered CVs.
    if (
      /\bcrm\b|customer relationship management|customer service|customer success|after-sales|after sales|transport supervisor|hesc|haulage supervisor|fleet supervisor/i.test(title)
    ) {
      return 'NOT_DIRECTLY_COVERED';
    }

    // Direct title matching.
    for (const [track, config] of Object.entries(TRACKS)) {
      if (config.titles.some(pattern => pattern.test(title))) {
        return track;
      }
    }

    // Fallback classification based on multiple distinctive signals.
    const ranking = Object.entries(TRACKS).map(([track, config]) => ({
      track,

      score: config.signals.filter(term =>
        content.includes(normalize(term))
      ).length
    })).sort((a, b) => b.score - a.score);

    if (
      ranking.length &&
      ranking[0].score >= 3 &&
      ranking[0].score > ranking[1].score
    ) {
      return ranking[0].track;
    }

    return 'UNCERTAIN';
  }

  // =====================================================
  // 12. FIND DOCUMENTED EXPERIENCE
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
  // 13. ASSESS EDUCATION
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
          EDUCATION.degree +
          ', ' + EDUCATION.institution +
          ', GPA ' + EDUCATION.gpa +
          '. The vacancy allows a related field. The employer must confirm whether this degree qualifies.'
      };
    }

    if (specific) {
      return {
        status: 'gap',

        evidence:
          EDUCATION.degree +
          '. This is not the specifically stated specialist field.'
      };
    }

    if (
      /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/.test(value)
    ) {
      return {
        status: 'supported',

        evidence:
          EDUCATION.degree +
          ', ' + EDUCATION.institution +
          ', GPA ' + EDUCATION.gpa + '.'
      };
    }

    return null;
  }

  // =====================================================
  // 14. ASSESS EXPERIENCE DURATION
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

    // Managerial tenure is not established by job dates.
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
            ' The explicitly titled GA / Procurement & GA period is approximately 21 months.'
        };
      }

      return {
        status: 'gap',

        evidence:
          EXPERIENCE_SUMMARY.GENERAL_AFFAIRS +
          ' This is below a strict minimum of ' + minimum +
          ' years. Earlier archive work is transferable experience, but is not counted as dedicated GA tenure.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY.ADMINISTRATION +
          ' The career timeline includes substantial administrative duties, but not every month was in a dedicated Administration Officer position.'
      };
    }

    if (track === 'DATA_ANALYST') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY.DATA_ANALYST
      };
    }

    return {
      status: 'review',
      evidence: 'Role-specific experience must be checked manually.'
    };
  }

  // =====================================================
  // 15. ASSESS REQUIREMENT
  // =====================================================

  function assessRequirement(requirement, track) {
    const value = normalize(requirement);

    // CRM / customer service.
    if (
      /crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)
    ) {
      return {
        status: 'gap',

        evidence:
          'The registered CVs do not document dedicated CRM platform administration, complaint handling or a customer-service position.'
      };
    }

    // Specialist transport.
    if (
      /hesc|haulage|transport supervisor|fleet dispatch|route planning|transport operations/.test(value)
    ) {
      return {
        status: 'partial',

        evidence:
          'The GA CV documents coordination of two drivers and vehicle asset management, but not HESC/haulage operations, dispatch or route planning.'
      };
    }

    // Education.
    if (
      /bachelor|degree|diploma|\bsma\b|\bsmk\b|\bs1\b|\bd3\b|\bd4\b|education|pendidikan/.test(value)
    ) {
      const education = assessEducation(requirement);
      if (education) return education;
    }

    // Experience.
    if (
      /experience|pengalaman|years? of|tahun pengalaman|at least|minimum|min\.?\s*\d/.test(value)
    ) {
      const experience = assessExperience(
        requirement,
        track
      );

      if (experience) return experience;
    }

    // Fluent English.
    if (
      /fluent in english|fluent english|business-level english|professional working proficiency|fasih berbahasa inggris/.test(value)
    ) {
      return {
        status: 'gap',

        evidence:
          'The CVs describe English as Passive. Fluent or business-level English is not evidenced.'
      };
    }

    if (/english|bahasa inggris/.test(value)) {
      return {
        status: 'partial',

        evidence:
          'The CVs describe English as Passive. Confirm the actual language requirement.'
      };
    }

    // Leadership.
    if (
      /leadership|lead.*team|develop.*team|supervise.*team|interpersonal/.test(value)
    ) {
      return {
        status: 'partial',

        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers, but does not establish formal managerial tenure.'
      };
    }

    // Negotiation.
    if (/negotiation|negotiate/.test(value)) {
      return {
        status: 'partial',

        evidence:
          'Negotiation is listed as a skill and vendor coordination is documented. Specific negotiation outcomes are not quantified.'
      };
    }

    // Independent working.
    if (
      /work independently|independently|manage multiple priorities/.test(value)
    ) {
      return {
        status: 'review',

        evidence:
          'Operational responsibilities are documented, but independent working and multiple-priority management are not separately quantified.'
      };
    }

    // General skills and experience.
    const matches = findEvidence(track, requirement);

    if (!matches.length) {
      return {
        status: 'gap',

        evidence:
          'No direct evidence for this criterion was found in the registered CV. Add further experience only if accurate.'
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
  // 16. COMPARE RESPONSIBILITY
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
          'Vendor and supplier coordination is documented. Formal selection, negotiation outcomes and performance evaluation are not fully evidenced.'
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

    const direct = matches.filter(
      item => item.status === 'direct'
    );

    const partial = matches.filter(
      item => item.status === 'partial'
    );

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
  // 17. STATUS LABELS
  // =====================================================

  function statusLabel(status) {
    const labels = {
      supported: 'Evidence found',
      partial: 'Partial / transferable',
      gap: 'Not evidenced in CV',
      review: 'Manual review'
    };

    return labels[status] || 'Manual review';
  }

  // =====================================================
  // 18. SAFE TEXT RENDERING
  // =====================================================

  function addText(parent, tag, text, className) {
    const element = document.createElement(tag);

    element.textContent = String(text || '');

    if (className) {
      element.className = className;
    }

    parent.appendChild(element);

    return element;
  }

  // =====================================================
  // 19. RENDER REQUIREMENTS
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
        'Requirement UI element is missing: ' + containerId
      );
    }

    container.replaceChildren();

    count.textContent =
      items.length + ' ' +
      (items.length === 1 ? 'item' : 'items');

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate requirements detected. Review the original vacancy text.',
        'analysis-help'
      );

      return;
    }

    items.forEach(item => {
      const result = assessRequirement(item, track);

      const card = document.createElement('div');
      card.className = 'criteria-item';

      const header = document.createElement('div');
      header.className = 'criteria-item-top';

      addText(
        header,
        'div',
        item,
        'criteria-item-title'
      );

      addText(
        header,
        'span',
        statusLabel(result.status),
        'criteria-status ' + result.status
      );

      card.appendChild(header);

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
  // 20. RENDER JOB RESPONSIBILITIES
  // =====================================================

  function renderDuties(items, track) {
    const container = get('experience-evidence');

    if (!container) {
      throw new Error('Experience evidence panel is missing.');
    }

    container.replaceChildren();

    if (!items.length) {
      addText(
        container,
        'p',
        'No responsibilities section was detected. Review the original vacancy.',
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

      addText(
        row,
        'div',
        duty,
        'evidence-duty'
      );

      addText(
        row,
        'div',
        result.evidence,
        'evidence-detail'
      );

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
  // 21. TRACK SCORE
  // =====================================================

  function scoreTrack(
    track,
    position,
    text,
    mandatory
  ) {
    const config = TRACKS[track];

    const titleMatch = config.titles.some(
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
        item => item.status === 'direct'
      ).length,

      partialCount: matched.filter(
        item => item.status === 'partial'
      ).length,

      missing: assessments.filter(
        item => item.status === 'gap'
      ).length,

      partialRequirements: assessments.filter(
        item => item.status === 'partial'
      ).length,

      supported: assessments.filter(
        item => item.status === 'supported'
      ).length,

      manualReview: assessments.filter(
        item => item.status === 'review'
      ).length
    };
  }

  // =====================================================
  // 22. RECOMMENDATION LEVEL
  // =====================================================

  function recommendationLevel(result, detectedRole) {
    if (detectedRole === 'NOT_DIRECTLY_COVERED') {
      return 'closest-transferable-only';
    }

    if (detectedRole === 'UNCERTAIN') {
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
      (
        result.directCount >= 2 ||
        result.supported > 0
      )
    ) {
      return 'strong-alignment';
    }

    if (
      result.titleMatch ||
      result.directCount >= 2
    ) {
      return 'potential-alignment';
    }

    return 'limited-alignment';
  }

  // =====================================================
  // 23. REGIONAL CV VARIANTS
  // =====================================================

  function getCVVariants(track, region) {
    return TRACKS[track].cvIds.map(id => {
      const cv = CVS[id];

      return {
        id,
        ...cv,

        regionMatch:
          region === 'JAKARTA' ||
          region === 'KARAWANG'
            ? cv.region === region
            : null
      };
    });
  }

  // =====================================================
  // 24. RENDER CV RECOMMENDATIONS
  // =====================================================

  function renderRecommendations(
    results,
    region,
    detectedRole
  ) {
    const container = get('cv-recommendations');

    if (!container) {
      throw new Error('CV recommendation container is missing.');
    }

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
      const level = recommendationLevel(
        result,
        detectedRole
      );

      const card = document.createElement('div');

      card.className =
        'recommendation-card ' +
        (
          index === 0 && level === 'strong-alignment'
            ? 'primary-recommendation'
            : ''
        ) +
        (
          level === 'potential-with-gaps' ||
          level === 'closest-transferable-only'
            ? 'no-strong-match'
            : ''
        );

      const heading = document.createElement('div');
      heading.className = 'recommendation-card-header';

      addText(
        heading,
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
        heading,
        'span',
        badge,
        'recommendation-tag ' + badgeClass
      );

      card.appendChild(heading);

      const description =
        'Documented evidence groups: ' +
        result.directCount +
        ' direct, ' +
        result.partialCount +
        ' transferable. Mandatory gaps: ' +
        result.missing +
        '; partial items: ' +
        result.partialRequirements +
        '; manual-review items: ' +
        result.manualReview +
        '. ' +
        (
          result.titleMatch
            ? 'The job title directly matches this CV track.'
            : 'The title is not a direct match; similarities are based on job tasks and skills.'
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
          ' mandatory requirement(s) are not evidenced. Review before applying.'
        );
      }

      if (result.partialRequirements) {
        addText(
          reasons,
          'li',
          result.partialRequirements +
          ' mandatory requirement(s) have only partial or transferable evidence.'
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
  // 25. OVERALL RESULT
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
        'Review the job description and CV profiles manually.';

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
        'Potential fit — gaps identified';

      get('match-file').textContent =
        'Relevant experience is documented, but some mandatory criteria require review.';

    } else {
      get('match-score').textContent =
        'Manual review required';

      get('match-file').textContent =
        'Some skills align, but the evidence is not strong enough to assume a good fit.';
    }

    get('match-method').textContent =
      'Evidence-based comparison against registered CV experience. This is not an ATS score or hiring prediction.';
  }

  // =====================================================
  // 26. WARNINGS
  // =====================================================

  function renderWarnings(role, region, requirements) {
    const container = get('analysis-warnings');

    const warnings = [
      ...(window.PMD_EXTRACTION_WARNINGS || [])
    ];

    if (!requirements.must.length) {
      warnings.push(
        'No must-have items were detected. Check whether the complete Requirements section is present in OCR text.'
      );
    }

    if (!requirements.preferred.length) {
      warnings.push(
        'No separate preferred qualification was detected. This may be correct if the vacancy has no separate preferred section.'
      );
    }

    if (role === 'NOT_DIRECTLY_COVERED') {
      warnings.push(
        'The position is outside the three registered CV tracks. Do not force a CV match.'
      );
    }

    if (role === 'UNCERTAIN') {
      warnings.push(
        'The job family is uncertain. Review the job title and responsibilities manually.'
      );
    }

    if (!region || region === 'OTHER') {
      warnings.push(
        'The vacancy location is not Jakarta or Karawang, or was not detected. Verify the CV region manually.'
      );
    }

    if (role === 'DATA_ANALYST' && region && region !== 'JAKARTA') {
      warnings.push(
        'Only a Jakarta-version Data Analyst CV is registered. Check the domicile information before using it.'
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
  // 27. KEY EVIDENCE REASONS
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
        best.missing +
        ' mandatory requirement(s) are not evidenced.'
      );
    }

    if (best.partialRequirements) {
      addText(
        container,
        'li',
        best.partialRequirements +
        ' mandatory requirement(s) have partial evidence.'
      );
    }
  }

  // =====================================================
  // 28. MAIN MATCHING FUNCTION
  // =====================================================

  function runMatching(source) {
    const text = get('ocr-text').value.trim();

    const position = get('analysis-position').value.trim();

    const region = get('analysis-region').value;

    if (text.length < 20) {
      showToast('The vacancy text is too short.');
      return;
    }

    // 1. Parse requirements.
    const requirements = splitRequirements(text);

    // 2. Detect job family.
    const role = detectJobFamily(position, text);

    const assessmentTrack =
      role === 'NOT_DIRECTLY_COVERED' ||
      role === 'UNCERTAIN'
        ? 'GENERAL_AFFAIRS'
        : role;

    // 3. Compare all CV tracks.
    let results = Object.keys(TRACKS).map(track =>
      scoreTrack(
        track,
        position,
        text,
        requirements.must
      )
    );

    // 4. Rank relevant profiles.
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
      const primary = results.find(
        item => item.track === role
      );

      const alternatives = results
        .filter(
          item =>
            item.track !== role &&
            item.directCount >= 3
        )
        .sort(
          (a, b) => b.directCount - a.directCount
        )
        .slice(0, 1);

      results = [
        ...(primary ? [primary] : []),
        ...alternatives
      ];
    }

    // 5. Render mandatory criteria.
    renderRequirements(
      'must-have-results',
      'must-have-count',
      requirements.must,
      assessmentTrack
    );

    // 6. Render preferred criteria.
    renderRequirements(
      'preferred-results',
      'preferred-count',
      requirements.preferred,
      assessmentTrack
    );

    // 7. Compare actual experience with duties.
    renderDuties(
      requirements.duties,
      assessmentTrack
    );

    // 8. Show detected track.
    get('detected-track').textContent =
      role === 'NOT_DIRECTLY_COVERED'
        ? 'Outside registered CV tracks'
        : role === 'UNCERTAIN'
          ? 'Uncertain — manual review'
          : TRACKS[role].label;

    // 9. Render recommendations.
    renderRecommendations(
      results,
      region,
      role
    );

    // 10. Render overall summary.
    renderOverallResult(
      role,
      results
    );

    // 11. Render evidence explanations.
    renderReasons(results);

    // 12. Render warnings.
    renderWarnings(
      role,
      region,
      requirements
    );

    // 13. Final CV is ALWAYS manual.
    get('cv-override').value = '';

    get('match-file').dataset.selected = '';

    get('analysis-panel').classList.remove('hidden');

    // Diagnostic log.
    window.PMD_LAST_MATCH_RESULT = {
      version: '1.4.3',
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

    showToast(
      'CV matching completed. Review and select your CV manually.'
    );
  }

  // =====================================================
  // 29. MANUAL CV SELECTION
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
        'Warning: selected CV region differs from the vacancy location.'
      );
    }
  }

  // =====================================================
  // 30. EVENT SYNCHRONIZATION
  // =====================================================

  let scheduledTimer = null;
  let lastSignature = '';
  let lastRunTime = 0;

  function getSignature() {
    return [
      get('ocr-text')?.value || '',
      get('analysis-company')?.value || '',
      get('analysis-position')?.value || '',
      get('analysis-location')?.value || '',
      get('analysis-region')?.value || '',
      get('analysis-experience')?.value || '',
      get('analysis-education')?.value || ''
    ].join('|');
  }

  function scheduleMatching(source) {
    clearTimeout(scheduledTimer);

    scheduledTimer = setTimeout(() => {
      const signature = getSignature();
      const now = Date.now();

      // Prevent the custom event and button fallback
      // from executing the exact same analysis twice.
      if (
        signature === lastSignature &&
        now - lastRunTime < 1500
      ) {
        return;
      }

      lastSignature = signature;
      lastRunTime = now;

      try {
        runMatching(source);

      } catch (error) {
        console.error(
          'PMD CV MATCHING ERROR:',
          error
        );

        showToast(
          'CV matching failed: ' + error.message
        );
      }

    }, 180);
  }

  // Primary path:
  // app.js populates fields and dispatches this event.
  document.addEventListener(
    'pmd:vacancy-extracted',
    event => {
      scheduleMatching(
        'vacancy-extracted event'
      );
    }
  );

  // =====================================================
  // 31. FALLBACK BUTTON EVENTS
  // =====================================================

  function bindFallbackEvents() {
    const analyzeButton = get('analyze-details-btn');
    const reanalyzeButton = get('reanalyze-btn');

    // Fallback in case the event is missed.
    // app.js handles the same click first and populates the fields.
    if (analyzeButton) {
      analyzeButton.addEventListener(
        'click',
        () => {
          scheduleMatching(
            'Analyze button fallback'
          );
        }
      );
    }

    if (reanalyzeButton) {
      reanalyzeButton.addEventListener(
        'click',
        () => {
          scheduleMatching(
            'Re-analyze button fallback'
          );
        }
      );

      reanalyzeButton.disabled = false;
    }
  }

  // =====================================================
  // 32. INITIALIZATION
  // =====================================================

  function initialize() {
    const requiredIds = [
      'ocr-text',
      'analysis-position',
      'analysis-region',
      'analyze-details-btn',
      'reanalyze-btn',
      'cv-override',
      'analysis-panel',
      'must-have-results',
      'preferred-results',
      'experience-evidence',
      'cv-recommendations',
      'detected-track',
      'match-category',
      'match-file',
      'match-score',
      'match-method',
      'match-reasons',
      'analysis-warnings'
    ];

    for (const id of requiredIds) {
      if (!get(id)) {
        console.error(
          'CV Matcher initialization failed. Missing element: ' + id
        );

        return;
      }
    }

    bindFallbackEvents();

    get('cv-override').addEventListener(
      'change',
      handleManualSelection
    );

    console.log(
      'PMD CV Matcher v1.4.3 initialized successfully.'
    );

    console.log(
      'DOM helper: getElementById.'
    );

    console.log(
      'Event listener: pmd:vacancy-extracted.'
    );

    console.log(
      'Final CV selection: MANUAL.'
    );
  }

  // =====================================================
  // 33. DIAGNOSTICS
  // =====================================================

  window.PMD_CV_MATCHER = {
    version: '1.4.3',

    cvs: CVS,

    tracks: TRACKS,

    experience: EXPERIENCE,

    run: function () {
      scheduleMatching('manual diagnostic run');
    },

    status: function () {
      return {
        version: '1.4.3',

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
    }
  };

  // =====================================================
  // START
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
