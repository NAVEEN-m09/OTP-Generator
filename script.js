document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const generateBtn = document.getElementById('generateBtn');
    const copyBtn = document.getElementById('copyBtn');
    const saveBtn = document.getElementById('saveBtn');
    const otpOutput = document.getElementById('otpOutput');
    const lengthInput = document.getElementById('length');
    const charsetSelect = document.getElementById('charset');

    // Character sets
    const charsets = {
        alphanumeric: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
        numeric: '0123456789',
        hex: '0123456789ABCDEF',
        special: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    // Generate OTP
    generateBtn.addEventListener('click', function() {
        const length = parseInt(lengthInput.value);
        const charset = charsets[charsetSelect.value];
        
        if (length < 4 || length > 256) {
            alert('Please enter a length between 4 and 256');
            return;
        }

        let otp = '';
        const crypto = window.crypto || window.msCrypto;
        const values = new Uint32Array(length);
        
        crypto.getRandomValues(values);
        
        for (let i = 0; i < length; i++) {
            otp += charset[values[i] % charset.length];
        }
        
        otpOutput.textContent = otp;
    });

    // Copy OTP to clipboard
    copyBtn.addEventListener('click', function() {
        if (otpOutput.textContent === 'Your OTP will appear here') {
            alert('Please generate an OTP first');
            return;
        }
        
        navigator.clipboard.writeText(otpOutput.textContent).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i data-feather="check" class="mr-2"></i> Copied!';
            feather.replace();
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                feather.replace();
            }, 2000);
        });
    });

    // Save OTP to file
    saveBtn.addEventListener('click', function() {
        if (otpOutput.textContent === 'Your OTP will appear here') {
            alert('Please generate an OTP first');
            return;
        }
        
        const blob = new Blob([otpOutput.textContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `otp-${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
});