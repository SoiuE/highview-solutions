// 在文件顶部添加
const DOMAIN = "soiu.top";
const API_BASE = `https://${DOMAIN}/api`;

// 修改testApi函数的第一行
function testApi() {
    console.log(`调用 ${DOMAIN} 的API`);
    // ... 其余代码不变
}

// Modal Functions
function showSignup() {
    document.getElementById('signup-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('signup-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('signup-modal');
    if (event.target === modal) {
        closeModal();
    }
};

// Form Submission
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const company = this.querySelector('input[placeholder="Company Name"]').value;
    
    // Show success message
    alert(`Thank you ${name} from ${company}! Your Highview Solutions account has been created. A verification email has been sent to ${email}. You can now access your 14-day free trial.`);
    
    // Close modal and reset form
    closeModal();
    this.reset();
});

// Copy API Code Function
function copyCode() {
    const codeElement = document.getElementById('api-code');
    const codeText = codeElement.textContent;
    
    // Create temporary textarea
    const textarea = document.createElement('textarea');
    textarea.value = codeText;
    document.body.appendChild(textarea);
    
    // Select and copy
    textarea.select();
    document.execCommand('copy');
    
    // Remove temporary element
    document.body.removeChild(textarea);
    
    // Show feedback
    const copyBtn = document.querySelector('.btn-copy');
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    copyBtn.style.background = '#27ae60';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '';
    }, 2000);
}

// Test API Simulation
function testApi() {
    const apiResult = document.getElementById('api-result');
    
    // Show loading state
    apiResult.style.display = 'block';
    apiResult.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Connecting to Highview Solutions API...</p>';
    apiResult.style.background = '#e8f4fc';
    apiResult.style.borderLeftColor = '#1a5276';
    
    // Simulate API delay
    setTimeout(() => {
        const success = Math.random() > 0.2; // 80% success rate
        
        if (success) {
            apiResult.innerHTML = `
                <p><i class="fas fa-check-circle" style="color:#27ae60"></i> Highview Solutions API Request Successful!</p>
                <p>Response: Shipping label created successfully via Highview platform.</p>
                <p>Tracking Number: <strong>HVW${Date.now().toString().slice(-9)}</strong></p>
                <p>Label URL: <a href="#">https://labels.highviewsolutions.com/label_${Date.now()}.pdf</a></p>
                <p>Estimated Delivery: ${new Date(Date.now() + 2*24*60*60*1000).toLocaleDateString()}</p>
            `;
            apiResult.style.background = '#e8f6f3';
            apiResult.style.borderLeftColor = '#27ae60';
        } else {
            apiResult.innerHTML = `
                <p><i class="fas fa-exclamation-circle" style="color:#e74c3c"></i> Highview API Request Failed</p>
                <p>Error: Address validation failed. Please verify the destination address.</p>
                <p>Error Code: 422 - Unprocessable Entity</p>
                <p>Support: Contact qzmmike9@gmail.com for assistance</p>
            `;
            apiResult.style.background = '#fdedec';
            apiResult.style.borderLeftColor = '#e74c3c';
        }
    }, 1500);
}

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        header.style.background = 'rgba(255,255,255,0.95)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.background = '#fff';
    }
});

// Feature cards animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});

// Platform hover effect enhancement
document.querySelectorAll('.platform').forEach(platform => {
    platform.addEventListener('mouseenter', function() {
        const icon = this.querySelector('i');
        icon.style.transform = 'scale(1.2)';
        icon.style.transition = 'transform 0.3s';
    });
    
    platform.addEventListener('mouseleave', function() {
        const icon = this.querySelector('i');
        icon.style.transform = 'scale(1)';
    });
});

// Initialize page with Highview Solutions branding
document.addEventListener('DOMContentLoaded', function() {
    console.log('Highview Solutions Platform Loaded');
    console.log('Contact: ZHIMENG QIAN | qzmmike9@gmail.com');
    console.log('Address: 1142 S Diamond Bar Blvd, Suite 549, Diamond Bar, CA 91765');
    console.log('Current Date:', new Date().toLocaleDateString());
    
    // Update page title dynamically
    document.title = `Highview Solutions | ${new Date().getFullYear()} E-commerce Platform`;
});