
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * VERSION 1.4.1
 * OCR + VACANCY EXTRACTION
 *
 * Matching is handled by js/cv-matcher.js.
 * No email is sent by this file.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const $ = id => document.getElementById(id);

  const CONFIG = {
    maxFileSize: 10 * 1024 * 1024,
    maxPdfPages: 5,
    language: 'eng+ind',
    maxImageDimension: 2600,
    imageScale: 2,

    workerPath:
      'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',

    corePath:
      'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.0.0',

    langPath:
      'https://tessdata.projectnaptha.com/4.0.0'
  };

  const el = {
    fileInput: $('vacancy-file'),
    filePreview: $('file-preview'),
    fileName: $('file-name'),
    fileSize: $('file-size'),
    uploadArea: $('upload-area'),
    analyzeButton: $('analyze-btn'),
    removeButton: $('remove-file'),

    ocrPanel: $('ocr-result-panel'),
    ocrStatus: $('ocr-status'),
    ocrProgress: $('ocr-progress-fill'),
    ocrText: $('ocr-text'),
    ocrMeta: $('ocr-meta'),
    copyButton: $('copy-ocr-btn'),

    analyzeDetails: $('analyze-details-btn'),
    reanalyze: $('reanalyze-btn'),
    analysisPanel: $('analysis-panel'),

    toast: $('toast'),
    uploadSection: $('upload-section'),
    history: $('history-section')
  };

  const requiredIds = [
    'fileInput', 'filePreview', 'fileName', 'fileSize',
    'uploadArea', 'analyzeButton', 'removeButton',
    'ocrPanel', 'ocrStatus', 'ocrProgress', 'ocrText',
    'ocrMeta', 'copyButton', 'analyzeDetails',
    'analysisPanel', 'toast'
  ];

  for (const id of requiredIds) {
    if (!el[id]) {
      console.error('Missing HTML element:', id);
      return;
    }
  }

  let selectedFile = null;
  let processing = false;
  let worker = null;

  // ==================================================
  // 1. GENERAL UTILITIES
  // ==================================================

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 3500);
  }

  function updateProgress(message, percentage) {
    el.ocrStatus.textContent = message;

    if (percentage !== undefined) {
      const value = Math.max(0, Math.min(100, percentage));
      el.ocrProgress.style.width = value + '%';
    }
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';

    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }

    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function normalize(text) {
    return String(text || '')
      .replace(/\r/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function setField(id, value) {
    const field = $(id);
    if (field) field.value = value || '';
  }

  function splitLines(text) {
    return normalize(text)
      .split(/\n+/)
      .map(x => x.trim())
      .filter(Boolean);
  }

  // ==================================================
  // 2. FILE VALIDATION
  // ==================================================

  function validateFile(file) {
    if (!file) {
      return {
        valid: false,
        message: 'Pilih file terlebih dahulu.'
      };
    }

    const ext = file.name.split('.').pop().toLowerCase();

    if (!['jpg', 'jpeg', 'png', 'pdf'].includes(ext)) {
      return {
        valid: false,
        message: 'Format yang didukung JPG, JPEG, PNG dan PDF.'
      };
    }

    if (!file.size) {
      return {
        valid: false,
        message: 'File kosong.'
      };
    }

    if (file.size > CONFIG.maxFileSize) {
      return {
        valid: false,
        message: 'Ukuran maksimal file adalah 10 MB.'
      };
    }

    return {
      valid: true,
      extension: ext
    };
  }

  function selectFile(file) {
    if (processing) {
      showToast('Tunggu proses OCR selesai.');
      return;
    }

    const result = validateFile(file);

    if (!result.valid) {
      showToast(result.message);
      return;
    }

    selectedFile = file;

    el.fileName.textContent = file.name;
    el.fileSize.textContent = formatFileSize(file.size);

    el.filePreview.classList.remove('hidden');
    el.analyzeButton.disabled = false;
    el.analyzeButton.textContent = 'Analyze Job Vacancy →';

    el.ocrPanel.classList.add('hidden');
    el.analysisPanel.classList.add('hidden');

    el.ocrText.value = '';
    el.ocrMeta.textContent = 'No text extracted';
    el.analyzeDetails.disabled = true;

    window.PMD_EXTRACTION_WARNINGS = [];

    updateProgress('Waiting for OCR process...', 0);

    showToast('File berhasil dipilih.');
  }

  el.fileInput.addEventListener('change', event => {
    if (event.target.files[0]) {
      selectFile(event.target.files[0]);
    }
  });

  el.uploadArea.addEventListener('dragover', event => {
    event.preventDefault();
    el.uploadArea.classList.add('drag-active');
  });

  el.uploadArea.addEventListener('dragleave', () => {
    el.uploadArea.classList.remove('drag-active');
  });

  el.uploadArea.addEventListener('drop', event => {
    event.preventDefault();
    el.uploadArea.classList.remove('drag-active');

    if (event.dataTransfer.files[0]) {
      selectFile(event.dataTransfer.files[0]);
    }
  });

  el.removeButton.addEventListener('click', async () => {
    if (processing) {
      showToast('Tunggu OCR selesai.');
      return;
    }

    selectedFile = null;

    el.fileInput.value = '';
    el.filePreview.classList.add('hidden');
    el.analyzeButton.disabled = true;
    el.ocrPanel.classList.add('hidden');
    el.analysisPanel.classList.add('hidden');

    await cleanupWorker();

    showToast('File dihapus.');
  });

  // ==================================================
  // 3. TESSERACT OCR WORKER
  // ==================================================

  async function createWorker() {
    if (worker) return worker;

    if (!window.Tesseract) {
      throw new Error(
        'Tesseract.js tidak termuat. Periksa koneksi internet.'
      );
    }

    updateProgress('Initializing OCR engine...', 0);

    worker = await Tesseract.createWorker(
      CONFIG.language,
      1,
      {
        workerPath: CONFIG.workerPath,
        corePath: CONFIG.corePath,
        langPath: CONFIG.langPath,

        logger: message => {
          if (message.status === 'recognizing text') {
            updateProgress(
              'Reading image text...',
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

  // ==================================================
  // 4. IMAGE PREPARATION
  // ==================================================

  async function imageToCanvas(file) {
    const bitmap = await createImageBitmap(file);

    const largest = Math.max(
      bitmap.width,
      bitmap.height
    );

    const scale = Math.min(
      CONFIG.imageScale,
      CONFIG.maxImageDimension / largest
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
    context.filter = 'contrast(1.1)';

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

  async function recognizeCanvas(canvas) {
    const ocr = await createWorker();

    const result = await ocr.recognize(canvas);

    return {
      text: (result.data.text || '').trim(),
      confidence: Number(result.data.confidence || 0)
    };
  }

  // ==================================================
  // 5. IMAGE OCR
  // ==================================================

  async function processImage(file) {
    updateProgress('Preparing image...', 0);

    const canvas = await imageToCanvas(file);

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

  // ==================================================
  // 6. PDF OCR
  // ==================================================

  async function processPdf(file) {
    if (!window.pdfjsLib) {
      throw new Error('PDF.js tidak berhasil dimuat.');
    }

    updateProgress('Opening PDF...', 0);

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    const limit = Math.min(
      pdf.numPages,
      CONFIG.maxPdfPages
    );

    const output = [];
    let scanned = 0;
    let digital = 0;
    let confidenceTotal = 0;

    for (let number = 1; number <= limit; number++) {
      const page = await pdf.getPage(number);

      updateProgress(
        'Processing PDF page ' + number + ' of ' + limit,
        ((number - 1) / limit) * 100
      );

      const content = await page.getTextContent();

      const digitalText = content.items
        .map(item => item.str + (item.hasEOL ? '\n' : ' '))
        .join('')
        .trim();

      if (digitalText.replace(/\s/g, '').length >= 25) {
        digital++;

        output.push(
          '--- PAGE ' + number + ' ---\n' + digitalText
        );

      } else {
        scanned++;

        const viewport = page.getViewport({ scale: 2 });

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
          '--- PAGE ' + number + ' ---\n' + result.text
        );

        canvas.width = 0;
        canvas.height = 0;
      }
    }

    if (pdf.numPages > CONFIG.maxPdfPages) {
      output.push(
        '[Only the first ' +
        CONFIG.maxPdfPages +
        ' of ' +
        pdf.numPages +
        ' pages were processed.]'
      );
    }

    return {
      text: output.join('\n\n'),
      confidence: scanned
        ? confidenceTotal / scanned
        : 100,
      source: 'PDF extraction + OCR',
      pagesProcessed: limit,
      digitalPages: digital,
      scannedPages: scanned
    };
  }

  async function cleanupWorker() {
    if (!worker) return;

    const oldWorker = worker;
    worker = null;

    try {
      await oldWorker.terminate();
    } catch (error) {
      console.warn('Worker cleanup:', error);
    }
  }

  // ==================================================
  // 7. RUN OCR
  // ==================================================

  async function runOCR() {
    if (!selectedFile || processing) return;

    const validation = validateFile(selectedFile);

    if (!validation.valid) {
      showToast(validation.message);
      return;
    }

    processing = true;

    el.analyzeButton.disabled = true;
    el.removeButton.disabled = true;
    el.analyzeButton.textContent = 'Processing OCR...';

    el.ocrPanel.classList.remove('hidden');
    el.analysisPanel.classList.add('hidden');

    el.ocrText.value = '';
    el.ocrMeta.textContent = 'Processing...';
    el.analyzeDetails.disabled = true;

    try {
      const result = validation.extension === 'pdf'
        ? await processPdf(selectedFile)
        : await processImage(selectedFile);

      const text = normalize(result.text);

      if (text.length < 10) {
        throw new Error(
          'Tidak ada teks yang berhasil dibaca.'
        );
      }

      el.ocrText.value = text;

      let metadata = result.source +
        ' · Confidence: ' +
        result.confidence.toFixed(1) + '%';

      if (result.pagesProcessed) {
        metadata +=
          ' · ' + result.pagesProcessed + ' halaman';
      }

      if (typeof result.scannedPages === 'number') {
        metadata +=
          ' · ' + result.scannedPages + ' scan' +
          ' · ' + result.digitalPages + ' digital';
      }

      el.ocrMeta.textContent = metadata;

      updateProgress(
        'OCR completed. Review and correct extracted text.',
        100
      );

      el.analyzeDetails.disabled = false;

      showToast('OCR selesai. Silakan periksa hasilnya.');

      el.ocrPanel.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    } catch (error) {
      console.error('OCR error:', error);

      updateProgress(
        'OCR failed: ' + error.message
      );

      el.ocrMeta.textContent = 'Processing failed';

      showToast('OCR gagal: ' + error.message);

    } finally {
      await cleanupWorker();

      processing = false;

      el.analyzeButton.disabled = false;
      el.removeButton.disabled = false;
      el.analyzeButton.textContent = 'Analyze Job Vacancy →';
    }
  }

  el.analyzeButton.addEventListener('click', runOCR);

  // ==================================================
  // 8. COPY TEXT
  // ==================================================

  el.copyButton.addEventListener('click', async () => {
    const text = el.ocrText.value;

    if (!text.trim()) {
      showToast('Belum ada teks untuk disalin.');
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        el.ocrText.focus();
        el.ocrText.select();

        if (!document.execCommand('copy')) {
          throw new Error('Copy failed');
        }
      }

      showToast('Teks berhasil disalin.');

    } catch (error) {
      showToast('Copy gagal. Salin secara manual.');
    }
  });

  // ==================================================
  // 9. COMPANY EXTRACTION
  // ==================================================

  function extractCompany(text) {
    const lines = splitLines(text);

    for (const line of lines) {
      const explicit = line.match(
        /^(?:company|employer|company name|perusahaan)\s*[:\-]\s*(.+)$/i
      );

      if (explicit) {
        return explicit[1].trim();
      }

      const pt = line.match(
        /\bPT\.?\s+[A-Z][A-Za-z0-9&.'-]*(?:\s+[A-Z][A-Za-z0-9&.'-]*){0,5}/
      );

      if (pt) {
        return pt[0].trim();
      }
    }

    // Never use the recruiter's name or email-domain as the employer.
    return '';
  }

  // ==================================================
  // 10. POSITION EXTRACTION
  // ==================================================

  function extractPosition(text) {
    const knownTitles = [
      'General Affairs Manager',
      'General Affairs Supervisor',
      'General Affairs Officer',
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
      'Facility Management Officer',
      'Facility Manager',
      'Asset Management Officer'
    ];

    // Prefer exact known job titles over OCR fragments.
    for (const title of knownTitles) {
      const escaped = title.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      const pattern = new RegExp(
        '\\b' + escaped + '\\b',
        'i'
      );

      const match = text.match(pattern);

      if (match) {
        return title;
      }
    }

    const lines = splitLines(text);

    for (const line of lines) {
      const match = line.match(
        /(?:position|job title|vacancy|posisi|jabatan)\s*[:\-–—]\s*([^\n]+)/i
      );

      if (match) {
        return match[1]
          .replace(/^[\s\-–—:]+/, '')
          .replace(/\s+[A-Z]$/, '')
          .trim();
      }
    }

    return '';
  }

  // ==================================================
  // 11. LOCATION EXTRACTION
  // ==================================================

  function extractLocation(text) {
    const explicit = text.match(
      /(?:job location|work location|location|lokasi|penempatan)\s*[:\-]\s*([^\n]+)/i
    );

    if (explicit) {
      return explicit[1].trim().replace(/[.,;]+$/, '');
    }

    const cities = [
      'Jakarta', 'Karawang', 'Bandung', 'Bogor',
      'Bekasi', 'Tangerang', 'Depok', 'Surabaya',
      'Semarang', 'Cikarang', 'Sentul'
    ];

    for (const city of cities) {
      if (new RegExp('\\b' + city + '\\b', 'i').test(text)) {
        return city;
      }
    }

    return '';
  }

  // ==================================================
  // 12. LANGUAGE DETECTION
  // ==================================================

  function detectLanguage(text) {
    const value = text.toLowerCase();

    const english = [
      'requirements', 'responsibilities',
      'qualifications', 'experience',
      'education', 'job description',
      'how to apply', 'apply now',
      'fresh graduate', 'minimum',
      'bachelor', 'preferred'
    ];

    const indonesian = [
      'persyaratan', 'kualifikasi',
      'pengalaman', 'pendidikan',
      'tanggung jawab', 'lowongan kerja',
      'cara melamar', 'dibutuhkan',
      'penempatan', 'minimal',
      'lulusan baru', 'diutamakan'
    ];

    const count = list => list.reduce(
      (sum, term) => sum + (value.includes(term) ? 1 : 0),
      0
    );

    const en = count(english);
    const id = count(indonesian);

    if (en > id) return 'ENGLISH';
    if (id > en) return 'INDONESIAN';

    return 'UNKNOWN';
  }

  // ==================================================
  // 13. EXPERIENCE EXTRACTION
  // ==================================================

  function extractExperience(text) {
    const patterns = [
      /minimum\s*(\d+)\s*[-–]\s*(\d+)\s*years?/i,
      /(\d+)\s*[-–]\s*(\d+)\s*years?\s+of\s+experience/i,
      /at least\s*(\d+)\s*years?/i
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);

      if (match) {
        return match[1] + '–' + match[2] + ' years';
      }
    }

    const single = text.match(
      /minimum\s*(\d+)\+?\s*years?/i
    );

    if (single) {
      return 'Minimum ' + single[1] + ' years';
    }

    if (/fresh graduates?|fresh grad|lulusan baru/i.test(text)) {
      return 'Fresh graduate welcome';
    }

    return '';
  }

  // ==================================================
  // 14. EDUCATION EXTRACTION
  // ==================================================

  function extractEducation(text) {
    const lines = splitLines(text);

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
      /degree/i,
      /education/i,
      /pendidikan/i
    ];

    const found = lines.filter(line =>
      patterns.some(pattern => pattern.test(line))
    );

    return [...new Set(found)].slice(0, 5).join(' | ');
  }

  // ==================================================
  // 15. EMAIL VALIDATION
  // ==================================================

  function extractEmails(text) {
    const valid = [];
    const suspicious = [];

    const emailRegex =
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig;

    const lines = splitLines(text);

    for (let line of lines) {
      if (!line.includes('@')) continue;

      line = line
        .replace(
          /^.*?(?:send.*?to|email|e-mail|contact)\s*[:\-]?\s*/i,
          ''
        )
        .trim();

      const atIndex = line.indexOf('@');

      if (atIndex < 0) continue;

      const localPart = line.slice(0, atIndex).trim();

      // A space in the local part is suspicious.
      // Never invent a missing dot or character.
      if (/\s/.test(localPart)) {
        suspicious.push(line);
        continue;
      }

      const matches = line.match(emailRegex) || [];

      if (!matches.length) {
        suspicious.push(line);
        continue;
      }

      matches.forEach(address => {
        const clean = address.trim();

        if (
          /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(clean)
        ) {
          valid.push(clean);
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

  // ==================================================
  // 16. APPLICATION LINK
  // ==================================================

  function extractApplicationLink(text) {
    const match = text.match(
      /(?:https?:\/\/|www\.|bit\.ly\/|forms\.gle\/|s\.id\/)[^\s<>"')]+/i
    );

    return match
      ? match[0].replace(/[.,;]+$/, '')
      : '';
  }

  // ==================================================
  // 17. APPLICATION CHANNEL
  // ==================================================

  function detectApplicationChannel(text, contacts, link) {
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

  // ==================================================
  // 18. DETECTED SKILLS
  // ==================================================

  function extractSkills(text) {
    const value = text.toLowerCase();

    const skills = {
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
      'Asset Management': ['asset management'],
      'Facility Management': ['facility management'],
      'Vendor Management': ['vendor management'],
      'Procurement': ['procurement'],
      'Inventory Management': ['inventory management', 'inventory'],
      'Document Management': ['document management', 'documentation'],
      'Maintenance': ['maintenance'],
      'Budget Control': ['budget control', 'budget management'],
      'Communication': ['communication'],
      'Negotiation': ['negotiation'],
      'Leadership': ['leadership'],
      'Logistics': ['logistics'],
      'SOP': ['sop', 'standard operating procedure'],
      'WMS': ['wms', 'warehouse management system']
    };

    const result = [];

    for (const [label, aliases] of Object.entries(skills)) {
      if (aliases.some(alias => value.includes(alias))) {
        result.push(label);
      }
    }

    return result;
  }

  // ==================================================
  // 19. EXTRACTION WARNINGS
  // ==================================================

  function buildExtractionWarnings(data) {
    const warnings = [];

    if (!data.company) {
      warnings.push(
        'Company name was not identified confidently. The recruiter name or email domain has not been treated as the employer. Please fill in the company from the original vacancy.'
      );
    }

    if (!data.position) {
      warnings.push(
        'Job position was not detected confidently. Enter it manually.'
      );
    }

    if (!data.location) {
      warnings.push(
        'Job location is not visible or was not detected. Select the CV region manually.'
      );
    }

    if (data.language === 'UNKNOWN') {
      warnings.push(
        'Application language is uncertain. Select it manually.'
      );
    }

    if (data.contacts.suspicious.length) {
      warnings.push(
        'Some email/contact text contains suspicious OCR characters. Verify and correct it against the original vacancy.'
      );
    }

    if (
      data.channel === 'UNKNOWN' &&
      !data.link
    ) {
      warnings.push(
        'Application channel was not detected. Check the original vacancy for email, QR code or online form instructions.'
      );
    }

    return warnings;
  }

  // ==================================================
  // 20. DISPLAY EXTRACTED DATA
  // ==================================================

  function renderVacancyExtraction() {
    const text = normalize(el.ocrText.value);

    if (text.length < 20) {
      showToast(
        'Teks terlalu pendek untuk dianalisis.'
      );
      return;
    }

    const contacts = extractEmails(text);

    const data = {
      company: extractCompany(text),
      position: extractPosition(text),
      location: extractLocation(text),
      language: detectLanguage(text),
      experience: extractExperience(text),
      education: extractEducation(text),
      contacts: contacts,
      link: extractApplicationLink(text),
      channel: '',
      skills: extractSkills(text)
    };

    data.channel = detectApplicationChannel(
      text,
      contacts,
      data.link
    );

    setField('analysis-company', data.company);
    setField('analysis-position', data.position);
    setField('analysis-location', data.location);

    const region = data.location.toLowerCase().includes('jakarta')
      ? 'JAKARTA'
      : data.location.toLowerCase().includes('karawang')
        ? 'KARAWANG'
        : data.location
          ? 'OTHER'
          : '';

    setField('analysis-region', region);
    setField('analysis-language', data.language);
    setField('analysis-experience', data.experience);
    setField('analysis-education', data.education);
    setField('analysis-channel', data.channel);

    setField(
      'analysis-emails',
      contacts.valid.join('\n')
    );

    setField(
      'analysis-suspects',
      contacts.suspicious.join('\n')
    );

    setField(
      'analysis-apply-link',
      data.link
    );

    // Render skills.
    const skillBox = $('analysis-skills');

    skillBox.replaceChildren();

    if (data.skills.length) {
      data.skills.forEach(skill => {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.textContent = skill;
        skillBox.appendChild(tag);
      });
    } else {
      const message = document.createElement('span');
      message.className = 'analysis-help';
      message.textContent = 'No specific skills detected.';
      skillBox.appendChild(message);
    }

    // Reset manual verification after each new analysis.
    $('verify-contacts').checked = false;

    window.PMD_EXTRACTION_WARNINGS =
      buildExtractionWarnings(data);

    // Show analysis panel.
    el.analysisPanel.classList.remove('hidden');

    // IMPORTANT:
    // Notify CV Matcher only AFTER all fields have been populated.
    document.dispatchEvent(
      new CustomEvent('pmd:vacancy-extracted', {
        detail: {
          ...data,
          text: text,
          region: region
        }
      })
    );

    el.analysisPanel.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    showToast(
      'Ekstraksi informasi selesai. Silakan tinjau hasilnya.'
    );
  }

  // ==================================================
  // 21. ANALYZE BUTTONS
  // ==================================================

  el.analyzeDetails.addEventListener(
    'click',
    renderVacancyExtraction
  );

  if (el.reanalyze) {
    el.reanalyze.addEventListener(
      'click',
      renderVacancyExtraction
    );
  }

  // ==================================================
  // 22. CONTACT VERIFICATION
  // ==================================================

  $('verify-contacts').addEventListener(
    'change',
    event => {

      if (!event.target.checked) return;

      const addresses = $('analysis-emails').value
        .split(/[\n;,]+/)
        .map(x => x.trim())
        .filter(Boolean);

      const suspects = $('analysis-suspects')
        .value
        .trim();

      const invalid = addresses.filter(address =>
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(address)
      );

      if (suspects || invalid.length) {
        event.target.checked = false;

        showToast(
          'Koreksi email mencurigakan terlebih dahulu.'
        );

        return;
      }

      if (
        $('analysis-channel').value === 'EMAIL' &&
        !addresses.length
      ) {
        event.target.checked = false;

        showToast(
          'Belum ada email valid untuk diverifikasi.'
        );

        return;
      }

      showToast(
        'Kontak dikonfirmasi untuk sesi ini. Belum ada email dikirim.'
      );

    }
  );

  // ==================================================
  // 23. NAVIGATION
  // ==================================================

  const sectionNames = {
    dashboard: 'Dashboard',
    'new-application': 'New Application',
    'cv-manager': 'CV Management',
    tracker: 'Application Tracker',
    settings: 'Settings'
  };

  function goToUpload() {
    el.uploadSection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    showToast(
      'Silakan upload poster lowongan kerja.'
    );
  }

  document.querySelectorAll('.nav-item').forEach(item => {

    item.addEventListener('click', () => {

      document.querySelectorAll('.nav-item')
        .forEach(nav => nav.classList.remove('active'));

      item.classList.add('active');

      const section = item.dataset.section;
      const label = sectionNames[section] || 'Dashboard';

      $('page-title').textContent = label;
      $('breadcrumb').textContent = label;

      if (section === 'new-application') {
        goToUpload();

      } else if (section === 'tracker') {
        el.history.scrollIntoView({
          behavior: 'smooth'
        });

      } else if (section === 'dashboard') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

      } else {
        showToast(
          label + ' akan diaktifkan pada tahap berikutnya.'
        );
      }
    });
  });

  $('new-application-btn').addEventListener(
    'click',
    goToUpload
  );

  $('start-applying-btn').addEventListener(
    'click',
    goToUpload
  );

  $('view-all-btn').addEventListener(
    'click',
    () => showToast(
      'Application Tracker belum terhubung ke database.'
    )
  );

  console.log(
    'PMD Job Application Assistant v1.4.1 ready.'
  );
});
