document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const currentReasonEl = document.getElementById('current-reason');
    const reasonContainer = document.getElementById('reason-container');
    const btnAnother = document.getElementById('btn-another');
    const btnViewAll = document.getElementById('btn-view-all');
    const btnBack = document.getElementById('btn-back');
    const dailyView = document.getElementById('daily-view');
    const archiveView = document.getElementById('archive-view');
    const reasonsList = document.getElementById('reasons-list');

    let reasons = [];

    // Fetch Reasons
    fetch('reasons.json')
        .then(response => response.json())
        .then(data => {
            reasons = data;
            init();
        })
        .catch(error => {
            console.error('Error loading reasons:', error);
            currentReasonEl.textContent = "Error loading reasons. Please check the console.";
        });

    function init() {
        showDailyReason();
        populateArchive();

        // Event Listeners
        btnAnother.addEventListener('click', showRandomReason);
        btnViewAll.addEventListener('click', showArchiveView);
        btnBack.addEventListener('click', showDailyView);
    }

    function getDayOfYear() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = now - start;
        const oneDay = 1000 * 60 * 60 * 24;
        return Math.floor(diff / oneDay);
    }

    function showDailyReason() {
        if (reasons.length === 0) return;

        const dayOfYear = getDayOfYear();
        // Use modulo to cycle through reasons if days > reasons count
        // Subtract 1 because array is 0-indexed, but days start at 1
        const reasonIndex = (dayOfYear - 1) % reasons.length;
        
        displayReason(reasons[reasonIndex].text);
    }

    function showRandomReason() {
        if (reasons.length === 0) return;
        
        // Add a small fade out/in effect
        reasonContainer.classList.remove('fade-in');
        void reasonContainer.offsetWidth; // Trigger reflow
        
        const randomIndex = Math.floor(Math.random() * reasons.length);
        displayReason(reasons[randomIndex].text);
        
        reasonContainer.classList.add('fade-in');
    }

    function displayReason(text) {
        currentReasonEl.textContent = text;
    }

    function populateArchive() {
        reasonsList.innerHTML = '';
        reasons.forEach((reason, index) => {
            const item = document.createElement('div');
            item.className = 'grid-item';
            item.innerHTML = `
                <span class="reason-number">Reason #${index + 1}</span>
                <p class="reason-text">${reason.text}</p>
            `;
            reasonsList.appendChild(item);
        });
    }

    function showArchiveView() {
        dailyView.classList.remove('active');
        dailyView.classList.add('hidden');
        
        setTimeout(() => {
            archiveView.classList.remove('hidden');
            archiveView.classList.add('active');
        }, 500); // Wait for transition
    }

    function showDailyView() {
        archiveView.classList.remove('active');
        archiveView.classList.add('hidden');
        
        setTimeout(() => {
            dailyView.classList.remove('hidden');
            dailyView.classList.add('active');
        }, 500);
    }
});
