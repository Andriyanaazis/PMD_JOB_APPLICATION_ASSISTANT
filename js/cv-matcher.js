
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * CV MATCHER ENGINE — VERSION 1.4.0
 *
 * Evidence-based CV matching
 * Mandatory vs preferred requirements
 * Job responsibility comparison
 * CV recommendation with explanations
 * Manual final CV selection
 *
 * No AI API required.
 * No email sending.
 * No automatic CV selection.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initializeMatcher);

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
  // 2. EXPERIENCE EVIDENCE FROM ACTUAL CVS
  // =====================================================

  const EXPERIENCE = {

    DATA_ANALYST: [
      {
        key: 'data_analysis',
        label: 'Data analysis',
        terms: [
          'data analysis',
          'data analytics',
          'data processing',
          'analyzing historical data',
          'analyze historical data'
        ],
        evidence:
          'Analyzed historical office-supply usage data, cleaned and consolidated records, and prepared operational reporting.',
        status: 'direct'
      },

      {
        key: 'data_cleaning',
        label: 'Data cleaning and validation',
        terms: [
          'data cleaning',
          'data validation',
          'data verification',
          'vlookup',
          'xlookup',
          'data matching'
        ],
        evidence:
          'Used VLOOKUP and data-matching logic to verify records before migration. Lists VLOOKUP, XLOOKUP, Data Validation and Conditional Formatting.',
        status: 'direct'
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
        evidence:
          'Applied a 12-month moving average to forecast office-supply requirements for 2026.',
        status: 'direct'
      },

      {
        key: 'reporting',
        label: 'Reporting and dashboard',
        terms: [
          'reporting',
          'dashboard',
          'looker studio',
          'data visualization',
          'business intelligence'
        ],
        evidence:
          'Developed Looker Studio dashboards for procurement monitoring and repository progress reporting.',
        status: 'direct'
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
        evidence:
          'Maintained procurement and vendor databases and developed operational databases.',
        status: 'direct'
      },

      {
        key: 'spreadsheet',
        label: 'Microsoft Excel and Google Sheets',
        terms: [
          'excel',
          'microsoft office',
          'google sheets',
          'pivot table',
          'spreadsheet'
        ],
        evidence:
          'Lists Microsoft Excel, Google Sheets, Pivot Tables, VLOOKUP, XLOOKUP and Conditional Formatting.',
        status: 'direct'
      },

      {
        key: 'automation',
        label: 'Google Apps Script',
        terms: [
          'google apps script',
          'apps script',
          'workflow automation'
        ],
        evidence:
          'Developed an event-logistics dashboard using Google Apps Script.',
        status: 'direct'
      }
    ],


    ADMINISTRATION: [
      {
        key: 'documents',
        label: 'Document management and filing',
        terms: [
          'document management',
          'documentation',
          'digital archive',
          'digital archiving',
          'filing',
          'records management',
          'document classification'
        ],
        evidence:
          'Managed more than 1,500 physical and digital documents. Developed a Document Management System and classification/search system that reduced retrieval time from approximately 10 minutes to under 1 minute.',
        status: 'direct'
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
        evidence:
          'Maintained document repositories, procurement databases and vendor records.',
        status: 'direct'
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
        evidence:
          'Maintained procurement/vendor databases and goods-receiving records.',
        status: 'direct'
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
        evidence:
          'Managed receiving records, quality control, storage and stock movements using a Warehouse Management System.',
        status: 'direct'
      },

      {
        key: 'sop',
        label: 'SOP and workflow documentation',
        terms: [
          'sop',
          'standard operating procedure',
          'workflow',
          'document standards',
          'work instruction'
        ],
        evidence:
          'Contributed to divisional SOPs and workflows and developed document writing and formatting standards.',
        status: 'direct'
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
        evidence:
          'Used VLOOKUP and structured data matching to verify records before system migration.',
        status: 'direct'
      },

      {
        key: 'reporting',
        label: 'Administrative reporting',
        terms: [
          'reporting',
          'dashboard',
          'looker studio',
          'operational reporting'
        ],
        evidence:
          'Prepared Looker Studio dashboards for procurement progress and repository monitoring.',
        status: 'direct'
      },

      {
        key: 'spreadsheet',
        label: 'Microsoft Office and Excel',
        terms: [
          'excel',
          'microsoft office',
          'word',
          'powerpoint',
          'google sheets'
        ],
        evidence:
          'Lists Microsoft Office, Excel, Word, PowerPoint and Google Workspace.',
        status: 'direct'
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
          'building operations'
        ],
        evidence:
          'Managed office lockers, prayer room, warehouse and workspaces; coordinated facility operations.',
        status: 'direct'
      },

      {
        key: 'assets',
        label: 'Asset management',
        terms: [
          'asset management',
          'fixed assets',
          'vehicle assets',
          'office assets',
          'asset register'
        ],
        evidence:
          'Built six operational databases, including office and vehicle asset databases.',
        status: 'direct'
      },

      {
        key: 'budget',
        label: 'Budget control',
        terms: [
          'budget control',
          'budget management',
          'budget allocation',
          'budget reallocation'
        ],
        evidence:
          'Performed monthly GA budget control, prioritized expenditures and coordinated budget reallocation.',
        status: 'direct'
      },

      {
        key: 'vendor',
        label: 'Vendor management',
        terms: [
          'vendor management',
          'vendor coordination',
          'supplier management',
          'contractor'
        ],
        evidence:
          'Managed vendors and coordinated suppliers and technicians for office requirements and building maintenance.',
        status: 'direct'
      },

      {
        key: 'maintenance',
        label: 'Preventive and corrective maintenance',
        terms: [
          'preventive maintenance',
          'corrective maintenance',
          'maintenance',
          'repair'
        ],
        evidence:
          'Coordinated preventive and corrective maintenance for AC units, fans, refrigerators, vehicles and office facilities.',
        status: 'direct'
      },

      {
        key: 'inventory',
        label: 'Procurement and inventory',
        terms: [
          'procurement',
          'inventory',
          'warehouse',
          'wms',
          'stock movement',
          'goods receipt',
          'quality control'
        ],
        evidence:
          'Managed procurement planning, goods receiving, quality control, storage and stock movements using WMS.',
        status: 'direct'
      },

      {
        key: 'events',
        label: 'Events and logistics',
        terms: [
          'logistics',
          'event logistics',
          'corporate events',
          'event management',
          'mover'
        ],
        evidence:
          'Planned quarterly corporate events, mover activities, document handovers and external meetings.',
        status: 'direct'
      },

      {
        key: 'meeting',
        label: 'Meeting-room management',
        terms: [
          'meeting room',
          'room reservation',
          'space utilization',
          'space planning'
        ],
        evidence:
          'Developed a digital reservation system for five meeting rooms and managed shared workspaces.',
        status: 'direct'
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
        evidence:
          'Prepared office safety procedures based on references studied and coordinated APAR placement. No formal safety certification is claimed.',
        status: 'partial'
      },

      {
        key: 'team',
        label: 'Team coordination',
        terms: [
          'team coordination',
          'supervision',
          'office attendants',
          'driver coordination'
        ],
        evidence:
          'Coordinated daily work and monitored three Office Attendants and two drivers.',
        status: 'direct'
      },

      {
        key: 'transport',
        label: 'Transport and driver coordination',
        terms: [
          'transport supervisor',
          'hesc',
          'haulage',
          'fleet dispatch',
          'route planning',
          'transport operations',
          'driver'
        ],
        evidence:
          'Coordinated two drivers and managed vehicle assets, but the CV does not document HESC/haulage operations, dispatch or route planning.',
        status: 'partial'
      }
    ]
  };


  // =====================================================
  // 3. EDUCATION AND EXPERIENCE PROFILE
  // =====================================================

  const EDUCATION = {
    qualification: 'Bachelor of Law (Sharia Economic Law)',
    institution: 'IAIN Syekh Nurjati Cirebon',
    period: '2016–2021',
    gpa: '3.28/4.00'
  };

  const EXPERIENCE_SUMMARY = {
    DATA_ANALYST:
      'Documented data cleaning, data validation, procurement forecasting using a 12-month moving average and Looker Studio reporting. The CV does not show a dedicated Data Analyst job title.',

    ADMINISTRATION:
      'Digital Archive Staff from February 2023 to December 2024, Procurement & General Affairs Staff from January 2025 to June 2026, and General Affairs Officer from July to September 2026. These roles document substantial administrative, document and database responsibilities.',

    GENERAL_AFFAIRS:
      'Procurement & General Affairs Staff from January 2025 to June 2026 and General Affairs Officer from July to September 2026. Approximately 21 months of explicitly titled GA / Procurement & GA experience.'
  };


  // =====================================================
  // 4. JOB TRACK DETECTION
  // =====================================================

  const TITLE_PATTERNS = {
    DATA_ANALYST: [
      /\bdata analyst\b/i,
      /\bdata analytics?\b/i,
      /\bbusiness intelligence\b/i,
      /\breporting analyst\b/i
    ],

    ADMINISTRATION: [
      /\badministration officer\b/i,
      /\badministrative officer\b/i,
      /\badmin(istration)? staff\b/i,
      /\boffice administrator\b/i,
      /\bdocument controller\b/i,
      /\bdocument control\b/i
    ],

    GENERAL_AFFAIRS: [
      /\bgeneral affairs?\b/i,
      /\bga officer\b/i,
      /\bga administrator\b/i,
      /\bfacility management\b/i,
      /\basset management\b/i
    ]
  };


  // =====================================================
  // 5. REQUIREMENT CLASSIFICATION
  // =====================================================

  const HEADING_PATTERNS = {
    must: /^(requirements?|qualifications?|who we(?:'|’)re looking for|kualifikasi|persyaratan|syarat|minimum qualifications?)/i,

    preferred: /^(preferred qualifications?|preferred|nice to have|would be a plus|an advantage|nilai tambah|diutamakan|lebih disukai)/i,

    duty: /^(job description|responsibilities|what you(?:'|’)ll do|what you(?:'|’)ll work on|key responsibilities|tanggung jawab|uraian pekerjaan|deskripsi pekerjaan)/i,

    apply: /^(how to apply|apply now|cara melamar|send your|application process|selection process)/i
  };

  function cleanLine(line) {
    return line
      .replace(/^\s*(?:[•●▪◦‣*-]|\d+[.)])\s*/, '')
      .trim();
  }

  function parseRequirements(text) {
    const result = {
      must: [],
      preferred: [],
      duties: []
    };

    const lines = String(text || '')
      .replace(/\r/g, '\n')
      .split(/\n+/)
      .map(cleanLine)
      .filter(Boolean);

    let section = 'other';

    for (const line of lines) {

      if (HEADING_PATTERNS.must.test(line)) {
        section = 'must';
        continue;
      }

      if (HEADING_PATTERNS.preferred.test(line)) {
        section = 'preferred';
        continue;
      }

      if (HEADING_PATTERNS.duty.test(line)) {
        section = 'duty';
        continue;
      }

      if (HEADING_PATTERNS.apply.test(line)) {
        section = 'apply';
        continue;
      }

      if (section === 'apply') continue;

      const preferredMarker =
        /\b(preferred|preferably|nice to have|would be a plus|an advantage|a plus|desirable|diutamakan|nilai tambah|lebih disukai)\b/i.test(line);

      const mandatoryMarker =
        /\b(required|must|minimum|min\.?|at least|wajib|harus|minimal)\b/i.test(line);

      if (preferredMarker) {
        result.preferred.push(line);
      } else if (section === 'preferred') {
        result.preferred.push(line);
      } else if (section === 'duty') {
        result.duties.push(line);
      } else if (section === 'must' || mandatoryMarker) {
        result.must.push(line);
      }
    }

    result.must = [...new Set(result.must)];
    result.preferred = [...new Set(result.preferred)];
    result.duties = [...new Set(result.duties)];

    return result;
  }


  // =====================================================
  // 6. REQUIREMENT EVIDENCE MATCHING
  // =====================================================

  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findEvidence(track, line) {
    const value = normalize(line);
    const profile = EXPERIENCE[track] || [];

    return profile.filter(item =>
      item.terms.some(term =>
        value.includes(normalize(term))
      )
    );
  }

  function assessEducation(line) {
    const value = normalize(line);

    const specificField =
      /transportation management|transport management|engineering|computer science|information technology|accounting|finance|business administration|logistics|supply chain/i.test(value);

    if (specificField) {
      return {
        status: 'gap',
        evidence:
          EDUCATION.qualification +
          '. The CV degree is not the specifically requested specialist field.'
      };
    }

    if (
      /relevant field|related field|bidang terkait/i.test(value)
    ) {
      return {
        status: 'review',
        evidence:
          EDUCATION.qualification +
          '. The vacancy says relevant field but does not define the accepted majors. Confirm with the employer.'
      };
    }

    if (
      /bachelor|degree|sarjana|\bs1\b|diploma|\bd3\b|\bd4\b|\bsma\b|\bsmk\b/i.test(value)
    ) {
      return {
        status: 'supported',
        evidence:
          EDUCATION.qualification +
          ', ' + EDUCATION.institution +
          ', GPA ' + EDUCATION.gpa + '.'
      };
    }

    return null;
  }

  function assessExperience(line, track) {
    const value = normalize(line);

    const match =
      value.match(/(?:minimum|min\.?|at least)?\s*(\d+)\s*(?:-|to)\s*(\d+)\s*(?:years?|tahun)/) ||
      value.match(/(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/);

    if (
      !match &&
      !/experience|pengalaman|years? of|tahun pengalaman/i.test(value)
    ) {
      return null;
    }

    const minimum = match ? Number(match[1]) : null;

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

      return {
        status: 'gap',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The documented GA / Procurement & GA period is approximately 21 months, below a strict two-year minimum.'
      };
    }

    if (track === 'ADMINISTRATION') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The overall timeline includes GA and Procurement & GA roles, not exclusively dedicated Administration Officer employment.'
      };
    }

    if (track === 'DATA_ANALYST') {
      return {
        status: 'partial',
        evidence:
          EXPERIENCE_SUMMARY[track] +
          ' The CV documents analytical duties but not a dedicated Data Analyst job title.'
      };
    }

    return {
      status: 'review',
      evidence: 'Verify the requested role-specific experience manually.'
    };
  }

  function assessRequirement(line, track) {
    const value = normalize(line);

    if (
      /crm|customer relationship management|customer service|complaint handling|customer support|after-sales|after sales/.test(value)
    ) {
      return {
        status: 'gap',
        evidence:
          'The five registered CVs do not document dedicated CRM platform work, complaint handling or a customer-service position.'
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
      /bachelor|degree|diploma|\bsma\b|\bsmk\b|\bs1\b|\bd3\b|\bd4\b|education|pendidikan/i.test(value)
    ) {
      const result = assessEducation(line);
      if (result) return result;
    }

    if (
      /experience|pengalaman|years? of|tahun pengalaman|at least|minimum|min\.?\s*\d/i.test(value)
    ) {
      const result = assessExperience(line, track);
      if (result) return result;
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
          'The CVs describe English as Passive, not fluent or professional working proficiency.'
      };
    }

    const matches = findEvidence(track, line);

    if (!matches.length) {
      return {
        status: 'gap',
        evidence:
          'No direct evidence for this specific requirement was found in the registered CV. Add further evidence only if you genuinely have that experience.'
      };
    }

    const direct = matches.filter(
      item => item.status === 'direct'
    );

    if (direct.length) {
      return {
        status: 'supported',
        evidence: direct.map(x => x.evidence).join(' ')
      };
    }

    return {
      status: 'partial',
      evidence: matches.map(x => x.evidence).join(' ')
    };
  }


  // =====================================================
  // 7. RESPONSIBILITY COMPARISON
  // =====================================================

  function compareDuty(duty, track) {
    const matches = findEvidence(track, duty);

    if (!matches.length) {
      return {
        status: 'none',
        label: 'Not evidenced',
        evidence:
          'No matching responsibility is clearly documented in this CV profile.'
      };
    }

    const direct = matches.filter(
      x => x.status === 'direct'
    );

    const partial = matches.filter(
      x => x.status === 'partial'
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
      evidence: 'No direct CV evidence found.'
    };
  }


  // =====================================================
  // 8. ROLE DETECTION
  // =====================================================

  function detectTrack(position, text) {
    const role = String(position || '');
    const content = normalize(text);

    // These are specialist paths not directly covered
    // by the three registered CV tracks.
    if (
      /\bcrm\b|customer relationship management|customer service|customer success|after-sales|after sales|transport supervisor|hesc|haulage supervisor|fleet supervisor/i.test(role)
    ) {
      return 'NOT_DIRECTLY_COVERED';
    }

    for (const [track, patterns] of Object.entries(TITLE_PATTERNS)) {
      if (patterns.some(pattern => pattern.test(role))) {
        return track;
      }
    }

    const counts = {};

    for (const [track, config] of Object.entries(TRACKS)) {
      counts[track] = config.signals.filter(
        term => content.includes(normalize(term))
      ).length;
    }

    const sorted = Object.entries(counts)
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
  // 9. TRACK COMPARISON
  // =====================================================

  function getTrackEvidence(track, text) {
    const matches = [];

    const profile = EXPERIENCE[track] || [];
    const value = normalize(text);

    profile.forEach(item => {
      const found = item.terms.some(term =>
        value.includes(normalize(term))
      );

      if (found) {
        matches.push(item);
      }
    });

    return matches;
  }

  function scoreTrack(track, position, text, mustRequirements) {
    const config = TRACKS[track];

    const titleMatch = config.titles.some(
      pattern => pattern.test(position)
    );

    const matchedEvidence = getTrackEvidence(
      track,
      text
    );

    const requirementResults = mustRequirements.map(
      item => assessRequirement(item, track)
    );

    const directCount = matchedEvidence.filter(
      x => x.status === 'direct'
    ).length;

    const partialCount = matchedEvidence.filter(
      x => x.status === 'partial'
    ).length;

    const missing = requirementResults.filter(
      x => x.status === 'gap'
    ).length;

    const partialRequirements = requirementResults.filter(
      x => x.status === 'partial'
    ).length;

    const supported = requirementResults.filter(
      x => x.status === 'supported'
    ).length;

    return {
      track,
      titleMatch,
      matchedEvidence,
      directCount,
      partialCount,
      missing,
      partialRequirements,
      supported
    };
  }


  // =====================================================
  // 10. REGION AND CV VARIANTS
  // =====================================================

  function getCVVariants(track, region) {
    return Object.entries(CVS)
      .filter(([id, cv]) => cv.track === track)
      .map(([id, cv]) => ({
        id,
        ...cv,
        regionMatch:
          region === 'JAKARTA' || region === 'KARAWANG'
            ? region === cv.region
            : null
      }));
  }

  function regionWarning(region, track) {
    if (!region || region === 'OTHER') {
      return 'The vacancy location is outside the saved Jakarta/Karawang variants or was not identified. Choose the most suitable regional CV manually.';
    }

    if (
      track === 'DATA_ANALYST' &&
      region !== 'JAKARTA'
    ) {
      return 'Only a Jakarta-version Data Analyst CV is registered. Review its location line before use.';
    }

    return '';
  }


  // =====================================================
  // 11. UI HELPERS
  // =====================================================

  function addText(parent, tag, text, className) {
    const node = document.createElement(tag);

    node.textContent = text;

    if (className) {
      node.className = className;
    }

    parent.appendChild(node);

    return node;
  }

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
  // 12. REQUIREMENT RENDERING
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
      items.length + ' items';

    if (!items.length) {
      addText(
        container,
        'p',
        'No clearly separated requirements detected. Review the original vacancy.',
        'analysis-help'
      );

      return;
    }

    items.forEach(item => {
      const assessment = assessRequirement(
        item,
        track
      );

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
        statusLabel(assessment.status),
        'criteria-status ' + assessment.status
      );

      card.appendChild(header);

      addText(
        card,
        'div',
        assessment.evidence,
        'criteria-evidence'
      );

      container.appendChild(card);
    });
  }


  // =====================================================
  // 13. RESPONSIBILITY RENDERING
  // =====================================================

  function renderResponsibilities(items, track) {
    const container = $('experience-evidence');

    container.replaceChildren();

    if (!items.length) {
      addText(
        container,
        'p',
        'No separate responsibility section was detected. Review the job description manually.',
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

    items.slice(0, 10).forEach(duty => {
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
  // 14. RECOMMENDATION LEVEL
  // =====================================================

  function getRecommendationLevel(result, role) {
    if (role === 'NOT_DIRECTLY_COVERED') {
      return 'closest-transferable-only';
    }

    if (role === 'UNCERTAIN') {
      return 'uncertain';
    }

    if (result.missing > 0) {
      return 'potential-with-gaps';
    }

    if (
      result.titleMatch &&
      (result.directCount >= 2 || result.supported >= 1)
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
  // 15. RENDER CV RECOMMENDATIONS
  // =====================================================

  function renderRecommendations(
    results,
    region,
    role
  ) {
    const container = $('cv-recommendations');

    container.replaceChildren();

    results.forEach((item, index) => {
      const level = getRecommendationLevel(
        item,
        role
      );

      const card = document.createElement('div');

      card.className =
        'recommendation-card ' +
        (index === 0 &&
        level === 'strong-alignment'
          ? 'primary-recommendation'
          : '') +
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
        TRACKS[item.track].label,
        'recommendation-card-title'
      );

      let label = 'Alternative profile';
      let labelClass = '';

      if (level === 'strong-alignment') {
        label = 'Best-aligned profile';
        labelClass = 'best';
      } else if (level === 'potential-with-gaps') {
        label = 'Potential fit — gaps flagged';
        labelClass = 'caution';
      } else if (level === 'closest-transferable-only') {
        label = 'Closest transferable profile';
        labelClass = 'caution';
      } else {
        label = 'Limited / uncertain';
        labelClass = 'caution';
      }

      addText(
        header,
        'span',
        label,
        'recommendation-tag ' + labelClass
      );

      card.appendChild(header);

      let explanation =
        'Direct evidence groups: ' +
        item.directCount +
        '; transferable evidence groups: ' +
        item.partialCount +
        '; mandatory criteria with gaps: ' +
        item.missing + '.';

      if (item.titleMatch) {
        explanation +=
          ' The job title matches this CV track.';
      } else {
        explanation +=
          ' The job title is not a direct match; similarities are based on duties and skills.';
      }

      addText(
        card,
        'p',
        explanation,
        ''
      );

      const reasons = document.createElement('ul');

      item.matchedEvidence.slice(0, 5).forEach(evidence => {
        addText(
          reasons,
          'li',
          evidence.label + ': ' + evidence.evidence
        );
      });

      if (item.missing) {
        addText(
          reasons,
          'li',
          item.missing +
          ' mandatory requirement(s) are not evidenced. Review before applying.'
        );
      }

      card.appendChild(reasons);

      const variants = document.createElement('div');
      variants.className = 'recommendation-variants';

      getCVVariants(item.track, region).forEach(cv => {
        let text = cv.label;

        if (cv.regionMatch === true) {
          text += ' · region match';
        } else if (cv.regionMatch === false) {
          text += ' · region differs';
        } else {
          text += ' · check region';
        }

        addText(
          variants,
          'span',
          text,
          'recommendation-variant'
        );
      });

      card.appendChild(variants);

      container.appendChild(card);
    });
  }


  // =====================================================
  // 16. MAIN MATCHING ENGINE
  // =====================================================

  function runMatching() {
    const text = $('ocr-text').value.trim();

    const position = $('analysis-position').value.trim();
    const region = $('analysis-region').value;

    const sections = parseRequirements(text);

    const role = detectTrack(position, text);

    let tracksToCompare = Object.keys(TRACKS);

    let results = tracksToCompare.map(track =>
      scoreTrack(
        track,
        position,
        text,
        sections.must
      )
    );

    results.forEach(item => {
      item.level = getRecommendationLevel(
        item,
        role
      );
    });

    if (
      role === 'NOT_DIRECTLY_COVERED' ||
      role === 'UNCERTAIN'
    ) {
      results.sort((a, b) =>
        b.directCount - a.directCount ||
        b.partialCount - a.partialCount
      );

      // Do not represent unrelated tracks as a strong fit.
      results = results.map(item => {
        item.level = 'closest-transferable-only';
        return item;
      });

      results = results.filter(
        item => item.directCount + item.partialCount > 0
      );

      results = results.slice(0, 2);
    } else {
      results.sort((a, b) => {
        const rank = x =>
          x.level === 'strong-alignment' ? 4 :
          x.level === 'potential-alignment' ? 3 :
          x.level === 'potential-with-gaps' ? 2 :
          x.level === 'closest-transferable-only' ? 1 : 0;

        return rank(b) - rank(a) ||
          b.directCount - a.directCount;
      });
    }

    const comparisonTrack =
      role === 'NOT_DIRECTLY_COVERED' ||
      role === 'UNCERTAIN'
        ? (results[0]?.track || 'GENERAL_AFFAIRS')
        : role;

    // Mandatory requirements
    renderRequirements(
      'must-have-results',
      'must-have-count',
      sections.must,
      comparisonTrack
    );

    // Preferred requirements
    renderRequirements(
      'preferred-results',
      'preferred-count',
      sections.preferred,
      comparisonTrack
    );

    // Duties comparison
    renderResponsibilities(
      sections.duties,
      comparisonTrack
    );

    // Track recommendation
    renderRecommendations(
      results,
      region,
      role
    );

    // Display detected role
    $('detected-track').textContent =
      role === 'NOT_DIRECTLY_COVERED'
        ? 'Outside registered CV tracks'
        : role === 'UNCERTAIN'
          ? 'Uncertain — manual review'
          : TRACKS[role].label;

    // Overall recommendation
    if (role === 'NOT_DIRECTLY_COVERED') {
      $('match-category').textContent =
        'No direct CV track match';

      $('match-score').textContent =
        'Manual review required';

      $('match-file').textContent =
        'Only transferable experience is shown. No CV is selected or automatically recommended for submission.';

      $('match-method').textContent =
        'The job title is outside the three registered CV tracks. Review the transferable evidence and gaps carefully.';

    } else if (role === 'UNCERTAIN') {
      $('match-category').textContent =
        'No strong match identified';

      $('match-score').textContent =
        'Insufficient evidence';

      $('match-file').textContent =
        'No automatic CV recommendation. Review the job family and choose manually only if appropriate.';

      $('match-method').textContent =
        'The position could not be classified confidently as Administration, General Affairs or Data Analyst.';

    } else {
      const top = results[0];

      if (top.level === 'strong-alignment') {
        $('match-category').textContent =
          TRACKS[role].label;

        $('match-score').textContent =
          'Strong evidence alignment';

        $('match-file').textContent =
          'Recommended CV track. Choose the regional PDF manually.';

      } else if (top.level === 'potential-with-gaps') {
        $('match-category').textContent =
          'Related CV track — mandatory gaps identified';

        $('match-score').textContent =
          'Review before applying';

        $('match-file').textContent =
          'Experience is related, but one or more mandatory requirements are not evidenced.';

      } else {
        $('match-category').textContent =
          'Potential profile alignment';

        $('match-score').textContent =
          'Manual review required';

        $('match-file').textContent =
          'Some experience aligns, but the recommendation is not strong enough to assume a good fit.';
      }

      $('match-method').textContent =
        'Evidence-based rule matching. No ATS score or probability is claimed.';
    }

    // IMPORTANT:
    // Never set the final CV selection automatically.
    $('cv-override').value = '';

    const warnings = $('analysis-warnings');

    const warningMessages = Array.from(
      warnings.children
    ).map(node => node.textContent.trim()).filter(Boolean);

    if (!sections.must.length) {
      warningMessages.push(
        'No clear must-have section was detected. Review the original vacancy and classify requirements manually.'
      );
    }

    if (role === 'NOT_DIRECTLY_COVERED') {
      warningMessages.push(
        'This position is outside the three registered CV tracks. Do not force a CV match.'
      );
    }

    if (role === 'UNCERTAIN') {
      warningMessages.push(
        'The job family is uncertain. Review the job description manually.'
      );
    }

    if (!region || region === 'OTHER') {
      warningMessages.push(
        'The vacancy location is not Jakarta or Karawang. Check the domicile version of the CV manually.'
      );
    }

    warnings.replaceChildren();

    [...new Set(warningMessages)].forEach(message => {
      addText(warnings, 'li', message);
    });

    warnings.classList.toggle(
      'hidden',
      warningMessages.length === 0
    );

    $('match-reasons').innerHTML = '';

    results.slice(0, 1).forEach(item => {
      item.matchedEvidence.slice(0, 5).forEach(evidence => {
        addText(
          $('match-reasons'),
          'li',
          evidence.label + ': ' + evidence.evidence
        );
      });
    });

    $('analysis-panel').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    showToast(
      'CV matching selesai. Pilih CV final secara manual.'
    );
  }


  // =====================================================
  // 17. INITIALIZATION AND EVENT HANDLERS
  // =====================================================

  function initializeMatcher() {
    const analyzeButton = $('analyze-details-btn');
    const reanalyzeButton = $('reanalyze-btn');
    const cvSelector = $('cv-override');

    if (
      !analyzeButton ||
      !reanalyzeButton ||
      !cvSelector
    ) {
      console.error(
        'CV Matcher: Required HTML elements not found.'
      );
      return;
    }

    // app.js registers its extraction handler first.
    // This listener runs after those extracted fields are populated.
    analyzeButton.addEventListener(
      'click',
      runMatching
    );

    reanalyzeButton.addEventListener(
      'click',
      runMatching
    );

    cvSelector.addEventListener(
      'change',
      () => {
        const selected = CVS[cvSelector.value];

        if (!selected) {
          $('match-file').textContent =
            'No final CV chosen yet.';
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
          jobRegion !== selected.region
        ) {
          showToast(
            'Perhatian: wilayah pada CV berbeda dengan lokasi lowongan.'
          );
        }
      }
    );

    console.log(
      'PMD CV Matcher v1.4.0 initialized successfully.'
    );
  }

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(message) {
    const toast = $('toast');

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // Provide access to CV definitions for diagnostics.
  window.PMD_CV_MATCHER = {
    version: '1.4.0',
    cvs: CVS,
    tracks: TRACKS,
    experience: EXPERIENCE
  };

})();
