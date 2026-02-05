/**
 * 💎 Maqam Digital Majlis - Client Script
 * Connects Webflow frontend to Python AI Agent via Ngrok
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        API_BASE: 'http://localhost:8000', // Will be updated by window.MAJLIS_NGROK_URL
        ENDPOINTS: {
            VALIDATE: '/api/validate-sizing'
        },
        ANIMATION: {
            DURATION: 0.6,
            EASE: 'power2.out'
        }
    };

    // State Management
    const STATE = {
        isModalOpen: false,
        currentProduct: null,
        sessionID: 'sess_' + Math.random().toString(36).substr(2, 9)
    };

    // DOM Elements Cache
    const DOM = {};

    /**
     * Initialize the Majlis Client
     */
    function init() {
        console.log('💎 Maqam AI: Online');
        
        // Update API Base if Ngrok URL is provided
        if (window.MAJLIS_NGROK_URL) {
            CONFIG.API_BASE = window.MAJLIS_NGROK_URL;
        }

        loadAuthModule();
        cacheDOM();
        bindEvents();
        setupAnimations();
    }

    /**
     * Load Auth Module Dynamically
     */
    function loadAuthModule() {
        if (!document.querySelector('script[src*="maqam-auth.js"]')) {
            const script = document.createElement('script');
            script.src = `${CONFIG.API_BASE}/js/maqam-auth.js`;
            script.async = true;
            document.head.appendChild(script);
        }
    }

    /**
     * Cache DOM Elements
     */
    function cacheDOM() {
        DOM.majlisSection = document.querySelector('.majlis_section');
        DOM.measurementModal = document.querySelector('.measurement_modal, .modal-wrapper');
        
        // Modal Inputs (Safe Selectors)
        if (DOM.measurementModal) {
            DOM.inputHeight = DOM.measurementModal.querySelector('#height, input[name="Height"], input[placeholder*="Height"]');
            DOM.inputChest  = DOM.measurementModal.querySelector('#chest, input[name="Chest"], input[placeholder*="Chest"]');
            DOM.inputWaist  = DOM.measurementModal.querySelector('#waist, input[name="Waist"], input[placeholder*="Waist"]');
            
            // Buttons
            DOM.submitButton = DOM.measurementModal.querySelector('input[type="submit"], .w-button, .submit-button');
            DOM.closeButton  = DOM.measurementModal.querySelector('.close-button, .modal-close, .w-icon-close, .close-modal');
            DOM.formBlock    = DOM.measurementModal.querySelector('form');
        }
    }

    /**
     * Bind Event Listeners
     */
    function bindEvents() {
        // Prevent default form submission
        if (DOM.formBlock) {
            DOM.formBlock.addEventListener('submit', handleFormSubmit);
        }

        // Close button click
        if (DOM.closeButton) {
            DOM.closeButton.addEventListener('click', (e) => {
                e.preventDefault();
                closeModal();
            });
        }

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && STATE.isModalOpen) closeModal();
        });

        // Expose public methods
        window.MajlisClient = {
            openModal: openModal,
            closeModal: closeModal,
            simulateSizingIntent: simulateSizingIntent
        };
    }

    /**
     * Setup Initial Animations
     */
    function setupAnimations() {
        if (typeof gsap !== 'undefined') {
            // Ensure modal is hidden initially
            if (DOM.measurementModal) {
                gsap.set(DOM.measurementModal, { 
                    autoAlpha: 0, 
                    display: 'none' 
                });
            }
        }
    }

    /**
     * Open Measurement Modal
     */
    function openModal(productSku = null) {
        if (!DOM.measurementModal) {
            console.error('❌ Modal element not found in DOM');
            return;
        }

        STATE.isModalOpen = true;
        STATE.currentProduct = productSku;

        if (typeof gsap !== 'undefined') {
            gsap.to(DOM.measurementModal, {
                duration: CONFIG.ANIMATION.DURATION,
                autoAlpha: 1,
                display: 'flex',
                ease: CONFIG.ANIMATION.EASE
            });
        } else {
            DOM.measurementModal.style.display = 'flex';
            DOM.measurementModal.style.opacity = '1';
        }
    }

    /**
     * Close Measurement Modal
     */
    function closeModal() {
        if (!DOM.measurementModal) return;

        STATE.isModalOpen = false;

        if (typeof gsap !== 'undefined') {
            gsap.to(DOM.measurementModal, {
                duration: CONFIG.ANIMATION.DURATION,
                autoAlpha: 0,
                display: 'none',
                ease: CONFIG.ANIMATION.EASE
            });
        } else {
            DOM.measurementModal.style.display = 'none';
        }
    }

    /**
     * Handle Form Submission
     */
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        if (!DOM.submitButton) return;
        
        // Show loading state
        const originalText = DOM.submitButton.value || DOM.submitButton.innerText;
        DOM.submitButton.value = 'Analyzing...';
        
        // 1. Construct Payload with Mock Data for missing fields
        console.warn("⚠️ Sending mock data for missing fields (Neck, Shoulder, etc.)");

        const heightVal = DOM.inputHeight ? parseFloat(DOM.inputHeight.value) : 150;
        const chestVal = DOM.inputChest ? parseFloat(DOM.inputChest.value) : 100;
        const waistVal = DOM.inputWaist ? parseFloat(DOM.inputWaist.value) : 90;

        const payload = {
            // 1. Client Info
            client_name: "Guest Client",
            phone: "00000000",
            date: new Date().toISOString().split('T')[0],

            // 2. Neck/Shoulder (Mock)
            neck_circumference: 42.0,
            shoulder_width: 46.0,

            // 3. Body Measurements (Mapped + Mock)
            chest_circumference: chestVal || 100.0,
            waist_circumference: waistVal || 90.0,
            hips_circumference: 110.0,

            // 4. Lengths (Mapped Height -> Dishdasha Length)
            dishdasha_length: heightVal || 150.0,
            chest_length: 30.0,

            // 5. Sleeves (Mock)
            sleeve_length: 62.0,
            bicep_circumference: 38.0,
            wrist_circumference: 24.0,

            // 6. Pro (Mock)
            armpit_depth: 26.0,
            front_chest_width: 40.0,
            back_width: 42.0,

            // 7. Prefs (Mock)
            fit_type: "Medium",
            fabric_type: "Japanese Cotton",
            season: "Summer"
        };

        console.log('📤 Sending payload:', payload);

        // Prepare Headers with Token
        const token = localStorage.getItem('maqam_jwt');
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        try {
            const response = await fetch(`${CONFIG.API_BASE}${CONFIG.ENDPOINTS.VALIDATE}`, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(payload)
            });

            // Handle Auth Challenge
            if (response.status === 401) {
                if (window.MaqamAuth) {
                    window.MaqamAuth.open();
                    window.MaqamAuth.showToast('يرجى تسجيل الدخول لحفظ المقاسات', true);
                } else {
                    alert('يرجى تسجيل الدخول للمتابعة');
                }
                return;
            }

            if (!response.ok) throw new Error(`Server error: ${response.status}`);

            const data = await response.json();
            console.log('✅ AI Response:', data);

            // Display result
            const analysis = data.analysis;
            alert(`✨ تحليل مقام الذكي:\n\n${data.message}\n\n📊 التفاصيل:\n- الصدر الأصلي: ${analysis.original_chest}\n- الصدر النهائي: ${analysis.final_chest_with_ease}\n- القماش المطلوب: ${analysis.fabric_needed}`);
            closeModal();
        } catch (error) {
            console.error('❌ API Error:', error);
            alert('عذراً، الخادم الذكي غير متصل حالياً (تأكد من تشغيل wep-agent)');
        } finally {
            DOM.submitButton.value = originalText;
        }
    }

    /**
     * Simulation Helper (For Testing)
     */
    function simulateSizingIntent() {
        console.log('🤖 AI: "I see you are interested. Let me get your size."');
        openModal('TEST-SKU-001');
    }

    // Auto-init when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();