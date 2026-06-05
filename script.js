document.addEventListener('DOMContentLoaded', () => {
    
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
                totalObtained += sub.marks;
                totalMax += sub.total;
                const perc = (sub.marks / sub.total) * 100;
                const grade = calculateGrade(perc);

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${sub.name}</strong></td>
                    <td>${sub.total}</td>
                    <td>${sub.marks}</td>
                    <td><span class="grade-badge ${grade.class}">${grade.letter}</span></td>
                `;
                rcMarksBody.appendChild(tr);
            });

            // Summary
            const finalPerc = ((totalObtained / totalMax) * 100).toFixed(1);
            rcTotal.textContent = `${totalObtained}/${totalMax}`;
            rcPerc.textContent = `${finalPerc}%`;
            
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
});

// Global Print Function
function printReport() {
    window.print();
}
