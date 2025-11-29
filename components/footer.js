class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #1e293b;
                    color: #e2e8f0;
                    padding: 2rem 0;
                    margin-top: auto;
                }
                
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                
                .footer-content {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                }
                
                .footer-section h3 {
                    color: white;
                    margin-bottom: 1rem;
                    font-size: 1.125rem;
                    font-weight: 600;
                }
                
                .footer-links {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                
                .footer-link {
                    color: #94a3b8;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                
                .footer-link:hover {
                    color: white;
                }
                
                .footer-bottom {
                    margin-top: 2rem;
                    padding-top: 1rem;
                    border-top: 1px solid #334155;
                    text-align: center;
                    color: #94a3b8;
                    font-size: 0.875rem;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                
                .social-link {
                    color: #94a3b8;
                    transition: color 0.2s;
                }
                
                .social-link:hover {
                    color: white;
                }
            </style>
            
            <footer>
                <div class="footer-container">
                    <div class="footer-content">
                        <div class="footer-section">
                            <h3>SecurePad</h3>
                            <p>Secure one-time pad generator for encryption purposes.</p>
                            <div class="social-links">
                                <a href="#" class="social-link"><i data-feather="github"></i></a>
                                <a href="#" class="social-link"><i data-feather="twitter"></i></a>
                                <a href="#" class="social-link"><i data-feather="linkedin"></i></a>
                            </div>
                        </div>
                        <div class="footer-section">
                            <h3>Quick Links</h3>
                            <div class="footer-links">
                                <a href="/" class="footer-link">Home</a>
                                <a href="#" class="footer-link">About</a>
                                <a href="#" class="footer-link">Security Tips</a>
                            </div>
                        </div>
                        <div class="footer-section">
                            <h3>Resources</h3>
                            <div class="footer-links">
                                <a href="#" class="footer-link">OTP Encryption Guide</a>
                                <a href="#" class="footer-link">Security Best Practices</a>
                                <a href="#" class="footer-link">FAQ</a>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>&copy; ${new Date().getFullYear()} SecurePad. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);