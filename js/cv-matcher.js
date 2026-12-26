
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * VERSION 1.4.1
 *
 * EVIDENCE-BASED CV MATCHING ENGINE
 *
 * 1. Mandatory vs preferred requirements
 * 2. Actual CV experience comparison
 * 3. Job responsibilities comparison
 * 4. Education and experience assessment
 * 5. CV track recommendations
 * 6. Region-based CV alternatives
 * 7. Manual final CV selection
 *
 * No AI API required.
 * No automatic CV selection.
 * No email sending.
 * No database writes.
 */

(function () {
  'use strict';

  // =====================================================
  // 1. CV DATABASE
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
  // 3. VERIFIED EXPERIENCE PROFILE
  // =====================================================

  const EXPERIENCE = {

    DATA_ANALYST: [

      {
        key: 'analysis',
        label: 'Data analysis and processing',

        terms: [
          'data analysis',
          'data analytics',
          'data processing',
          'data cleaning',
          'analyzing historical data',
          'analyze historical data'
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
          'Used VLOOKUP and structured data matching to verify records before migration; lists VLOOKUP, XLOOKUP, Data Validation and Conditional Formatting.'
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
          'pivot table'
        ],

        status: 'direct',

        evidence:
          'Lists Excel, Google Sheets, Pivot Tables, VLOOKUP, XLOOKUP and Conditional Formatting.'
      }

    ],


    ADMINISTRATION: [

      {
        key: 'documents',
        label: 'Document management and digital archiving',

        terms: [
          'document management',
          'documentation',
          'digital archive',
          'digital archiving',
          'filing',
          'records management',
          'document classification',
          'document retrieval'
        ],

        status: 'direct',

        evidence:
          'Managed 1,500+ physical and digital documents. Developed a Document Management System and classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.'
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
          'Managed receiving records, QC, storage and stock movements using a Warehouse Management System.'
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
          'Used VLOOKUP and data matching to verify records before system migration.'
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
          'office facilities',
          'building operations',
          'general affairs operations',
          'office operations'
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
          'budget control',
          'budget management',
          'budget allocation',
          'budget reallocation',
          'operational budgets',
          'cost control'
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
          'contractor management'
        ],

        status: 'direct',

        evidence:
          'Managed vendors and coordinated suppliers and technicians for office requirements and maintenance.'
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
          'team management'
        ],

        status: 'partial',

        evidence:
          'Coordinated daily activities and monitored three Office Attendants and two drivers. The CV does not establish a 2–3 year formal General Affairs Manager tenure.'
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
          'Communication and negotiation are listed as skills; operational coordination with teams, vendors and stakeholders is also documented.'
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
  // 4. OTHER DOCUMENTED PROFILE INFORMATION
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
      'Procurement & General Affairs Staff (January 2025–June 2026) and General Affairs Officer (July–September 2026). These roles provide approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };


  // =====================================================
  // 5. NORMALIZATION
  // =====================================================

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function showToast(message) {
    const toast = document.getElementById('toast');

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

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
  // 6. REQUIREMENT SECTION PARSING
  // =====================================================

  function prepareLines(text) {
    return String(text || '')
      .replace(/\r\n?/g, '\n')

      // Split common section headings even when OCR places
      // the heading and text on the same line.
      .replace(
        /\b(Job Responsibilities|Responsibilities|Key Responsibilities|Requirements|Qualifications|Preferred Qualifications|Who We're Looking For|What We're Looking For|How to Apply|Interested)\s*:/gi,
        '\n$1:\n'
      )

      // Split bullets and common OCR separators.
      .replace(/[•●▪◦‣]/g, '\n')
      .replace(/\s+[|]\s+/g, '\n')
      .replace(/\n\s*[-–—]\s*/g, '\n')

      .split(/\n+/)
      .map(line =>
        line
          .replace(/^[^A-Za-z0-9]+/, '')
          .replace(/^\s*[-–—•●▪◦]+\s*/, '')
          .trim()
      )
      .filter(Boolean);
  }


  function detectHeading(line) {
    const clean = line
      .replace(/[:：]+$/g, '')
      .trim();

    if (
      /^(job responsibilities|responsibilities|key responsibilities|what you'll do|what you will do|what you'll work on|tanggung jawab|uraian pekerjaan|deskripsi pekerjaan|your role)$/i.test(clean)
    ) {
      return 'duties';
    }

    if (
      /^(preferred qualifications|preferred|nice to have|would be a plus|an advantage|nilai tambah|diutamakan|lebih disukai)$/i.test(clean)
    ) {
      return 'preferred';
    }

    if (
      /^(requirements|requirement|qualifications|qualification|who we're looking for|who we are looking for|what we're looking for|what are we looking for|kualifikasi|persyaratan|syarat|minimum qualifications)$/i.test(clean)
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


  function isPreferredItem(line) {
    return /\b(preferred|preferably|nice to have|would be a plus|an advantage|a plus|desirable|diutamakan|nilai tambah|lebih disukai|fresh graduates?\s+(?:are\s+)?welcome|fresh graduate welcome|lulusan baru dipersilakan)\b/i.test(line);
  }


  function splitRequirements(text) {
    const result = {
      must: [],
      preferred: [],
      duties: []
    };

    const lines = prepareLines(text);

    let section = 'other';

    for (const line of lines) {
      const heading = detectHeading(line);

      if (heading) {
        section = heading;
        continue;
      }

      // Any line after an application section is not a job criterion.
      if (section === 'apply') continue;

      if (isPreferredItem(line)) {
        result.preferred.push(line);
        continue;
      }

      if (section === 'preferred') {
        result.preferred.push(line);
      } else if (section === 'duties') {
        result.duties.push(line);
      } else if (section === 'must') {
        result.must.push(line);
      } else if (
        /\b(required|must have|minimum|min\.?|at least|wajib|harus|minimal)\b/i.test(line)
      ) {
        result.must.push(line);
      }
    }

    result.must = [...new Set(result.must)];
    result.preferred = [...new Set(result.preferred)];
    result.duties = [...new Set(result.duties)];

    return result;
  }


  // =====================================================
  // 7. DETECT JOB FAMILY
  // =====================================================

  function detectJobFamily(position, text) {
    const title = String(position || '');
    const content = normalize(text);

    // Specific specialist roles outside the CV categories.
    if (
      /\bcrm\b|customer relationship management|customer service|customer success|after-sales|after sales|transport supervisor|hesc|haulage supervisor|fleet supervisor/i.test(title)
    ) {
      return 'NOT_DIRECTLY_COVERED';
    }

    // Direct title match.
    for (const [track, config] of Object.entries(TRACKS)) {
      if (config.titles.some(pattern => pattern.test(title))) {
        return track;
      }
    }

    // Fallback using multiple distinctive vacancy signals.
    const scores = {};

    for (const [track, config] of Object.entries(TRACKS)) {
      scores[track] = config.signals.filter(
        term => content.includes(normalize(term))
      ).length;
    }

    const sorted = Object.entries(scores)
      .sort((a, b) => b[1] - a[1]);

    if (
      sorted[0][1] >= 3 &&
      sorted[0][1] > sorted[1][1]
    ) {
      return sorted[0][0];
    }

    return 'UNCERTAIN';
  }


  // =====================================================
  // 8. EVIDENCE DETECTION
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

    const specificField =
      /management|business administration|industrial engineering|engineering|computer science|information technology|accounting|finance|transportation management|logistics|supply chain/i.test(value);

    const relatedField =
      /related field|relevant field|or related|or relevant|bidang terkait/i.test(value);

    if (relatedField && specificField) {
      return {
        status: 'review',

        evidence:
          EDUCATION.degree +
          ', ' + EDUCATION.institution +
          ', GPA ' + EDUCATION.gpa +
          '. The vacancy allows a related field, but the employer must determine whether this degree meets that definition.'
      };
    }

    if (
      specificField &&
      !/related field|relevant field/i.test(value)
    ) {
      return {
        status: 'gap',

        evidence:
          EDUCATION.degree +
          '. The documented major is not the explicitly stated specialist major.'
      };
    }

    if (
      /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/i.test(value)
    ) {
      return {
        status: 'supported',

        evidence:
          EDUCATION.degree +
          ', ' + EDUCATION.institution +
          ', GPA ' + EDUCATION.gpa +
          '. The degree level is documented; check any field-specific restriction separately.'
      };
    }

    return null;
  }


  // =====================================================
  // 10. EXPERIENCE DURATION ASSESSMENT
  // =====================================================

  function assessExperience(requirement, track) {
    const value = normalize(requirement);

    const managerialRequirement =
      /managerial|supervisory|manager|supervisor|leadership experience/i.test(value);

    const match =
      value.match(/(?:minimum|min\.?|at least)?\s*(\d+)\s*[-–]\s*(\d+)\s*(?:years?|tahun)/) ||
      value.match(/(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/);

    if (!match && !/experience|pengalaman|years? of|tahun pengalaman/i.test(value)) {
      return null;
    }

    const minimum = match ? Number(match[1]) : null;

    // Managerial years are not documented by the CV.
    // Team coordination exists, but its duration in a formal
    // managerial post is not stated.
    if (managerialRequirement) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. However, it does not establish the requested 2–3 years of formal managerial or supervisory tenure.'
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
            ' The explicitly titled GA / Procurement & GA period is approximately 21 months, slightly below two complete years.'
        };
      }

      return {
        status: 'gap',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The documented explicitly titled GA / Procurement & GA period is approximately 21 months, below the stated minimum of ' + minimum + ' years. Earlier archive work provides transferable documentation experience but is not counted as dedicated GA tenure.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The career timeline includes substantial administrative responsibilities, but not all employment months were in a dedicated Administration Officer position.'
      };
    }

    if (track === 'DATA_ANALYST') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' Analytical duties are documented, but dedicated Data Analyst job-title tenure is not established.'
      };
    }

    return {
      status: 'review',
      evidence: 'Verify role-specific experience manually.'
    };
  }


  // =====================================================
  // 11. ASSESS INDIVIDUAL REQUIREMENT
  // =====================================================

  function assessRequirement(requirement, track) {
    const value = normalize(requirement);

    // CRM and customer service are not established in the CVs.
    if (
      /crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The registered CVs do not document dedicated CRM platform administration, complaint handling or a customer-service position.'
      };
    }

    // HESC and specialist transport operations.
    if (
      /hesc|haulage|transport supervisor|fleet dispatch|route planning|transport operations/.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of two drivers and vehicle asset management, but not HESC/haulage operations, dispatch or route planning.'
      };
    }

    // Formal management experience.
    if (
      /managerial|supervisory|supervision|leadership experience/i.test(value) &&
      /years?|tahun|experience|pengalaman/i.test(value)
    ) {
      return {
        status: 'partial',
        evidence:
          'The GA CV documents coordination of three Office Attendants and two drivers. The duration of formal managerial responsibility is not established.'
      };
    }

    // Education.
    if (
      /bachelor|degree|diploma|\bsma\b|\bsmk\b|\bs1\b|\bd3\b|\bd4\b|education|pendidikan/i.test(value)
    ) {
      const result = assessEducation(requirement);

      if (result) return result;
    }

    // Experience duration.
    if (
      /experience|pengalaman|years? of|tahun pengalaman|at least|minimum|min\.?\s*\d/i.test(value)
    ) {
      const result = assessExperience(
        requirement,
        track
      );

      if (result) return result;
    }

    // Fluent English requirement.
    if (
      /fluent in english|fluent english|business-level english|professional working proficiency|fasih berbahasa inggris/i.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The CVs describe English as Passive. Fluent or business-level English is not evidenced.'
      };
    }

    // General English requirement.
    if (/english|bahasa inggris/i.test(value)) {
      return {
        status: 'partial',
        evidence:
          'The CVs describe English as Passive. Confirm the required proficiency level.'
      };
    }

    // Leadership and soft skills.
    if (
      /leadership|lead.*team|develop.*team|supervise.*team|interpersonal/i.test(value)
    ) {
      if (track === 'GENERAL_AFFAIRS') {
        return {
          status: 'partial',
          evidence:
            'The GA CV documents coordination of three Office Attendants and two drivers. Formal multi-year managerial leadership tenure is not documented.'
        };
      }
    }

    if (/work independently|independently|manage multiple priorities/i.test(value)) {
      return {
        status: 'review',
        evidence:
          'The CV describes operational responsibilities, but independent working and multiple-priority management are not separately quantified. Verify with concrete examples.'
      };
    }

    // Determine direct/transferable skill evidence.
    const matches = findEvidence(
      track,
      requirement
    );

    if (!matches.length) {
      return {
        status: 'gap',
        evidence:
          'No direct evidence for this criterion was found in the registered CV. This does not prove the skill is absent; add supporting experience only if accurate.'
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
  // 12. JOB DUTY COMPARISON
  // =====================================================

  function compareDuty(duty, track) {
    const value = normalize(duty);

    // GA-specific duties requiring more senior scope.
    if (
      /oversee|manage all general affairs|lead.*general affairs|ga operations/i.test(value)
    ) {
      if (track === 'GENERAL_AFFAIRS') {
        return {
          status: 'transfer',
          label: 'Transferable experience',
          evidence:
            'The CV documents Procurement & General Affairs Staff and General Affairs Officer responsibilities. Department-wide managerial ownership is not established.'
        };
      }
    }

    // Vendor selection, negotiation and evaluation.
    if (
      /vendor selection|vendor performance evaluation|supplier evaluation|negotiate.*vendor|vendor negotiation/i.test(value)
    ) {
      return {
        status: 'transfer',
        label: 'Partial evidence',
        evidence:
          'Vendor and supplier coordination is documented. Formal vendor selection, negotiation outcomes and performance-evaluation responsibility need further evidence.'
      };
    }

    // Permits and licensing.
    if (
      /permits?|licenses?|licensing|operational compliance|regulatory compliance/i.test(value)
    ) {
      return {
        status: 'none',
        label: 'Not evidenced',
        evidence:
          'Company permit, license and regulatory-compliance management is not clearly documented in the registered CVs.'
      };
    }

    // Managerial development and formal team leadership.
    if (
      /lead|supervise|develop.*team|team leadership/i.test(value)
    ) {
      if (track === 'GENERAL_AFFAIRS') {
        return {
          status: 'transfer',
          label: 'Transferable experience',
          evidence:
            'Coordinated three Office Attendants and two drivers. Formal management tenure and direct career-development responsibilities are not established.'
        };
      }
    }

    const matches = findEvidence(
      track,
      duty
    );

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
  // 14. HTML RENDERING
  // =====================================================

  function renderRequirementList(
    containerId,
    countId,
    items,
    track
  ) {
    const container = document.getElementById(containerId);
    const count = document.getElementById(countId);

    container.replaceChildren();

    count.textContent =
      items.length + (items.length === 1 ? ' item' : ' items');

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate requirement was detected in this category. Check the original vacancy text.',
        'analysis-help'
      );
      return;
    }

    items.forEach(item => {
      const result = assessRequirement(
        item,
        track
      );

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
  // 15. RENDER JOB RESPONSIBILITIES
  // =====================================================

  function renderDutyList(items, track) {
    const container = document.getElementById('experience-evidence');

    container.replaceChildren();

    if (!items.length) {
      addText(
        container,
        'p',
        'No responsibilities section was detected. Review the original job description.',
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
      const result = compareDuty(
        duty,
        track
      );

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
  // 16. CV TRACK SCORE
  // =====================================================

  function scoreTrack(
    track,
    position,
    fullText,
    requirements
  ) {
    const config = TRACKS[track];

    const titleMatch = config.titles.some(
      pattern => pattern.test(position)
    );

    const matched = EXPERIENCE[track].filter(item =>
      item.terms.some(term =>
        normalize(fullText).includes(normalize(term))
      )
    );

    const assessments = requirements.map(item =>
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
      ).length
    };
  }


  // =====================================================
  // 17. RECOMMENDATION LEVEL
  // =====================================================

  function recommendationLevel(result, detectedTrack) {
    if (detectedTrack === 'NOT_DIRECTLY_COVERED') {
      return 'closest-transferable-only';
    }

    if (detectedTrack === 'UNCERTAIN') {
      return 'uncertain';
    }

    if (
      result.missing > 0 ||
      result.partialRequirements > 0
    ) {
      return 'potential-with-gaps';
    }

    if (
      result.titleMatch &&
      (result.directCount >= 2 || result.supported > 0)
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
  // 18. CV REGION VARIANTS
  // =====================================================

  function getCVVariants(track, region) {
    return TRACKS[track].cvIds.map(id => {
      const cv = CVS[id];

      let regionMatch = null;

      if (region === 'JAKARTA' || region === 'KARAWANG') {
        regionMatch = cv.region === region;
      }

      return {
        id,
        ...cv,
        regionMatch
      };
    });
  }


  // =====================================================
  // 19. RENDER CV RECOMMENDATIONS
  // =====================================================

  function renderRecommendations(
    results,
    region,
    detectedTrack
  ) {
    const container = document.getElementById('cv-recommendations');
    container.replaceChildren();

    if (!results.length) {
      addText(
        container,
        'p',
        'No CV profile has sufficient documented evidence for a recommendation.',
        'analysis-help'
      );
      return;
    }

    results.forEach((result, index) => {
      const level = recommendationLevel(
        result,
        detectedTrack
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
            ? ' no-strong-match'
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
      let badgeStyle = '';

      if (level === 'strong-alignment') {
        badge = 'Best-aligned profile';
        badgeStyle = 'best';
      } else if (level === 'potential-with-gaps') {
        badge = 'Potential fit — gaps flagged';
        badgeStyle = 'caution';
      } else if (level === 'closest-transferable-only') {
        badge = 'Closest transferable profile';
        badgeStyle = 'caution';
      } else {
        badge = 'Limited / uncertain';
        badgeStyle = 'caution';
      }

      addText(
        header,
        'span',
        badge,
        'recommendation-tag ' + badgeStyle
      );

      card.appendChild(header);

      let explanation =
        'Direct evidence groups: ' +
        result.directCount +
        '; transferable groups: ' +
        result.partialCount +
        '; must-have items not evidenced: ' +
        result.missing +
        '; partial must-have items: ' +
        result.partialRequirements +
        '. ';

      explanation += result.titleMatch
        ? 'The job title directly matches this profile.'
        : 'The title is not a direct match; similarities are based on tasks and skills.';

      addText(card, 'p', explanation);

      const list = document.createElement('ul');

      result.matched.slice(0, 6).forEach(item => {
        addText(
          list,
          'li',
          item.label + ': ' + item.evidence
        );
      });

      if (result.missing) {
        addText(
          list,
          'li',
          result.missing +
          ' mandatory requirement(s) are not evidenced. Review before applying.'
        );
      }

      if (result.partialRequirements) {
        addText(
          list,
          'li',
          result.partialRequirements +
          ' mandatory requirement(s) have partial or transferable evidence.'
        );
      }

      card.appendChild(list);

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
  // 20. OVERALL RECOMMENDATION
  // =====================================================

  function renderOverallRecommendation(track, results) {
    const best = results[0];

    if (track === 'NOT_DIRECTLY_COVERED') {
      $('match-category').textContent =
        'No direct CV track match';

      $('match-score').textContent =
        'Manual review required';

      $('match-file').textContent =
        'Transferable experience only. No CV is automatically selected.';

      $('match-method').textContent =
        'The job title is outside the three registered CV tracks. Review transferable skills and qualification gaps.';

      return;
    }

    if (track === 'UNCERTAIN') {
      $('match-category').textContent =
        'No strong match identified';

      $('match-score').textContent =
        'Insufficient evidence';

      $('match-file').textContent =
        'No automatic CV recommendation. Review the vacancy and choose manually only if appropriate.';

      $('match-method').textContent =
        'The position could not be classified confidently into the registered CV tracks.';

      return;
    }

    if (!best) {
      $('match-category').textContent =
        'No CV recommendation';

      $('match-score').textContent =
        'Insufficient evidence';

      $('match-file').textContent =
        'Review the job description and CV profiles manually.';

      return;
    }

    const level = recommendationLevel(best, track);

    $('match-category').textContent =
      TRACKS[track].label;

    if (level === 'strong-alignment') {
      $('match-score').textContent =
        'Strong evidence alignment';

      $('match-file').textContent =
        'The CV track aligns with the vacancy. Choose the regional PDF manually.';

    } else if (level === 'potential-with-gaps') {
      $('match-score').textContent =
        'Potential fit — gaps identified';

      $('match-file').textContent =
        'Related experience is documented, but at least one required qualification needs further review.';

    } else {
      $('match-score').textContent =
        'Manual review required';

      $('match-file').textContent =
        'Some skills align, but the evidence does not establish a strong fit.';
    }

    $('match-method').textContent =
      'Evidence-based CV comparison. No ATS score, probability or automated hiring prediction is claimed.';
  }


  // =====================================================
  // 21. WARNINGS
  // =====================================================

  function renderWarnings(track, region, requirements) {
    const container = $('analysis-warnings');

    const warnings = [
      ...(window.PMD_EXTRACTION_WARNINGS || [])
    ];

    if (!requirements.must.length) {
      warnings.push(
        'No must-have section was detected. Check the original vacancy and add the mandatory criteria before relying on this assessment.'
      );
    }

    if (track === 'NOT_DIRECTLY_COVERED') {
      warnings.push(
        'The role is outside the three registered CV tracks. Do not force a CV recommendation.'
      );
    }

    if (track === 'UNCERTAIN') {
      warnings.push(
        'The job family is uncertain. Review the title and responsibilities manually.'
      );
    }

    if (!region || region === 'OTHER') {
      warnings.push(
        'The vacancy location is not Jakarta or Karawang, or was not detected. Verify the CV region and domicile manually.'
      );
    }

    if (track === 'DATA_ANALYST' && region && region !== 'JAKARTA') {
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
  // 22. MAIN MATCHING PROCESS
  // =====================================================

  function runMatching(event) {
    const detail = event && event.detail ? event.detail : {};

    const text = $('ocr-text').value.trim();
    const position = $('analysis-position').value.trim();
    const region = $('analysis-region').value;

    if (text.length < 20) {
      showToast('Teks lowongan belum cukup untuk dianalisis.');
      return;
    }

    const requirements = splitRequirements(text);
    const track = detectJobFamily(position, text);

    let results = Object.keys(TRACKS).map(key =>
      scoreTrack(
        key,
        position,
        text,
        requirements.must
      )
    );

    // For unsupported/specialist roles, show only genuine
    // transferable profiles and never force a match.
    if (
      track === 'NOT_DIRECTLY_COVERED' ||
      track === 'UNCERTAIN'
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
      results = results.sort((a, b) => {
        const rank = item => {
          const level = recommendationLevel(item, track);

          if (level === 'strong-alignment') return 4;
          if (level === 'potential-with-gaps') return 3;
          if (level === 'potential-alignment') return 2;
          return 1;
        };

        return rank(b) - rank(a) ||
          b.directCount - a.directCount;
      });
    }

    const assessmentTrack =
      track === 'NOT_DIRECTLY_COVERED' ||
      track === 'UNCERTAIN'
        ? (results[0] ? results[0].track : 'GENERAL_AFFAIRS')
        : track;

    // Must-have requirements.
    renderRequirementList(
      'must-have-results',
      'must-have-count',
      requirements.must,
      assessmentTrack
    );

    // Preferred qualifications.
    renderRequirementList(
      'preferred-results',
      'preferred-count',
      requirements.preferred,
      assessmentTrack
    );

    // Responsibility comparison.
    renderDutyList(
      requirements.duties,
      assessmentTrack
    );

    // Detected family.
    $('detected-track').textContent =
      track === 'NOT_DIRECTLY_COVERED'
        ? 'Outside registered CV tracks'
        : track === 'UNCERTAIN'
          ? 'Uncertain — manual review required'
          : TRACKS[track].label;

    // Recommendations and overall result.
    renderRecommendations(results, region, track);

    renderOverallRecommendation(track, results);

    renderWarnings(track, region, requirements);

    // Explain the top recommendation.
    const reasonContainer = $('match-reasons');

    reasonContainer.replaceChildren();

    if (results.length) {
      const top = results[0];

      top.matched.slice(0, 5).forEach(item => {
        addText(
          reasonContainer,
          'li',
          item.label + ': ' + item.evidence
        );
      });

      if (top.missing) {
        addText(
          reasonContainer,
          'li',
          top.missing +
          ' mandatory requirement(s) are not evidenced.'
        );
      }

      if (top.partialRequirements) {
        addText(
          reasonContainer,
          'li',
          top.partialRequirements +
          ' mandatory requirement(s) have partial evidence.'
        );
      }
    } else {
      addText(
        reasonContainer,
        'li',
        'No documented experience sufficiently matches the vacancy.'
      );
    }

    // CRITICAL:
    // CV selection remains empty until the user selects a file.
    $('cv-override').value = '';

    $('match-file').dataset.selected = '';

    $('analysis-panel').classList.remove('hidden');

    $('analysis-panel').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    console.log('PMD MATCHING RESULT', {
      vacancy: detail,
      detectedTrack: track,
      mandatory: requirements.must,
      preferred: requirements.preferred,
      responsibilities: requirements.duties,
      recommendations: results
    });

    showToast(
      'CV matching selesai. Silakan tinjau hasil dan pilih CV secara manual.'
    );
  }


  // =====================================================
  // 23. MANUAL CV SELECTION
  // =====================================================

  function handleManualCVSelection() {
    const id = $('cv-override').value;

    const selected = CVS[id];

    if (!selected) {
      $('match-file').textContent =
        'No final CV selected yet.';
      return;
    }

    $('match-file').textContent =
      'Your manual choice: ' +
      selected.label +
      ' · ' +
      selected.filename;

    const jobRegion = $('analysis-region').value;

    if (
      jobRegion &&
      jobRegion !== 'OTHER' &&
      selected.region !== jobRegion
    ) {
      showToast(
        'Perhatian: wilayah CV berbeda dengan lokasi lowongan.'
      );
    }
  }


  // =====================================================
  // 24. INITIALIZATION — SYNCHRONIZED WITH APP.JS
  // =====================================================

  document.addEventListener('DOMContentLoaded', () => {

    // This is the key fix:
    // app.js registers its DOMContentLoaded handler first.
    // It fills all extracted fields and dispatches
    // pmd:vacancy-extracted after extraction.
    //
    // We listen for that event instead of competing
    // for the same button click.

    document.addEventListener(
      'pmd:vacancy-extracted',
      runMatching
    );

    const selector = $('cv-override');

    if (selector) {
      selector.addEventListener(
        'change',
        handleManualCVSelection
      );
    }

    console.log(
      'PMD CV Matcher v1.4.1 initialized.'
    );

    console.log(
      'Matching will run after vacancy extraction completes.'
    );

    console.log(
      'Final CV selection is MANUAL.'
    );

  });


  // =====================================================
  // 25. DEBUG ACCESS
  // =====================================================

  window.PMD_CV_MATCHER = {
    version: '1.4.1',
    cvs: CVS,
    tracks: TRACKS,
    experience: EXPERIENCE,
    education: EDUCATION
  };

})();
