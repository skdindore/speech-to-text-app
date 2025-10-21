# Speech to Text Application

A modern React.js application for converting speech to text with a beautiful user interface and advanced features.

## Features

- **Secure Login System**: Default credentials (username: `abc`, password: `abc`)
- **Speech Recognition**: Real-time speech-to-text conversion using Web Speech API
- **Rich Text Editor**: Full-featured text editor with real-time transcription
- **AI Assistant**: Toggle AI assistance for enhanced transcript processing
- **User Profile Management**: Update profile details and change passwords
- **Download Functionality**: Export transcripts as text files
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Beautiful gradient designs and smooth animations

## Technology Stack

- **React.js 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing for navigation
- **Lucide React**: Beautiful icon library
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Web Speech API**: Browser-native speech recognition

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Edge, Firefox, Safari)

## Installation

1. **Clone or download the project**
   ```bash
   cd speech-to-text-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Login
- Username: `abc`
- Password: `abc`

### Speech to Text
1. Click the **Start** button to begin recording
2. Speak clearly into your microphone
3. Watch your speech appear in real-time in the text editor
4. Use **Pause** to temporarily stop recording
5. Click **Stop** to end the session

### Features
- **Download**: Export your transcript as a text file
- **AI Assist**: Toggle AI assistance for enhanced processing
- **Clear**: Remove all text from the editor
- **User Profile**: Click your profile icon to manage account settings

### Browser Compatibility
- **Chrome**: Full support with best performance
- **Edge**: Full support
- **Firefox**: Limited support (may require permissions)
- **Safari**: Limited support

## Project Structure

```
src/
├── components/
│   ├── Login.js              # Login page component
│   ├── Dashboard.js          # Main dashboard container
│   ├── Header.js             # Navigation header
│   ├── SpeechToText.js       # Speech recognition interface
│   ├── UserProfile.js        # User profile modal
│   ├── Footer.js             # Footer component
│   └── *.css                 # Component styles
├── App.js                    # Main application component
├── App.css                   # Global styles
├── index.js                  # Application entry point
└── index.css                 # Base styles
```

## Key Components

### Login Component
- Secure authentication with default credentials
- Beautiful gradient design with form validation
- Password visibility toggle

### SpeechToText Component
- Real-time speech recognition
- Rich text editor with live transcription
- Control buttons for start/stop/pause
- Download functionality
- AI assist toggle

### Header Component
- Company logo and branding
- Navigation menu (Users, About Us, Help)
- User profile dropdown
- Responsive mobile menu

### UserProfile Component
- Profile details management
- Password change functionality
- Secure logout option
- Modal interface with tabs

### Footer Component
- Company branding (LogsBee Infotech Pvt Ltd)
- Footer links and information
- Responsive design

## Customization

### Styling
- Modify CSS files in the `src/components/` directory
- Update color schemes in component CSS files
- Adjust responsive breakpoints as needed

### Functionality
- Extend speech recognition features in `SpeechToText.js`
- Add new user profile fields in `UserProfile.js`
- Customize navigation menu in `Header.js`

## Browser Permissions

The application requires microphone access for speech recognition. When prompted:
1. Click "Allow" to grant microphone permissions
2. Ensure your microphone is working properly
3. Speak clearly and at a moderate pace for best results

## Troubleshooting

### Speech Recognition Not Working
- Ensure you're using a supported browser (Chrome/Edge recommended)
- Check microphone permissions in browser settings
- Verify microphone is working in other applications

### Login Issues
- Use exact credentials: username `abc`, password `abc`
- Check for typos in username/password
- Clear browser cache if issues persist

### Performance Issues
- Close unnecessary browser tabs
- Ensure stable internet connection
- Use Chrome or Edge for optimal performance

## Development

### Available Scripts
- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run test suite
- `npm eject`: Eject from Create React App

### Adding Features
1. Create new components in `src/components/`
2. Add routing in `App.js`
3. Update navigation in `Header.js`
4. Style components with CSS modules

## Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder**
   - Upload to your web server
   - Configure server for single-page application routing
   - Ensure HTTPS for microphone access

## Support

For technical support or questions:
- **Company**: LogsBee Infotech Pvt Ltd
- **Application**: Speech to Text React App
- **Version**: 1.0.0

## License

This project is developed by LogsBee Infotech Pvt Ltd. All rights reserved.

---

**Designed and Developed with ❤️ by LogsBee Infotech Pvt Ltd**
