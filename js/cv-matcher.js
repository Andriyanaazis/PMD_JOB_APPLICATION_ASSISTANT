
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * CV MATCHER ENGINE — VERSION 1.4.2
 *
 * FIXES:
 * - Reliable extraction/matching event synchronization
 * - Button fallback if the custom event is missed
 * - Must-have vs Preferred classification
 * - Evidence-based requirements assessment
 * - Job responsibility comparison
 * - Manual final CV selection
 *
 * No AI API.
 * No automatic CV selection.
 * No Gmail sending.
 * No database writes.
 */

(function () {
  'use strict';

  // =====================================================
  // 1. REGISTERED CVS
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
  // 2. JOB FAMILY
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
  // 3. DOCUMENTED CV EXPERIENCE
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
          'Used VLOOKUP and data-matching logic to verify records before migration. Lists VLOOKUP, XLOOKUP and Data Validation.'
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
        label: 'Excel and Google Sheets',
        terms: [
          'excel',
          'microsoft office',
          'google sheets',
          'pivot table',
          'spreadsheet'
        ],
        status: 'direct',
        evidence:
          'Lists Microsoft Excel, Google Sheets, Pivot Tables, VLOOKUP, XLOOKUP and Conditional Formatting.'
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
          'Managed 1,500+ physical and digital documents. Developed a Document Management System and a classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.'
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
          'document standards'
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
          'cost efficiency'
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
          'vendor performance',
          'vendor selection',
          'supplier',
          'contractor'
        ],
        status: 'direct',
        evidence:
          'Managed vendors and coordinated suppliers and technicians for office requirements and building maintenance. Formal vendor selection and performance-evaluation scope should be checked separately.'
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
          'Communication and negotiation are listed as skills, with operational coordination involving teams, vendors and stakeholders. Specific negotiation results are not quantified.'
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
      }
    ]
  };

  // =====================================================
  // 4. PROFILE FACTS
  // =====================================================

  const EDUCATION = {
    degree: 'Bachelor of Law (Sharia Economic Law)',
    institution: 'IAIN Syekh Nurjati Cirebon',
    period: '2016–2021',
    gpa: '3.28/4.00'
  };

  const EXPERIENCE_SUMMARY = {
    DATA_ANALYST:
      'The CV documents data cleaning, data validation, procurement forecasting using a 12-month moving average and Looker Studio reporting. It does not establish a dedicated Data Analyst job title.',

    ADMINISTRATION:
      'Digital Archive Staff (February 2023–December 2024), Procurement & General Affairs Staff (January 2025–June 2026), and General Affairs Officer (July–September 2026). These roles document substantial administrative, document and database responsibilities.',

    GENERAL_AFFAIRS:
      'Procurement & General Affairs Staff (January 2025–June 2026) and General Affairs Officer (July–September 2026). Approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };

  // =====================================================
  // 5. GENERAL HELPERS
  // =====================================================

  const $ = id => document.getElementById(id);

  function normalize(value) {
    return String(value || '')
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
    const toast = $('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  function setValue(id, value) {
    const field = $(id);
    if (field && value !== undefined) {
      field.value = value;
    }
  }

  // =====================================================
  // 6. ROBUST REQUIREMENT PARSER
  // =====================================================

  function prepareLines(text) {
    let value = String(text || '')
      .replace(/\r\n?/g, '\n');

    // Split inline section headings.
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
        '(?:^|\\s)(' + escaped + ')\\s*:',
        'gi'
      );

      value = value.replace(regex, '\n$1:\n');
    });

    // Split text where OCR places several bullet points on one line.
    // The patterns avoid splitting ranges such as 5–7 years.
    value = value
      .replace(/\s+-\s+(?=[A-Z0-9])/g, '\n- ')
      .replace(/[•●▪◦‣]/g, '\n- ');

    return value
      .split(/\n+/)
      .map(line =>
        line
          .replace(/^\s*[-–—•●▪◦‣]+\s*/, '')
          .trim()
      )
      .filter(Boolean);
  }

  function getHeading(line) {
    const clean = line
      .replace(/[:：]+$/g, '')
      .trim();

    if (
      /^(job responsibilities|responsibilities|key responsibilities|what you(?:'|’)ll do|what you will do|what you(?:'|’)ll work on|tanggung jawab|uraian pekerjaan|deskripsi pekerjaan|your role)$/i.test(clean)
    ) {
      return 'duties';
    }

    if (
      /^(preferred qualifications?|preferred|nice to have|would be a plus|an advantage|nilai tambah|diutamakan|lebih disukai)$/i.test(clean)
    ) {
      return 'preferred';
    }

    if (
      /^(requirements?|qualifications?|who we(?:'|’)re looking for|who we are looking for|what we(?:'|’)re looking for|what are we looking for|kualifikasi|persyaratan|syarat|minimum qualifications?)$/i.test(clean)
    ) {
      return 'must';
    }

    if (
      /^(how to apply|apply now|interested|application process|selection process|cara melamar|proses seleksi)$/i.test(clean)
    ) {
      return 'apply';
    }

    return '';
  }

  function isPreferred(line) {
    return /\b(preferred|preferably|nice to have|would be a plus|an advantage|a plus|desirable|diutamakan|nilai tambah|lebih disukai|fresh graduates?\s+(?:are\s+)?welcome|fresh graduate welcome|lulusan baru dipersilakan)\b/i.test(line);
  }

  function splitRequirements(text) {
    const output = {
      must: [],
      preferred: [],
      duties: []
    };

    const lines = prepareLines(text);
    let section = 'other';

    for (let line of lines) {
      const heading = getHeading(line);

      if (heading) {
        section = heading;
        continue;
      }

      if (section === 'apply') continue;

      // Catch headings with text immediately after the colon.
      const inlineRequirement = line.match(
        /^(requirements?|qualifications?|preferred qualifications?|job responsibilities|responsibilities)\s*:\s*(.+)$/i
      );

      if (inlineRequirement) {
        const headingText = inlineRequirement[1].toLowerCase();
        line = inlineRequirement[2].trim();

        if (headingText.startsWith('preferred')) {
          section = 'preferred';
        } else if (headingText.startsWith('job') || headingText.startsWith('responsibilities')) {
          section = 'duties';
        } else {
          section = 'must';
        }

        if (!line) continue;
      }

      if (isPreferred(line)) {
        output.preferred.push(line);
      } else if (section === 'preferred') {
        output.preferred.push(line);
      } else if (section === 'duties') {
        output.duties.push(line);
      } else if (section === 'must') {
        output.must.push(line);
      } else if (
        /\b(required|must have|minimum|min\.?|at least|wajib|harus|minimal)\b/i.test(line)
      ) {
        output.must.push(line);
      }
    }

    output.must = [...new Set(output.must)];
    output.preferred = [...new Set(output.preferred)];
    output.duties = [...new Set(output.duties)];

    return output;
  }

  // =====================================================
  // 7. JOB FAMILY DETECTION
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

    const ranked = Object.entries(signals).map(([track, terms]) => ({
      track,
      score: terms.filter(term => content.includes(term)).length
    })).sort((a, b) => b.score - a.score);

    if (
      ranked[0].score >= 3 &&
      ranked[0].score > ranked[1].score
    ) {
      return ranked[0].track;
    }

    return 'UNCERTAIN';
  }

  // =====================================================
  // 8. CV EVIDENCE LOOKUP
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
  // 9. EDUCATION ASSESSMENT
  // =====================================================

  function assessEducation(requirement) {
    const value = normalize(requirement);

    const related =
      /related field|relevant field|or related|or relevant|bidang terkait/i.test(value);

    const specific =
      /management|business administration|industrial engineering|engineering|computer science|information technology|accounting|finance|transportation management|logistics|supply chain/i.test(value);

    if (related && specific) {
      return {
        status: 'review',
        evidence:
          EDUCATION.degree + ', ' +
          EDUCATION.institution + ', GPA ' +
          EDUCATION.gpa +
          '. The poster allows a related field, but the employer must decide whether this degree qualifies.'
      };
    }

    if (specific) {
      return {
        status: 'gap',
        evidence:
          EDUCATION.degree +
          '. This is not the specifically named degree field.'
      };
    }

    if (
      /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/i.test(value)
    ) {
      return {
        status: 'supported',
        evidence:
          EDUCATION.degree + ', ' +
          EDUCATION.institution + ', GPA ' +
          EDUCATION.gpa + '. Degree level is documented.'
      };
    }

    return null;
  }

  // =====================================================
  // 10. EXPERIENCE ASSESSMENT
  // =====================================================

  function assessExperience(requirement, track) {
    const value = normalize(requirement);

    const managerial =
      /managerial|supervisory|manager|supervisor|leadership experience/i.test(value);

    const match =
      value.match(/(?:minimum|min\.?|at least)?\s*(\d+)\s*[-–]\s*(\d+)\s*(?:years?|tahun)/) ||
      value.match(/(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/);

    if (
      !match &&
      !/experience|pengalaman|years? of|tahun pengalaman/i.test(value)
    ) {
      return null;
    }

    const minimum = match ? Number(match[1]) : null;

    if (managerial) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. It does not establish 2–3 years of formal managerial or supervisory tenure.'
      };
    }

    if (track === 'GENERAL_AFFAIRS') {
      if (minimum === null) {
        return {
          status: 'partial',
          evidence: EXPERIENCE_SUMMARY[track]
        };
      }

      if (minimum <= 1) {
        return {
          status: 'supported',
          evidence: EXPERIENCE_SUMMARY[track]
        };
      }

      if (minimum <= 2) {
        return {
          status: 'partial',
          evidence:
            EXPERIENCE_SUMMARY[track] +
            ' The explicitly titled GA / Procurement & GA period is approximately 21 months.'
        };
      }

      return {
        status: 'gap',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The approximately 21-month explicitly titled GA / Procurement & GA period is below the stated minimum of ' +
          minimum +
          ' years. Earlier archive work is transferable but is not counted as dedicated GA tenure.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The career timeline includes substantial administration duties, but not every month was in a dedicated Administration Officer position.'
      };
    }

    if (track === 'DATA_ANALYST') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The CV documents analytical tasks but not a dedicated Data Analyst job title.'
      };
    }

    return {
      status: 'review',
      evidence: 'Review role-specific experience manually.'
    };
  }

  // =====================================================
  // 11. REQUIREMENT ASSESSMENT
  // =====================================================

  function assessRequirement(requirement, track) {
    const value = normalize(requirement);

    if (
      /crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The registered CVs do not document dedicated CRM platform administration, complaint handling or a customer-service position.'
      };
    }

    if (
      /hesc|haulage|transport supervisor|fleet dispatch|route planning|transport operations/.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of two drivers and vehicle asset management, but not HESC/haulage operations, dispatch or route planning.'
      };
    }

    if (
      /managerial|supervisory|supervision|leadership experience/i.test(value) &&
      /years?|tahun|experience|pengalaman/i.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. The duration of formal managerial responsibility is not documented.'
      };
    }

    if (
      /bachelor|degree|diploma|\bsma\b|\bsmk\b|\bs1\b|\bd3\b|\bd4\b|education|pendidikan/i.test(value)
    ) {
      const education = assessEducation(requirement);
      if (education) return education;
    }

    if (
      /experience|pengalaman|years? of|tahun pengalaman|at least|minimum|min\.?\s*\d/i.test(value)
    ) {
      const experience = assessExperience(requirement, track);
      if (experience) return experience;
    }

    if (
      /fluent in english|fluent english|business-level english|professional working proficiency|fasih berbahasa inggris/i.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The CVs describe English as Passive. Fluent or business-level English is not evidenced.'
      };
    }

    if (/english|bahasa inggris/i.test(value)) {
      return {
        status: 'partial',
        evidence:
          'The CVs describe English as Passive. Confirm the required proficiency level.'
      };
    }

    if (
      /leadership|lead.*team|develop.*team|supervise.*team|interpersonal/i.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. Formal managerial leadership tenure is not established.'
      };
    }

    if (
      /negotiation|negotiate/i.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'Negotiation is listed as a skill, and vendor coordination is documented. Specific negotiation outcomes are not quantified.'
      };
    }

    if (
      /work independently|independently|manage multiple priorities/i.test(value)
    ) {
      return {
        status: 'review',
        evidence:
          'The CV documents operational responsibilities, but independent working and multiple-priority management are not separately quantified.'
      };
    }

    const matches = findEvidence(track, requirement);

    if (!matches.length) {
      return {
        status: 'gap',
        evidence:
          'No direct evidence for this specific criterion was found in the registered CV. Add supporting experience only if it is accurate.'
      };
    }

    const direct = matches.filter(x => x.status === 'direct');
    const partial = matches.filter(x => x.status === 'partial');

    if (direct.length) {
      return {
        status: 'supported',
        evidence: direct.map(x => x.evidence).join(' ')
      };
    }

    if (partial.length) {
      return {
        status: 'partial',
        evidence: partial.map(x => x.evidence).join(' ')
      };
    }

    return {
      status: 'gap',
      evidence: matches.map(x => x.evidence).join(' ')
    };
  }

  // =====================================================
  // 12. DUTY COMPARISON
  // =====================================================

  function compareDuty(duty, track) {
    const value = normalize(duty);

    if (
      /oversee|manage all general affairs|lead.*general affairs|ga operations/i.test(value) &&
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
      /vendor selection|vendor performance evaluation|supplier evaluation|negotiate.*vendor|vendor negotiation/i.test(value)
    ) {
      return {
        status: 'transfer',
        label: 'Partial evidence',
        evidence:
          'Vendor and supplier coordination is documented. Formal selection, negotiation outcomes and performance-evaluation responsibility need further evidence.'
      };
    }

    if (
      /permits?|licenses?|licensing|operational compliance|regulatory compliance/i.test(value)
    ) {
      return {
        status: 'none',
        label: 'Not evidenced',
        evidence:
          'Company permit, licensing and regulatory-compliance management is not clearly documented in the CVs.'
      };
    }

    if (
      /lead|supervise|develop.*team|team leadership/i.test(value) &&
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
  // 13. STATUS LABELS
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
  // 14. RENDER MUST-HAVE / PREFERRED
  // =====================================================

  function renderRequirements(
    containerId,
    countId,
    items,
    track
  ) {
    const container = $(containerId);
    const count = $(countId);

    container.replaceChildren();

    count.textContent =
      items.length + (items.length === 1 ? ' item' : ' items');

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
  // 15. RENDER RESPONSIBILITIES
  // =====================================================

  function renderDuties(items, track) {
    const container = $('experience-evidence');
    container.replaceChildren();

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate responsibility section was detected. Review the original vacancy text.',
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
      addText(row, 'div', result.label, 'evidence-status ' + result.status);

      group.appendChild(row);
    });

    container.appendChild(group);
  }

  // =====================================================
  // 16. COUNT ACTUAL EVIDENCE
  // =====================================================

  function getMatchedEvidence(track, text) {
    const value = normalize(text);

    return EXPERIENCE[track].filter(item =>
      item.terms.some(term => value.includes(normalize(term)))
    );
  }

  function scoreTrack(track, position, text, must) {
    const titleMatch = TRACKS[track].titles.some(
      pattern => pattern.test(position)
    );

    const matched = getMatchedEvidence(track, text);

    const assessment = must.map(item =>
      assessRequirement(item, track)
    );

    return {
      track,
      titleMatch,
      matched,

      directCount: matched.filter(x => x.status === 'direct').length,
      partialCount: matched.filter(x => x.status === 'partial').length,

      missing: assessment.filter(x => x.status === 'gap').length,
      partialRequirements: assessment.filter(x => x.status === 'partial').length,
      supported: assessment.filter(x => x.status === 'supported').length
    };
  }

  // =====================================================
  // 17. RECOMMENDATION LEVEL
  // =====================================================

  function recommendationLevel(result, role) {
    if (role === 'NOT_DIRECTLY_COVERED') {
      return 'closest-transferable-only';
    }

    if (role === 'UNCERTAIN') {
      return 'uncertain';
    }

    if (result.missing > 0 || result.partialRequirements > 0) {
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
  // 18. REGIONAL CV VARIANTS
  // =====================================================

  function getCVVariants(track, region) {
    return TRACKS[track].cvIds.map(id => {
      const cv = CVS[id];

      return {
        id,
        ...cv,
        regionMatch:
          region === 'JAKARTA' || region === 'KARAWANG'
            ? region === cv.region
            : null
      };
    });
  }

  // =====================================================
  // 19. RENDER RECOMMENDATIONS
  // =====================================================

  function renderRecommendations(results, region, role) {
    const container = $('cv-recommendations');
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
        (index === 0 && level === 'strong-alignment'
          ? 'primary-recommendation '
          : '') +
        (level === 'potential-with-gaps' ||
         level === 'closest-transferable-only'
          ? 'no-strong-match'
          : '');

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

      let description =
        'Documented evidence groups: ' +
        result.directCount +
        ' direct and ' +
        result.partialCount +
        ' transferable. Mandatory gaps: ' +
        result.missing +
        '; partial mandatory items: ' +
        result.partialRequirements +
        '. ';

      description += result.titleMatch
        ? 'The job title directly matches this CV track.'
        : 'The title is not a direct match; similarities are based on vacancy tasks and skills.';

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
          ' mandatory requirement(s) have partial or transferable evidence.'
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
  // 20. OVERALL RESULT
  // =====================================================

  function renderOverall(track, results) {
    const best = results[0];

    if (track === 'NOT_DIRECTLY_COVERED') {
      $('match-category').textContent = 'No direct CV track match';
      $('match-score').textContent = 'Manual review required';
      $('match-file').textContent = 'Only transferable experience is shown. No CV is automatically selected.';
      $('match-method').textContent = 'The role is outside the three registered CV tracks. Review transferable evidence and qualification gaps.';
      return;
    }

    if (track === 'UNCERTAIN') {
      $('match-category').textContent = 'No strong match identified';
      $('match-score').textContent = 'Insufficient evidence';
      $('match-file').textContent = 'No automatic CV recommendation. Review the role and requirements manually.';
      $('match-method').textContent = 'The job family could not be classified confidently.';
      return;
    }

    if (!best) {
      $('match-category').textContent = 'No CV recommendation';
      $('match-score').textContent = 'Insufficient evidence';
      $('match-file').textContent = 'Review the job description and five CV profiles manually.';
      return;
    }

    const level = recommendationLevel(best, track);

    $('match-category').textContent = TRACKS[track].label;

    if (level === 'strong-alignment') {
      $('match-score').textContent = 'Strong evidence alignment';
      $('match-file').textContent = 'The CV track aligns with the vacancy. Choose the regional PDF manually.';
    } else if (level === 'potential-with-gaps') {
      $('match-score').textContent = 'Potential fit — gaps identified';
      $('match-file').textContent = 'Related experience is documented, but mandatory criteria need further review.';
    } else {
      $('match-score').textContent = 'Manual review required';
      $('match-file').textContent = 'Some skills align, but the evidence is not strong enough to assume a good fit.';
    }

    $('match-method').textContent =
      'Evidence-based comparison against documented CV experience. This is not an ATS score or hiring prediction.';
  }

  // =====================================================
  // 21. WARNINGS
  // =====================================================

  function renderWarnings(role, region, requirements) {
    const container = $('analysis-warnings');
    const warnings = [
      ...(window.PMD_EXTRACTION_WARNINGS || [])
    ];

    if (!requirements.must.length) {
      warnings.push(
        'No must-have items were detected. Check that the complete Requirements section is visible in OCR text.'
      );
    }

    if (!requirements.preferred.length) {
      warnings.push(
        'No separate preferred qualification was detected. This can be correct when the vacancy does not specify any.'
      );
    }

    if (role === 'NOT_DIRECTLY_COVERED') {
      warnings.push(
        'The position is outside the three registered CV tracks. Do not force a CV match.'
      );
    }

    if (role === 'UNCERTAIN') {
      warnings.push(
        'The job family is uncertain. Review the position and responsibilities manually.'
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

    container.classList.toggle('hidden', warnings.length === 0);
  }

  // =====================================================
  // 22. MAIN ANALYSIS
  // =====================================================

  function runMatching() {
    const text = $('ocr-text').value.trim();
    const position = $('analysis-position').value.trim();
    const region = $('analysis-region').value;

    if (text.length < 20) {
      showToast('Teks lowongan belum cukup untuk dianalisis.');
      return;
    }

    const requirements = splitRequirements(text);
    const role = detectJobFamily(position, text);

    const assessmentTrack =
      role === 'NOT_DIRECTLY_COVERED' || role === 'UNCERTAIN'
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

    if (role === 'NOT_DIRECTLY_COVERED' || role === 'UNCERTAIN') {
      results = results
        .sort((a, b) =>
          b.directCount - a.directCount ||
          b.partialCount - a.partialCount
        )
        .filter(item => item.directCount + item.partialCount > 0)
        .slice(0, 2);
    } else {
      // The directly identified role family is prioritized.
      results.sort((a, b) => {
        if (a.track === role) return -1;
        if (b.track === role) return 1;

        return b.directCount - a.directCount;
      });

      // Do not show unrelated tracks merely because Excel appears in the poster.
      results = results.filter(
        (item, index) =>
          item.track === role ||
          (index < 2 && item.directCount >= 3)
      );
    }

    // Render Must-have.
    renderRequirements(
      'must-have-results',
      'must-have-count',
      requirements.must,
      assessmentTrack
    );

    // Render Preferred.
    renderRequirements(
      'preferred-results',
      'preferred-count',
      requirements.preferred,
      assessmentTrack
    );

    // Render responsibilities.
    renderDuties(
      requirements.duties,
      assessmentTrack
    );

    // Render detected family.
    $('detected-track').textContent =
      role === 'NOT_DIRECTLY_COVERED'
        ? 'Outside registered CV tracks'
        : role === 'UNCERTAIN'
          ? 'Uncertain — manual review required'
          : TRACKS[role].label;

    // Render recommendations and summary.
    renderRecommendations(results, region, role);
    renderOverall(role, results);
    renderWarnings(role, region, requirements);

    // Render key reasons.
    const reasons = $('match-reasons');
    reasons.replaceChildren();

    if (results.length) {
      results[0].matched.slice(0, 6).forEach(item => {
        addText(
          reasons,
          'li',
          item.label + ': ' + item.evidence
        );
      });

      if (results[0].missing) {
        addText(
          reasons,
          'li',
          results[0].missing + ' mandatory requirement(s) are not evidenced.'
        );
      }

      if (results[0].partialRequirements) {
        addText(
          reasons,
          'li',
          results[0].partialRequirements + ' mandatory requirement(s) have partial evidence.'
        );
      }
    } else {
      addText(
        reasons,
        'li',
        'No documented experience sufficiently matches the vacancy.'
      );
    }

    // User must make the final choice.
    $('cv-override').value = '';
    $('match-file').dataset.selected = '';

    $('analysis-panel').classList.remove('hidden');

    console.log('PMD CV MATCHER 1.4.2 RESULT', {
      role,
      position,
      region,
      mandatory: requirements.must,
      preferred: requirements.preferred,
      duties: requirements.duties,
      recommendations: results
    });

    showToast('Analisis CV selesai. Silakan tinjau hasilnya.');
  }

  // =====================================================
  // 23. MANUAL FINAL CV SELECTION
  // =====================================================

  function handleManualSelection() {
    const id = $('cv-override').value;
    const cv = CVS[id];

    if (!cv) {
      $('match-file').textContent = 'No final CV selected yet.';
      return;
    }

    $('match-file').textContent =
      'Your manual choice: ' +
      cv.label +
      ' · ' +
      cv.filename;

    const jobRegion = $('analysis-region').value;

    if (
      jobRegion &&
      jobRegion !== 'OTHER' &&
      cv.region !== jobRegion
    ) {
      showToast('Perhatian: wilayah pada CV berbeda dari lokasi lowongan.');
    }
  }

  // =====================================================
  // 24. EVENT SYNCHRONIZATION FIX
  // =====================================================

  let lastFingerprint = '';
  let lastRunTime = 0;
  let scheduledRun = null;

  function getFingerprint() {
    return [
      $('ocr-text')?.value || '',
      $('analysis-company')?.value || '',
      $('analysis-position')?.value || '',
      $('analysis-location')?.value || '',
      $('analysis-region')?.value || '',
      $('analysis-experience')?.value || '',
      $('analysis-education')?.value || ''
    ].join('|');
  }

  function scheduleMatching(source) {
    clearTimeout(scheduledRun);

    scheduledRun = setTimeout(() => {
      const fingerprint = getFingerprint();
      const now = Date.now();

      // Prevent the extraction event and button fallback
      // from running the same analysis twice.
      if (
        fingerprint === lastFingerprint &&
        now - lastRunTime < 700
      ) {
        return;
      }

      lastFingerprint = fingerprint;
      lastRunTime = now;

      console.log(
        'PMD matching started through:',
        source
      );

      try {
        runMatching();
      } catch (error) {
        console.error('PMD matching error:', error);
        showToast('CV Matching gagal. Periksa Console browser.');
      }

    }, 80);
  }

  // Main route: app.js completes extraction and dispatches this event.
  document.addEventListener(
    'pmd:vacancy-extracted',
    () => scheduleMatching('vacancy-extracted event')
  );

  // Fallback route: direct button handling.
  // The delay allows app.js to finish filling the fields first.
  const analyzeButton = $('analyze-details-btn');

  if (analyzeButton) {
    analyzeButton.addEventListener(
      'click',
      () => scheduleMatching('Analyze button fallback')
    );
  }

  const reanalyzeButton = $('reanalyze-btn');

  if (reanalyzeButton) {
    reanalyzeButton.addEventListener(
      'click',
      () => scheduleMatching('Re-analyze button fallback')
    );
  }

  const selector = $('cv-override');

  if (selector) {
    selector.addEventListener(
      'change',
      handleManualSelection
    );
  }

  // Expose diagnostics and safe manual re-run.
  window.PMD_CV_MATCHER = {
    version: '1.4.2',
    cvs: CVS,
    tracks: TRACKS,
    experience: EXPERIENCE,

    run: () => scheduleMatching('manual diagnostic run'),

    status: () => ({
      loaded: true,
      version: '1.4.2',
      selectedCV: $('cv-override')?.value || '',
      position: $('analysis-position')?.value || '',
      textLength: $('ocr-text')?.value?.length || 0
    })
  };

  console.log('PMD CV Matcher v1.4.2 loaded.');
  console.log('Event listener and button fallback registered.');
  console.log('Final CV selection is MANUAL.');

})();
