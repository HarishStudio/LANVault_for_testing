document.addEventListener('DOMContentLoaded', () => {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatMessages = document.getElementById('chat-messages');
    const shareModal = document.getElementById('share-modal');
    const closeShare = document.getElementById('close-share');
    const cancelShare = document.getElementById('cancel-share');
    const confirmShare = document.getElementById('confirm-share');
    const toastContainer = document.getElementById('toast-container');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${tab}-tab`) {
                    content.classList.add('active');
                }
            });
        });
    });

    uploadZone.addEventListener('click', () => fileInput.click());
    
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    function handleFiles(files) {
        Array.from(files).forEach(file => {
            showToast(`Uploading ${file.name}...`, 'success');
        });
    }

    document.querySelectorAll('.file-card .action-btn.download').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const fileCard = e.target.closest('.file-card');
            const fileName = fileCard.querySelector('.file-info h4').textContent;
            showToast(`Downloading ${fileName}...`, 'success');
        });
    });

    document.querySelectorAll('.file-card .action-btn.share').forEach(btn => {
        btn.addEventListener('click', () => {
            shareModal.classList.add('active');
        });
    });

    document.querySelectorAll('.file-card .action-btn.delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const fileCard = e.target.closest('.file-card');
            fileCard.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                fileCard.remove();
                showToast('File deleted', 'success');
            }, 300);
        });
    });

    closeShare.addEventListener('click', () => shareModal.classList.remove('active'));
    cancelShare.addEventListener('click', () => shareModal.classList.remove('active'));
    
    confirmShare.addEventListener('click', () => {
        shareModal.classList.remove('active');
        showToast('File shared successfully!', 'success');
    });

    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            shareModal.classList.remove('active');
        }
    });

    function sendMessage() {
        const text = chatInput.value.trim();
        if (text) {
            const now = new Date();
            const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
            
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message sent';
            messageDiv.innerHTML = `
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-author">You</span>
                        <span class="message-time">${time}</span>
                    </div>
                    <p class="message-text">${escapeHtml(text)}</p>
                </div>
            `;
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.value = '';
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    document.querySelector('.chat-input-container .attach').addEventListener('click', () => {
        showToast('File attachment feature coming soon!', 'warning');
    });

    document.querySelector('.chat-input-container .emoji').addEventListener('click', () => {
        showToast('Emoji picker coming soon!', 'warning');
    });

    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.file-card').forEach(card => {
            const fileName = card.querySelector('.file-info h4').textContent.toLowerCase();
            card.style.display = fileName.includes(query) ? 'flex' : 'none';
        });
    });

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon;
        switch(type) {
            case 'success': icon = 'fa-check-circle'; break;
            case 'error': icon = 'fa-exclamation-circle'; break;
            case 'warning': icon = 'fa-exclamation-triangle'; break;
            default: icon = 'fa-info-circle';
        }
        
        toast.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            to { opacity: 0; transform: scale(0.9); }
        }
        @keyframes toastOut {
            to { opacity: 0; transform: translateX(100px); }
        }
    `;
    document.head.appendChild(style);

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    document.querySelectorAll('.message-file .action-btn.download').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Downloading file...', 'success');
        });
    });

    document.querySelectorAll('.device-card .action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const deviceCard = e.target.closest('.device-card');
            deviceCard.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                deviceCard.remove();
                showToast('Device removed', 'success');
            }, 300);
        });
    });
});
