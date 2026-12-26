PMD_JOB_APPLICATION_ASSISTANT — FRONTEND UPDATE v1.3.0

This package contains a consistent set of frontend files:
- index.html
- css/style.css
- js/app.js

IMPORTANT
1. Back up your current repository files before replacing them.
2. Replace index.html at the repository root.
3. Replace css/style.css inside the css folder.
4. Replace js/app.js inside the js folder.
5. Keep your Google Apps Script files and Google Sheets database unchanged.
6. Commit the three files to the main branch.
7. Wait for GitHub Pages deployment, then hard-refresh the website (Ctrl+Shift+R).

FUNCTIONS INCLUDED
- JPG, PNG and PDF upload (max 10 MB)
- Browser OCR with Tesseract.js (English + Indonesian)
- Digital PDF text extraction and OCR for scanned PDF pages
- Editable OCR text
- Job vacancy field extraction
- Rule-based recommendation among the five CV profiles
- Region matching for Jakarta and Karawang
- Suspicious email/contact text is flagged, never silently corrected
- Manual contact-verification checkbox

LIMITATIONS
- No AI API is used.
- This frontend does not save vacancy analysis to Google Sheets yet.
- This frontend does not send Gmail messages.
- QR codes are not decoded; a QR destination must be checked manually.
- CV matching is keyword-based guidance, not a validated ATS score or qualification assessment.
- Verify company, position, location, contact addresses, requirements and selected CV against the source documents.
