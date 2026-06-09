document.addEventListener('DOMContentLoaded', () => {
    // 1. FAQ Accordion Toggle
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');

        header.addEventListener('click', () => {
            // Close all other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 2. Smooth Scrolling with Header Offset
    const headerHeight = document.querySelector('.header').offsetHeight;
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;

                window.scrollTo({
                    top: targetPosition - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
    // 3. Form Submission & File Upload Logic
    const form = document.getElementById('jakaContactForm');
    const fileUploadZone = document.getElementById('fileUploadZone');
    const fileInput = document.getElementById('attachments');
    const fileListDisplay = document.getElementById('fileListDisplay');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    // [TODO] 아래 URL을 배포된 Google Apps Script Web App URL로 변경하세요.
    const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyholhkxbVat9iHqUAb1LLTa_ekY8K5TXZvJSpx1kocs4DXRZR61_0FdjQJLdXDODJoIg/exec';

    let selectedFiles = [];

    if (fileUploadZone && fileInput) {
        // Trigger file input when clicking the upload zone
        fileUploadZone.addEventListener('click', () => {
            fileInput.click();
        });

        // Handle file selection
        fileInput.addEventListener('change', handleFileSelect);

        // Handle drag and drop
        fileUploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadZone.style.opacity = '0.5';
        });
        fileUploadZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            fileUploadZone.style.opacity = '1';
        });
        fileUploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadZone.style.opacity = '1';
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                fileInput.files = e.dataTransfer.files;
                handleFileSelect({ target: { files: e.dataTransfer.files } });
            }
        });
    }

    function handleFileSelect(e) {
        selectedFiles = [];
        const files = Array.from(e.target.files);

        // Max 3 files
        if (files.length > 3) {
            alert('파일은 최대 3장까지만 첨부할 수 있습니다.');
            fileInput.value = '';
            fileListDisplay.innerHTML = '';
            return;
        }

        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            // Format check
            if (!validTypes.includes(file.type)) {
                alert(`지원하지 않는 파일 형식입니다: ${file.name}\n(jpg, jpeg, png, webp만 가능)`);
                fileInput.value = '';
                fileListDisplay.innerHTML = '';
                return;
            }

            // Size check
            if (file.size > maxSize) {
                alert(`파일 용량이 초과되었습니다: ${file.name} (최대 5MB)`);
                fileInput.value = '';
                fileListDisplay.innerHTML = '';
                return;
            }

            selectedFiles.push(file);
        }

        // Display selected file names
        if (selectedFiles.length > 0) {
            const fileNames = selectedFiles.map(f => f.name).join(', ');
            fileListDisplay.innerHTML = `선택된 파일: <strong>${fileNames}</strong>`;
        } else {
            fileListDisplay.innerHTML = '';
        }
    }

    // Helper to read file as base64
    function readFileAsBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                // Return only the base64 string
                const base64String = reader.result.split(',')[1];
                resolve({
                    filename: file.name,
                    mimeType: file.type,
                    base64: base64String
                });
            };
            reader.onerror = error => reject(error);
            reader.readAsDataURL(file);
        });
    }

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Honeypot check (spam prevention)
            const honeypot = document.getElementById('honeypot').value;
            if (honeypot !== "") {
                return; // Bot detected, silently exit
            }

            // Validation
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('올바른 이메일 주소를 입력해주세요.');
                return;
            }

            const phoneRegex = /^[0-9\-+]{9,15}$/;
            if (!phoneRegex.test(phone)) {
                alert('올바른 연락처 형식을 입력해주세요. (예: 010-1234-5678)');
                return;
            }

            // UI Feedback
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '전송 중... <i data-feather="loader" style="animation: spin 1s linear infinite;"></i>';
            feather.replace();

            formMessage.style.display = 'none';
            formMessage.style.opacity = '1';
            formMessage.className = '';

            try {
                const formData = new FormData(form);
                const data = {
                    company: formData.get('company'),
                    manager: formData.get('manager'),
                    phone: formData.get('phone'),
                    email: formData.get('email'),
                    task_desc: formData.get('task_desc'),
                    industry: formData.get('industry'),
                    install_time: formData.get('install_time'),
                    payload_weight: formData.get('payload_weight'),
                    files: []
                };

                if (selectedFiles.length > 0) {
                    const filePromises = selectedFiles.map(file => readFileAsBase64(file));
                    data.files = await Promise.all(filePromises);
                }

                if (GAS_WEB_APP_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
                    alert('Google Apps Script Web App URL이 설정되지 않았습니다. 개발자 도구를 확인하거나 담당자에게 문의하세요.');
                    throw new Error('GAS Web App URL is not set');
                }

                const response = await fetch(GAS_WEB_APP_URL, {
                    method: 'POST',
                    body: JSON.stringify(data),
                    headers: {
                        'Content-Type': 'text/plain;charset=utf-8', // Prevents CORS preflight
                    }
                });

                const result = await response.json();

                if (result.success) {
                    formMessage.innerHTML = '문의가 접수되었습니다.';
                    formMessage.style.color = '#155724';
                    formMessage.style.backgroundColor = '#d4edda';
                    formMessage.style.display = 'block';
                    formMessage.style.opacity = '1';
                    formMessage.style.transition = 'opacity 0.5s ease';
                    form.reset();
                    fileListDisplay.innerHTML = '';
                    selectedFiles = [];

                    // 5초 후 메시지 서서히 숨김
                    setTimeout(() => {
                        formMessage.style.opacity = '0';
                        setTimeout(() => {
                            formMessage.style.display = 'none';
                        }, 500);
                    }, 5000);
                } else {
                    throw new Error(result.error || 'Server error');
                }

            } catch (error) {
                console.error('Submit Error:', error);
                formMessage.innerHTML = '오류가 발생했습니다. 다시 시도해주세요.';
                formMessage.style.color = '#721c24';
                formMessage.style.backgroundColor = '#f8d7da';
                formMessage.style.display = 'block';
                formMessage.style.opacity = '1';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }

    // Add CSS for spinner animation
    if (!document.getElementById('spinner-style')) {
        const style = document.createElement('style');
        style.id = 'spinner-style';
        style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);
    }
});
