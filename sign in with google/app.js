// Global user data
let currentUser = null;

// Handle the Sign-In response
function handleCredentialResponse(response) {
    // Decode JWT token
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const userData = JSON.parse(jsonPayload);
    
    // Store user data
    currentUser = {
        name: userData.name,
        email: userData.email,
        picture: userData.picture,
        credential: response.credential
    };

    // Show success message
    showSuccessMessage('Sign-in successful!');
    
    // Hide signin form and show user info
    document.querySelector('.signin-box').classList.add('hidden');
    document.getElementById('user-info').classList.remove('hidden');
    
    // Display user info
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-email').textContent = currentUser.email;
    
    console.log('User signed in:', currentUser);
}

// Show error message
function showErrorMessage(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.getElementById('success-message');
    successDiv.textContent = message;
    successDiv.classList.add('show');
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 3000);
}

// Send welcome email using EmailJS (client-side email service)
function sendWelcomeEmail() {
    if (!currentUser) {
        showErrorMessage('No user logged in');
        return;
    }

    // Show loading state
    const btn = document.getElementById('send-email-btn');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    // Create email content
    const emailData = {
        to: currentUser.email,
        subject: 'Welcome!',
        html: `
            <h2>Welcome, ${currentUser.name}!</h2>
            <p>You have successfully signed in with Google.</p>
            <p>This is a welcome email sent from our application.</p>
            <p>Thank you for using our service!</p>
        `
    };

    // Simulate email sending (in production, this would call a backend service)
    setTimeout(() => {
        showSuccessMessage(`Welcome email sent to ${currentUser.email}!`);
        btn.disabled = false;
        btn.textContent = 'Send Welcome Email';
        console.log('Email sent:', emailData);
    }, 1500);
}

// Navigate to Hi page
function goToHiPage() {
    window.location.href = 'hi.html';
}

// Logout function
function logout() {
    // Clear user data
    currentUser = null;
    
    // Reset UI
    document.querySelector('.signin-box').classList.remove('hidden');
    document.getElementById('user-info').classList.add('hidden');
    
    // Show logout message
    showSuccessMessage('Logged out successfully!');
    
    // Sign out from Google
    if (window.google) {
        google.accounts.id.disableAutoSelect();
    }
}

// Handle credential response on page load
window.addEventListener('load', function() {
    // Initialize Google Sign-In
    if (window.google) {
        google.accounts.id.initialize({
            client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
            callback: handleCredentialResponse
        });
    }
});
