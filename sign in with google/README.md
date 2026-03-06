# Sign In with Google - Web Application

A simple web application that implements Google Sign-In authentication with email sending capability and a welcome page.

## Features

✅ **Google Sign-In Authentication** - Secure login using Google OAuth 2.0
✅ **Welcome Email** - Send automated welcome emails to users
✅ **Simple Hi Page** - A friendly welcome/confirmation page
✅ **Responsive Design** - Works on desktop and mobile devices

## Files Included

- **index.html** - Main sign-in page with Google authentication button
- **hi.html** - Simple welcome page shown after successful sign-in
- **app.js** - JavaScript logic for handling authentication and email
- **style.css** - Styling for the application
- **README.md** - This file

## Setup Instructions

### 1. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google Identity Services API
4. Create OAuth 2.0 credentials (Web Application)
5. Add authorized redirect URIs (e.g., `http://localhost:8000`)
6. Copy your Client ID

### 2. Update Client ID

Replace `YOUR_GOOGLE_CLIENT_ID` in these files with your actual Google Client ID:
- **index.html** - Line with `data-client_id`
- **app.js** - In the `window.addEventListener('load', ...)` section

### 3. Run the Application

Option A - Using Python (Simple HTTP Server):
```bash
python -m http.server 8000
```

Option B - Using Node.js (http-server):
```bash
npx http-server
```

Option C - Using Live Server extension in VS Code:
- Install "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

### 4. Test the Application

1. Open `http://localhost:8000` in your browser
2. Click the "Sign in with Google" button
3. Sign in with your Google account
4. Click "Send Welcome Email" (simulated in frontend)
5. Click "Go to Hi Page" to see the welcome page

## Project Structure

```
sign in with google/
├── index.html       - Main authentication page
├── hi.html          - Welcome page
├── app.js           - Authentication logic
├── style.css        - Styling
└── README.md        - Documentation
```

## How It Works

### Authentication Flow
1. User clicks "Sign in with Google" button
2. Google Sign-In dialog appears
3. User authenticates with Google account
4. JWT token is received and decoded
5. User information (name, email) is displayed

### Email Functionality
- Welcome email is simulated on the frontend
- For production use, integrate with services like:
  - EmailJS (client-side)
  - Backend service with nodemailer/SendGrid
  - Gmail API with service account

### Navigation
- After sign-in, users can:
  - Send a welcome email
  - Navigate to the Hi page
  - Logout

## Backend Integration (Optional)

For production, replace the simulated email sending with actual email service:

```javascript
// Example with backend API
async function sendWelcomeEmail() {
    const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            to: currentUser.email,
            name: currentUser.name
        })
    });
    const result = await response.json();
    // Handle response
}
```

## Security Notes

⚠️ **Important for Production:**
- Never expose client secrets in frontend code
- Use HTTPS for all communications
- Validate tokens on the backend
- Store user data securely
- Implement CSRF protection

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Sign-in button not appearing
- Verify Google Client ID is correct
- Check browser console for errors
- Ensure authorized redirect URI matches

### Email not sending
- Check browser console for errors
- Verify EmailJS is configured (if using external service)
- Check spam folder

## License

MIT License - Feel free to use and modify
