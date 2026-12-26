
/**
 * PMD JOB APPLICATION ASSISTANT
 * APP VERSION 1.4.4
 *
 * Complete OCR and vacancy extraction module.
 * Supports JPG, JPEG, PNG and PDF.
 *
 * No AI API required.
 * No email sending in this module.
 */

(function () {
  'use strict';

  const VERSION = '1.4.4';

  // DOM helper: deliberately does not depend on jQuery.
  const byId = id => document.getElementById(id);

  window.PMD_APP_VERSION = VERSION;
  window.PMD_GET_ELEMENT = byId;
  window.$ = byId;

  const CONFIG = {
    MAX_FILE_SIZE: 10 * 1024 * 1024,
    MAX_PDF_PAGES: 5,
    OCR_LANGUAGE: 'eng+ind',
    MAX_IMAGE_DIMENSION: 2600,

    WORKER_PATH:
      'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',

    CORE_PATH:
      'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.0.0',

    LANG_PATH:
      'https://tessdata.projectnaptha.com/4.0.0'
  };

  let selectedFile = null;
  let worker = null;
  let processing = false;

  const $ = byId;

  // =====================================================
  // UTILITIES
  // =====================================================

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

  function updateProgress(message, percentage) {
    const status = $('ocr-status');
    const bar = $('ocr-progress-fill');

    if (status) status.textContent = message;

    if (bar && percentage !== undefined) {
      bar.style.width =
        Math.max(0, Math.min(100, percentage)) + '%';
    }
  }

  function normalizeText(text) {
    return String(text || '')
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function getLines(text) {
    return normalizeText(text)
      .split(/\n+/)
      .map(x => x.trim())
      .filter(Boolean);
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';

    if (bytes < 1048576) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }

    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function setField(id, value) {
    const field = $(id);
    if (!field || value === undefined || value === null) return;

    if (field.tagName === 'SELECT') {
      const normalized = String(value)
        .toLowerCase()
        .replace(/[_-]+/g, ' ')
        .trim();

      const option = Array.from(field.options).find(item => {
        const optionValue = item.value
          .toLowerCase()
          .replace(/[_-]+/g, ' ')
          .trim();

        const optionText = item.textContent
          .toLowerCase()
          .replace(/[_-]+/g, ' ')
          .trim();

        return optionValue === normalized ||
          optionText === normalized;
      });

      if (option) field.value = option.value;
      return;
    }

    field.value = value;
  }

  // =====================================================
  // INITIALIZATION
  // =====================================================

  function initialize() {
    const required = [
      'vacancy-file',
      'file-preview',
      'file-name',
      'file-size',
      'upload-area',
      'analyze-btn',
      'remove-file',
      'ocr-result-panel',
      'ocr-status',
      'ocr-progress-fill',
      'ocr-text',
      'ocr-meta',
      'copy-ocr-btn',
      'analyze-details-btn',
      'analysis-panel',
      'toast'
    ];

    const missing = required.filter(id => !$(id));

    if (missing.length) {
      console.error(
        'PMD APP: Missing HTML elements:',
        missing
      );
      return;
    }

    bindUploadEvents();
    bindOCRButtons();
    bindNavigation();

    console.log(
      'PMD Job Application Assistant v' +
      VERSION +
      ' ready.'
    );
  }

  // =====================================================
  // FILE VALIDATION
  // =====================================================

  function validateFile(file) {
    if (!file) {
      return {
        valid: false,
        message: 'Please select a file.'
      };
    }

    const extension = file.name
      .split('.')
      .pop()
      .toLowerCase();

    if (!['jpg', 'jpeg', 'png', 'pdf'].includes(extension)) {
      return {
        valid: false,
        message: 'Supported formats: JPG, JPEG, PNG and PDF.'
      };
    }

    if (!file.size) {
      return {
        valid: false,
        message: 'File is empty.'
      };
    }

    if (file.size > CONFIG.MAX_FILE_SIZE) {
      return {
        valid: false,
        message: 'Maximum file size is 10 MB.'
      };
    }

    return {
      valid: true,
      extension
    };
  }

  // =====================================================
  // UPLOAD HANDLING
  // =====================================================

  function selectFile(file) {
    if (processing) {
      showToast('Please wait for OCR to finish.');
      return;
    }

    const validation = validateFile(file);

    if (!validation.valid) {
      showToast(validation.message);
      return;
    }

    selectedFile = file;

    $('file-name').textContent = file.name;
    $('file-size').textContent = formatFileSize(file.size);

    $('file-preview').classList.remove('hidden');

    $('analyze-btn').disabled = false;
    $('analyze-btn').textContent = 'Analyze Job Vacancy →';

    $('ocr-result-panel').classList.add('hidden');
    $('analysis-panel').classList.add('hidden');

    $('ocr-text').value = '';
    $('ocr-meta').textContent = 'No text extracted';

    $('analyze-details-btn').disabled = true;

    if ($('verify-contacts')) {
      $('verify-contacts').checked = false;
    }

    window.PMD_EXTRACTION_WARNINGS = [];

    window.PMD_LAST_VACANCY = null;

    updateProgress('Waiting for OCR process...', 0);

    showToast('File successfully selected.');
  }

  function bindUploadEvents() {
    $('vacancy-file').addEventListener('change', event => {
      if (event.target.files[0]) {
        selectFile(event.target.files[0]);
      }
    });

    const upload = $('upload-area');

    upload.addEventListener('dragover', event => {
      event.preventDefault();
      upload.classList.add('drag-active');
    });

    upload.addEventListener('dragleave', () => {
      upload.classList.remove('drag-active');
    });

    upload.addEventListener('drop', event => {
      event.preventDefault();
      upload.classList.remove('drag-active');

      if (event.dataTransfer.files[0]) {
        selectFile(event.dataTransfer.files[0]);
      }
    });

    $('remove-file').addEventListener('click', async () => {
      if (processing) {
        showToast('Please wait for OCR to finish.');
        return;
      }

      selectedFile = null;

      $('vacancy-file').value = '';

      $('file-preview').classList.add('hidden');
      $('ocr-result-panel').classList.add('hidden');
      $('analysis-panel').classList.add('hidden');

      $('analyze-btn').disabled = true;

      await cleanupWorker();

      showToast('File removed.');
    });
  }

  // =====================================================
  // OCR ENGINE
  // =====================================================

  async function createWorker() {
    if (worker) return worker;

    if (!window.Tesseract) {
      throw new Error(
        'Tesseract.js was not loaded. Check internet connection.'
      );
    }

    updateProgress('Initializing OCR engine...', 0);

    worker = await window.Tesseract.createWorker(
      CONFIG.OCR_LANGUAGE,
      1,
      {
        workerPath: CONFIG.WORKER_PATH,
        corePath: CONFIG.CORE_PATH,
        langPath: CONFIG.LANG_PATH,

        logger: message => {
          if (message.status === 'recognizing text') {
            updateProgress(
              'Reading vacancy text...',
              (message.progress || 0) * 100
            );
          } else if (message.status) {
            updateProgress('OCR: ' + message.status);
          }
        }
      }
    );

    return worker;
  }

  async function recognizeCanvas(canvas) {
    const engine = await createWorker();
    const result = await engine.recognize(canvas);

    return {
      text: (result.data.text || '').trim(),
      confidence: Number(result.data.confidence || 0)
    };
  }

  // =====================================================
  // IMAGE PREPARATION
  // =====================================================

  async function prepareImage(file) {
    const bitmap = await createImageBitmap(file);

    const maxDimension = Math.max(
      bitmap.width,
      bitmap.height
    );

    const scale = Math.min(
      2,
      CONFIG.MAX_IMAGE_DIMENSION / maxDimension
    );

    const canvas = document.createElement('canvas');

    canvas.width = Math.max(
      1,
      Math.round(bitmap.width * scale)
    );

    canvas.height = Math.max(
      1,
      Math.round(bitmap.height * scale)
    );

    const context = canvas.getContext('2d');

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.filter = 'contrast(1.08)';

    context.drawImage(
      bitmap,
      0,
      0,
      canvas.width,
      canvas.height
    );

    context.filter = 'none';

    bitmap.close();

    return canvas;
  }

  // =====================================================
  // IMAGE OCR
  // =====================================================

  async function processImage(file) {
    updateProgress('Preparing image...', 0);

    const canvas = await prepareImage(file);
    const result = await recognizeCanvas(canvas);

    canvas.width = 0;
    canvas.height = 0;

    return {
      text: result.text,
      confidence: result.confidence,
      source: 'Image OCR',
      pagesProcessed: 1
    };
  }

  // =====================================================
  // PDF OCR
  // =====================================================

  async function processPDF(file) {
    if (!window.pdfjsLib) {
      throw new Error('PDF.js was not loaded.');
    }

    updateProgress('Opening PDF...', 0);

    const buffer = await file.arrayBuffer();

    const pdf = await window.pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    const totalPages = Math.min(
      pdf.numPages,
      CONFIG.MAX_PDF_PAGES
    );

    const output = [];

    let digitalPages = 0;
    let scannedPages = 0;
    let confidenceTotal = 0;

    for (let number = 1; number <= totalPages; number++) {
      updateProgress(
        'Processing PDF page ' + number +
        ' of ' + totalPages,
        ((number - 1) / totalPages) * 100
      );

      const page = await pdf.getPage(number);
      const content = await page.getTextContent();

      const digitalText = content.items
        .map(item =>
          item.str + (item.hasEOL ? '\n' : ' ')
        )
        .join('')
        .trim();

      if (digitalText.replace(/\s/g, '').length >= 25) {
        digitalPages++;

        output.push(
          '--- PAGE ' + number + ' ---\n' +
          digitalText
        );
      } else {
        scannedPages++;

        const viewport = page.getViewport({
          scale: 2
        });

        const canvas = document.createElement('canvas');

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);

        const context = canvas.getContext('2d');

        await page.render({
          canvasContext: context,
          viewport
        }).promise;

        const result = await recognizeCanvas(canvas);

        confidenceTotal += result.confidence;

        output.push(
          '--- PAGE ' + number + ' ---\n' +
          result.text
        );

        canvas.width = 0;
        canvas.height = 0;
      }
    }

    if (pdf.numPages > totalPages) {
      output.push(
        '[Only the first ' + totalPages +
        ' of ' + pdf.numPages +
        ' pages were processed.]'
      );
    }

    return {
      text: output.join('\n\n'),

      confidence: scannedPages
        ? confidenceTotal / scannedPages
        : 100,

      source: 'PDF extraction + OCR',
      pagesProcessed: totalPages,
      scannedPages,
      digitalPages
    };
  }

  async function cleanupWorker() {
    if (!worker) return;

    const current = worker;
    worker = null;

    try {
      await current.terminate();
    } catch (error) {
      console.warn('OCR worker cleanup:', error);
    }
  }

  // =====================================================
  // RUN OCR
  // =====================================================

  async function runOCR() {
    if (!selectedFile || processing) return;

    const validation = validateFile(selectedFile);

    if (!validation.valid) {
      showToast(validation.message);
      return;
    }

    processing = true;

    $('analyze-btn').disabled = true;
    $('remove-file').disabled = true;

    $('analyze-btn').textContent = 'Processing OCR...';

    $('ocr-result-panel').classList.remove('hidden');
    $('analysis-panel').classList.add('hidden');

    $('ocr-text').value = '';
    $('ocr-meta').textContent = 'Processing...';

    $('analyze-details-btn').disabled = true;

    try {
      const result = validation.extension === 'pdf'
        ? await processPDF(selectedFile)
        : await processImage(selectedFile);

      const text = normalizeText(result.text);

      if (text.length < 10) {
        throw new Error(
          'No usable text was recognized. Try a clearer image.'
        );
      }

      $('ocr-text').value = text;

      let metadata =
        result.source +
        ' · Confidence: ' +
        result.confidence.toFixed(1) +
        '%';

      metadata +=
        ' · ' + result.pagesProcessed + ' page(s)';

      if (typeof result.scannedPages === 'number') {
        metadata +=
          ' · ' + result.scannedPages + ' scanned' +
          ' · ' + result.digitalPages + ' digital';
      }

      $('ocr-meta').textContent = metadata;

      updateProgress(
        'OCR completed. Review and correct extracted text.',
        100
      );

      $('analyze-details-btn').disabled = false;

      showToast('OCR completed. Review the extracted text.');

      $('ocr-result-panel').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    } catch (error) {
      console.error('PMD OCR ERROR:', error);

      updateProgress('OCR failed: ' + error.message);

      $('ocr-meta').textContent = 'Processing failed';

      showToast('OCR failed: ' + error.message);

    } finally {
      await cleanupWorker();

      processing = false;

      $('analyze-btn').disabled = false;
      $('remove-file').disabled = false;

      $('analyze-btn').textContent = 'Analyze Job Vacancy →';
    }
  }

  // =====================================================
  // TEXT MATCHING HELPERS
  // =====================================================

  function firstMatch(text, patterns) {
    for (const pattern of patterns) {
      const match = text.match(pattern);

      if (match && match[1]) {
        return match[1].trim();
      }
    }

    return '';
  }

  // =====================================================
  // COMPANY EXTRACTION
  // =====================================================

  function extractCompany(text) {
    const explicit = firstMatch(text, [
      /(?:company|employer|company name|perusahaan)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) return explicit;

    for (const line of getLines(text)) {
      const match = line.match(
        /\bPT\.?\s+[A-Z][A-Za-z0-9&.'-]*(?:\s+[A-Z][A-Za-z0-9&.'-]*){0,5}/
      );

      if (match) return match[0].trim();
    }

    return '';
  }

  // =====================================================
  // POSITION EXTRACTION
  // =====================================================

  function extractPosition(text) {
    const titles = [
      'General Affairs Manager',
      'General Affairs Supervisor',
      'General Affairs Officer',
      'General Affairs Administrator',
      'Administration Officer',
      'Administrative Officer',
      'Administration Manager',
      'Document Controller',
      'Document Control Officer',
      'Data Analyst',
      'Reporting Analyst',
      'Customer Relationship Management',
      'CRM Specialist',
      'HESC Transport Supervisor',
      'Transport Supervisor',
      'Procurement Officer',
      'Facility Manager',
      'Facility Management Officer'
    ];

    for (const title of titles) {
      const escaped = title.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      const pattern = new RegExp(
        '\\b' + escaped + '\\b',
        'i'
      );

      if (pattern.test(text)) {
        return title;
      }
    }

    return firstMatch(text, [
      /(?:position|job title|job vacancy|posisi|jabatan)\s*[:\-–—]\s*([^\n]+)/i
    ]);
  }

  // =====================================================
  // LOCATION EXTRACTION
  // =====================================================

  function extractLocation(text) {
    const explicit = firstMatch(text, [
      /(?:job location|work location|location|lokasi|penempatan)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) {
      return explicit.replace(/[.,;]+$/, '').trim();
    }

    const cities = [
      'Jakarta',
      'Karawang',
      'Bandung',
      'Bogor',
      'Bekasi',
      'Tangerang',
      'Depok',
      'Surabaya',
      'Semarang',
      'Cikarang',
      'Sentul'
    ];

    for (const city of cities) {
      if (new RegExp('\\b' + city + '\\b', 'i').test(text)) {
        return city;
      }
    }

    return '';
  }

  // =====================================================
  // LANGUAGE EXTRACTION
  // =====================================================

  function detectLanguage(text) {
    const value = text.toLowerCase();

    const english = [
      'requirements',
      'responsibilities',
      'qualifications',
      'experience',
      'education',
      'job description',
      'how to apply',
      'apply now',
      'fresh graduate',
      'minimum',
      'bachelor',
      'preferred'
    ];

    const indonesian = [
      'persyaratan',
      'kualifikasi',
      'pengalaman',
      'pendidikan',
      'tanggung jawab',
      'lowongan kerja',
      'cara melamar',
      'dibutuhkan',
      'penempatan',
      'minimal',
      'lulusan baru',
      'diutamakan'
    ];

    const count = list => list.reduce(
      (total, term) =>
        total + (value.includes(term) ? 1 : 0),
      0
    );

    const en = count(english);
    const id = count(indonesian);

    if (en > id) return 'ENGLISH';
    if (id > en) return 'INDONESIAN';

    return 'UNKNOWN';
  }

  // =====================================================
  // EXPERIENCE EXTRACTION
  // =====================================================

  function extractExperience(text) {
    const range = text.match(
      /(?:minimum|min\.?|at least)?\s*(\d+)\s*[-–]\s*(\d+)\s*(?:years?|tahun)/i
    );

    if (range) {
      return range[1] + '–' + range[2] + ' years';
    }

    const single = text.match(
      /(?:minimum|min\.?|at least)\s*(\d+)\+?\s*(?:years?|tahun)/i
    );

    if (single) {
      return 'Minimum ' + single[1] + ' years';
    }

    if (/fresh graduates?|fresh grad|lulusan baru/i.test(text)) {
      return 'Fresh graduate welcome';
    }

    return '';
  }

  // =====================================================
  // EDUCATION EXTRACTION
  // =====================================================

  function extractEducation(text) {
    const patterns = [
      /bachelor/i,
      /master/i,
      /diploma/i,
      /\bSMA\b/i,
      /\bSMK\b/i,
      /\bD3\b/i,
      /\bD4\b/i,
      /\bS1\b/i,
      /\bS2\b/i,
      /education/i,
      /pendidikan/i
    ];

    return [...new Set(
      getLines(text).filter(line =>
        patterns.some(pattern => pattern.test(line))
      )
    )].slice(0, 5).join(' | ');
  }

  // =====================================================
  // EMAIL EXTRACTION
  // =====================================================

  function extractEmails(text) {
    const valid = [];
    const suspicious = [];

    const emailPattern =
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig;

    for (const line of getLines(text)) {
      if (!line.includes('@')) continue;

      const atIndex = line.indexOf('@');

      const left = line.slice(0, atIndex).trim();

      // A space inside the email local part is suspicious.
      if (/\s/.test(left)) {
        suspicious.push(line);
        continue;
      }

      const matches = line.match(emailPattern) || [];

      if (!matches.length) {
        suspicious.push(line);
        continue;
      }

      matches.forEach(address => {
        if (
          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(address)
        ) {
          valid.push(address.trim());
        } else {
          suspicious.push(line);
        }
      });
    }

    return {
      valid: [...new Set(valid)],
      suspicious: [...new Set(suspicious)]
    };
  }

  // =====================================================
  // APPLICATION LINK
  // =====================================================

  function extractApplicationLink(text) {
    const match = text.match(
      /(?:https?:\/\/|www\.|bit\.ly\/|forms\.gle\/|s\.id\/)[^\s<>"')]+/i
    );

    return match
      ? match[0].replace(/[.,;]+$/, '')
      : '';
  }

  // =====================================================
  // APPLICATION CHANNEL
  // =====================================================

  function detectChannel(text, emails, link) {
    if (emails.valid.length || emails.suspicious.length) {
      return 'EMAIL';
    }

    if (link) return 'ONLINE_FORM';

    if (/\bQR\b|QR code|scan.*code/i.test(text)) {
      return 'QR_CODE';
    }

    if (/linkedin|jobstreet|kalibrr/i.test(text)) {
      return 'PLATFORM';
    }

    return 'UNKNOWN';
  }

  // =====================================================
  // SKILL EXTRACTION
  // =====================================================

  function extractSkills(text) {
    const value = text.toLowerCase();

    const dictionary = {
      'Microsoft Excel': ['excel'],
      'Microsoft Office': ['microsoft office', 'ms office'],
      'Google Sheets': ['google sheets'],
      'Google Apps Script': ['google apps script'],
      'Looker Studio': ['looker studio'],
      'Data Analysis': ['data analysis', 'data analytics'],
      'Data Validation': ['data validation'],
      'Forecasting': ['forecasting', 'moving average'],
      'CRM': ['crm', 'customer relationship management'],
      'Customer Service': ['customer service', 'customer support'],
      'Asset Management': ['asset management', 'assets'],
      'Facility Management': ['facility management', 'facilities'],
      'Vendor Management': ['vendor management'],
      'Procurement': ['procurement'],
      'Inventory Management': ['inventory management', 'inventory'],
      'Document Management': ['document management', 'documentation'],
      'Maintenance': ['maintenance'],
      'Budget Control': ['budget control', 'budget management', 'budgeting'],
      'Communication': ['communication'],
      'Negotiation': ['negotiation'],
      'Leadership': ['leadership'],
      'Logistics': ['logistics'],
      'SOP': ['sop', 'standard operating procedure'],
      'WMS': ['wms', 'warehouse management system']
    };

    return Object.entries(dictionary)
      .filter(([, terms]) =>
        terms.some(term => value.includes(term))
      )
      .map(([label]) => label);
  }

  // =====================================================
  // WARNINGS
  // =====================================================

  function buildWarnings(data) {
    const warnings = [];

    if (!data.company) {
      warnings.push(
        'Company name was not identified confidently. Enter it manually from the original vacancy.'
      );
    }

    if (!data.position) {
      warnings.push(
        'Position was not identified. Enter it manually.'
      );
    }

    if (!data.location) {
      warnings.push(
        'Job location was not detected. Select the CV region manually.'
      );
    }

    if (data.language === 'UNKNOWN') {
      warnings.push(
        'Application language is uncertain. Choose manually.'
      );
    }

    if (data.emails.suspicious.length) {
      warnings.push(
        'Some contact text contains suspicious OCR characters. Verify against the original vacancy.'
      );
    }

    if (data.channel === 'UNKNOWN') {
      warnings.push(
        'Application channel was not identified.'
      );
    }

    return warnings;
  }

  // =====================================================
  // RENDER SKILLS
  // =====================================================

  function renderSkills(skills) {
    const container = $('analysis-skills');

    if (!container) return;

    container.replaceChildren();

    if (!skills.length) {
      const label = document.createElement('span');
      label.className = 'analysis-help';
      label.textContent = 'No specific skills detected.';
      container.appendChild(label);
      return;
    }

    skills.forEach(skill => {
      const tag = document.createElement('span');
      tag.className = 'skill-tag';
      tag.textContent = skill;
      container.appendChild(tag);
    });
  }

  // =====================================================
  // MAIN VACANCY EXTRACTION
  // =====================================================

  function analyzeVacancy() {
    const text = normalizeText($('ocr-text').value);

    if (text.length < 20) {
      showToast('Vacancy text is too short. Review OCR.');
      return;
    }

    const emails = extractEmails(text);
    const link = extractApplicationLink(text);

    const data = {
      text,
      company: extractCompany(text),
      position: extractPosition(text),
      location: extractLocation(text),
      language: detectLanguage(text),
      experience: extractExperience(text),
      education: extractEducation(text),
      emails,
      link,
      channel: '',
      skills: extractSkills(text)
    };

    data.channel = detectChannel(
      text,
      emails,
      link
    );

    const region = /jakarta/i.test(data.location)
      ? 'JAKARTA'
      : /karawang/i.test(data.location)
        ? 'KARAWANG'
        : data.location
          ? 'OTHER'
          : '';

    data.region = region;

    // Populate fields before the matcher receives its event.

    setField('analysis-company', data.company);
    setField('analysis-position', data.position);
    setField('analysis-location', data.location);

    if (region) {
      setField('analysis-region', region);
    }

    setField('analysis-language', data.language);
    setField('analysis-experience', data.experience);
    setField('analysis-education', data.education);
    setField('analysis-channel', data.channel);

    setField(
      'analysis-emails',
      emails.valid.join('\n')
    );

    setField(
      'analysis-suspects',
      emails.suspicious.join('\n')
    );

    setField(
      'analysis-apply-link',
      link
    );

    renderSkills(data.skills);

    if ($('verify-contacts')) {
      $('verify-contacts').checked = false;
    }

    window.PMD_EXTRACTION_WARNINGS =
      buildWarnings(data);

    window.PMD_LAST_VACANCY = data;

    $('analysis-panel').classList.remove('hidden');

    // This event is the single main trigger for CV matching.
    // It fires only after all vacancy fields have been populated.

    document.dispatchEvent(
      new CustomEvent('pmd:vacancy-extracted', {
        detail: data
      })
    );

    console.log(
      'PMD EXTRACTION COMPLETED',
      data
    );

    showToast('Vacancy information extracted successfully.');

    $('analysis-panel').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // =====================================================
  // CONTACT VERIFICATION
  // =====================================================

  function bindContactVerification() {
    const checkbox = $('verify-contacts');

    if (!checkbox) return;

    checkbox.addEventListener('change', event => {
      if (!event.target.checked) return;

      const addresses = $('analysis-emails')
        .value.split(/[\n;,]+/)
        .map(x => x.trim())
        .filter(Boolean);

      const suspicious = $('analysis-suspects')
        .value.trim();

      const invalid = addresses.filter(address =>
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(address)
      );

      if (suspicious || invalid.length) {
        event.target.checked = false;

        showToast(
          'Correct suspicious contact information first.'
        );

        return;
      }

      if (
        $('analysis-channel').value.toLowerCase() === 'email' &&
        !addresses.length
      ) {
        event.target.checked = false;

        showToast('No valid email address found.');
        return;
      }

      showToast(
        'Contact verified for this session. No email was sent.'
      );
    });
  }

  // =====================================================
  // OCR BUTTONS
  // =====================================================

  function bindOCRButtons() {
    $('analyze-btn').addEventListener('click', runOCR);

    $('copy-ocr-btn').addEventListener('click', async () => {
      const text = $('ocr-text').value;

      if (!text.trim()) {
        showToast('No text to copy.');
        return;
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = $('ocr-text');

          textarea.focus();
          textarea.select();

          if (!document.execCommand('copy')) {
            throw new Error('Copy failed');
          }
        }

        showToast('OCR text copied.');

      } catch (error) {
        showToast('Copy failed. Please copy manually.');
      }
    });

    $('analyze-details-btn').addEventListener(
      'click',
      analyzeVacancy
    );

    if ($('reanalyze-btn')) {
      $('reanalyze-btn').addEventListener(
        'click',
        analyzeVacancy
      );
    }

    bindContactVerification();
  }

  // =====================================================
  // NAVIGATION
  // =====================================================

  function bindNavigation() {
    const names = {
      dashboard: 'Dashboard',
      'new-application': 'New Application',
      'cv-manager': 'CV Management',
      tracker: 'Application Tracker',
      settings: 'Settings'
    };

    function goToUpload() {
      if ($('upload-section')) {
        $('upload-section').scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });

        showToast('Upload your job vacancy.');
      }
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(nav => {
          nav.classList.remove('active');
        });

        item.classList.add('active');

        const section = item.dataset.section;
        const label = names[section] || 'Dashboard';

        if ($('page-title')) {
          $('page-title').textContent = label;
        }

        if ($('breadcrumb')) {
          $('breadcrumb').textContent = label;
        }

        if (section === 'new-application') {
          goToUpload();
        } else if (section === 'tracker' && $('history-section')) {
          $('history-section').scrollIntoView({
            behavior: 'smooth'
          });
        } else if (section === 'dashboard') {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        } else {
          showToast(
            label + ' will be activated in a later stage.'
          );
        }
      });
    });

    ['new-application-btn', 'start-applying-btn'].forEach(id => {
      if ($(id)) {
        $(id).addEventListener('click', goToUpload);
      }
    });

    if ($('view-all-btn')) {
      $('view-all-btn').addEventListener('click', () => {
        showToast(
          'Application Tracker is not connected to a database yet.'
        );
      });
    }
  }

  // =====================================================
  // START APP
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
