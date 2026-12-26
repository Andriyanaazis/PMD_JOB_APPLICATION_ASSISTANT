
/**
 * PMD_JOB_APPLICATION_ASSISTANT
 * COMPLETE FRONTEND APPLICATION
 * VERSION 1.1.0
 *
 * Image OCR : Tesseract.js 5
 * PDF Reader: PDF.js 3
 *
 * Supported:
 * JPG / JPEG / PNG / PDF
 *
 * Maximum file size: 10 MB
 * Maximum PDF pages: 5
 */

document.addEventListener('DOMContentLoaded', () => {

  'use strict';

  // ==================================================
  // 1. CONFIGURATION
  // ==================================================

  const CONFIG = {
    MAX_FILE_SIZE: 10 * 1024 * 1024,
    MAX_PDF_PAGES: 5,
    DAILY_EMAIL_LIMIT: 30,

    OCR_LANGUAGES: ['ind', 'eng'],

    TESSERACT_VERSION: '5.1.1',

    TESSERACT_WORKER:
      'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',

    TESSERACT_CORE:
      'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.0.0',

    TESSERACT_LANG:
      'https://tessdata.projectnaptha.com/4.0.0'
  };


  // ==================================================
  // 2. DOM ELEMENTS
  // ==================================================

  const elements = {
    fileInput: document.getElementById('vacancy-file'),
    filePreview: document.getElementById('file-preview'),
    fileName: document.getElementById('file-name'),
    fileSize: document.getElementById('file-size'),
    uploadArea: document.getElementById('upload-area'),

    analyzeButton: document.getElementById('analyze-btn'),
    removeButton: document.getElementById('remove-file'),

    resultPanel: document.getElementById('ocr-result-panel'),
    ocrStatus: document.getElementById('ocr-status'),
    ocrProgress: document.getElementById('ocr-progress-fill'),
    ocrText: document.getElementById('ocr-text'),
    ocrMeta: document.getElementById('ocr-meta'),
    copyButton: document.getElementById('copy-ocr-btn'),

    toast: document.getElementById('toast'),

    pageTitle: document.getElementById('page-title'),
    breadcrumb: document.getElementById('breadcrumb'),

    newApplicationButton:
      document.getElementById('new-application-btn'),

    startApplyingButton:
      document.getElementById('start-applying-btn'),

    viewAllButton:
      document.getElementById('view-all-btn'),

    historySection:
      document.getElementById('history-section'),

    uploadSection:
      document.getElementById('upload-section')
  };


  // Verify required HTML elements
  const requiredElements = [
    'fileInput',
    'filePreview',
    'analyzeButton',
    'resultPanel',
    'ocrStatus',
    'ocrText',
    'toast'
  ];

  requiredElements.forEach(name => {

    if (!elements[name]) {
      throw new Error(
        'HTML element tidak ditemukan: ' + name
      );
    }

  });


  // ==================================================
  // 3. APPLICATION STATE
  // ==================================================

  let selectedFile = null;

  let isProcessing = false;

  let ocrWorker = null;

  let currentPage = 1;

  let totalPages = 1;

  let currentLanguage = '';


  // ==================================================
  // 4. GENERAL UTILITIES
  // ==================================================

  function showToast(message) {

    elements.toast.textContent = message;

    elements.toast.classList.add('show');

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {

      elements.toast.classList.remove('show');

    }, 3500);

  }


  function formatFileSize(bytes) {

    if (bytes < 1024) {
      return bytes + ' B';
    }

    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }

    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';

  }


  function updateProgress(percent) {

    const safePercent = Math.max(
      0,
      Math.min(100, percent)
    );

    elements.ocrProgress.style.width =
      safePercent + '%';

  }


  function updateOcrStatus(message, percent = null) {

    elements.ocrStatus.textContent = message;

    if (percent !== null) {
      updateProgress(percent);
    }

  }


  function showOcrPanel() {

    elements.resultPanel.classList.remove('hidden');

  }


  function resetOcrResult() {

    elements.resultPanel.classList.add('hidden');

    elements.ocrText.value = '';

    elements.ocrMeta.textContent =
      'No text extracted';

    updateProgress(0);

    updateOcrStatus(
      'Waiting for OCR process...'
    );

  }


  // ==================================================
  // 5. FILE VALIDATION
  // ==================================================

  function validateFile(file) {

    if (!file) {

      return {
        valid: false,
        message: 'Tidak ada file yang dipilih.'
      };

    }

    const extension = file.name
      .split('.')
      .pop()
      .toLowerCase();

    const allowedExtensions = [
      'jpg',
      'jpeg',
      'png',
      'pdf'
    ];

    if (!allowedExtensions.includes(extension)) {

      return {
        valid: false,
        message: 'Format harus JPG, JPEG, PNG, atau PDF.'
      };

    }

    if (file.size === 0) {

      return {
        valid: false,
        message: 'File kosong dan tidak dapat diproses.'
      };

    }

    if (file.size > CONFIG.MAX_FILE_SIZE) {

      return {
        valid: false,
        message: 'Ukuran file maksimal 10 MB.'
      };

    }

    return {
      valid: true,
      extension: extension
    };

  }


  // ==================================================
  // 6. SELECT FILE
  // ==================================================

  function selectFile(file) {

    if (isProcessing) {

      showToast(
        'Tunggu sampai proses OCR selesai.'
      );

      return;

    }

    const validation = validateFile(file);

    if (!validation.valid) {

      showToast(validation.message);

      return;

    }

    selectedFile = file;

    elements.fileName.textContent = file.name;

    elements.fileSize.textContent =
      formatFileSize(file.size);

    elements.filePreview.classList.remove('hidden');

    elements.analyzeButton.disabled = false;

    elements.analyzeButton.textContent =
      'Analyze Job Vacancy →';

    resetOcrResult();

    showToast('File berhasil dipilih.');

  }


  elements.fileInput.addEventListener(
    'change',
    event => {

      const file = event.target.files[0];

      if (file) {
        selectFile(file);
      }

    }
  );


  // ==================================================
  // 7. DRAG AND DROP
  // ==================================================

  elements.uploadArea.addEventListener(
    'dragover',
    event => {

      event.preventDefault();

      elements.uploadArea.classList.add(
        'drag-active'
      );

    }
  );


  elements.uploadArea.addEventListener(
    'dragleave',
    () => {

      elements.uploadArea.classList.remove(
        'drag-active'
      );

    }
  );


  elements.uploadArea.addEventListener(
    'drop',
    event => {

      event.preventDefault();

      elements.uploadArea.classList.remove(
        'drag-active'
      );

      const file = event.dataTransfer.files[0];

      if (file) {
        selectFile(file);
      }

    }
  );


  // ==================================================
  // 8. REMOVE FILE
  // ==================================================

  elements.removeButton.addEventListener(
    'click',
    () => {

      if (isProcessing) {
        showToast(
          'Tidak dapat menghapus file saat OCR berjalan.'
        );
        return;
      }

      selectedFile = null;

      elements.fileInput.value = '';

      elements.filePreview.classList.add('hidden');

      elements.analyzeButton.disabled = true;

      resetOcrResult();

      showToast('File berhasil dihapus.');

    }
  );


  // ==================================================
  // 9. CHECK LIBRARY AVAILABILITY
  // ==================================================

  function checkLibraries() {

    if (!window.Tesseract) {

      throw new Error(
        'Tesseract.js tidak berhasil dimuat. Periksa koneksi internet atau CDN.'
      );

    }

    if (!window.pdfjsLib) {

      throw new Error(
        'PDF.js tidak berhasil dimuat. Periksa koneksi internet atau CDN.'
      );

    }

  }


  // ==================================================
  // 10. CREATE TESSERACT WORKER
  // ==================================================

  async function createOcrWorker() {

    if (ocrWorker) {
      return ocrWorker;
    }

    checkLibraries();

    updateOcrStatus(
      'Preparing OCR engine. Downloading language data...',
      0
    );

    ocrWorker = await Tesseract.createWorker(
      CONFIG.OCR_LANGUAGES,
      1,
      {
        workerPath: CONFIG.TESSERACT_WORKER,
        corePath: CONFIG.TESSERACT_CORE,
        langPath: CONFIG.TESSERACT_LANG,

        logger: message => {

          if (message.status === 'recognizing text') {

            const localProgress =
              message.progress || 0;

            const overallProgress =
              (
                (currentPage - 1 + localProgress) /
                totalPages
              ) * 100;

            updateOcrStatus(
              'Recognizing text on page ' +
              currentPage +
              ' of ' +
              totalPages + '...',
              overallProgress
            );

          } else if (message.status) {

            updateOcrStatus(
              'OCR Engine: ' + message.status
            );

          }

        }
      }
    );

    return ocrWorker;

  }


  // ==================================================
  // 11. RECOGNIZE IMAGE
  // ==================================================

  async function processImage(file) {

    currentPage = 1;

    totalPages = 1;

    const worker = await createOcrWorker();

    updateOcrStatus(
      'Reading image: ' + file.name,
      0
    );

    const result = await worker.recognize(file);

    const text = result.data.text || '';

    return {
      text: text.trim(),
      confidence: result.data.confidence || 0,
      pagesProcessed: 1,
      sourceType: 'Image OCR'
    };

  }


  // ==================================================
  // 12. EXTRACT DIGITAL PDF TEXT
  // ==================================================

  function normalizePdfText(text) {

    return text
      .replace(/[ \t]+/g, ' ')
      .replace(/\n[ \t]+/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

  }


  async function extractDigitalPdfText(page) {

    const content = await page.getTextContent();

    const text = content.items
      .map(item => {

        if (!item.str) {
          return '';
        }

        return item.str +
          (item.hasEOL ? '\n' : ' ');

      })
      .join('');

    return normalizePdfText(text);

  }


  // ==================================================
  // 13. OCR SCANNED PDF PAGE
  // ==================================================

  async function processScannedPdfPage(page) {

    const worker = await createOcrWorker();

    const viewport = page.getViewport({
      scale: 2
    });

    const canvas = document.createElement('canvas');

    canvas.width = Math.ceil(viewport.width);

    canvas.height = Math.ceil(viewport.height);

    const context = canvas.getContext('2d', {
      willReadFrequently: true
    });

    if (!context) {

      throw new Error(
        'Tidak dapat membuat canvas untuk membaca PDF.'
      );

    }

    await page.render({
      canvasContext: context,
      viewport: viewport
    }).promise;

    const result = await worker.recognize(canvas);

    const text = result.data.text || '';

    canvas.width = 0;

    canvas.height = 0;

    return {
      text: text.trim(),
      confidence: result.data.confidence || 0
    };

  }


  // ==================================================
  // 14. PROCESS PDF
  // ==================================================

  async function processPdf(file) {

    checkLibraries();

    updateOcrStatus(
      'Opening PDF document...',
      0
    );

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    const actualPages = pdf.numPages;

    const pagesToProcess = Math.min(
      actualPages,
      CONFIG.MAX_PDF_PAGES
    );

    totalPages = pagesToProcess;

    const pageResults = [];

    let scannedPages = 0;

    let digitalPages = 0;

    for (
      let pageNumber = 1;
      pageNumber <= pagesToProcess;
      pageNumber++
    ) {

      currentPage = pageNumber;

      updateOcrStatus(
        'Reading PDF page ' +
        pageNumber + ' of ' +
        pagesToProcess + '...',
        ((pageNumber - 1) / pagesToProcess) * 100
      );

      const page = await pdf.getPage(pageNumber);

      const digitalText = await extractDigitalPdfText(
        page
      );

      if (
        digitalText.replace(/\s/g, '').length >= 30
      ) {

        digitalPages++;

        pageResults.push(
          '--- PAGE ' + pageNumber +
          ' (DIGITAL TEXT) ---\n' +
          digitalText
        );

        updateProgress(
          (pageNumber / pagesToProcess) * 100
        );

      } else {

        scannedPages++;

        const result = await processScannedPdfPage(
          page
        );

        pageResults.push(
          '--- PAGE ' + pageNumber +
          ' (SCANNED OCR) ---\n' +
          result.text
        );

        updateProgress(
          (pageNumber / pagesToProcess) * 100
        );

      }

    }

    let note = '';

    if (actualPages > CONFIG.MAX_PDF_PAGES) {

      note =
        '\n\n[NOTE: PDF contains ' +
        actualPages +
        ' pages. Only the first ' +
        CONFIG.MAX_PDF_PAGES +
        ' pages were processed.]';

    }

    return {
      text: pageResults.join('\n\n') + note,

      actualPages: actualPages,

      pagesProcessed: pagesToProcess,

      scannedPages: scannedPages,

      digitalPages: digitalPages,

      sourceType: 'PDF Text Extraction + OCR'
    };

  }


  // ==================================================
  // 15. MAIN ANALYZE FUNCTION
  // ==================================================

  async function analyzeJobVacancy() {

    if (!selectedFile) {

      showToast(
        'Upload poster lowongan terlebih dahulu.'
      );

      return;

    }

    if (isProcessing) {
      return;
    }

    isProcessing = true;

    elements.analyzeButton.disabled = true;

    elements.removeButton.disabled = true;

    elements.analyzeButton.textContent =
      'Processing OCR...';

    elements.analyzeButton.classList.add(
      'processing'
    );

    elements.ocrText.value = '';

    elements.ocrMeta.textContent =
      'Processing...';

    showOcrPanel();

    updateProgress(0);

    try {

      const validation = validateFile(selectedFile);

      if (!validation.valid) {
        throw new Error(validation.message);
      }

      let result;

      if (validation.extension === 'pdf') {

        result = await processPdf(selectedFile);

      } else {

        result = await processImage(selectedFile);

      }

      const extractedText = result.text.trim();

      if (!extractedText) {

        throw new Error(
          'Tidak ada teks yang berhasil dibaca. Gunakan file yang lebih jelas.'
        );

      }

      elements.ocrText.value = extractedText;

      currentLanguage = detectLanguage(extractedText);

      let metadata = result.sourceType;

      if (result.pagesProcessed) {

        metadata +=
          ' · ' + result.pagesProcessed +
          ' halaman diproses';

      }

      if (typeof result.scannedPages === 'number') {

        metadata +=
          ' · ' + result.scannedPages +
          ' halaman scan';

      }

      if (typeof result.digitalPages === 'number') {

        metadata +=
          ' · ' + result.digitalPages +
          ' halaman teks digital';

      }

      elements.ocrMeta.textContent = metadata;

      updateOcrStatus(
        'OCR completed successfully. Review the extracted text below.',
        100
      );

      showToast(
        'OCR berhasil! Silakan periksa hasil pembacaan.'
      );

      elements.resultPanel.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      console.log('OCR RESULT:', {
        file: selectedFile.name,
        metadata: result,
        detectedLanguage: currentLanguage,
        text: extractedText
      });

    } catch (error) {

      console.error('OCR ERROR:', error);

      updateOcrStatus(
        'OCR failed: ' + error.message
      );

      elements.ocrMeta.textContent =
        'Processing failed';

      showToast(
        'OCR gagal: ' + error.message
      );

    } finally {

      await cleanupOcrWorker();

      isProcessing = false;

      elements.analyzeButton.disabled = false;

      elements.removeButton.disabled = false;

      elements.analyzeButton.textContent =
        'Analyze Job Vacancy →';

      elements.analyzeButton.classList.remove(
        'processing'
      );

    }

  }


  // ==================================================
  // 16. LANGUAGE DETECTION
  // ==================================================

  function detectLanguage(text) {

    const normalized = text.toLowerCase();

    const englishWords = [
      'requirements',
      'responsibilities',
      'qualifications',
      'experience',
      'education',
      'apply now',
      'job description',
      'general affairs',
      'minimum',
      'preferred'
    ];

    const indonesianWords = [
      'persyaratan',
      'kualifikasi',
      'pengalaman',
      'pendidikan',
      'tanggung jawab',
      'silakan kirim',
      'lowongan kerja',
      'dibutuhkan',
      'penempatan',
      'melamar'
    ];

    let englishScore = 0;

    let indonesianScore = 0;

    englishWords.forEach(word => {

      if (normalized.includes(word)) {
        englishScore++;
      }

    });

    indonesianWords.forEach(word => {

      if (normalized.includes(word)) {
        indonesianScore++;
      }

    });

    if (englishScore > indonesianScore) {
      return 'ENGLISH';
    }

    if (indonesianScore > englishScore) {
      return 'INDONESIAN';
    }

    return 'UNKNOWN';

  }


  // ==================================================
  // 17. CLEANUP OCR WORKER
  // ==================================================

  async function cleanupOcrWorker() {

    if (!ocrWorker) {
      return;
    }

    const workerToTerminate = ocrWorker;

    ocrWorker = null;

    try {

      await workerToTerminate.terminate();

    } catch (error) {

      console.warn(
        'OCR worker cleanup warning:',
        error
      );

    }

  }


  // ==================================================
  // 18. START OCR
  // ==================================================

  elements.analyzeButton.addEventListener(
    'click',
    analyzeJobVacancy
  );


  // ==================================================
  // 19. COPY OCR RESULT
  // ==================================================

  elements.copyButton.addEventListener(
    'click',
    async () => {

      const text = elements.ocrText.value;

      if (!text.trim()) {

        showToast(
          'Belum ada hasil OCR untuk disalin.'
        );

        return;

      }

      try {

        if (navigator.clipboard && window.isSecureContext) {

          await navigator.clipboard.writeText(text);

        } else {

          elements.ocrText.focus();

          elements.ocrText.select();

          const success = document.execCommand('copy');

          if (!success) {
            throw new Error('Copy command failed.');
          }

        }

        showToast('Teks berhasil disalin.');

      } catch (error) {

        console.error('COPY ERROR:', error);

        showToast(
          'Gagal menyalin teks. Silakan copy manual.'
        );

      }

    }
  );


  // ==================================================
  // 20. NAVIGATION
  // ==================================================

  const sectionNames = {
    dashboard: 'Dashboard',
    'new-application': 'New Application',
    'cv-manager': 'CV Management',
    tracker: 'Application Tracker',
    settings: 'Settings'
  };


  function goToUpload() {

    elements.uploadSection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    showToast(
      'Silakan upload poster lowongan kerja.'
    );

  }


  document.querySelectorAll('.nav-item').forEach(
    item => {

      item.addEventListener('click', () => {

        document.querySelectorAll('.nav-item').forEach(
          nav => nav.classList.remove('active')
        );

        item.classList.add('active');

        const section = item.dataset.section;

        const name = sectionNames[section] || 'Dashboard';

        elements.pageTitle.textContent = name;

        elements.breadcrumb.textContent = name;

        if (section === 'new-application') {

          goToUpload();

        } else if (section === 'tracker') {

          elements.historySection.scrollIntoView({
            behavior: 'smooth'
          });

        } else if (section === 'dashboard') {

          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });

        } else {

          showToast(
            name +
            ' akan diaktifkan pada tahap pengembangan berikutnya.'
          );

        }

      });

    }
  );


  // ==================================================
  // 21. DASHBOARD BUTTONS
  // ==================================================

  elements.newApplicationButton.addEventListener(
    'click',
    goToUpload
  );

  elements.startApplyingButton.addEventListener(
    'click',
    goToUpload
  );

  elements.viewAllButton.addEventListener(
    'click',
    () => {

      showToast(
        'Application Tracker akan dihubungkan ke Google Sheets.'
      );

    }
  );


  // ==================================================
  // 22. INITIALIZATION
  // ==================================================

  console.log(
    '============================================'
  );

  console.log(
    'PMD_JOB_APPLICATION_ASSISTANT'
  );

  console.log(
    'Frontend version: 1.1.0'
  );

  console.log(
    'OCR engine initialized.'
  );

  console.log(
    'Supported languages: Indonesian + English'
  );

  console.log(
    'Supported files: JPG / JPEG / PNG / PDF'
  );

  console.log(
    'Maximum PDF pages: ' + CONFIG.MAX_PDF_PAGES
  );

  console.log(
    'Daily email limit: ' + CONFIG.DAILY_EMAIL_LIMIT
  );

  console.log(
    '============================================'
  );

});
