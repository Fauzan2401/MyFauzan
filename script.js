document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation Setup
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        sec.classList.add('reveal');
    });

    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);

    // Trigger once on load
    setTimeout(revealOnScroll, 100);

    // --- Language Switcher Logic ---
    const translations = {
        id: {
            nav_home: "Beranda", nav_skills: "Fokus", nav_works: "Arsip", nav_contact: "Kontak",
            hero_hello: "Halo, saya", hero_desc: "Siswa DKV yang gemar mempelajari desain grafis, fotografi, dan video editing. Terkadang saya membuat video konten ketika memiliki waktu luang.",
            hero_btn_work: "Lihat Karya", hero_btn_contact: "Ngobrol Yuk",
            skills_title_1: "Fokus", skills_title_2: "Utama",
            skill_1_desc: "Merancang identitas visual, media promosi, dan tata letak untuk kebutuhan cetak maupun digital.",
            skill_2_desc: "Menghasilkan karya fotografi yang mengutamakan komposisi, pencahayaan, dan penyampaian cerita visual.",
            skill_3_desc: "Merancang antarmuka dan pengalaman pengguna yang intuitif, fungsional, dan berorientasi pada kebutuhan pengguna.",
            skill_4_desc: "Menyunting video dengan memperhatikan alur, ritme, warna, dan kualitas visual untuk menghasilkan konten yang menarik.",
            port_title_1: "Arsip", port_title_2: "Karya",
            port_1_desc: "Eksplorasi filosofi Logo",
            port_2_desc: "Eksplorasi UI/UX",
            port_3_desc: "Eksplorasi Produk Kreatif",
            port_4_desc: "Eksplorasi Fotografi",
            port_5_desc: "Eksplorasi videografi dan editing visual",
            port_5_btn: "Lihat di Instagram",
            contact_title_1: "Tertarik", contact_title_2: "Kolab?",
            contact_desc: "Kalau ada project seru atau sekadar mau nanya-nanya soal karya gue, langsung gas aja ke link di bawah.",
            contact_wa: "WhatsApp", contact_email_btn: "Email", contact_ig: "Instagram",
            footer: "Dibuat dengan penuh semangat dan asupan kopi yang berlebihan oleh seorang siswa desain."
        },
        en: {
            nav_home: "Home", nav_skills: "Focus", nav_works: "Archive", nav_contact: "Contact",
            hero_hello: "Hey, I'm", hero_desc: "Design student passionate about graphic design, photography, and video editing. Sometimes I create content videos in my free time.",
            hero_btn_work: "View Archive", hero_btn_contact: "Let's Chat",
            skills_title_1: "Main", skills_title_2: "Focus",
            skill_1_desc: "Designing visual identities, promotional media, and layouts for both print and digital needs.",
            skill_2_desc: "Producing photography that emphasizes composition, lighting, and visual storytelling.",
            skill_3_desc: "Designing intuitive, functional UI/UX interfaces oriented around real user needs.",
            skill_4_desc: "Editing videos with attention to flow, rhythm, color, and visual quality to produce compelling content.",
            port_title_1: "Selected", port_title_2: "Archive",
            port_1_desc: "Logo Philosophy Exploration",
            port_2_desc: "UI/UX Exploration",
            port_3_desc: "Creative Product Exploration",
            port_4_desc: "Photography Exploration",
            port_5_desc: "Video production and visual editing exploration",
            port_5_btn: "Watch on Instagram",
            contact_title_1: "Let's", contact_title_2: "Collaborate?",
            contact_desc: "Got a fun side-project or just want to bounce off some ideas? Hit me up via the links below.",
            contact_wa: "WhatsApp", contact_email_btn: "Hit my Email", contact_ig: "Instagram",
            footer: "Built with passion and too much coffee by a Design Student."
        }
    };

    let currentLang = 'id';
    const langBtn = document.getElementById('lang-toggle');

    const updateTexts = () => {
        // Update regular text contents
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.innerText = translations[currentLang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[currentLang][key]) {
                el.placeholder = translations[currentLang][key];
            }
        });

        // Update active class on button labels
        const spans = langBtn.querySelectorAll('span');
        if (currentLang === 'id') {
            spans[0].classList.add('active');
            spans[1].classList.remove('active');
        } else {
            spans[0].classList.remove('active');
            spans[1].classList.add('active');
        }

        document.documentElement.lang = currentLang;
    };

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        updateTexts();
    });

    // --- Hamburger Menu Logic ---
    const hamburger = document.getElementById('hamburger');
    const navRight = document.getElementById('nav-right');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navRight.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navRight.classList.remove('active');
        });
    });

});
