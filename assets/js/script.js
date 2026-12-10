tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                    },
                    colors: {
                        charcoal: {
                            950: '#0e1114',
                            900: '#121619',
                            800: '#181d22',
                            700: '#222930',
                            600: '#2e3740',
                        },
                        sage: {
                            300: '#a3c2ac',
                            400: '#7fa68a',
                            500: '#5e8268',
                            600: '#496651',
                        },
                        cream: {
                            100: '#e8ecea',
                            200: '#c8d0cc',
                            300: '#9aa6a0',
                        }
                    }
                }
            }
        }

document.addEventListener('DOMContentLoaded', () => {
            // Set tahun otomatis di footer
            document.getElementById('current-year').textContent = new Date().getFullYear();

            // 1. TYPING EFFECT DI HERO SECTION
            const roles = [
                "Software Developer",
                "Web Developer",
                "UI/UX Enthusiast",
                "Mahasiswi Politeknik IDN"
            ];
            const typingElement = document.getElementById('typing-text');
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function typeEffect() {
                const currentRole = roles[roleIndex];
                if (isDeleting) {
                    typingElement.textContent = currentRole.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typingElement.textContent = currentRole.substring(0, charIndex + 1);
                    charIndex++;
                }

                let speed = isDeleting ? 45 : 95;

                if (!isDeleting && charIndex === currentRole.length) {
                    speed = 1800; // Jeda saat teks selesai diketik
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    speed = 350;
                }

                setTimeout(typeEffect, speed);
            }
            typeEffect();

            // 2. MOBILE MENU TOGGLE
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-nav-link');

            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });

            // 3. DATA & INTERAKTIVITAS KEAHLIAN (SKILLS TABS)
            const skillsData = {
                web: [
                    { name: "HTML5 & CSS3", level: 70, icon: "fa-brands fa-html5", desc: "Struktur semantik & layout responsif modern" },
                    { name: "JavaScript (ES6+)", level: 50, icon: "fa-brands fa-js", desc: "Manipulasi DOM, interaktivitas & logika aplikasi" },
                    { name: "PHP & Laravel", level: 67, icon: "fa-brands fa-laravel", desc: "Pengembangan backend MVC, routing & autentikasi" },
                    { name: "Laravel Livewire", level:65, icon: "fa-solid fa-bolt", desc: "Antarmuka reaktif full-stack tanpa reload" },
                    { name: "MySQL Database", level: 65, icon: "fa-solid fa-database", desc: "Perancangan skema relasional & query efisien" },
                    { name: "Tailwind CSS", level: 70, icon: "fa-solid fa-wind", desc: "Styling cepat dengan sistem desain konsisten" }
                ],
                design: [
                    { name: "Figma Prototyping", level: 50, icon: "fa-brands fa-figma", desc: "Wireframing, komponen UI & prototipe interaktif" },
                    { name: "Responsive Web Design", level: 54, icon: "fa-solid fa-mobile-screen", desc: "Adaptasi optimal untuk layar mobile hingga desktop" },
                    { name: "UI Color & Typography", level: 63, icon: "fa-solid fa-palette", desc: "Pemilihan palet warna nyaman & hierarki visual" },
                    { name: "Digital Illustration", level: 55, icon: "fa-solid fa-pen-nib", desc: "Aset visual, ikonografi & karakter 2D" }
                ],
                other: [
                    { name: "Game Logic & Interactive", level: 62, icon: "fa-solid fa-gamepad", desc: "Mekanika game edukasi, skor & interaksi sentuh" },
                    { name: "Git & GitHub", level: 75, icon: "fa-brands fa-git-alt", desc: "Version control, branching & kolaborasi tim" },
                    { name: "Product Requirement (PRD)", level: 70, icon: "fa-solid fa-file-lines", desc: "Dokumentasi alur sistem & spesifikasi fitur" }
                ]
            };

            const skillsContainer = document.getElementById('skills-container');
            const skillTabBtns = document.querySelectorAll('.skill-tab-btn');

            function renderSkills(category) {
                const items = skillsData[category] || [];
                skillsContainer.innerHTML = items.map(skill => `
                    <div class="bg-charcoal-800 border border-charcoal-700 hover:border-sage-400/40 rounded-2xl p-5 transition-all">
                        <div class="flex items-center justify-between mb-3">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-sage-500/15 border border-sage-400/30 flex items-center justify-center text-sage-400">
                                    <i class="${skill.icon} text-lg"></i>
                                </div>
                                <div>
                                    <h3 class="font-bold text-cream-100 text-sm sm:text-base">${skill.name}</h3>
                                    <p class="text-xs text-cream-300">${skill.desc}</p>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4">
                            <div class="flex justify-between text-xs font-mono mb-1.5">
                                <span class="text-cream-300">Penguasaan</span>
                                <span class="text-sage-400 font-semibold">${skill.level}%</span>
                            </div>
                            <div class="w-full h-2 bg-charcoal-900 rounded-full overflow-hidden">
                                <div class="skill-bar-fill h-full bg-sage-400 rounded-full transition-all duration-700 ease-out" style="width: 0%" data-target="${skill.level}%"></div>
                            </div>
                        </div>
                    </div>
                `).join('');

                // Trigger animasi width bar setelah elemen masuk ke DOM
                requestAnimationFrame(() => {
                    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                        bar.style.width = bar.getAttribute('data-target');
                    });
                });
            }

            // Render tab default
            renderSkills('web');

            skillTabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    skillTabBtns.forEach(b => {
                        b.classList.remove('active', 'bg-sage-500', 'text-charcoal-950');
                        b.classList.add('text-cream-200');
                    });
                    btn.classList.add('active', 'bg-sage-500', 'text-charcoal-950');
                    btn.classList.remove('text-cream-200');
                    renderSkills(btn.getAttribute('data-skill-tab'));
                });
            });

            // 4. FILTER KATEGORI PROYEK
            const filterBtns = document.querySelectorAll('.project-filter-btn');
            const projectCards = document.querySelectorAll('.project-card');

            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const filterValue = btn.getAttribute('data-filter');

                    filterBtns.forEach(b => {
                        b.classList.remove('active', 'bg-sage-500', 'text-charcoal-950');
                        b.classList.add('bg-charcoal-800', 'text-cream-200', 'border', 'border-charcoal-700');
                    });
                    btn.classList.add('active', 'bg-sage-500', 'text-charcoal-950');
                    btn.classList.remove('bg-charcoal-800', 'text-cream-200', 'border', 'border-charcoal-700');

                    projectCards.forEach(card => {
                        const category = card.getAttribute('data-category');
                        if (filterValue === 'all' || category === filterValue) {
                            card.style.display = 'flex';
                            setTimeout(() => {
                                card.style.opacity = '1';
                                card.style.transform = 'translateY(0)';
                            }, 20);
                        } else {
                            card.style.opacity = '0';
                            card.style.transform = 'translateY(12px)';
                            setTimeout(() => {
                                card.style.display = 'none';
                            }, 250);
                        }
                    });
                });
            });

            // 5. MODAL DETAIL PROYEK
            const projectDetails = {
                'cuan': {
                    category: 'Web Application • Full-Stack',
                    title: 'Cuan — Sistem Manajemen & Registrasi',
                    subtitle: 'Proyek Kolaborasi Pengembangan Web',
                    description: 'Cuan merupakan aplikasi web yang dirancang untuk mengelola proses registrasi pengguna, pencatatan transaksi/data, serta dashboard pemantauan secara real-time menggunakan arsitektur Laravel dan komponen interaktif Livewire.',
                    highlights: [
                        'Implementasi sistem registrasi dan autentikasi pengguna yang aman.',
                        'Pengelolaan data terintegrasi dengan basis data relasional MySQL.',
                        'Antarmuka dinamis berbasis Laravel Livewire dengan performa responsif.'
                    ],
                    tags: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'Tailwind CSS']
                },
                'dashboard-guru': {
                    category: 'UI/UX Design & Web Prototype',
                    title: 'Dashboard Jadwal & Presensi Guru',
                    subtitle: 'Sistem Informasi Manajemen Sekolah',
                    description: 'Perancangan pengalaman pengguna (UI/UX) dan prototipe web untuk memudahkan pihak sekolah dan tenaga pengajar memantau jadwal pelajaran harian serta rekapitulasi kehadiran secara efisien.',
                    highlights: [
                        'Penyusunan Product Requirements Document (PRD) dan user flow lengkap.',
                        'Desain antarmuka kalem dengan palet hijau lembut yang ramah di mata.',
                        'Tampilan tabel jadwal dan status presensi yang adaptif di perangkat mobile.'
                    ],
                    tags: ['Figma', 'PRD', 'UI/UX Research', 'HTML/CSS', 'JavaScript']
                },
                'explore-indonesia': {
                    category: 'Frontend Web Development',
                    title: 'Explore Indonesia',
                    subtitle: 'Platform Informasi Pariwisata Nusantara',
                    description: 'Website informatif yang memperkenalkan keindahan destinasi wisata dari berbagai provinsi di Indonesia dengan penyajian visual yang terstruktur dan navigasi eksplorasi yang mudah.',
                    highlights: [
                        'Katalog destinasi wisata interaktif dengan ringkasan informasi budaya & lokasi.',
                        'Tata letak modern menggunakan pendekatan mobile-first responsive design.',
                        'Optimasi pemuatan gambar dan interaksi ringan berbasis Vanilla JavaScript.'
                    ],
                    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI']
                },
                'edu-game': {
                    category: 'Game & Interactive Media',
                    title: 'Game Edukasi PAUD & Simulasi Arena 3D',
                    subtitle: 'Media Pembelajaran & Eksplorasi Interaktif',
                    description: 'Kumpulan permainan interaktif berbasis browser yang menggabungkan edukasi dasar untuk anak usia dini serta eksperimen visual 3D dengan kontrol yang intuitif.',
                    highlights: [
                        'Mekanika permainan edukatif (pengenalan bentuk, warna, dan logika dasar).',
                        'Efek audio sintetis interaktif tanpa ketergantungan file eksternal.',
                        'Dukungan penuh untuk interaksi klik mouse maupun sentuhan layar (touch).'
                    ],
                    tags: ['JavaScript', 'HTML5 Canvas', 'Web Audio API', 'Interactive Logic']
                }
            };

            const modal = document.getElementById('project-modal');
            const closeModalBtn = document.getElementById('close-modal-btn');
            const modalDoneBtn = document.getElementById('modal-done-btn');

            function openProjectModal(projectId) {
                const data = projectDetails[projectId];
                if (!data) return;

                document.getElementById('modal-category').textContent = data.category;
                document.getElementById('modal-title').textContent = data.title;
                document.getElementById('modal-subtitle').textContent = data.subtitle;
                document.getElementById('modal-description').textContent = data.description;

                document.getElementById('modal-highlights').innerHTML = data.highlights
                    .map(item => `<li>${item}</li>`).join('');

                document.getElementById('modal-tags').innerHTML = data.tags
                    .map(tag => `<span class="px-2.5 py-1 rounded-md bg-charcoal-900 border border-charcoal-700 text-[11px] font-mono text-sage-300">${tag}</span>`).join('');

                modal.classList.remove('hidden');
                modal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            }

            function closeProjectModal() {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }

            projectCards.forEach(card => {
                card.addEventListener('click', (event) => {
                    if (event.target.closest('a')) return;
                    openProjectModal(card.getAttribute('data-project-id'));
                });
            });

            closeModalBtn.addEventListener('click', closeProjectModal);
            modalDoneBtn.addEventListener('click', closeProjectModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeProjectModal();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                    closeProjectModal();
                }
            });

            // 6. TOAST NOTIFICATION HELPER
            let toastTimeout;
            function showToast(message, isError = false) {
                const toast = document.getElementById('toast-notification');
                const toastMsg = document.getElementById('toast-message');
                const toastIcon = document.getElementById('toast-icon');

                toastMsg.textContent = message;
                if (isError) {
                    toastIcon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>';
                    toastIcon.className = 'w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0';
                } else {
                    toastIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
                    toastIcon.className = 'w-7 h-7 rounded-lg bg-sage-500/20 text-sage-400 flex items-center justify-center shrink-0';
                }

                toast.classList.remove('translate-y-24', 'opacity-0');
                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    toast.classList.add('translate-y-24', 'opacity-0');
                }, 3500);
            }

            // 7. SALIN EMAIL KE CLIPBOARD (MENGGUNAKAN EXEC_COMMAND UNTUK KOMPATIBILITAS IFRAME)
            const copyEmailBtn = document.getElementById('copy-email-btn');
            copyEmailBtn.addEventListener('click', () => {
                const emailText = document.getElementById('email-address').textContent;
                const tempInput = document.createElement('input');
                tempInput.value = emailText;
                document.body.appendChild(tempInput);
                tempInput.select();
                try {
                    document.execCommand('copy');
                    showToast('Alamat email berhasil disalin ke clipboard!');
                } catch (err) {
                    showToast('Gagal menyalin email, silakan salin secara manual.', true);
                }
                document.body.removeChild(tempInput);
            });

            // 8. VALIDASI & KIRIM FORM KONTAK
            const contactForm = document.getElementById('contact-form');
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const name = document.getElementById('sender-name').value.trim();
                const email = document.getElementById('sender-email').value.trim();
                const subject = document.getElementById('sender-subject').value.trim();
                const message = document.getElementById('sender-message').value.trim();

                if (!name || !email || !subject || !message) {
                    showToast('Mohon lengkapi semua kolom formulir terlebih dahulu.', true);
                    return;
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    showToast('Format alamat email belum valid.', true);
                    return;
                }

                const submitButton = contactForm.querySelector('button[type="submit"]');
                const submitLabel = submitButton.querySelector('span');
                submitButton.disabled = true;
                submitLabel.textContent = 'Mengirim...';

                try {
                    const response = await fetch('https://formsubmit.co/ajax/mauzakiyyahzahra@gmail.com', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({ name, email, subject, message, _honey: '', _subject: `Pesan portofolio: ${subject}`, _template: 'table' })
                    });
                    const result = await response.json();

                    if (!response.ok || result.success !== true && result.success !== 'true') {
                        throw new Error(result.message || 'Pengiriman gagal.');
                    }

                    showToast(`Terima kasih, ${name}! Pesan berhasil dikirim.`);
                    contactForm.reset();
                } catch (error) {
                    showToast('Pesan belum berhasil dikirim. Coba lagi beberapa saat lagi.', true);
                } finally {
                    submitButton.disabled = false;
                    submitLabel.textContent = 'Kirim Pesan';
                }
            });

            // 9. SCROLL REVEAL & ACTIVE NAVBAR INDICATOR
            const revealElements = document.querySelectorAll('.reveal');
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.12 });

            revealElements.forEach(el => revealObserver.observe(el));

            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');

            window.addEventListener('scroll', () => {
                let currentSection = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 130;
                    if (window.scrollY >= sectionTop) {
                        currentSection = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('bg-sage-500/20', 'text-sage-300');
                    if (link.getAttribute('data-section') === currentSection) {
                        link.classList.add('bg-sage-500/20', 'text-sage-300');
                    }
                });
            });
        });
