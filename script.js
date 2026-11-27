// ============================================
// Hoang Tung Lam Nguyen Portfolio - Scripts
// ============================================

// --- Award Detail Data ---
const awardDetails = {
    'thailand-2025': {
        title: 'Thailand Inventors\' Day 2025',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2025',
        image: 'images/awards/IPITEX_2026.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>Thailand Inventors' Day is an annual international invention exhibition held in Bangkok, organized under the patronage of the Royal Thai Government. The event gathers inventors from around the world to showcase innovative solutions across science, engineering, and technology.</p>
            <h3>Project</h3>
            <p><strong>Rapid Cement:</strong> An improved construction material which is easy to manufacture and cost-effective, designed for use in developing regions where affordable infrastructure materials are critically needed.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for innovative materials research addressing infrastructure challenges in Southeast Asia.</p>
        `
    },
    'innoverse-2023': {
        title: 'InnoVerse Invention & Innovation Expo (INNOVERSE) 2023',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2023',
        image: 'images/awards/Lab.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The InnoVerse Invention & Innovation Expo is a premier international invention fair held in the United States, bringing together researchers, inventors, and innovators from dozens of countries to present groundbreaking projects.</p>
            <h3>Project</h3>
            <p><strong>Fabricating Lemon Eucalyptus and Lemongrass nano-essential oils</strong> that disperse evenly in water, with first application in inhibiting and killing some types of bacteria. This nanotechnology-based approach demonstrates practical solutions for public health and antimicrobial applications.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for excellence in nanotechnology application in antimicrobial research.</p>
        `
    },
    'iena-2022': {
        title: 'International Trade Fair — Ideas, Inventions and New Products (IENA) 2022',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2022',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>IENA (Internationale Erfindermesse — Ideas, Inventions, New Products) is one of the world's most established invention trade fairs, held annually in Nuremberg, Germany since 1948. It serves as a premier platform for inventors, researchers, and companies from around the world.</p>
            <h3>Project</h3>
            <p><strong>Fabrication of vanadium-doped TiO2 for polluted wastewater treatment</strong> in Van Phuc Silk Village, Hanoi, Vietnam. The project applied advanced photocatalysis techniques to address real-world water pollution challenges in Vietnamese traditional craft villages.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for environmental innovation and practical application of advanced chemistry to solve local water pollution problems.</p>
        `
    },
    'intarg-2020': {
        title: 'International Invention and Innovation Show (INTARG) 2020',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2020',
        image: 'images/awards/Intarg.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>INTARG is an International Invention and Innovation Show held in Katowice, Poland. It is one of Europe's leading platforms for presenting inventions, innovative products, and technologies, attracting participants from over 30 countries each year.</p>
            <h3>Project</h3>
            <p><strong>Synthesis of collagen and chitosan as a carrier of lovastatin from freshwater fish scales</strong> for treatment of blood cholesterol. The project explored sustainable biomedical innovation in drug delivery systems using natural, biodegradable materials derived from fish waste.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for biomedical innovation in sustainable drug delivery.</p>
        `
    },
    'jdie-2020': {
        title: 'Japan Design, Idea and Invention Expo (JDIE) 2020',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2020',
        image: 'images/awards/random_1.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The Japan Design, Idea & Invention Expo is an international invention exhibition held in Tokyo, Japan, showcasing creative and innovative projects from inventors worldwide across a broad range of disciplines.</p>
            <h3>Project</h3>
            <p><strong>Manufacture of Magnetic Metal Compounds on the Polymer Background Polyurethane</strong> to Recover the Organic Ring 1,2-AAP. The project focused on materials science innovation for environmental remediation using polymer-based magnetic compounds.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for excellence in materials science and environmental chemistry.</p>
        `
    },
    'jdie-2018': {
        title: 'Japan Design, Idea & Invention Expo 2018',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2018',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>The Japan Design, Idea & Invention Expo (JDIE) is an annual international event held in Tokyo, bringing together young researchers and inventors to present innovative projects to an international jury.</p>
            <h3>Project</h3>
            <p><strong>Anti-inflammatory and anti-insulin resistance activities of Andrographolide</strong> from Vietnamese Andrographis paniculata. The research leveraged traditional Vietnamese medicinal plants (Andrographis paniculata) for modern pharmaceutical and therapeutic applications.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> for pharmaceutical research bridging traditional medicine and modern science.</p>
        `
    },
    'ise-2018': {
        title: 'International Science and Engineering Fair, Poland 2018',
        badge: 'Platinum Medal',
        badgeClass: 'platinum',
        year: '2018',
        image: 'images/awards/random_2.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The International Science and Engineering Fair in Poland is a highly competitive international exhibition for young scientists and engineers, showcasing research projects across all STEM disciplines.</p>
            <h3>Project</h3>
            <p><strong>Healthcare with Momordica coincidences</strong> — investigating the medicinal properties of bitter melon (Momordica charantia) for therapeutic applications in healthcare.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Platinum Medal</strong> (highest distinction), the most prestigious recognition at the competition. This achievement also earned a Certificate of Merit from the Vietnamese Minister of Education and Training.</p>
        `
    },
    'hanoi-math-2018': {
        title: 'Hanoi City Mathematics Olympiad 2018',
        badge: 'First Prize',
        badgeClass: 'first-prize',
        year: '2018',
        image: 'images/awards/hsg_2017-2018.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The Hanoi City Mathematics Olympiad is the official municipal-level mathematics competition organized by the Hanoi Department of Education and Training. It serves as an important gateway to the national-level Vietnam Mathematical Olympiad (VMO).</p>
            <h3>Achievement</h3>
            <p>Awarded <strong>First Prize</strong>, ranking among the top mathematics students in Hanoi. This was part of a consistent record of excellence, having earned First Prize at the Hanoi City level across multiple years (2015–2018).</p>
        `
    },
    'iao-2017': {
        title: 'International Astronomy Olympiad',
        badge: 'Bronze Medal',
        badgeClass: 'bronze',
        year: '2017 & 2018',
        image: 'images/awards/IAO.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The International Astronomy Olympiad (IAO) is a prestigious international competition for secondary school students, organized by the Euro-Asian Astronomical Society. The competition tests theoretical astrophysics, observational astronomy, and practical problem-solving skills.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Bronze Medal</strong> in both editions — Beijing, China (2017) and Sri Lanka (2018), representing Vietnam on the international stage. This achievement also earned a Certificate of Merit from the Vietnamese Minister of Education and Training.</p>
            <div class="modal-gallery">
                <img src="images/awards/IAO_2.jpg" alt="IAO Certificate">
                <img src="images/awards/IAO_3.jpg" alt="IAO Sri Lanka ceremony">
            </div>
        `
    },
    'vmo-2017': {
        title: 'Vietnam Mathematical Olympiad (VMO) 2017',
        badge: 'First Prize',
        badgeClass: 'first-prize',
        year: '2017',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>The Vietnam Mathematical Olympiad (VMO) is Vietnam's most prestigious national mathematics competition, organized annually by the Ministry of Education and Training. It selects the country's top mathematical talent and serves as the basis for Vietnam's International Mathematical Olympiad (IMO) team selection.</p>
            <h3>Achievement</h3>
            <p>Awarded <strong>First Prize</strong> as the <strong>youngest contestant</strong> in the competition — a remarkable accomplishment that highlighted exceptional mathematical talent at an early age. As one of the rare 10th-grade contestants to achieve a top award at the national level, this earned a Certificate of Merit from the Minister of Education and Training.</p>
        `
    },
    'apao-2017': {
        title: 'Asian-Pacific Astronomy Olympiad 2017',
        badge: 'Bronze Medal',
        badgeClass: 'bronze',
        year: '2017',
        image: 'images/awards/APAO_2016.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The Asian-Pacific Astronomy Olympiad (APAO) is a regional astronomy competition covering the Asia-Pacific region. It tests participants on astrophysics, celestial mechanics, observational astronomy, and data analysis skills.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Bronze Medal</strong>, demonstrating excellence in astronomical sciences among competitors from across the Asia-Pacific region.</p>
        `
    },
    'itot-2017': {
        title: 'International Mathematics Tournament of the Towns (ITOT)',
        badge: 'First Prize',
        badgeClass: 'first-prize',
        year: '2016 – 2017',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>The International Mathematics Tournament of the Towns is a prestigious international mathematical olympiad founded in Russia (Moscow). It is known for its creative and challenging problems that often differ significantly from standard competition formats, emphasizing deep mathematical thinking and elegance.</p>
            <h3>Achievement</h3>
            <p>Awarded <strong>First Prize</strong> across two consecutive editions (2016 & 2017), ranking among the highest achievers internationally in this renowned mathematical competition.</p>
        `
    },
    'amc-2017': {
        title: 'American Mathematics Competition & Australian Mathematics Competition',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2016 – 2017',
        image: '',
        body: `
            <h3>About the Competitions</h3>
            <p>The <strong>American Mathematics Competition (AMC)</strong> is organized by the Mathematical Association of America, serving as the first step in the selection process for the US team at the International Mathematical Olympiad. The <strong>Australian Mathematics Competition</strong> is one of the world's largest math competitions, with over 15 million participations since its inception.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> in both competitions across 2016–2017, demonstrating consistent excellence in mathematical reasoning and problem-solving on an international level.</p>
        `
    },
    'homc-2017': {
        title: 'Hanoi Open Mathematical Olympiad (HOMC)',
        badge: 'Gold Medal',
        badgeClass: 'gold',
        year: '2015 & 2017',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>The Hanoi Open Mathematical Olympiad (HOMC) is an open-format mathematical competition hosted annually in Hanoi, attracting top participants from across Vietnam and international schools. The competition is known for its challenging problem sets and competitive atmosphere.</p>
            <h3>Achievement</h3>
            <p>Awarded the <strong>Gold Medal</strong> in both the 2015 and 2017 editions of the competition.</p>
        `
    },
    'casio-2016': {
        title: 'Hanoi Casio Mathematics Competition',
        badge: 'First Prize',
        badgeClass: 'first-prize',
        year: '2015 – 2016',
        image: 'images/awards/hanoi_casio.jpg',
        body: `
            <h3>About the Competition</h3>
            <p>The Hanoi Casio Mathematics Competition is a city-level mathematics competition emphasizing computational mathematics and scientific calculator skills. Winners advance to the National Casio Mathematics Competition.</p>
            <h3>Achievement</h3>
            <p>Awarded <strong>First Prize</strong> at the Hanoi City level (2015–2016). Also earned <strong>Third Prize</strong> at the subsequent National Casio Mathematics Competition.</p>
        `
    },
    'hanoi-math-2016': {
        title: 'Hanoi City Mathematics Olympiad',
        badge: 'First Prize',
        badgeClass: 'first-prize',
        year: '2015 – 2016',
        image: '',
        body: `
            <h3>About the Competition</h3>
            <p>The Hanoi City Mathematics Olympiad is the official municipal-level mathematics competition for Hanoi students, organized by the Hanoi Department of Education and Training.</p>
            <h3>Achievement</h3>
            <p>Awarded <strong>First Prize</strong> in the 2015–2016 edition, as part of a consistent track record of top performance spanning multiple years at the Hanoi City level.</p>
        `
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        const scrollPos = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href').substring(1);
                    if (href === id ||
                        (href === 'profile' && (id === 'profile' || id === 'education')) ||
                        (href === 'resume' && (id === 'resume')) ||
                        (href === 'awards' && (id === 'awards' || id === 'skills'))) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav();

    // --- Award Modal ---
    const modal = document.getElementById('awardModal');
    const modalClose = document.getElementById('modalClose');
    const modalImg = document.getElementById('modalImg');
    const modalBadge = document.getElementById('modalBadge');
    const modalTitle = document.getElementById('modalTitle');
    const modalYear = document.getElementById('modalYear');
    const modalBody = document.getElementById('modalBody');

    function openAwardModal(awardId) {
        const data = awardDetails[awardId];
        if (!data) return;

        // Set image
        modalImg.innerHTML = '';
        modalImg.className = 'modal-img-wrapper';
        const img = new Image();
        img.src = data.image;
        img.alt = data.title;
        img.onerror = function () {
            modalImg.classList.add('no-img');
            this.remove();
        };
        modalImg.appendChild(img);

        // Set badge
        modalBadge.textContent = data.badge;
        modalBadge.className = 'modal-badge ' + data.badgeClass;

        // Set title & year
        modalTitle.textContent = data.title;
        modalYear.textContent = data.year;

        // Set body
        modalBody.innerHTML = data.body;

        // Open
        modal.classList.add('open');
        document.body.classList.add('modal-open');
    }

    function closeAwardModal() {
        modal.classList.remove('open');
        document.body.classList.remove('modal-open');
    }

    // Click award cards to open modal
    document.querySelectorAll('.award-card[data-award]').forEach(card => {
        card.addEventListener('click', () => {
            const awardId = card.getAttribute('data-award');
            openAwardModal(awardId);
        });
    });

    // Close modal
    modalClose.addEventListener('click', closeAwardModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAwardModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAwardModal();
    });

    // --- Scroll-based Fade-in Animation ---
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
        '.timeline-item, .experience-item, .award-card, ' +
        '.skill-card, .honour-item, .profile-grid, .profile-bio'
    ).forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });

    // Dynamic animation CSS
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
        }
        .awards-grid .fade-in:nth-child(2) { transition-delay: 0.08s; }
        .awards-grid .fade-in:nth-child(3) { transition-delay: 0.16s; }
        .awards-grid .fade-in:nth-child(4) { transition-delay: 0.24s; }
        .awards-grid .fade-in:nth-child(5) { transition-delay: 0.1s; }
        .awards-grid .fade-in:nth-child(6) { transition-delay: 0.18s; }
        .awards-grid .fade-in:nth-child(7) { transition-delay: 0.26s; }
        .awards-grid .fade-in:nth-child(8) { transition-delay: 0.14s; }
        .awards-grid .fade-in:nth-child(9) { transition-delay: 0.22s; }
        .skills-grid .fade-in:nth-child(2) { transition-delay: 0.1s; }
        .skills-grid .fade-in:nth-child(3) { transition-delay: 0.2s; }
        .skills-grid .fade-in:nth-child(4) { transition-delay: 0.3s; }
        .skills-grid .fade-in:nth-child(5) { transition-delay: 0.4s; }
        .skills-grid .fade-in:nth-child(6) { transition-delay: 0.5s; }
        .nav-toggle.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .nav-toggle.active span:nth-child(2) { opacity: 0; }
        .nav-toggle.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
    `;
    document.head.appendChild(style);

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
