(function() {
    'use strict';
    
    const CONFIG = {
        API_BASE: window.MAJLIS_NGROK_URL || 'http://localhost:8000',
        GOLD: '#D4AF37'
    };

    window.MaqamAuth = {
        init: function() {
            // 1. حقن Tailwind وخط Tajawal للفخامة
            if (!document.querySelector('script[src*="tailwindcss"]')) {
                const s = document.createElement('script'); s.src = "https://cdn.tailwindcss.com";
                document.head.appendChild(s);
            }
            const link = document.createElement('link');
            link.href = "https://fonts.googleapis.com/css2?family=Tajawal:wght@300;500;700&display=swap";
            link.rel = "stylesheet";
            document.head.appendChild(link);
            
            console.log("👑 Maqam Royal UI: Initialized");
        },

        open: function() {
            this.renderModal();
            // أنيميشن الدخول باستخدام GSAP
            gsap.fromTo("#maqam-overlay", { opacity: 0 }, { duration: 0.5, opacity: 1 });
            gsap.fromTo("#maqam-card", { y: 50, opacity: 0 }, { duration: 0.7, y: 0, opacity: 1, ease: "power4.out", delay: 0.2 });
        },

        close: function() {
            gsap.to("#maqam-overlay", { duration: 0.4, opacity: 0, onComplete: () => {
                document.getElementById('maqam-overlay').remove();
            }});
        },

        renderModal: function() {
            if (document.getElementById('maqam-overlay')) return;

            const modalHTML = `
                <div id="maqam-overlay" class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 backdrop-blur-md px-4" style="font-family: 'Tajawal', sans-serif;">
                    <div id="maqam-card" class="relative w-full max-w-[450px] bg-[#0a0a0a] border border-[#D4AF37]/30 rounded-3xl p-10 shadow-[0_0_50px_rgba(212,175,55,0.1)] overflow-hidden">
                        
                        <div class="absolute -top-24 -right-24 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
                        
                        <button onclick="MaqamAuth.close()" class="absolute top-6 left-6 text-[#D4AF37] hover:rotate-90 transition-transform duration-300">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>

                        <div class="text-center mb-10">
                            <h2 class="text-4xl font-light text-[#D4AF37] tracking-[0.2em] mb-3">مقام</h2>
                            <div class="h-[1px] w-12 bg-[#D4AF37]/50 mx-auto mb-4"></div>
                            <p class="text-gray-400 text-sm font-light">بوابة النخبة لتجربة التفصيل الرقمي</p>
                        </div>

                        <div class="flex gap-4 mb-8 p-1 bg-white/5 rounded-2xl">
                            <button onclick="document.getElementById('reg-form').classList.add('hidden'); document.getElementById('login-form').classList.remove('hidden');" class="flex-1 py-3 text-white text-sm rounded-xl hover:bg-white/5 transition">دخول</button>
                            <button onclick="document.getElementById('login-form').classList.add('hidden'); document.getElementById('reg-form').classList.remove('hidden');" class="flex-1 py-3 bg-[#D4AF37] text-black text-sm font-bold rounded-xl shadow-lg shadow-[#D4AF37]/20">عضوية جديدة</button>
                        </div>

                        <div id="login-form" class="space-y-6">
                            <div class="space-y-2">
                                <label class="block text-right text-xs text-[#D4AF37] uppercase tracking-widest mr-1">البريد الإلكتروني الخاص</label>
                                <input type="email" placeholder="your@email.com" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white text-right focus:border-[#D4AF37] outline-none transition-all">
                            </div>
                            <div class="space-y-2">
                                <label class="block text-right text-xs text-[#D4AF37] uppercase tracking-widest mr-1">كلمة المرور</label>
                                <input type="password" placeholder="••••••••" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white text-right focus:border-[#D4AF37] outline-none transition-all">
                            </div>
                            <button class="w-full py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold rounded-xl hover:bg-[#D4AF37] hover:text-black transition-all duration-500 uppercase tracking-widest mt-4">
                                توثيق الدخول
                            </button>
                        </div>

                        <div id="reg-form" class="space-y-6 hidden">
                            <p class="text-center text-[#D4AF37] text-sm animate-pulse">شرفنا بانضمامك لنخبة مقام</p>
                            </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }
    };

    window.MaqamAuth.init();
})();