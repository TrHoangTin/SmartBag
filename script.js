// script.js
let currentPoints = 30000;
let selectedReward = { name: '', points: 0 };

// Tab switching functionality
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // Hide all tab contents
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Show selected tab content
        document.getElementById(tabName + 'Tab').classList.add('active');
    });
});

// Redeem modal functions
function openRedeemModal(rewardName, points) {
    if (currentPoints < points) {
        alert('Bạn không đủ điểm để đổi quà này!');
        return;
    }
    selectedReward = { name: rewardName, points: points };
    document.getElementById('redeemModal').classList.add('active');
}

function closeRedeemModal() {
    document.getElementById('redeemModal').classList.remove('active');
    document.getElementById('redeemForm').reset();
}

// Form submission
document.getElementById('redeemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Deduct points
    currentPoints -= selectedReward.points;
    document.querySelector('.points-value').textContent = currentPoints.toLocaleString('vi-VN');
    
    // Show success message
    alert(`Đổi quà thành công!\nQuà tặng: ${selectedReward.name}\nĐiểm còn lại: ${currentPoints.toLocaleString('vi-VN')}`);
    
    // Close modal
    closeRedeemModal();
});

// Close modal when clicking outside
document.getElementById('redeemModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeRedeemModal();
    }
});
