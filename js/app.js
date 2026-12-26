
/**
 * PMD JOB APPLICATION ASSISTANT
 * Frontend Interaction
 */

document.addEventListener('DOMContentLoaded', () => {

  const fileInput = document.getElementById('vacancy-file');
  const filePreview = document.getElementById('file-preview');
  const fileName = document.getElementById('file-name');
  const fileSize = document.getElementById('file-size');

  const analyzeButton = document.getElementById('analyze-btn');
  const removeButton = document.getElementById('remove-file');

  const toast = document.getElementById('toast');

  let selectedFile = null;

  // Toast notification
  function showToast(message) {

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);

  }

  // Format file size
  function formatFileSize(bytes) {

    if (bytes < 1024) {
      return bytes + ' B';
    }

    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(1) + ' KB';
    }

    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';

  }

  // Validate and preview uploaded vacancy
  fileInput.addEventListener('change', () => {

    const file = fileInput.files[0];

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'application/pdf'
    ];

    if (!allowedTypes.includes(file.type)) {

      showToast('Format tidak didukung. Gunakan JPG, PNG, atau PDF.');

      fileInput.value = '';
      return;

    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {

      showToast('Ukuran file maksimal 10 MB.');

      fileInput.value = '';
      return;

    }

    selectedFile = file;

    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);

    filePreview.classList.remove('hidden');
    analyzeButton.disabled = false;

    showToast('File berhasil dipilih.');

  });

  // Remove uploaded file
  removeButton.addEventListener('click', () => {

    selectedFile = null;
    fileInput.value = '';

    filePreview.classList.add('hidden');
    analyzeButton.disabled = true;

    showToast('File berhasil dihapus.');

  });

  // Analyze button
  analyzeButton.addEventListener('click', () => {

    if (!selectedFile) {
      showToast('Silakan upload lowongan terlebih dahulu.');
      return;
    }

    showToast(
      'Upload berhasil. Integrasi OCR dan analisis akan diaktifkan pada tahap backend.'
    );

  });

  // New application buttons
  function goToUpload() {

    document.getElementById('upload-section')
      .scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

    showToast('Silakan upload poster lowongan kerja.');

  }

  document.getElementById('new-application-btn')
    .addEventListener('click', goToUpload);

  document.getElementById('start-applying-btn')
    .addEventListener('click', goToUpload);

  // Sidebar navigation
  const navItems = document.querySelectorAll('.nav-item');

  const sectionNames = {
    dashboard: 'Dashboard',
    'new-application': 'New Application',
    'cv-manager': 'CV Management',
    tracker: 'Application Tracker',
    settings: 'Settings'
  };

  navItems.forEach(item => {

    item.addEventListener('click', () => {

      navItems.forEach(nav =>
        nav.classList.remove('active')
      );

      item.classList.add('active');

      const section = item.dataset.section;
      const name = sectionNames[section];

      document.getElementById('page-title').textContent = name;
      document.getElementById('breadcrumb').textContent = name;

      if (section === 'new-application') {
        goToUpload();
      } else if (section === 'tracker') {
        document.getElementById('history-section')
          .scrollIntoView({
            behavior: 'smooth'
          });
      } else if (section !== 'dashboard') {
        showToast(name + ' akan diaktifkan pada tahap integrasi berikutnya.');
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }

    });

  });

  // View all applications
  document.getElementById('view-all-btn')
    .addEventListener('click', () => {
      showToast('Application Tracker akan tersedia setelah backend terhubung.');
    });

  // Initial state
  console.log(
    'PMD_JOB_APPLICATION_ASSISTANT frontend loaded.'
  );

});
