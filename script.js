document.addEventListener('DOMContentLoaded', () => {
    
    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const body = document.body;
        if (localStorage.getItem('theme') === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
    // --- Sticky Header & Active Navigation ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active state update
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('menuBtn');
    const navbar = document.getElementById('navbar');
    
    menuBtn.addEventListener('click', () => {
        navbar.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            menuBtn.querySelector('i').classList.add('fa-bars');
            menuBtn.querySelector('i').classList.remove('fa-times');
        });
    });

    // --- SMS Portal / Report Card Logic ---
    const loginBtn = document.getElementById('loginBtn');
    const rollInput = document.getElementById('rollInput');
    const loginError = document.getElementById('loginError');
    const reportModal = document.getElementById('reportModal');
    const closeModal = document.getElementById('closeModal');

    // DOM Elements for Report Card
    const rcName = document.getElementById('rcName');
    const rcRoll = document.getElementById('rcRoll');
    const rcClass = document.getElementById('rcClass');
    const rcBatch = document.getElementById('rcBatch');
    const rcAtt = document.getElementById('rcAtt');
    const rcPhoto = document.getElementById('rcPhoto');
    const rcMarksBody = document.getElementById('rcMarksBody');
    const rcTotal = document.getElementById('rcTotal');
    const rcPerc = document.getElementById('rcPerc');
    const rcRank = document.getElementById('rcRank');
    const rcRemarks = document.getElementById('rcRemarks');

    function calculateGrade(percentage) {
        if (percentage >= 90) return { letter: 'A+', class: 'grade-A' };
        if (percentage >= 80) return { letter: 'A', class: 'grade-A' };
        if (percentage >= 70) return { letter: 'B', class: 'grade-B' };
        if (percentage >= 60) return { letter: 'C', class: 'grade-C' };
        return { letter: 'D', class: '' };
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const roll = rollInput.value.trim().toUpperCase();
            loginError.style.display = 'none';

            if (roll === '') {
                loginError.textContent = 'Please enter a Roll Number.';
                loginError.style.display = 'block';
                return;
            }

            // Search in mock database
            const student = studentData.find(s => s.rollNo === roll);

            if (student) {
                // Populate Modal
                rcName.textContent = student.name;
                rcRoll.textContent = student.rollNo;
                rcClass.textContent = student.class;
                rcBatch.textContent = student.batch;
                rcAtt.textContent = student.attendance;
                rcPhoto.src = student.photo;

                // Populate Marks
                rcMarksBody.innerHTML = '';
                let totalObtained = 0;
                let totalMax = 0;

                student.subjects.forEach(sub => {
                    let gradeClass = '';
                    let gradeLetter = '**';
                    
                    if(typeof sub.marks === 'number') {
                        totalObtained += sub.marks;
                        totalMax += sub.total;
                        const perc = (sub.marks / sub.total) * 100;
                        const grade = calculateGrade(perc);
                        gradeClass = grade.class;
                        gradeLetter = grade.letter;
                    }

                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td><strong>${sub.name}</strong></td>
                        <td>${sub.total}</td>
                        <td>${sub.marks}</td>
                        <td><span class="grade-badge ${gradeClass}">${gradeLetter}</span></td>
                    `;
                    rcMarksBody.appendChild(tr);
                });

                // Summary
                if (student.hardcodedTotal) {
                    rcTotal.textContent = student.hardcodedTotal;
                    rcPerc.textContent = student.hardcodedPerc;
                } else {
                    const finalPerc = ((totalObtained / totalMax) * 100).toFixed(1);
                    rcTotal.textContent = `${totalObtained}/${totalMax}`;
                    rcPerc.textContent = `${finalPerc}%`;
                }
                
                let rankDisplay = student.rank;
                if (student.rank === 1) rankDisplay = '🥇 1st';
                else if (student.rank === 2) rankDisplay = '🥈 2nd';
                else if (student.rank === 3) rankDisplay = '🥉 3rd';
                else rankDisplay = student.rank + 'th';

                rcRank.textContent = rankDisplay;
                rcRemarks.textContent = student.remarks;

                // Show Modal
                reportModal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            } else {
                loginError.textContent = 'Invalid Roll Number. Try AC101, AC102, or AC201.';
                loginError.style.display = 'block';
            }
        });
    }

    // Close Modal
    closeModal.addEventListener('click', () => {
        reportModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === reportModal) {
            reportModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- Animated Counters ---
    const counters = document.querySelectorAll('.counter');
    const speed = 50; 
    
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetCounter = entry.target;
                const target = +targetCounter.getAttribute('data-target');
                
                const updateCount = () => {
                    const count = +targetCounter.innerText;
                    const inc = target / speed;
                    
                    if (count < target) {
                        targetCounter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        targetCounter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(targetCounter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        countObserver.observe(counter);
    });

    // --- Auto-Popup Admission Banner ---
    const admissionPopup = document.getElementById('admissionPopup');
    if (admissionPopup) {
        const closePopupBtn = document.getElementById('closePopupBtn');
        const popupAdmitBtn = document.getElementById('popupAdmitBtn');

        if (!sessionStorage.getItem('popupShown')) {
            setTimeout(() => {
                admissionPopup.style.display = 'block';
                document.body.style.overflow = 'hidden';
                sessionStorage.setItem('popupShown', 'true');
            }, 3000);
        }

        const closeAdPopup = () => {
            admissionPopup.style.display = 'none';
            document.body.style.overflow = 'auto';
        };

        if (closePopupBtn) closePopupBtn.addEventListener('click', closeAdPopup);
        if (popupAdmitBtn) popupAdmitBtn.addEventListener('click', closeAdPopup);
        
        window.addEventListener('click', (e) => {
            if (e.target === admissionPopup) {
                closeAdPopup();
            }
        });
    }

    // Print Report
    window.printReport = function() {
        window.print();
    }

    // Center Highlight for Marquee (Coverflow Effect)
    const marqueeItems = document.querySelectorAll('.marquee-item');
    if (marqueeItems.length > 0) {
        // Changed to -35% to give a 30% wide detection zone, working much better on small mobile screens
        const observerOptions = {
            root: null,
            rootMargin: '0px -35% 0px -35%',
            threshold: 0
        };

        const marqueeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('center-highlight');
                } else {
                    entry.target.classList.remove('center-highlight');
                }
            });
        }, observerOptions);

        marqueeItems.forEach(item => marqueeObserver.observe(item));
    }

    // Mobile-friendly Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.feat-box, .course-card, .topper-card, .sms-login-card, .faculty-card');
    if (revealElements.length > 0) {
        // Set initial state
        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    }

});

// Global Print Function
function printReport() {
    window.print();
}
