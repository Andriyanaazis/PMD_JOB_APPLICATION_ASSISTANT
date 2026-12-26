
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * FRONTEND + OCR + VACANCY ANALYZER + RULE-BASED CV MATCHING
 * Version 1.3.0
 *
 * Browser-only processing. This file does not send email,
 * save applications, or upload vacancy text to a server.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);

  const CONFIG = {
    maxFileBytes: 10 * 1024 * 1024,
    maxPdfPages: 5,
    ocrLanguage: 'eng+ind',
    maxImageDimension: 2600,
    tesseractWorker: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',
    tesseractCore: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.0.0',
    tesseractLang: 'https://tessdata.projectnaptha.com/4.0.0'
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
    analysisPanel: $('analysis-panel'),
    toast: $('toast'),
    pageTitle: $('page-title'),
    breadcrumb: $('breadcrumb'),
    history: $('history-section'),
    uploadSection: $('upload-section')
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
      console.error('Missing required page element:', id);
      return;
    }
  }

  let selectedFile = null;
  let isProcessing = false;
  let worker = null;

  const CV_FILES = {
    CV01: {
      type: 'DATA_ANALYST',
      region: 'JAKARTA',
      label: 'Data Analyst — Jakarta',
      file: 'CV Data Analyst-Andriyana Abdullah Aziz.pdf'
    },
    CV02: {
      type: 'ADMINISTRATION',
      region: 'JAKARTA',
      label: 'Administration — Jakarta',
      file: 'CV ADM Jkt_Andriyana Abdullah Aziz.pdf'
    },
    CV03: {
      type: 'ADMINISTRATION',
      region: 'KARAWANG',
      label: 'Administration — Karawang',
      file: 'CV ADM Krw-Andriyana Abdullah Aziz.pdf'
    },
    CV04: {
      type: 'GENERAL_AFFAIRS',
      region: 'JAKARTA',
      label: 'General Affairs — Jakarta',
      file: 'CV GA Jkt-Andriyana Abdullah Aziz.pdf'
    },
    CV05: {
      type: 'GENERAL_AFFAIRS',
      region: 'KARAWANG',
      label: 'General Affairs — Karawang',
      file: 'CV GA Krw-Andriyana Abdullah Aziz.pdf'
    }
  };

  // Keyword profiles are based on the selected CV focus areas.
  // They are screening hints only, not proof of a qualification.
  const CV_PROFILES = {
    DATA_ANALYST: {
      label: 'Data Analyst',
      titles: [
        'data analyst',
        'data analysis',
        'data analytics',
        'reporting analyst',
        'business intelligence',
        'data management',
        'data reporting'
      ],
      skills: [
        'excel',
        'google sheets',
        'google apps script',
        'looker studio',
        'data cleaning',
        'data validation',
        'database',
        'forecasting',
        'moving average',
        'reporting',
        'data visualization',
        'procurement data',
        'data processing'
      ]
    },
    ADMINISTRATION: {
      label: 'Administration',
      titles: [
        'administration',
        'administrative',
        'admin officer',
        'admin staff',
        'administration officer',
        'office administrator',
        'document controller',
        'document control',
        'records management',
        'documentation staff'
      ],
      skills: [
        'administration',
        'administrative support',
        'document management',
        'documentation',
        'filing',
        'digital records',
        'records management',
        'database',
        'data verification',
        'procurement documentation',
        'inventory records',
        'operational reporting',
        'microsoft office',
        'excel',
        'google sheets',
        'sop'
      ]
    },
    GENERAL_AFFAIRS: {
      label: 'General Affairs',
      titles: [
        'general affairs',
        'general affair',
        'facility management',
        'asset management',
        'office management',
        'workplace operations',
        'ga administrator',
        'ga officer'
      ],
      skills: [
        'facility management',
        'facilities',
        'asset management',
        'assets',
        'vendor management',
        'procurement',
        'inventory',
        'warehouse',
        'maintenance',
        'preventive maintenance',
        'corrective maintenance',
        'space utilization',
        'event logistics',
        'event management',
        'workplace safety',
        'k3',
        'apar',
        'meeting room',
        'office operations',
        'team coordination',
        'excel'
      ]
    }
  };

  const SKILL_ALIASES = {
    'Microsoft Excel': ['excel'],
    'Microsoft Office': ['microsoft office', 'ms office'],
    'Google Sheets': ['google sheets'],
    'Google Apps Script': ['google apps script'],
    'Looker Studio': ['looker studio', 'data studio'],
    'VLOOKUP': ['vlookup'],
    'XLOOKUP': ['xlookup'],
    'Pivot Tables': ['pivot table', 'pivot tables'],
    'CRM': ['crm', 'customer relationship management'],
    'Customer Service': ['customer service', 'customer support'],
    'Complaint Handling': ['complaint handling', 'complaints'],
    'Asset Management': ['asset management', 'assets'],
    'Facility Management': ['facility management', 'facilities'],
    'Vendor Management': ['vendor management', 'vendors'],
    'Procurement': ['procurement', 'purchasing'],
    'Inventory Management': ['inventory', 'stock management'],
    'Document Management': ['document management', 'documentation', 'filing'],
    'Data Analysis': ['data analysis', 'data analytics'],
    'Data Cleaning': ['data cleaning'],
    'Data Validation': ['data validation'],
    'Database Management': ['database administration', 'database management'],
    'Forecasting': ['forecasting', 'moving average'],
    'Reporting': ['reporting', 'reports'],
    'Logistics': ['logistics'],
    'Maintenance': ['maintenance'],
    'Budget Control': ['budget control', 'budget management'],
    'Warehouse Management': ['warehouse management', 'wms'],
    'Event Management': ['event management', 'events'],
    'Communication': ['communication'],
    'Stakeholder Coordination': ['stakeholder', 'stakeholders'],
    'Operational Support': ['operational support', 'operations support'],
    'After-Sales Service': ['after-sales', 'after sales'],
    'Customer Satisfaction': ['customer satisfaction', 'csi survey', 'satisfaction index']
  };

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(
      () => el.toast.classList.remove('show'),
      3500
    );
  }

  function progress(message, percent) {
    el.ocrStatus.textContent = message;

    if (percent !== undefined) {
      el.ocrProgress.style.width =
        Math.max(0, Math.min(100, percent)) + '%';
    }
  }

  function formatBytes(bytes) {
    return bytes < 1024
      ? bytes + ' B'
      : bytes < 1048576
        ? (bytes / 1024).toFixed(1) + ' KB'
        : (bytes / 1048576).toFixed(2) + ' MB';
  }

  function validateFile(file) {
    if (!file) {
      return {
        ok: false,
        error: 'Pilih file terlebih dahulu.'
      };
    }

    const ext = file.name.split('.').pop().toLowerCase();

    if (!['jpg', 'jpeg', 'png', 'pdf'].includes(ext)) {
      return {
        ok: false,
        error: 'Format yang didukung: JPG, JPEG, PNG, PDF.'
      };
    }

    if (!file.size) {
      return {
        ok: false,
        error: 'File kosong.'
      };
    }

    if (file.size > CONFIG.maxFileBytes) {
      return {
        ok: false,
        error: 'Ukuran file maksimal 10 MB.'
      };
    }

    return { ok: true, ext };
  }

  function resetAnalysis() {
    el.analysisPanel.classList.add('hidden');
    el.analyzeDetails.disabled = true;

    $('analysis-company').value = '';
    $('analysis-position').value = '';
    $('analysis-location').value = '';
    $('analysis-region').value = '';
    $('analysis-language').value = 'UNKNOWN';
    $('analysis-experience').value = '';
    $('analysis-education').value = '';
    $('analysis-channel').value = 'UNKNOWN';
    $('analysis-emails').value = '';
    $('analysis-suspects').value = '';
    $('analysis-apply-link').value = '';

    $('verify-contacts').checked = false;
    $('analysis-skills').replaceChildren();
    $('analysis-warnings').replaceChildren();
    $('analysis-warnings').classList.add('hidden');

    $('match-category').textContent = 'Waiting for analysis';
    $('match-file').textContent = 'No CV recommended yet.';
    $('match-score').textContent = '—';
    $('match-method').textContent = 'Rule-based comparison will be used.';
    $('match-reasons').replaceChildren();
    $('cv-override').value = '';
  }

  function selectFile(file) {
    if (isProcessing) {
      return showToast('Tunggu sampai proses OCR selesai.');
    }

    const validation = validateFile(file);

    if (!validation.ok) {
      return showToast(validation.error);
    }

    selectedFile = file;

    el.fileName.textContent = file.name;
    el.fileSize.textContent = formatBytes(file.size);

    el.filePreview.classList.remove('hidden');
    el.analyzeButton.disabled = false;
    el.analyzeButton.textContent = 'Analyze Job Vacancy →';

    el.ocrPanel.classList.add('hidden');
    el.ocrText.value = '';
    el.ocrMeta.textContent = 'No text extracted';
    el.analyzeDetails.disabled = true;

    resetAnalysis();

    progress('Waiting for OCR process...', 0);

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
    if (isProcessing) {
      return showToast('Tunggu OCR selesai.');
    }

    selectedFile = null;
    el.fileInput.value = '';
    el.filePreview.classList.add('hidden');
    el.analyzeButton.disabled = true;
    el.ocrPanel.classList.add('hidden');
    el.ocrText.value = '';
    el.analyzeDetails.disabled = true;

    resetAnalysis();

    await cleanupWorker();

    showToast('File dihapus.');
  });

  async function createWorker() {
    if (worker) return worker;

    if (!window.Tesseract) {
      throw new Error(
        'Tesseract.js tidak termuat. Periksa koneksi internet/CDN.'
      );
    }

    worker = await Tesseract.createWorker(
      CONFIG.ocrLanguage,
      1,
      {
        workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',
        corePath: CONFIG.tesseractCore,
        langPath: CONFIG.tesseractLang,

        logger: message => {
          if (message.status === 'recognizing text') {
            const p = message.progress || 0;
            progress('Membaca teks dengan OCR...', p * 100);
          } else if (message.status) {
            progress('OCR engine: ' + message.status);
          }
        }
      }
    );

    return worker;
  }

  async function imageToCanvas(file) {
    const bitmap = await createImageBitmap(file);
    const largest = Math.max(bitmap.width, bitmap.height);

    const scale = Math.min(
      2,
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

  async function recognizeCanvas(canvas) {
    const ocr = await createWorker();
    const result = await ocr.recognize(canvas);

    return {
      text: (result.data.text || '').trim(),
      confidence: Number(result.data.confidence || 0)
    };
  }

  async function processImage(file) {
    progress('Preparing image for OCR...', 0);

    const canvas = await imageToCanvas(file);
    const result = await recognizeCanvas(canvas);

    canvas.width = 0;
    canvas.height = 0;

    return {
      text: result.text,
      confidence: result.confidence,
      source: 'Image OCR'
    };
  }

  async function processPdf(file) {
    if (!window.pdfjsLib) {
      throw new Error(
        'PDF.js tidak termuat. Periksa koneksi internet/CDN.'
      );
    }

    progress('Opening PDF...', 0);

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    const pagesToProcess = Math.min(
      pdf.numPages,
      CONFIG.maxPdfPages
    );

    const output = [];

    let scannedPages = 0;
    let digitalPages = 0;
    let confidenceTotal = 0;

    for (let n = 1; n <= pagesToProcess; n++) {
      progress(
        'Reading PDF page ' + n + ' of ' + pagesToProcess + '...',
        ((n - 1) / pagesToProcess) * 100
      );

      const page = await pdf.getPage(n);
      const content = await page.getTextContent();

      const digitalText = content.items
        .map(item => item.str + (item.hasEOL ? '\n' : ' '))
        .join('')
        .replace(/\s+/g, ' ')
        .trim();

      if (digitalText.replace(/\s/g, '').length >= 25) {
        digitalPages++;

        output.push(
          '--- PAGE ' + n + ' (DIGITAL TEXT) ---\n' +
          digitalText
        );
      } else {
        scannedPages++;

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
          '--- PAGE ' + n + ' (SCANNED OCR) ---\n' +
          result.text
        );

        canvas.width = 0;
        canvas.height = 0;
      }

      progress(
        'Processed PDF page ' + n + ' of ' + pagesToProcess,
        (n / pagesToProcess) * 100
      );
    }

    if (pdf.numPages > CONFIG.maxPdfPages) {
      output.push(
        '[NOTE: PDF has ' + pdf.numPages +
        ' pages. Only the first ' +
        CONFIG.maxPdfPages + ' pages were processed.]'
      );
    }

    return {
      text: output.join('\n\n'),
      confidence: scannedPages
        ? confidenceTotal / scannedPages
        : 100,
      source: 'PDF text extraction + scanned-page OCR',
      scannedPages,
      digitalPages,
      pagesProcessed: pagesToProcess,
      totalPages: pdf.numPages
    };
  }

  async function cleanupWorker() {
    if (!worker) return;

    const oldWorker = worker;
    worker = null;

    try {
      await oldWorker.terminate();
    } catch (error) {
      console.warn('OCR worker cleanup:', error);
    }
  }

  async function runOcr() {
    if (!selectedFile || isProcessing) return;

    const validation = validateFile(selectedFile);

    if (!validation.ok) {
      return showToast(validation.error);
    }

    isProcessing = true;

    el.analyzeButton.disabled = true;
    el.removeButton.disabled = true;
    el.analyzeButton.textContent = 'Processing OCR...';

    el.ocrPanel.classList.remove('hidden');
    el.ocrText.value = '';
    el.ocrMeta.textContent = 'Processing...';
    el.analyzeDetails.disabled = true;

    resetAnalysis();

    try {
      const result = validation.ext === 'pdf'
        ? await processPdf(selectedFile)
        : await processImage(selectedFile);

      if (!result.text.trim()) {
        throw new Error(
          'Tidak ada teks yang terbaca. Coba file dengan kualitas lebih baik.'
        );
      }

      el.ocrText.value = result.text.trim();

      let meta = result.source +
        ' · Confidence: ' +
        result.confidence.toFixed(1) + '%';

      if (result.pagesProcessed) {
        meta += ' · ' +
          result.pagesProcessed + '/' +
          result.totalPages + ' halaman';
      }

      if (typeof result.scannedPages === 'number') {
        meta += ' · ' +
          result.scannedPages + ' scan · ' +
          result.digitalPages + ' digital';
      }

      el.ocrMeta.textContent = meta;

      progress(
        'OCR completed. Review and correct the extracted text below.',
        100
      );

      el.analyzeDetails.disabled = false;

      showToast('OCR selesai. Periksa hasilnya sebelum analisis.');

      el.ocrPanel.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    } catch (error) {
      console.error('OCR error:', error);

      progress('OCR failed: ' + error.message);

      el.ocrMeta.textContent = 'Processing failed';

      showToast('OCR gagal: ' + error.message);

    } finally {
      await cleanupWorker();

      isProcessing = false;

      el.analyzeButton.disabled = false;
      el.removeButton.disabled = false;
      el.analyzeButton.textContent = 'Analyze Job Vacancy →';
    }
  }

  el.analyzeButton.addEventListener('click', runOcr);

  el.copyButton.addEventListener('click', async () => {
    if (!el.ocrText.value.trim()) {
      return showToast('Belum ada teks untuk disalin.');
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(el.ocrText.value);
      } else {
        el.ocrText.focus();
        el.ocrText.select();

        if (!document.execCommand('copy')) {
          throw new Error('Copy gagal');
        }
      }

      showToast('Teks OCR berhasil disalin.');

    } catch (error) {
      showToast('Copy gagal. Silakan salin manual.');
    }
  });


  // ---------- Vacancy extraction and CV matching ----------

  const $a = id => $(id);

  const analyzer = {
    company: $a('analysis-company'),
    position: $a('analysis-position'),
    location: $a('analysis-location'),
    region: $a('analysis-region'),
    language: $a('analysis-language'),
    experience: $a('analysis-experience'),
    education: $a('analysis-education'),
    channel: $a('analysis-channel'),
    emails: $a('analysis-emails'),
    suspects: $a('analysis-suspects'),
    link: $a('analysis-apply-link'),
    skills: $a('analysis-skills'),
    category: $a('match-category'),
    file: $a('match-file'),
    score: $a('match-score'),
    method: $a('match-method'),
    reasons: $a('match-reasons'),
    warnings: $a('analysis-warnings'),
    cv: $a('cv-override'),
    verify: $a('verify-contacts'),
    reanalyze: $a('reanalyze-btn'),
    button: $a('analyze-details-btn')
  };

  function norm(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function firstCapture(text, patterns) {
    for (const pattern of patterns) {
      const m = text.match(pattern);

      if (m && m[1]) {
        return m[1].trim().replace(/[|•]+$/g, '').trim();
      }
    }

    return '';
  }

  function extractCompany(text) {
    const explicit = firstCapture(text, [
      /(?:company|perusahaan|employer)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) return explicit;

    const pt = text.match(
      /\bPT\.?\s+[A-Z][A-Za-z0-9&.'-]*(?:\s+[A-Z][A-Za-z0-9&.'-]*){0,5}/
    );

    if (pt) return pt[0].trim();

    const lines = text.split(/\n/).map(x => x.trim()).filter(Boolean);

    const hiring = lines.find(line =>
      /is hiring|we are hiring|we're hiring/i.test(line)
    );

    if (hiring) {
      return hiring.replace(
        /\s+(?:is hiring|we are hiring|we're hiring).*$/i,
        ''
      ).trim();
    }

    return '';
  }

  function extractPosition(text) {
    const explicit = firstCapture(text, [
      /(?:position|job title|posisi|jabatan)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) return explicit;

    const lines = text.split(/\n/).map(x => x.trim()).filter(Boolean);

    const patterns = [
      /customer relationship management\s*(?:\([^)]*\))?/i,
      /administration officer/i,
      /administrative officer/i,
      /general affairs? administrator/i,
      /general affairs? officer/i,
      /data analyst/i,
      /document controller/i,
      /document control/i,
      /procurement officer/i,
      /admin(?:istration)? staff/i,
      /facility management officer/i
    ];

    for (const line of lines) {
      for (const pattern of patterns) {
        const m = line.match(pattern);
        if (m) return m[0].trim();
      }
    }

    const hiring = lines.find(line =>
      /is hiring|we are hiring|we're hiring/i.test(line)
    );

    return hiring
      ? hiring.replace(
          /^.*?(?:is hiring|we are hiring|we're hiring)\s*/i,
          ''
        ).trim()
      : '';
  }

  function extractLocation(text) {
    const explicit = firstCapture(text, [
      /(?:location|lokasi|penempatan|work location)\s*[:\-]\s*([^\n]+)/i
    ]);

    if (explicit) {
      return explicit.replace(/[.,;]+$/g, '').trim();
    }

    const known = [
      'Jakarta', 'Karawang', 'Bandung', 'Bogor',
      'Bekasi', 'Tangerang', 'Depok', 'Surabaya',
      'Semarang', 'Cikarang', 'Sentul'
    ];

    for (const city of known) {
      if (new RegExp('\\b' + city + '\\b', 'i').test(text)) {
        return city;
      }
    }

    return '';
  }

  function detectLanguage(text) {
    const value = norm(text);

    const en = [
      'requirements', 'responsibilities', 'qualifications',
      'experience', 'education', 'job description',
      'how to apply', 'apply now', 'fresh graduate',
      'bachelor', 'minimum', 'preferred'
    ];

    const id = [
      'persyaratan', 'kualifikasi', 'pengalaman',
      'pendidikan', 'tanggung jawab', 'lowongan kerja',
      'cara melamar', 'dibutuhkan', 'penempatan',
      'lulusan baru', 'minimal', 'diutamakan'
    ];

    const count = list => list.reduce(
      (sum, term) => sum + (value.includes(term) ? 1 : 0),
      0
    );

    const a = count(en);
    const b = count(id);

    if (a > b) return 'ENGLISH';
    if (b > a) return 'INDONESIAN';

    return 'UNKNOWN';
  }

  function extractExperience(text) {
    let m = text.match(
      /(?:minimum|min\.?|at least)?\s*(\d+)\s*(?:-|to|–)\s*(\d+)\s*(?:years?|tahun)/i
    );

    if (m) return m[1] + '–' + m[2] + ' years';

    m = text.match(
      /(?:minimum|min\.?|at least)\s*(\d+)\s*(?:years?|tahun)/i
    );

    if (m) return 'Minimum ' + m[1] + ' years';

    if (/fresh graduates?|fresh grad|lulusan baru/i.test(text)) {
      return 'Fresh graduate welcome';
    }

    return '';
  }

  function extractEducation(text) {
    const matches = [];

    const patterns = [
      /\bSMA\b/i,
      /\bSMK\b/i,
      /\bD3\b/i,
      /\bD4\b/i,
      /\bS1\b/i,
      /\bS2\b/i,
      /bachelor'?s degree/i,
      /diploma/i,
      /master'?s degree/i,
      /high school/i
    ];

    for (const line of text.split(/\n/).map(x => x.trim()).filter(Boolean)) {
      if (patterns.some(p => p.test(line))) {
        matches.push(line);
      }
    }

    return [...new Set(matches)].slice(0, 4).join(' | ');
  }

  function extractContacts(text) {
    const valid = [];
    const suspicious = [];

    const regex =
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig;

    const lines = text.split(/\n/)
      .map(x => x.trim())
      .filter(x => x.includes('@'));

    for (let line of lines) {
      line = line.replace(
        /^.*?(?:send.*?to|email|e-mail|contact|hr)\s*[:\-]?\s*/i,
        ''
      ).trim();

      const at = line.indexOf('@');

      if (at < 0) continue;

      const localPart = line.slice(0, at).trim();

      // If OCR inserted a space into the local part, flag the whole line.
      // Never infer or insert punctuation such as a missing dot.
      if (
        /\s/.test(localPart) ||
        /[^\w.!#$%&'*+\/= ?^_`{|}~-]/.test(
          localPart.replace(/\s/g, '')
        )
      ) {
        suspicious.push(line);
        continue;
      }

      const matches = line.match(regex);

      if (matches) {
        matches.forEach(address => {
          const exact = address.trim();

          if (
            /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(exact)
          ) {
            valid.push(exact);
          } else {
            suspicious.push(line);
          }
        });
      } else {
        suspicious.push(line);
      }
    }

    return {
      valid: [...new Set(valid)],
      suspicious: [...new Set(suspicious)]
    };
  }

  function extractLink(text) {
    const match = text.match(
      /(?:https?:\/\/|www\.|bit\.ly\/|forms\.gle\/|s\.id\/)[^\s<>"')]+/i
    );

    return match ? match[0].replace(/[.,;]+$/g, '') : '';
  }

  function extractChannel(text, contacts, link) {
    if (contacts.valid.length || contacts.suspicious.length) {
      return 'EMAIL';
    }

    if (link) return 'ONLINE_FORM';

    if (/\bQR\b|QR code|scan.*code|scan to apply/i.test(text)) {
      return 'QR_CODE';
    }

    if (/linkedin|jobstreet|kalibrr|recruitment platform/i.test(text)) {
      return 'PLATFORM';
    }

    return 'UNKNOWN';
  }

  function extractSkills(text) {
    const value = norm(text);
    const found = [];

    const aliases = {
      'Microsoft Excel': ['excel'],
      'Microsoft Office': ['microsoft office', 'ms office'],
      'Google Sheets': ['google sheets'],
      'Google Apps Script': ['google apps script'],
      'Looker Studio': ['looker studio', 'data studio'],
      'CRM': ['crm', 'customer relationship management'],
      'Customer Service': ['customer service', 'customer support'],
      'Complaint Handling': ['complaint handling', 'complaints'],
      'Asset Management': ['asset management', 'assets'],
      'Facility Management': ['facility management', 'facilities'],
      'Vendor Management': ['vendor management', 'vendors'],
      'Procurement': ['procurement', 'purchasing'],
      'Inventory Management': ['inventory', 'stock management'],
      'Document Management': ['document management', 'documentation', 'filing'],
      'Data Analysis': ['data analysis', 'data analytics'],
      'Data Cleaning': ['data cleaning'],
      'Data Validation': ['data validation'],
      'Database Management': ['database administration', 'database management'],
      'Forecasting': ['forecasting', 'moving average'],
      'Reporting': ['reporting', 'reports'],
      'Logistics': ['logistics'],
      'Maintenance': ['maintenance'],
      'Budget Control': ['budget control', 'budget management'],
      'Event Management': ['event management', 'events'],
      'Communication': ['communication'],
      'Stakeholder Coordination': ['stakeholder', 'stakeholders'],
      'Operational Support': ['operational support', 'operations support'],
      'After-Sales Service': ['after-sales', 'after sales'],
      'Customer Satisfaction': ['customer satisfaction', 'csi survey', 'satisfaction index']
    };

    for (const [label, terms] of Object.entries(aliases)) {
      if (terms.some(term => value.includes(term))) {
        found.push(label);
      }
    }

    return found;
  }

  function classifyRole(position, text) {
    const p = norm(position);
    const t = norm(text);

    if (
      /customer relationship management|\bcrm\b|customer success|customer service|after-sales|after sales/.test(p)
    ) {
      return 'NOT_COVERED';
    }

    if (
      /data analyst|data analysis|data analytics|business intelligence|reporting analyst/.test(p)
    ) {
      return 'DATA_ANALYST';
    }

    if (
      /general affairs|general affair|facility management|asset management|ga administrator|ga officer/.test(p)
    ) {
      return 'GENERAL_AFFAIRS';
    }

    if (
      /administration|administrative|admin officer|admin staff|document controller|document control|records management/.test(p)
    ) {
      return 'ADMINISTRATION';
    }

    // Skills alone can indicate a partial profile;
    // require at least three distinctive matches.
    const counts = {};

    for (const [category, profile] of Object.entries(CV_PROFILES)) {
      counts[category] = profile.skills.filter(
        skill => t.includes(norm(skill))
      ).length;
    }

    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);

    return sorted[0][1] >= 3
      ? sorted[0][0]
      : 'UNKNOWN';
  }

  function chooseCv(category, region) {
    if (category === 'DATA_ANALYST') {
      return {
        id: 'CV01',
        warning: region && region !== 'JAKARTA'
          ? 'The available Data Analyst CV lists Jakarta. Check whether this version is suitable for the job location.'
          : ''
      };
    }

    if (category === 'ADMINISTRATION') {
      if (region === 'JAKARTA') {
        return { id: 'CV02', warning: '' };
      }

      if (region === 'KARAWANG') {
        return { id: 'CV03', warning: '' };
      }

      return {
        id: '',
        warning: 'Region was not identified as Jakarta or Karawang. Choose the correct Administration CV manually.'
      };
    }

    if (category === 'GENERAL_AFFAIRS') {
      if (region === 'JAKARTA') {
        return { id: 'CV04', warning: '' };
      }

      if (region === 'KARAWANG') {
        return { id: 'CV05', warning: '' };
      }

      return {
        id: '',
        warning: 'Region was not identified as Jakarta or Karawang. Choose the correct General Affairs CV manually.'
      };
    }

    return { id: '', warning: '' };
  }

  function addText(parent, tag, text, className) {
    const node = document.createElement(tag);

    node.textContent = text;

    if (className) node.className = className;

    parent.appendChild(node);
  }

  function renderAnalysis() {
    const text = el.ocrText.value.trim();

    if (text.length < 20) {
      return showToast(
        'Teks OCR terlalu pendek. Jalankan OCR atau masukkan teks lowongan terlebih dahulu.'
      );
    }

    const company = extractCompany(text);
    const position = extractPosition(text);
    const location = extractLocation(text);

    const region = location.toLowerCase().includes('jakarta')
      ? 'JAKARTA'
      : location.toLowerCase().includes('karawang')
        ? 'KARAWANG'
        : location
          ? 'OTHER'
          : '';

    const language = detectLanguage(text);
    const contacts = extractContacts(text);
    const link = extractLink(text);
    const channel = extractChannel(text, contacts, link);
    const skills = extractSkills(text);

    $('analysis-company').value = company;
    $('analysis-position').value = position;
    $('analysis-location').value = location;
    $('analysis-region').value = region;
    $('analysis-language').value = language;
    $('analysis-experience').value = extractExperience(text);
    $('analysis-education').value = extractEducation(text);
    $('analysis-channel').value = channel;
    $('analysis-emails').value = contacts.valid.join('\n');
    $('analysis-suspects').value = contacts.suspicious.join('\n');
    $('analysis-apply-link').value = link;

    $('verify-contacts').checked = false;

    const skillBox = $('analysis-skills');

    skillBox.replaceChildren();

    if (skills.length) {
      skills.forEach(s => addText(skillBox, 'span', s, 'skill-tag'));
    } else {
      addText(
        skillBox,
        'span',
        'No specific skills detected',
        'analysis-help'
      );
    }

    const warnings = [];
    const reasons = [];

    if (!company) {
      warnings.push(
        'Company name was not detected reliably. Enter it manually using the original vacancy.'
      );
    }

    if (!position) {
      warnings.push(
        'Job title was not detected reliably. Enter the exact title manually.'
      );
    }

    if (!location) {
      warnings.push(
        'Job location was not detected. Choose the CV region manually.'
      );
    }

    if (language === 'UNKNOWN') {
      warnings.push(
        'Vacancy language is uncertain. Choose Indonesian or English manually.'
      );
    }

    if (contacts.suspicious.length) {
      warnings.push(
        'One or more contact lines contain suspicious OCR text. Correct them from the original poster; the system will not guess missing dots or characters.'
      );
    }

    if (
      !contacts.valid.length &&
      !contacts.suspicious.length &&
      channel === 'UNKNOWN'
    ) {
      warnings.push(
        'No email or application route was detected. Check the poster for a QR code, form link or recruitment platform.'
      );
    }

    if (channel === 'QR_CODE' && !link) {
      warnings.push(
        'A QR code is mentioned, but this browser version does not decode QR images. Open and verify the QR destination manually.'
      );
    }

    const category = classifyRole(position, text);
    let selectedId = '';

    if (category === 'NOT_COVERED') {
      $('match-category').textContent =
        'No directly matching CV profile';

      $('match-score').textContent =
        'Manual review required';

      $('match-file').textContent =
        'The role appears CRM / customer-service focused. The five registered CV profiles are Data Analyst, Administration and General Affairs.';

      reasons.push(
        'No CV is specifically categorized for CRM or customer relationship management.'
      );

      warnings.push(
        'Do not force a CV recommendation. Review the full requirements and decide whether any existing experience is genuinely relevant.'
      );

    } else if (category === 'UNKNOWN') {
      $('match-category').textContent =
        'No strong match among the 5 registered CVs';

      $('match-score').textContent =
        'Insufficient evidence';

      $('match-file').textContent =
        'No automatic CV selection. Review the requirements before choosing manually.';

      reasons.push(
        'The detected job title and skill overlap are not sufficient for a responsible recommendation.'
      );

      warnings.push(
        'No strong CV match was identified.'
      );

    } else {
      const choice = chooseCv(category, region);

      selectedId = choice.id;

      $('match-category').textContent =
        CV_PROFILES[category].label + ' profile alignment';

      $('match-score').textContent =
        'Role category match';

      if (choice.id) {
        $('match-file').textContent =
          CV_FILES[choice.id].label + ' · ' +
          CV_FILES[choice.id].file;
      } else {
        $('match-file').textContent =
          'Choose the appropriate regional CV manually.';
      }

      reasons.push(
        'The job title matches the ' +
        CV_PROFILES[category].label +
        ' CV focus area.'
      );

      const overlaps = CV_PROFILES[category].skills.filter(
        s => norm(text).includes(norm(s))
      );

      if (overlaps.length) {
        reasons.push(
          'Related keywords found: ' +
          overlaps.slice(0, 8).join(', ') + '.'
        );
      } else {
        reasons.push(
          'Few specific skills overlapped. Compare the complete requirements against the CV manually.'
        );
      }

      if (choice.warning) {
        warnings.push(choice.warning);
      }
    }

    $('match-method').textContent =
      'Rule-based keyword matching only. No percentage is presented because this is not a validated ATS or recruiter score.';

    $('match-reasons').replaceChildren();

    reasons.forEach(r => {
      addText($('match-reasons'), 'li', r);
    });

    $('analysis-warnings').replaceChildren();

    warnings.forEach(w => {
      addText($('analysis-warnings'), 'li', w);
    });

    $('analysis-warnings').classList.toggle(
      'hidden',
      warnings.length === 0
    );

    // User must select the final CV manually.
    $('cv-override').value = '';

    el.analysisPanel.classList.remove('hidden');

    el.analysisPanel.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    showToast(
      'Analisis selesai. Periksa semua bidang dan peringatan.'
    );
  }

  el.analyzeDetails.addEventListener(
    'click',
    renderAnalysis
  );

  $('reanalyze-btn').addEventListener(
    'click',
    renderAnalysis
  );

  $('cv-override').addEventListener('change', () => {
    const selected = CV_FILES[$('cv-override').value];

    $('match-file').textContent = selected
      ? selected.label + ' · ' + selected.file
      : 'No CV selected.';
  });

  [
    'analysis-emails',
    'analysis-suspects',
    'analysis-company',
    'analysis-position',
    'analysis-location'
  ].forEach(id => {
    $(id).addEventListener('input', () => {
      $('verify-contacts').checked = false;
    });
  });

  $('verify-contacts').addEventListener('change', event => {
    if (!event.target.checked) return;

    const emails = $('analysis-emails').value
      .split(/[\n;,]+/)
      .map(x => x.trim())
      .filter(Boolean);

    const suspects = $('analysis-suspects').value.trim();

    const invalid = emails.filter(
      x => !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(x)
    );

    if (suspects || invalid.length) {
      event.target.checked = false;

      showToast(
        'Perbaiki teks kontak yang mencurigakan dan alamat email yang tidak valid terlebih dahulu.'
      );

      return;
    }

    if (
      $('analysis-channel').value === 'EMAIL' &&
      emails.length === 0
    ) {
      event.target.checked = false;

      showToast(
        'Belum ada alamat email valid untuk diverifikasi.'
      );

      return;
    }

    showToast(
      'Konfirmasi kontak dicatat untuk sesi ini. Belum ada email yang dikirim.'
    );
  });

  // Navigation controls; inactive modules are clearly labelled as planned.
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

    showToast('Silakan upload poster lowongan kerja.');
  }

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(nav => {
        nav.classList.remove('active');
      });

      item.classList.add('active');

      const section = item.dataset.section;
      const label = sectionNames[section] || 'Dashboard';

      el.pageTitle.textContent = label;
      el.breadcrumb.textContent = label;

      if (section === 'new-application') {
        goToUpload();
      } else if (section === 'tracker') {
        el.history.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'dashboard') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

  $('view-all-btn').addEventListener('click', () => {
    showToast(
      'Application Tracker belum terhubung ke database.'
    );
  });

  console.log(
    'PMD Job Application Assistant v1.4.0 initialized. OCR + Analyzer + CV matcher ready.'
  );
});
