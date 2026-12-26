
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * VERSION 1.4.3
 *
 * OCR + VACANCY EXTRACTION
 * Supports JPG, PNG and PDF.
 *
 * All DOM access uses getElementById.
 * No dependency on a global $ function.
 *
 * Does not send email or save applications.
 */

(function () {
  'use strict';

  // =====================================================
  // GLOBAL DOM HELPER
  // =====================================================

  function byId(id) {
    return document.getElementById(id);
  }

  // Expose helpers for compatibility and diagnostics.
  window.PMD_GET_ELEMENT = byId;
  window.$ = byId;
  window.PMD_APP_VERSION = '1.4.3';

  // =====================================================
  // CONFIGURATION
  // =====================================================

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
  let isProcessing = false;

  // =====================================================
  // ELEMENT ACCESS
  // =====================================================

  const get = id => byId(id);

  function required(id) {
    const element = get(id);

    if (!element) {
      console.error('Missing HTML element:', id);
    }

    return element;
  }

  // =====================================================
  // INITIALIZATION
  // =====================================================

  function initialize() {
    const ids = [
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

    for (const id of ids) {
      if (!required(id)) {
        console.error('PMD initialization stopped.');
        return;
      }
    }

    bindFileEvents();
    bindOCRButtons();
    bindNavigation();

    console.log(
      'PMD Job Application Assistant v1.4.3 ready.'
    );
  }

  // =====================================================
  // TOAST
  // =====================================================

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
  // PROGRESS
  // =====================================================

  function updateProgress(message, percentage) {
    const status = get('ocr-status');
    const bar = get('ocr-progress-fill');

    if (status) {
      status.textContent = message;
    }

    if (bar && percentage !== undefined) {
      const value = Math.max(
        0,
        Math.min(100, percentage)
      );

      bar.style.width = value + '%';
    }
  }

  // =====================================================
  // FILE UTILITIES
  // =====================================================

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';

    if (bytes < 1048576) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }

    return (bytes / 1048576).toFixed(2) + ' MB';
  }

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
        message: 'Supported formats: JPG, PNG and PDF.'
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
  // SELECT FILE
  // =====================================================

  function selectFile(file) {
    if (isProcessing) {
      showToast('Please wait for OCR to finish.');
      return;
    }

    const validation = validateFile(file);

    if (!validation.valid) {
      showToast(validation.message);
      return;
    }

    selectedFile = file;

    get('file-name').textContent = file.name;
    get('file-size').textContent = formatSize(file.size);

    get('file-preview').classList.remove('hidden');

    get('analyze-btn').disabled = false;
    get('analyze-btn').textContent =
      'Analyze Job Vacancy →';

    get('ocr-result-panel').classList.add('hidden');
    get('analysis-panel').classList.add('hidden');

    get('ocr-text').value = '';
    get('ocr-meta').textContent = 'No text extracted';

    get('analyze-details-btn').disabled = true;

    window.PMD_EXTRACTION_WARNINGS = [];

    updateProgress('Waiting for OCR process...', 0);

    showToast('File successfully selected.');
  }

  // =====================================================
  // FILE EVENTS
  // =====================================================

  function bindFileEvents() {
    const input = get('vacancy-file');
    const upload = get('upload-area');
    const remove = get('remove-file');

    input.addEventListener('change', event => {
      if (event.target.files[0]) {
        selectFile(event.target.files[0]);
      }
    });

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

    remove.addEventListener('click', async () => {
      if (isProcessing) {
        showToast('Please wait for OCR to finish.');
        return;
      }

      selectedFile = null;
      input.value = '';

      get('file-preview').classList.add('hidden');
      get('ocr-result-panel').classList.add('hidden');
      get('analysis-panel').classList.add('hidden');

      get('analyze-btn').disabled = true;

      await cleanupWorker();

      showToast('File removed.');
    });
  }

  // =====================================================
  // TESSERACT WORKER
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
              'Reading text...',
              (message.progress || 0) * 100
            );
          } else if (message.status) {
            updateProgress(
              'OCR: ' + message.status
            );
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

    const largest = Math.max(
      bitmap.width,
      bitmap.height
    );

    const scale = Math.min(
      2,
      CONFIG.MAX_IMAGE_DIMENSION / largest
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

    const pages = Math.min(
      pdf.numPages,
      CONFIG.MAX_PDF_PAGES
    );

    const output = [];

    let scannedPages = 0;
    let digitalPages = 0;
    let confidenceTotal = 0;

    for (let number = 1; number <= pages; number++) {
      updateProgress(
        'Processing PDF page ' + number + ' of ' + pages,
        ((number - 1) / pages) * 100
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

    if (pdf.numPages > pages) {
      output.push(
        '[Only the first ' + pages +
        ' of ' + pdf.numPages +
        ' PDF pages were processed.]'
      );
    }

    return {
      text: output.join('\n\n'),

      confidence: scannedPages
        ? confidenceTotal / scannedPages
        : 100,

      source: 'PDF extraction + OCR',
      pagesProcessed: pages,
      scannedPages,
      digitalPages
    };
  }

  // =====================================================
  // CLEANUP WORKER
  // =====================================================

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
    if (!selectedFile || isProcessing) return;

    const validation = validateFile(selectedFile);

    if (!validation.valid) {
      showToast(validation.message);
      return;
    }

    isProcessing = true;

    const button = get('analyze-btn');

    button.disabled = true;
    button.textContent = 'Processing OCR...';

    get('remove-file').disabled = true;

    get('ocr-result-panel').classList.remove('hidden');
    get('analysis-panel').classList.add('hidden');

    get('ocr-text').value = '';
    get('ocr-meta').textContent = 'Processing...';

    get('analyze-details-btn').disabled = true;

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

      get('ocr-text').value = text;

      let metadata =
        result.source +
        ' · Confidence: ' +
        result.confidence.toFixed(1) +
        '%';

      if (result.pagesProcessed) {
        metadata +=
          ' · ' + result.pagesProcessed + ' pages';
      }

      if (typeof result.scannedPages === 'number') {
        metadata +=
          ' · ' + result.scannedPages +
          ' scanned · ' + result.digitalPages +
          ' digital';
      }

      get('ocr-meta').textContent = metadata;

      updateProgress(
        'OCR completed. Review the extracted text below.',
        100
      );

      get('analyze-details-btn').disabled = false;

      showToast(
        'OCR completed. Review and correct the text.'
      );

      get('ocr-result-panel').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    } catch (error) {
      console.error('OCR ERROR:', error);

      updateProgress(
        'OCR failed: ' + error.message
      );

      get('ocr-meta').textContent = 'Processing failed';

      showToast(
        'OCR error: ' + error.message
      );

    } finally {
      await cleanupWorker();

      isProcessing = false;

      button.disabled = false;
      button.textContent = 'Analyze Job Vacancy →';

      get('remove-file').disabled = false;
    }
  }

  function normalizeText(text) {
    return String(text || '')
      .replace(/\r/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  // =====================================================
  // BUTTON EVENTS
  // =====================================================

  function bindOCRButtons() {
    get('analyze-btn').addEventListener(
      'click',
      runOCR
    );

    get('copy-ocr-btn').addEventListener(
      'click',
      copyOCRText
    );

    get('analyze-details-btn').addEventListener(
      'click',
      analyzeVacancy
    );

    if (get('reanalyze-btn')) {
      get('reanalyze-btn').addEventListener(
        'click',
        analyzeVacancy
      );
    }

    bindContactVerification();
  }

  // =====================================================
  // COPY OCR TEXT
  // =====================================================

  async function copyOCRText() {
    const text = get('ocr-text').value;

    if (!text.trim()) {
      showToast('No text available to copy.');
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = get('ocr-text');

        textarea.focus();
        textarea.select();

        if (!document.execCommand('copy')) {
          throw new Error('Copy command failed.');
        }
      }

      showToast('OCR text copied.');

    } catch (error) {
      showToast('Copy failed. Please copy manually.');
    }
  }

  // =====================================================
  // BASIC TEXT EXTRACTION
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

  function lines(text) {
    return normalizeText(text)
      .split(/\n+/)
      .map(x => x.trim())
      .filter(Boolean);
  }

  // =====================================================
  // COMPANY EXTRACTION
  // =====================================================

  function extractCompany(text) {
    const explicit = firstMatch(text, [
      /(?:company|employer|company name|perusahaan)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) return explicit;

    for (const line of lines(text)) {
      const match = line.match(
        /\bPT\.?\s+[A-Z][A-Za-z0-9&.'-]*(?:\s+[A-Z][A-Za-z0-9&.'-]*){0,5}/
      );

      if (match) return match[0].trim();
    }

    // Do not treat a recruiter name or email domain
    // as the employer without direct evidence.
    return '';
  }

  // =====================================================
  // POSITION EXTRACTION
  // =====================================================

  function extractPosition(text) {
    const known = [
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

    for (const title of known) {
      const escaped = title.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      const regex = new RegExp(
        '\\b' + escaped + '\\b',
        'i'
      );

      if (regex.test(text)) {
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
  // LANGUAGE DETECTION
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

    const found = lines(text).filter(line =>
      patterns.some(pattern => pattern.test(line))
    );

    return [...new Set(found)].slice(0, 5).join(' | ');
  }

  // =====================================================
  // EMAIL EXTRACTION
  // =====================================================

  function extractEmails(text) {
    const valid = [];
    const suspicious = [];

    const regex =
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig;

    for (let line of lines(text)) {
      if (!line.includes('@')) continue;

      line = line
        .replace(
          /^.*?(?:send.*?to|e-mail|email|contact)\s*[:\-]?\s*/i,
          ''
        )
        .trim();

      const atIndex = line.indexOf('@');

      if (atIndex < 0) continue;

      const localPart = line.slice(0, atIndex).trim();

      // Protect against OCR that inserts a space inside an address.
      // Never invent missing punctuation.
      if (/\s/.test(localPart)) {
        suspicious.push(line);
        continue;
      }

      const found = line.match(regex) || [];

      if (!found.length) {
        suspicious.push(line);
        continue;
      }

      found.forEach(address => {
        const email = address.trim();

        if (
          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
        ) {
          valid.push(email);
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

  function extractLink(text) {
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

  function detectChannel(text, contacts, link) {
    if (
      contacts.valid.length ||
      contacts.suspicious.length
    ) {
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
      .filter(([label, terms]) =>
        terms.some(term => value.includes(term))
      )
      .map(([label]) => label);
  }

  // =====================================================
  // EXTRACTION WARNINGS
  // =====================================================

  function buildWarnings(data) {
    const warnings = [];

    if (!data.company) {
      warnings.push(
        'Company name was not identified confidently. Enter it manually using the original job posting.'
      );
    }

    if (!data.position) {
      warnings.push(
        'Job title was not identified confidently. Enter it manually.'
      );
    }

    if (!data.location) {
      warnings.push(
        'Job location was not detected. Choose the CV region manually.'
      );
    }

    if (data.language === 'UNKNOWN') {
      warnings.push(
        'Application language is uncertain. Choose it manually.'
      );
    }

    if (data.contacts.suspicious.length) {
      warnings.push(
        'Some contact lines contain suspicious OCR text. Verify them against the original posting.'
      );
    }

    if (
      data.channel === 'UNKNOWN' &&
      !data.link
    ) {
      warnings.push(
        'Application channel was not identified.'
      );
    }

    if (
      data.channel === 'QR_CODE' &&
      !data.link
    ) {
      warnings.push(
        'QR destination has not been decoded. Verify the QR code manually.'
      );
    }

    return warnings;
  }

  // =====================================================
  // DISPLAY SKILLS
  // =====================================================

  function renderSkills(skills) {
    const container = get('analysis-skills');

    container.replaceChildren();

    if (!skills.length) {
      const note = document.createElement('span');
      note.className = 'analysis-help';
      note.textContent = 'No specific skills detected.';
      container.appendChild(note);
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
  // POPULATE VACANCY FIELDS
  // =====================================================

  function setValue(id, value) {
    const field = get(id);
    if (field) field.value = value || '';
  }

  // =====================================================
  // MAIN EXTRACTION ACTION
  // =====================================================

  function analyzeVacancy() {
    const text = normalizeText(
      get('ocr-text').value
    );

    if (text.length < 20) {
      showToast(
        'The extracted text is too short. Please review OCR.'
      );
      return;
    }

    const contacts = extractEmails(text);
    const link = extractLink(text);

    const data = {
      text: text,
      company: extractCompany(text),
      position: extractPosition(text),
      location: extractLocation(text),
      language: detectLanguage(text),
      experience: extractExperience(text),
      education: extractEducation(text),
      contacts: contacts,
      link: link,
      skills: extractSkills(text)
    };

    data.channel = detectChannel(
      text,
      contacts,
      link
    );

    const location = normalizeText(data.location);

    const region = /jakarta/i.test(location)
      ? 'JAKARTA'
      : /karawang/i.test(location)
        ? 'KARAWANG'
        : location
          ? 'OTHER'
          : '';

    data.region = region;

    // Populate all fields BEFORE triggering the matcher.

    setValue('analysis-company', data.company);
    setValue('analysis-position', data.position);
    setValue('analysis-location', data.location);
    setValue('analysis-region', region);
    setValue('analysis-language', data.language);
    setValue('analysis-experience', data.experience);
    setValue('analysis-education', data.education);
    setValue('analysis-channel', data.channel);

    setValue(
      'analysis-emails',
      contacts.valid.join('\n')
    );

    setValue(
      'analysis-suspects',
      contacts.suspicious.join('\n')
    );

    setValue('analysis-apply-link', link);

    renderSkills(data.skills);

    get('verify-contacts').checked = false;

    window.PMD_EXTRACTION_WARNINGS =
      buildWarnings(data);

    get('analysis-panel').classList.remove('hidden');

    // KEY: matcher is called only after the fields are populated.
    document.dispatchEvent(
      new CustomEvent('pmd:vacancy-extracted', {
        detail: data
      })
    );

    console.log(
      'PMD EXTRACTION COMPLETED',
      data
    );

    showToast(
      'Vacancy extraction completed.'
    );

    get('analysis-panel').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // =====================================================
  // CONTACT VERIFICATION
  // =====================================================

  function bindContactVerification() {
    const checkbox = get('verify-contacts');

    checkbox.addEventListener('change', event => {
      if (!event.target.checked) return;

      const addresses = get('analysis-emails')
        .value
        .split(/[\n;,]+/)
        .map(x => x.trim())
        .filter(Boolean);

      const suspects = get('analysis-suspects')
        .value
        .trim();

      const invalid = addresses.filter(address =>
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(address)
      );

      if (suspects || invalid.length) {
        event.target.checked = false;

        showToast(
          'Correct suspicious contact information first.'
        );

        return;
      }

      if (
        get('analysis-channel').value === 'EMAIL' &&
        addresses.length === 0
      ) {
        event.target.checked = false;

        showToast(
          'No valid email address is available.'
        );

        return;
      }

      showToast(
        'Contact information confirmed for this session. No email sent.'
      );
    });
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
      get('upload-section').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      showToast('Upload your job vacancy.');
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item')
          .forEach(nav => nav.classList.remove('active'));

        item.classList.add('active');

        const section = item.dataset.section;
        const label = names[section] || 'Dashboard';

        if (get('page-title')) {
          get('page-title').textContent = label;
        }

        if (get('breadcrumb')) {
          get('breadcrumb').textContent = label;
        }

        if (section === 'new-application') {
          goToUpload();
        } else if (section === 'tracker') {
          get('history-section').scrollIntoView({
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

    if (get('new-application-btn')) {
      get('new-application-btn').addEventListener(
        'click',
        goToUpload
      );
    }

    if (get('start-applying-btn')) {
      get('start-applying-btn').addEventListener(
        'click',
        goToUpload
      );
    }

    if (get('view-all-btn')) {
      get('view-all-btn').addEventListener('click', () => {
        showToast(
          'Application Tracker is not connected to a database yet.'
        );
      });
    }
  }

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
