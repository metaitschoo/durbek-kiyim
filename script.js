/* ==========================================================================
   ANDIJON MEDICAL CENTER — Interaktiv Vanilla JavaScript Mantiqi
   Barcha funksiyalar: Mobil menyu, Dark/Light mode, Qidiruv/Filter,
   Sliderlar, Forma validatsiyasi, Telefon formatlash va LocalStorage (Demo)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. MA'LUMOTLAR BAZASI (Barcha ma'lumotlar demo sifatida keltirilgan)
    const SERVICES_DATA = [
        {
            id: 'kardiologiya',
            title: 'Kardiologiya',
            category: 'terapiya',
            icon: 'heart-pulse',
            image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Yurak-qon tomir tizimi kasalliklarini zamonaviy EKG, ExoKG va Xolter monitoring yordamida aniq tashxislash.',
            fullDesc: 'Kardiologiya bo‘limimizda gipertoniya, yurak ishemik kasalligi, aritmiya va yurak yetishmovchiligini erta aniqlash hamda davolash ishlari olib boriladi. Zamonaviy ExoKG va 24 soatlik Xolter tekshiruvlari mavjud.',
            features: ['Raqamli EKG va ExoKG', '24 soatlik Xolter monitoring', 'Individual kardiologik reabilitatsiya']
        },
        {
            id: 'nevrologiya',
            title: 'Nevrologiya',
            category: 'terapiya',
            icon: 'brain',
            image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Asab tizimi, bosh og‘rig‘i, umurtqa pog‘onasi osteoxondrozi va uyqu buzilishlarini kompleks davolash.',
            fullDesc: 'Tajribali nevropatologlarimiz bosh miya qon aylanishi buzilishlari, migren, nevralgiya va umurtqa churralarini zamonaviy fizioterapiya va medikamentoz usullar bilan davolaydilar.',
            features: ['EEG diagnostikasi', 'Umurtqa pog‘onasi terapiyasi', 'Insultdan keyingi tiklanish']
        },
        {
            id: 'pediatriya',
            title: 'Pediatriya',
            category: 'terapiya',
            icon: 'baby',
            image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Chaqaloqlar va bolalar salomatligini nazorat qilish, profilaktik ko‘riklar va yumshoq yondashuv.',
            fullDesc: 'Bolalar uchun maxsus jihozlangan shinam xonalarda malakali pediatrlar farzandingizning o‘sishi, immuniteti va mavsumiy kasalliklarga chidamliligini nazorat qiladilar.',
            features: ['0 yoshdan 18 yoshgacha ko‘rik', 'Bolalar emlash maslahati', 'Immunitetni mustahkamlash dasturi']
        },
        {
            id: 'stomatologiya',
            title: 'Stomatologiya',
            category: 'jarrohlik',
            icon: 'smile',
            image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Og‘riqsiz tish davolash, estetik restavratsiya, professional tozalash va zamonaviy implantologiya.',
            fullDesc: 'Stomatologiya markazimizda 3D diagnostika, mikroskop ostida kanal davolash va Yevropa materiallari asosida og‘riqsiz estetik stomatologiya xizmatlari ko‘rsatiladi.',
            features: ['Og‘riqsiz kompyuter anesteziyasi', 'Ultratovushli tish tozalash', 'Zamonaviy implant va vinirlar']
        },
        {
            id: 'jarrohlik',
            title: 'Jarrohlik',
            category: 'jarrohlik',
            icon: 'scissors',
            image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Kam invaziv laparoskopik amaliyotlar va zamonaviy steril operatsiya bloklarida xavfsiz jarrohlik.',
            fullDesc: 'Klinikamiz jarrohlari zamonaviy endoskopik va laparoskopik uskunalar yordamida bemorning tez oyoqqa turishini ta’minlovchi amaliyotlarni bajaradilar.',
            features: ['Laparoskopik operatsiyalar', 'Ambulator kichik jarrohlik', 'Operatsiyadan keyingi 24/7 kuzatuv']
        },
        {
            id: 'oftalmologiya',
            title: 'Oftalmologiya',
            category: 'diagnostika',
            icon: 'eye',
            image: 'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Ko‘z tubini kompyuter diagnostikasi, ko‘rish o‘tkirligini tekshirish va ko‘z kasalliklarini davolash.',
            fullDesc: 'Oftalmologiya kabinetimizda avtorefraktometriya, ko‘z ichki bosimini o‘lchash hamda katarakta va glaukoma kasalliklarini erta bosqichda aniqlash amalga oshiriladi.',
            features: ['Kompyuterli ko‘rish diagnostikasi', 'Ko‘z ichki bosimi nazorati', 'Individual ko‘zoynak tanlash']
        },
        {
            id: 'ginekologiya',
            title: 'Ginekologiya',
            category: 'jarrohlik',
            icon: 'heart',
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Ayollar salomatligini saqlash, homiladorlikni rejalashtirish va zamonaviy kolposkopiya tekshiruvlari.',
            fullDesc: 'Ayollar salomatligi bo‘limida nozik va maxfiy yondashuv asosida ginekologik ko‘riklar, gormonal muvozanat tahlili hamda homiladorlik nazorati olib boriladi.',
            features: ['Raqamli kolposkopiya', 'Homiladorlikni kuzatish', 'Endokrin ginekologiya']
        },
        {
            id: 'laboratoriya',
            title: 'Laboratoriya',
            category: 'diagnostika',
            icon: 'flask-conical',
            image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Avtomatlashtirilgan analizatorlarda 200 dan ortiq biokimyoviy, gormonal va klinik tahlillar.',
            fullDesc: 'Laboratoriyamizda barcha tahlillar yopiq vakuumli tizimlar orqali olinadi va natijalar qisqa vaqt ichida yuqori aniqlik bilan taqdim etiladi.',
            features: ['Umumiy va biokimyoviy tahlillar', 'Gormonlar va PZR diagnostika', 'Tezkor natijalar tizimi']
        },
        {
            id: 'uzi',
            title: 'UZI diagnostikasi',
            category: 'diagnostika',
            icon: 'scan',
            image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Ekspert klassdagi 3D/4D ultratovush apparatlarida ichki a’zolar va qon tomirlar dopplerografiyasi.',
            fullDesc: 'Yuqori aniqlikdagi UZI skanerlari ichki a’zolar, qalqonsimon bez, bo‘g‘imlar hamda homila rivojlanishini batafsil ko‘rish imkonini beradi.',
            features: ['3D/4D homila UZI tekshiruvi', 'Qon tomirlar dopplerografiyasi', 'Barcha ichki a’zolar skriningi']
        },
        {
            id: 'terapiya',
            title: 'Terapiya',
            category: 'terapiya',
            icon: 'stethoscope',
            image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=700&q=80',
            shortDesc: 'Umumiy salomatlikni baholash, nafas olish va hazm qilish tizimi kasalliklarini davolash.',
            fullDesc: 'Terapevt shifokorlarimiz birlamchi diagnostikani o‘tkazib, aniq tashxis qo‘yadi va zarur hollarda tor doiradagi mutaxassislar bilan hamkorlikda davolash rejasini tuzadi.',
            features: ['To‘liq tibbiy Check-up', 'O‘pka va oshqozon-ichak terapiyasi', 'Surunkali kasalliklar profilaktikasi']
        }
    ];

    const DOCTORS_DATA = [
        {
            id: 1,
            name: 'Dr. Alisher Rahimov',
            specialty: 'Kardiologiya',
            role: 'Oliy toifali kardiolog',
            experience: '16 yil tajriba',
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
            bio: 'Yurak-qon tomir kasalliklari va gipertoniyani zamonaviy protokollar asosida davolash bo‘yicha mutaxassis. (Demo profil)'
        },
        {
            id: 2,
            name: 'Dr. Malika Karimova',
            specialty: 'Nevrologiya',
            role: 'Yetakchi nevropatolog',
            experience: '12 yil tajriba',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
            bio: 'Bosh og‘rig‘i, umurtqa pog‘onasi kasalliklari va asab tizimi tiklanishi bo‘yicha katta tajribaga ega. (Demo profil)'
        },
        {
            id: 3,
            name: 'Dr. Sardor Toshmatov',
            specialty: 'Jarrohlik',
            role: 'Endoskopik jarroh',
            experience: '14 yil tajriba',
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
            bio: 'Kam invaziv laparoskopik operatsiyalar va zamonaviy jarrohlik amaliyotlari bo‘yicha mutaxassis. (Demo profil)'
        },
        {
            id: 4,
            name: 'Dr. Nilufar Yusupova',
            specialty: 'Pediatriya',
            role: 'Bolalar shifokori (Pediatr)',
            experience: '10 yil tajriba',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
            bio: 'Chaqaloqlar va bolalar salomatligi, immunitetni mustahkamlash bo‘yicha tajribali pediatr. (Demo profil)'
        },
        {
            id: 5,
            name: 'Dr. Jasurbek Qodirov',
            specialty: 'Stomatologiya',
            role: 'Stomatolog-ortoped',
            experience: '11 yil tajriba',
            image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
            bio: 'Og‘riqsiz estetik stomatologiya va zamonaviy tish protezlash yo‘nalishi mutaxassisi. (Demo profil)'
        },
        {
            id: 6,
            name: 'Dr. Dilnoza Abdullayeva',
            specialty: 'Ginekologiya',
            role: 'Akusher-ginekolog',
            experience: '13 yil tajriba',
            image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
            bio: 'Ayollar reproduktiv salomatligi va homiladorlikni xavfsiz kuzatish bo‘yicha oliy toifali shifokor. (Demo profil)'
        },
        {
            id: 7,
            name: 'Dr. Boburjon Mirzayev',
            specialty: 'Oftalmologiya',
            role: 'Oftalmolog-diagnost',
            experience: '9 yil tajriba',
            image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
            bio: 'Ko‘z kasalliklarini kompyuterli diagnostika qilish va ko‘rish qobiliyatini tiklash mutaxassisi. (Demo profil)'
        },
        {
            id: 8,
            name: 'Dr. Gulnoza Xolmatova',
            specialty: 'UZI diagnostikasi',
            role: 'UZI shifokori',
            experience: '15 yil tajriba',
            image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=600&q=80',
            bio: '3D/4D ultratovush tekshiruvlari va qon tomirlar dopplerografiyasi bo‘yicha ekspert. (Demo profil)'
        }
    ];

    const TESTIMONIALS_DATA = [
        {
            name: 'Otabek Tursunov',
            service: 'Kardiologiya bo‘limi (Demo)',
            text: 'Klinikadagi tozalik, zamonaviy uskunalar va shifokorlarning e’tibori menga juda yoqdi. Onlayn navbat orqali kutmasdan kardiolog ko‘rigidan o‘tdim.'
        },
        {
            name: 'Madina Sobirova',
            service: 'Pediatriya bo‘limi (Demo)',
            text: 'Farzandimni ko‘rikka olib keldim. Pediatr shifokor juda muloyim va sinchkovlik bilan tekshirdi. Barcha tahlil natijalari ham tez tayyor bo‘ldi.'
        },
        {
            name: 'Rustamjon Ergashev',
            service: 'UZI va Laboratoriya (Demo)',
            text: 'Andijonda shunday shinam va Yevropa standartlariga mos tibbiyot markazi borligidan xursandman. Xodimlarning muomalasi a’lo darajada.'
        },
        {
            name: 'Zilola Mahmudova',
            service: 'Stomatologiya bo‘limi (Demo)',
            text: 'Tish davolatishdan juda qo‘rqardim, lekin bu yerda hammasi mutlaqo og‘riqsiz va qulay o‘tdi. Shifokorlarga katta rahmat!'
        }
    ];

    const NEWS_DATA = [
        {
            id: 1,
            title: 'Yurak salomatligini asrash uchun 5 ta muhim odat',
            category: 'Kardiologiya maslahati',
            date: '18-Noyabr, 2026',
            image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=700&q=80',
            excerpt: 'Kunlik piyoda yurish, tuz miqdorini nazorat qilish va yillik EKG tekshiruvi yurak-qon tomir kasalliklarining oldini olishda asosiy omil hisoblanadi.',
            fullText: 'Kardiologlarimiz tavsiyasiga ko‘ra, har kuni kamida 30-40 daqiqa faol yurish, uyqu rejimiga rioya qilish va yiliga bir marta profilaktik kardiologik ko‘rikdan o‘tish yurak kasalliklari xavfini sezilarli darajada kamaytiradi. (Namuna maqola)'
        },
        {
            id: 2,
            title: 'Klinikamizda yangi avlod 4D UZI apparati ishga tushirildi',
            category: 'Klinika yangiliklari',
            date: '10-Noyabr, 2026',
            image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=700&q=80',
            excerpt: 'Diagnostika aniqligini yanada oshirish maqsadida ekspert toifadagi yangi ultratovush tizimi o‘rnatildi.',
            fullText: 'Yangi 4D ultratovush skaneri ichki a’zolar va qon tomirlar holatini o‘ta yuqori aniqlikda tasvirlash imkonini beradi. Bu esa kasalliklarni eng erta bosqichda aniqlashga yordam beradi. (Namuna yangilik)'
        },
        {
            id: 3,
            title: 'Kuz-qish mavsumida bolalar immunitetini qanday kuchaytirish mumkin?',
            category: 'Pediatriya',
            date: '02-Noyabr, 2026',
            image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=700&q=80',
            excerpt: 'Mavsumiy shamollashlar davrida bolalarning to‘g‘ri ovqatlanishi, vitamin balansi va toza havoda sayr qilish qoidalari.',
            fullText: 'Pediatrlarimiz kuz-qish mavsumida bolalar ratsioniga meva-sabzavotlar, oqsilga boy mahsulotlarni kiritishni hamda o‘zboshimchalik bilan antibiotiklar bermaslikni tavsiya etadilar. (Namuna maqola)'
        },
        {
            id: 4,
            title: 'To‘liq tibbiy Check-up dasturi: Nega yilda bir marta tekshiruv muhim?',
            category: 'Profilaktika',
            date: '25-Oktabr, 2026',
            image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=700&q=80',
            excerpt: 'Ko‘plab kasalliklar dastlabki bosqichda belgilarsiz kechadi. Kompleks tekshiruv vaqtingiz va mablag‘ingizni tejaydi.',
            fullText: 'ANDIJON MEDICAL CENTER tomonidan ishlab chiqilgan Check-up dasturi bir kun ichida asosiy laboratoriya tahlillari, UZI va mutaxassislar ko‘rigidan o‘tish imkonini beradi. (Namuna maqola)'
        }
    ];

    // ==========================================================================
    // 2. UMUMIY YORDAMCHI FUNKSIYALAR
    // ==========================================================================
    const fallbackImg = 'https://placehold.co/600x400/0284C7/FFFFFF?text=ANDIJON+MEDICAL+CENTER';

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function showToast(message) {
        const toast = document.getElementById('toastNotification');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    // Demo banner yopish
    const closeDemoBanner = document.getElementById('closeDemoBanner');
    const demoBanner = document.getElementById('demoBanner');
    if (closeDemoBanner && demoBanner) {
        closeDemoBanner.addEventListener('click', () => {
            demoBanner.style.display = 'none';
        });
    }

    // ==========================================================================
    // 3. DARK MODE VA LIGHT MODE
    // ==========================================================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    const savedTheme = localStorage.getItem('amc_theme') || 'light';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            htmlEl.setAttribute('data-theme', next);
            localStorage.setItem('amc_theme', next);
            showToast(next === 'dark' ? 'Tungi rejim yoqildi' : 'Kunduzgi rejim yoqildi');
        });
    }

    // ==========================================================================
    // 4. MOBIL MENYU VA HEADER SCROLL
    // ==========================================================================
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileMenuBtn.classList.toggle('active', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileMenuBtn.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Scroll paytida Header soyasi, aktiv link va Yuqoriga qaytish tugmasi
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (header) {
            header.classList.toggle('scrolled', scrollY > 30);
        }

        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', scrollY > 450);
        }

        sections.forEach(sec => {
            const top = sec.offsetTop - 130;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================================================
    // 5. TIBBIY XIZMATLAR RENDER VA QIDIRUV / FILTERLASH
    // ==========================================================================
    const servicesGrid = document.getElementById('servicesGrid');
    const serviceSearchInput = document.getElementById('serviceSearchInput');
    const clearServiceSearch = document.getElementById('clearServiceSearch');
    const serviceCategoryFilters = document.getElementById('serviceCategoryFilters');
    const servicesEmptyState = document.getElementById('servicesEmptyState');
    const resetServiceFiltersBtn = document.getElementById('resetServiceFiltersBtn');

    let currentServiceCategory = 'all';
    let currentServiceQuery = '';

    function renderServices() {
        if (!servicesGrid) return;

        const filtered = SERVICES_DATA.filter(service => {
            const matchesCategory = currentServiceCategory === 'all' || service.category === currentServiceCategory;
            const matchesQuery = service.title.toLowerCase().includes(currentServiceQuery.toLowerCase()) ||
                                 service.shortDesc.toLowerCase().includes(currentServiceQuery.toLowerCase());
            return matchesCategory && matchesQuery;
        });

        if (filtered.length === 0) {
            servicesGrid.innerHTML = '';
            servicesEmptyState.hidden = false;
            refreshIcons();
            return;
        }

        servicesEmptyState.hidden = true;
        servicesGrid.innerHTML = filtered.map(service => `
            <article class="service-card">
                <div class="service-img-box">
                    <img src="${service.image}" alt="${service.title} xizmati" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';">
                    <div class="service-icon-badge">
                        <i data-lucide="${service.icon}"></i>
                    </div>
                </div>
                <div class="service-body">
                    <h3>${service.title}</h3>
                    <p>${service.shortDesc}</p>
                    <div class="service-actions">
                        <button type="button" class="btn btn-outline service-detail-btn" data-service-id="${service.id}">
                            Batafsil
                        </button>
                        <button type="button" class="btn btn-primary service-book-btn" data-specialty="${service.title}">
                            Yozilish
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        refreshIcons();
    }

    if (serviceSearchInput) {
        serviceSearchInput.addEventListener('input', (e) => {
            currentServiceQuery = e.target.value.trim();
            clearServiceSearch.hidden = currentServiceQuery.length === 0;
            renderServices();
        });
    }

    if (clearServiceSearch) {
        clearServiceSearch.addEventListener('click', () => {
            serviceSearchInput.value = '';
            currentServiceQuery = '';
            clearServiceSearch.hidden = true;
            renderServices();
        });
    }

    if (serviceCategoryFilters) {
        serviceCategoryFilters.addEventListener('click', (e) => {
            const pill = e.target.closest('.filter-pill');
            if (!pill) return;
            serviceCategoryFilters.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentServiceCategory = pill.dataset.category;
            renderServices();
        });
    }

    if (resetServiceFiltersBtn) {
        resetServiceFiltersBtn.addEventListener('click', () => {
            currentServiceCategory = 'all';
            currentServiceQuery = '';
            if (serviceSearchInput) serviceSearchInput.value = '';
            if (clearServiceSearch) clearServiceSearch.hidden = true;
            serviceCategoryFilters.querySelectorAll('.filter-pill').forEach(p => {
                p.classList.toggle('active', p.dataset.category === 'all');
            });
            renderServices();
        });
    }

    // Footer xizmatlar havolalari
    document.querySelectorAll('[data-service-jump]').forEach(link => {
        link.addEventListener('click', () => {
            const query = link.dataset.serviceJump;
            if (serviceSearchInput) {
                serviceSearchInput.value = query;
                currentServiceQuery = query;
                clearServiceSearch.hidden = false;
                renderServices();
            }
        });
    });

    // ==========================================================================
    // 6. SHIFOKORLAR RENDER VA QIDIRUV
    // ==========================================================================
    const doctorsGrid = document.getElementById('doctorsGrid');
    const doctorSearchInput = document.getElementById('doctorSearchInput');
    const doctorSpecialtySelect = document.getElementById('doctorSpecialtySelect');
    const doctorsEmptyState = document.getElementById('doctorsEmptyState');
    const resetDoctorFiltersBtn = document.getElementById('resetDoctorFiltersBtn');

    function renderDoctors() {
        if (!doctorsGrid) return;

        const query = (doctorSearchInput?.value || '').trim().toLowerCase();
        const spec = doctorSpecialtySelect?.value || 'all';

        const filtered = DOCTORS_DATA.filter(doc => {
            const matchSpec = spec === 'all' || doc.specialty === spec;
            const matchQuery = doc.name.toLowerCase().includes(query) ||
                               doc.specialty.toLowerCase().includes(query) ||
                               doc.role.toLowerCase().includes(query);
            return matchSpec && matchQuery;
        });

        if (filtered.length === 0) {
            doctorsGrid.innerHTML = '';
            doctorsEmptyState.hidden = false;
            refreshIcons();
            return;
        }

        doctorsEmptyState.hidden = true;
        doctorsGrid.innerHTML = filtered.map(doc => `
            <article class="doctor-card">
                <div class="doctor-photo">
                    <img src="${doc.image}" alt="${doc.name} - ${doc.role}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';">
                    <span class="doctor-exp-badge">${doc.experience}</span>
                    <span class="doctor-demo-label">Namuna profil (Demo)</span>
                </div>
                <div class="doctor-info">
                    <span class="doctor-specialty">${doc.specialty}</span>
                    <h3 class="doctor-name">${doc.name}</h3>
                    <p class="doctor-bio">${doc.bio}</p>
                    <button type="button" class="btn btn-primary btn-block doctor-book-btn" data-specialty="${doc.specialty}" data-doctor="${doc.name}">
                        <i data-lucide="calendar-plus"></i> Qabulga yozilish
                    </button>
                </div>
            </article>
        `).join('');

        refreshIcons();
    }

    if (doctorSearchInput) {
        doctorSearchInput.addEventListener('input', renderDoctors);
    }
    if (doctorSpecialtySelect) {
        doctorSpecialtySelect.addEventListener('change', renderDoctors);
    }
    if (resetDoctorFiltersBtn) {
        resetDoctorFiltersBtn.addEventListener('click', () => {
            if (doctorSearchInput) doctorSearchInput.value = '';
            if (doctorSpecialtySelect) doctorSpecialtySelect.value = 'all';
            renderDoctors();
        });
    }

    // ==========================================================================
    // 7. MODALLAR BOSHQARUVI VA BATAFSIL KO'RISH
    // ==========================================================================
    const bookingModal = document.getElementById('bookingModal');
    const successModal = document.getElementById('successModal');
    const detailModal = document.getElementById('detailModal');

    function openModal(modal) {
        if (!modal) return;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        refreshIcons();
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.closeModal;
            closeModal(document.getElementById(targetId));
        });
    });

    [bookingModal, successModal, detailModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            [bookingModal, successModal, detailModal].forEach(m => {
                if (m && !m.hidden) closeModal(m);
            });
        }
    });

    // Shifokorlar ro'yxatini select menyularga yuklash
    function populateDoctorSelect(specialtySelectEl, doctorSelectEl, preselectedDoctor = '') {
        if (!doctorSelectEl) return;
        const selectedSpec = specialtySelectEl ? specialtySelectEl.value : '';
        const matchingDocs = selectedSpec
            ? DOCTORS_DATA.filter(d => d.specialty === selectedSpec)
            : DOCTORS_DATA;

        let optionsHtml = '<option value="">Shifokorni tanlang...</option>';
        matchingDocs.forEach(doc => {
            optionsHtml += `<option value="${doc.name}">${doc.name} (${doc.specialty})</option>`;
        });
        optionsHtml += '<option value="Navbatchi mutaxassis">Navbatchi mutaxassis (Umumiy qabul)</option>';

        doctorSelectEl.innerHTML = optionsHtml;
        if (preselectedDoctor) {
            doctorSelectEl.value = preselectedDoctor;
        }
    }

    const mainSpecSelect = document.getElementById('specialtySelect');
    const mainDocSelect = document.getElementById('doctorSelect');
    const modalSpecSelect = document.getElementById('modalSpecialtySelect');
    const modalDocSelect = document.getElementById('modalDoctorSelect');

    populateDoctorSelect(mainSpecSelect, mainDocSelect);
    populateDoctorSelect(modalSpecSelect, modalDocSelect);

    if (mainSpecSelect) {
        mainSpecSelect.addEventListener('change', () => populateDoctorSelect(mainSpecSelect, mainDocSelect));
    }
    if (modalSpecSelect) {
        modalSpecSelect.addEventListener('change', () => populateDoctorSelect(modalSpecSelect, modalDocSelect));
    }

    // Qabulga yozilish tugmalarini ulash
    function triggerBookingModal(specialty = '', doctor = '') {
        if (modalSpecSelect && specialty) {
            modalSpecSelect.value = specialty;
            populateDoctorSelect(modalSpecSelect, modalDocSelect, doctor);
        } else {
            populateDoctorSelect(modalSpecSelect, modalDocSelect, doctor);
        }
        openModal(bookingModal);
    }

    document.querySelectorAll('.open-booking-btn').forEach(btn => {
        btn.addEventListener('click', () => triggerBookingModal());
    });

    // Delegatsiya: Xizmat batafsil, Xizmatga yozilish, Shifokorga yozilish
    document.addEventListener('click', (e) => {
        const detailBtn = e.target.closest('.service-detail-btn');
        if (detailBtn) {
            const service = SERVICES_DATA.find(s => s.id === detailBtn.dataset.serviceId);
            if (service) {
                document.getElementById('detailModalTitle').textContent = service.title;
                document.getElementById('detailModalBody').innerHTML = `
                    <img src="${service.image}" alt="${service.title}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:16px;" onerror="this.onerror=null;this.src='${fallbackImg}';">
                    <p style="margin-bottom:16px;color:var(--text-secondary);">${service.fullDesc}</p>
                    <h4 style="margin-bottom:10px;">Bo‘lim imkoniyatlari:</h4>
                    <ul style="margin-bottom:20px;display:grid;gap:8px;">
                        ${service.features.map(f => `<li style="display:flex;align-items:center;gap:8px;"><i data-lucide="check-circle-2" style="color:var(--secondary);width:18px;height:18px;"></i> ${f}</li>`).join('')}
                    </ul>
                    <button type="button" class="btn btn-primary btn-block" id="detailBookNowBtn">Ushbu yo‘nalishga yozilish</button>
                `;
                openModal(detailModal);
                document.getElementById('detailBookNowBtn').addEventListener('click', () => {
                    closeModal(detailModal);
                    triggerBookingModal(service.title);
                });
            }
        }

        const serviceBookBtn = e.target.closest('.service-book-btn');
        if (serviceBookBtn) {
            triggerBookingModal(serviceBookBtn.dataset.specialty);
        }

        const doctorBookBtn = e.target.closest('.doctor-book-btn');
        if (doctorBookBtn) {
            triggerBookingModal(doctorBookBtn.dataset.specialty, doctorBookBtn.dataset.doctor);
        }

        const newsReadBtn = e.target.closest('.news-read-btn');
        if (newsReadBtn) {
            const article = NEWS_DATA.find(n => n.id === Number(newsReadBtn.dataset.newsId));
            if (article) {
                document.getElementById('detailModalTitle').textContent = article.title;
                document.getElementById('detailModalBody').innerHTML = `
                    <span class="badge badge-trust" style="margin-bottom:12px;">${article.category} • ${article.date}</span>
                    <img src="${article.image}" alt="${article.title}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:16px;" onerror="this.onerror=null;this.src='${fallbackImg}';">
                    <p style="color:var(--text-secondary);line-height:1.7;margin-bottom:20px;">${article.fullText}</p>
                    <button type="button" class="btn btn-primary btn-block" id="newsBookBtn">Shifokor konsultatsiyasiga yozilish</button>
                `;
                openModal(detailModal);
                document.getElementById('newsBookBtn').addEventListener('click', () => {
                    closeModal(detailModal);
                    triggerBookingModal();
                });
            }
        }
    });

    // Demo ijtimoiy tarmoqlar havolalari
    document.querySelectorAll('.demo-social-trigger').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showToast(`${link.dataset.network} sahifasi: Namuna (demo) havola.`);
        });
    });

    // ==========================================================================
    // 8. TELEFON RAQAMINI FORMATLASH VA FORMA VALIDATSIYASI + LOCALSTORAGE
    // ==========================================================================
    function formatUzbekPhone(value) {
        let digits = value.replace(/\D/g, '');
        if (digits.startsWith('998')) {
            digits = digits.slice(3);
        }
        digits = digits.slice(0, 9);

        let formatted = '+998';
        if (digits.length > 0) formatted += ' (' + digits.slice(0, 2);
        if (digits.length >= 2) formatted += ') ';
        if (digits.length > 2) formatted += digits.slice(2, 5);
        if (digits.length > 5) formatted += '-' + digits.slice(5, 7);
        if (digits.length > 7) formatted += '-' + digits.slice(7, 9);
        return formatted;
    }

    ['patientPhone', 'modalPatientPhone'].forEach(id => {
        const input = document.getElementById(id);
        if (!input) return;
        input.addEventListener('focus', () => {
            if (!input.value) input.value = '+998 (';
        });
        input.addEventListener('input', (e) => {
            e.target.value = formatUzbekPhone(e.target.value);
        });
    });

    // Minimal sanani bugungi kunga o'rnatish
    const todayStr = new Date().toISOString().split('T')[0];
    ['appointmentDate', 'modalDate'].forEach(id => {
        const dateInput = document.getElementById(id);
        if (dateInput) dateInput.min = todayStr;
    });

    function setFieldError(inputEl, errorEl, message) {
        const group = inputEl.closest('.form-group');
        if (message) {
            group.classList.add('invalid');
            errorEl.textContent = message;
            return false;
        } else {
            group.classList.remove('invalid');
            errorEl.textContent = '';
            return true;
        }
    }

    function getSavedAppointments() {
        try {
            return JSON.parse(localStorage.getItem('amc_demo_appointments')) || [];
        } catch {
            return [];
        }
    }

    function renderSavedAppointments() {
        const listEl = document.getElementById('savedAppointmentsList');
        const countEl = document.getElementById('savedCount');
        const clearBtn = document.getElementById('clearAppointmentsBtn');
        if (!listEl) return;

        const items = getSavedAppointments();
        countEl.textContent = items.length;
        clearBtn.hidden = items.length === 0;

        if (items.length === 0) {
            listEl.innerHTML = '<p class="empty-saved-text">Hozircha saqlangan demo arizalar mavjud emas.</p>';
            return;
        }

        listEl.innerHTML = items.map(item => `
            <div class="saved-item">
                <div><strong>${item.name}</strong> — ${item.specialty}</div>
                <div>Shifokor: ${item.doctor}</div>
                <div>Sana va vaqt: ${item.date} | ${item.time} • Tel: ${item.phone}</div>
            </div>
        `).join('');
    }

    const clearAppointmentsBtn = document.getElementById('clearAppointmentsBtn');
    if (clearAppointmentsBtn) {
        clearAppointmentsBtn.addEventListener('click', () => {
            localStorage.removeItem('amc_demo_appointments');
            renderSavedAppointments();
            showToast('Saqlangan demo arizalar tozalandi.');
        });
    }

    function handleAppointmentSubmit(config) {
        const form = document.getElementById(config.formId);
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById(config.nameId);
            const phoneInput = document.getElementById(config.phoneId);
            const specInput = document.getElementById(config.specId);
            const docInput = document.getElementById(config.docId);
            const dateInput = document.getElementById(config.dateId);
            const timeInput = document.getElementById(config.timeId);
            const notesInput = document.getElementById(config.notesId);

            const nameVal = nameInput.value.trim();
            const phoneDigits = phoneInput.value.replace(/\D/g, '');
            const specVal = specInput.value;
            const docVal = docInput.value;
            const dateVal = dateInput.value;
            const timeVal = timeInput.value;

            const v1 = setFieldError(
                nameInput,
                document.getElementById(config.nameErrId),
                nameVal.length < 3 ? 'Iltimos, ism-familiyangizni to‘liq kiriting (kamida 3 ta harf).' : ''
            );

            const v2 = setFieldError(
                phoneInput,
                document.getElementById(config.phoneErrId),
                phoneDigits.length !== 12 ? 'Telefon raqamini to‘liq kiriting: +998 (XX) XXX-XX-XX' : ''
            );

            const v3 = setFieldError(
                specInput,
                document.getElementById(config.specErrId),
                !specVal ? 'Iltimos, tibbiy yo‘nalishni tanlang.' : ''
            );

            const v4 = setFieldError(
                docInput,
                document.getElementById(config.docErrId),
                !docVal ? 'Iltimos, shifokorni tanlang.' : ''
            );

            const v5 = setFieldError(
                dateInput,
                document.getElementById(config.dateErrId),
                !dateVal ? 'Qabul sanasini tanlang.' : ''
            );

            const v6 = setFieldError(
                timeInput,
                document.getElementById(config.timeErrId),
                !timeVal ? 'Qabul vaqtini tanlang.' : ''
            );

            if (!(v1 && v2 && v3 && v4 && v5 && v6)) {
                showToast('Iltimos, barcha majburiy maydonlarni to‘g‘ri to‘ldiring.');
                return;
            }

            const appointment = {
                id: Date.now(),
                name: nameVal,
                phone: phoneInput.value,
                specialty: specVal,
                doctor: docVal,
                date: dateVal,
                time: timeVal,
                notes: notesInput ? notesInput.value.trim() : ''
            };

            const existing = getSavedAppointments();
            existing.unshift(appointment);
            localStorage.setItem('amc_demo_appointments', JSON.stringify(existing));
            renderSavedAppointments();

            if (config.isModal) {
                closeModal(bookingModal);
            }

            document.getElementById('appointmentReceipt').innerHTML = `
                <p><strong>Bemor:</strong> ${appointment.name}</p>
                <p><strong>Telefon:</strong> ${appointment.phone}</p>
                <p><strong>Yo‘nalish:</strong> ${appointment.specialty}</p>
                <p><strong>Shifokor:</strong> ${appointment.doctor}</p>
                <p><strong>Sana va vaqt:</strong> ${appointment.date}, soat ${appointment.time}</p>
            `;

            form.reset();
            openModal(successModal);
        });
    }

    handleAppointmentSubmit({
        formId: 'appointmentForm',
        nameId: 'patientName',
        phoneId: 'patientPhone',
        specId: 'specialtySelect',
        docId: 'doctorSelect',
        dateId: 'appointmentDate',
        timeId: 'appointmentTime',
        notesId: 'patientNotes',
        nameErrId: 'patientNameError',
        phoneErrId: 'patientPhoneError',
        specErrId: 'specialtySelectError',
        docErrId: 'doctorSelectError',
        dateErrId: 'appointmentDateError',
        timeErrId: 'appointmentTimeError',
        isModal: false
    });

    handleAppointmentSubmit({
        formId: 'modalAppointmentForm',
        nameId: 'modalPatientName',
        phoneId: 'modalPatientPhone',
        specId: 'modalSpecialtySelect',
        docId: 'modalDoctorSelect',
        dateId: 'modalDate',
        timeId: 'modalTime',
        notesId: 'modalNotes',
        nameErrId: 'modalPatientNameError',
        phoneErrId: 'modalPatientPhoneError',
        specErrId: 'modalSpecialtySelectError',
        docErrId: 'modalDoctorSelectError',
        dateErrId: 'modalDateError',
        timeErrId: 'modalTimeError',
        isModal: true
    });

    // ==========================================================================
    // 9. MIJOZLAR FIKRI SLIDERI
    // ==========================================================================
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialDots = document.getElementById('testimonialDots');
    const prevTestimonialBtn = document.getElementById('prevTestimonialBtn');
    const nextTestimonialBtn = document.getElementById('nextTestimonialBtn');
    let testimonialIndex = 0;

    function renderTestimonials() {
        if (!testimonialTrack) return;
        testimonialTrack.innerHTML = TESTIMONIALS_DATA.map(t => `
            <div class="testimonial-card">
                <div class="stars">
                    <i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>
                </div>
                <p class="testimonial-text">"${t.text}"</p>
                <div class="testimonial-author">
                    <div class="author-meta">
                        <div class="author-avatar">${t.name.charAt(0)}</div>
                        <div>
                            <strong>${t.name}</strong>
                            <div style="font-size:0.8rem;color:var(--text-muted);">${t.service}</div>
                        </div>
                    </div>
                    <span class="badge-mini">Tasdiqlangan demo</span>
                </div>
            </div>
        `).join('');

        testimonialDots.innerHTML = TESTIMONIALS_DATA.map((_, i) => `
            <button type="button" class="slider-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="${i + 1}-fikr"></button>
        `).join('');

        refreshIcons();
    }

    function updateTestimonialSlider() {
        if (!testimonialTrack) return;
        const isMobile = window.innerWidth <= 640;
        const visibleCards = isMobile ? 1 : 2;
        const maxIndex = Math.max(0, TESTIMONIALS_DATA.length - visibleCards);
        if (testimonialIndex > maxIndex) testimonialIndex = 0;
        if (testimonialIndex < 0) testimonialIndex = maxIndex;

        const stepPercent = isMobile ? 100 : 50;
        testimonialTrack.style.transform = `translateX(-${testimonialIndex * stepPercent}%)`;

        testimonialDots.querySelectorAll('.slider-dot').forEach((dot, idx) => {
            dot.classList.toggle('active', idx === testimonialIndex);
        });
    }

    if (prevTestimonialBtn) {
        prevTestimonialBtn.addEventListener('click', () => {
            testimonialIndex--;
            updateTestimonialSlider();
        });
    }
    if (nextTestimonialBtn) {
        nextTestimonialBtn.addEventListener('click', () => {
            testimonialIndex++;
            updateTestimonialSlider();
        });
    }
    if (testimonialDots) {
        testimonialDots.addEventListener('click', (e) => {
            const dot = e.target.closest('.slider-dot');
            if (!dot) return;
            testimonialIndex = Number(dot.dataset.slide);
            updateTestimonialSlider();
        });
    }

    // ==========================================================================
    // 10. YANGILIKLAR SLIDERI
    // ==========================================================================
    const newsTrack = document.getElementById('newsTrack');
    const prevNewsBtn = document.getElementById('prevNewsBtn');
    const nextNewsBtn = document.getElementById('nextNewsBtn');
    let newsIndex = 0;

    function renderNews() {
        if (!newsTrack) return;
        newsTrack.innerHTML = NEWS_DATA.map(item => `
            <article class="news-card">
                <div class="news-img">
                    <img src="${item.image}" alt="${item.title}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';">
                    <span class="news-date">${item.date}</span>
                </div>
                <div class="news-body">
                    <span class="news-category">${item.category}</span>
                    <h3>${item.title}</h3>
                    <p>${item.excerpt}</p>
                    <button type="button" class="btn btn-outline btn-sm news-read-btn" data-news-id="${item.id}">
                        Batafsil o‘qish &rarr;
                    </button>
                </div>
            </article>
        `).join('');
    }

    function updateNewsSlider() {
        if (!newsTrack) return;
        const w = window.innerWidth;
        const visible = w <= 640 ? 1 : (w <= 1024 ? 2 : 3);
        const maxIndex = Math.max(0, NEWS_DATA.length - visible);
        if (newsIndex > maxIndex) newsIndex = 0;
        if (newsIndex < 0) newsIndex = maxIndex;

        const stepPercent = 100 / visible;
        newsTrack.style.transform = `translateX(-${newsIndex * stepPercent}%)`;
    }

    if (prevNewsBtn) {
        prevNewsBtn.addEventListener('click', () => {
            newsIndex--;
            updateNewsSlider();
        });
    }
    if (nextNewsBtn) {
        nextNewsBtn.addEventListener('click', () => {
            newsIndex++;
            updateNewsSlider();
        });
    }

    window.addEventListener('resize', () => {
        updateTestimonialSlider();
        updateNewsSlider();
    });

    // ==========================================================================
    // 11. SCROLL ANIMATSIYALAR VA STATISTIKA COUNTER
    // ==========================================================================
    let countersStarted = false;

    function animateCounters() {
        if (countersStarted) return;
        countersStarted = true;

        document.querySelectorAll('.counter').forEach(counter => {
            const target = Number(counter.dataset.target);
            const duration = 1600;
            const startTime = performance.now();

            function update(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);
                counter.textContent = current.toLocaleString('uz-UZ');
                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString('uz-UZ');
                }
            }
            requestAnimationFrame(update);
        });
    }

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('stats-grid')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Boshlang'ich renderlar
    renderServices();
    renderDoctors();
    renderTestimonials();
    renderNews();
    renderSavedAppointments();
    refreshIcons();
});
