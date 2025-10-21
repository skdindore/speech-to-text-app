import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Download, Bot, Play, Pause, Square, FileText, Globe, Type, Hash } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './SpeechToText.css';

const SpeechToText = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [aiAssistMode, setAiAssistMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [selectedFont, setSelectedFont] = useState('Kruti');
  const [showPunctuation, setShowPunctuation] = useState(false);
  const [showVoiceCommandsHelp, setShowVoiceCommandsHelp] = useState(false);
  const textAreaRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = selectedLanguage;
      recognitionInstance.maxAlternatives = 1;
      
      // Configure for better speech recognition
      if (recognitionInstance.serviceURI) {
        recognitionInstance.serviceURI = 'wss://www.google.com/speech-api/full-duplex/v1/up';
      }

      recognitionInstance.onstart = () => {
        console.log('Speech recognition started');
        setIsListening(true);
      };

      recognitionInstance.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          // Process the transcript for voice commands and smart formatting
          const processedText = processVoiceCommands(finalTranscript);
          setTranscript(prev => prev + processedText);
        }
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsPaused(false);
        
        // Handle specific errors
        if (event.error === 'not-allowed') {
          alert('Microphone access denied. Please allow microphone access and try again.');
        } else if (event.error === 'no-speech') {
          console.log('No speech detected');
        } else if (event.error === 'audio-capture') {
          alert('No microphone found. Please check your microphone connection.');
        }
      };

      recognitionInstance.onend = () => {
        console.log('Speech recognition ended');
        setIsListening(false);
        setIsPaused(false);
      };

      setRecognition(recognitionInstance);
    } else {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
    }
  }, [selectedLanguage]);

  // Cleanup function
  useEffect(() => {
    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch (error) {
          console.log('Recognition cleanup error:', error);
        }
      }
    };
  }, [recognition]);

  // Auto-scroll editor to bottom when transcript updates
  useEffect(() => {
    const editor = quillRef.current && typeof quillRef.current.getEditor === 'function'
      ? quillRef.current.getEditor()
      : null;
    if (editor && editor.root) {
      // Defer until after DOM paints to ensure heights are updated
      requestAnimationFrame(() => {
        editor.root.scrollTop = editor.root.scrollHeight;
      });
    }
  }, [transcript]);

  const startListening = () => {
    if (!recognition) {
      alert('Speech recognition is not available. Please refresh the page and try again.');
      return;
    }
    
    if (isListening) {
      console.log('Recognition is already running');
      return;
    }
    
    try {
      setIsListening(true);
      setIsPaused(false);
      recognition.start();
    } catch (error) {
      console.error('Error starting recognition:', error);
      setIsListening(false);
      alert('Failed to start speech recognition. Please try again.');
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      try {
        recognition.stop();
        setIsListening(false);
        setIsPaused(false);
      } catch (error) {
        console.error('Error stopping recognition:', error);
      }
    }
  };

  const pauseListening = () => {
    if (recognition && isListening) {
      try {
        if (isPaused) {
          recognition.start();
          setIsPaused(false);
        } else {
          recognition.stop();
          setIsPaused(true);
        }
      } catch (error) {
        console.error('Error pausing/resuming recognition:', error);
      }
    }
  };

  const downloadTranscript = () => {
    const element = document.createElement('a');
    const file = new Blob([transcript], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `transcript_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadPDF = async () => {
    try {
      // Get the Quill editor element
      const editor = quillRef.current && typeof quillRef.current.getEditor === 'function'
        ? quillRef.current.getEditor()
        : null;
      
      if (!editor || !editor.root) {
        alert('Editor not found. Please try again.');
        return;
      }
      
      if (!transcript.trim()) {
        alert('No content to export. Please add some text first.');
        return;
      }
      
      // Create a temporary container with the same styling as the editor
      const tempContainer = document.createElement('div');
      tempContainer.style.cssText = `
        position: absolute;
        left: -9999px;
        top: -9999px;
        width: 600px;
        padding: 20px;
        font-family: ${selectedFont === 'Kruti' ? 'Kruti Dev, sans-serif' : selectedFont};
        font-size: 16px;
        line-height: 1.6;
        background: white;
        white-space: pre-wrap;
        word-wrap: break-word;
      `;
      
      // Set the content with proper formatting
      tempContainer.innerHTML = transcript;
      document.body.appendChild(tempContainer);
      
      // Capture the formatted content as image
      const canvas = await html2canvas(tempContainer, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      // Remove temporary container
      document.body.removeChild(tempContainer);
      
      // Create PDF with the captured image
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 190; // A4 width minus margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // Add image to PDF
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      
      pdf.save(`transcript_${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const getLanguageName = (langCode) => {
    const languages = {
      'en-US': 'English',
      'hi-IN': 'Hindi',
      'mr-IN': 'Marathi'
    };
    return languages[langCode] || 'English';
  };

  const languageOptions = [
    { value: 'en-US', label: 'English' },
    { value: 'hi-IN', label: 'Hindi' },
    { value: 'mr-IN', label: 'Marathi' }
  ];

  const fontOptions = [
    { value: 'Kruti', label: 'Kruti Dev' },
    { value: 'Arial', label: 'Arial' },
    { value: 'Times New Roman', label: 'Times New Roman' },
    { value: 'Calibri', label: 'Calibri' },
    { value: 'Verdana', label: 'Verdana' }
  ];

  const clearTranscript = () => {
    setTranscript('');
  };

  const handleTextChange = (e) => {
    setTranscript(e.target.value);
  };

  const toggleAiAssist = () => {
    setAiAssistMode(!aiAssistMode);
  };

  const togglePunctuation = () => {
    setShowPunctuation(!showPunctuation);
  };

  const toggleVoiceCommandsHelp = () => {
    setShowVoiceCommandsHelp(!showVoiceCommandsHelp);
  };

  const addPunctuation = (punctuation) => {
    setTranscript(prev => prev + punctuation);
  };

  // Intelligent voice command processing
  const processVoiceCommands = (text) => {
    let processedText = text;
    
    // Voice commands for punctuation - using regex for better matching
    const punctuationCommands = [
      { pattern: /\bfull stop\b/gi, replacement: '.' },
      { pattern: /\bperiod\b/gi, replacement: '.' },
      { pattern: /\bcomma\b/gi, replacement: ',' },
      { pattern: /\bquestion mark\b/gi, replacement: '?' },
      { pattern: /\bexclamation mark\b/gi, replacement: '!' },
      { pattern: /\bexclamation\b/gi, replacement: '!' },
      { pattern: /\bsemicolon\b/gi, replacement: ';' },
      { pattern: /\bcolon\b/gi, replacement: ':' },
      { pattern: /\bdash\b/gi, replacement: '-' },
      { pattern: /\bhyphen\b/gi, replacement: '-' },
      { pattern: /\bopen parenthesis\b/gi, replacement: '(' },
      { pattern: /\bclose parenthesis\b/gi, replacement: ')' },
      { pattern: /\bopen bracket\b/gi, replacement: '[' },
      { pattern: /\bclose bracket\b/gi, replacement: ']' },
      { pattern: /\bdouble quote\b/gi, replacement: '"' },
      { pattern: /\bsingle quote\b/gi, replacement: "'" },
      { pattern: /\bapostrophe\b/gi, replacement: "'" },
      { pattern: /\bellipsis\b/gi, replacement: '...' },
      { pattern: /\bthree dots\b/gi, replacement: '...' }
    ];

    // Voice commands for formatting
    const formattingCommands = [
      { pattern: /\bnew paragraph\b/gi, replacement: '\n\n    ' },
      { pattern: /\bnew para\b/gi, replacement: '\n\n    ' },
      { pattern: /\bnew line\b/gi, replacement: '\n' },
      { pattern: /\bline break\b/gi, replacement: '\n' },
      { pattern: /\bparagraph break\b/gi, replacement: '\n\n    ' },
      { pattern: /\bspace\b/gi, replacement: ' ' },
      { pattern: /\bdouble space\b/gi, replacement: '  ' },
      { pattern: /\btab\b/gi, replacement: '\t' }
    ];

    // Apply punctuation commands
    punctuationCommands.forEach(({ pattern, replacement }) => {
      processedText = processedText.replace(pattern, replacement);
    });

    // Apply formatting commands
    formattingCommands.forEach(({ pattern, replacement }) => {
      processedText = processedText.replace(pattern, replacement);
    });

    // Clean up extra spaces and apply smart formatting
    processedText = processedText.replace(/\s+/g, ' ').trim();
    processedText = smartSentenceFormatting(processedText);

    return processedText;
  };

  // Smart sentence formatting
  const smartSentenceFormatting = (text) => {
    // Capitalize first letter of sentences
    let formatted = text.trim();
    
    if (!formatted) return formatted;
    
    // Capitalize the first letter of the entire text
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    
    // Split by sentence endings and capitalize after each
    const sentences = formatted.split(/([.!?]+)/);
    
    for (let i = 0; i < sentences.length; i += 2) {
      if (sentences[i] && sentences[i].trim()) {
        const trimmed = sentences[i].trim();
        if (trimmed.length > 0) {
          sentences[i] = ' ' + trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
        }
      }
    }
    
    return sentences.join('').trim();
  };

  const punctuationMarks = [
    { mark: '.', name: 'Period' },
    { mark: ',', name: 'Comma' },
    { mark: '?', name: 'Question' },
    { mark: '!', name: 'Exclamation' },
    { mark: ';', name: 'Semicolon' },
    { mark: ':', name: 'Colon' },
    { mark: '-', name: 'Dash' },
    { mark: '(', name: 'Open Parenthesis' },
    { mark: ')', name: 'Close Parenthesis' },
    { mark: '"', name: 'Quote' },
    { mark: "'", name: 'Apostrophe' },
    { mark: '...', name: 'Ellipsis' }
  ];

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <div className="speech-to-text-container">
      <div className="controls-section">
        <div className="main-controls">
          <button
            className={`control-btn ${isListening ? 'active' : ''}`}
            onClick={isListening ? stopListening : startListening}
            disabled={isPaused}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            {isListening ? 'Stop' : 'Start'}
          </button>

          <button
            className="control-btn pause-btn"
            onClick={pauseListening}
            disabled={!isListening && !isPaused}
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
            {isPaused ? 'Resume' : 'Pause'}
          </button>

          <button
            className="control-btn download-btn"
            onClick={downloadTranscript}
            disabled={!transcript.trim()}
          >
            <Download size={20} />
            TXT
          </button>

          <button
            className="control-btn pdf-btn"
            onClick={downloadPDF}
            disabled={!transcript.trim()}
          >
            <FileText size={20} />
            PDF
          </button>

          <button
            className={`control-btn ai-btn ${aiAssistMode ? 'active' : ''}`}
            onClick={toggleAiAssist}
          >
            <Bot size={20} />
            AI Assist
          </button>

          <button
            className={`control-btn punctuation-btn ${showPunctuation ? 'active' : ''}`}
            onClick={togglePunctuation}
          >
            <Hash size={20} />
            Punctuation
          </button>
        </div>

        <div className="secondary-controls">
          <div className="language-selector">
            <Globe size={16} />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="language-select"
            >
              {languageOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="font-selector">
            <Type size={16} />
            <select
              value={selectedFont}
              onChange={(e) => setSelectedFont(e.target.value)}
              className="font-select"
            >
              {fontOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            className="control-btn clear-btn"
            onClick={clearTranscript}
            disabled={!transcript.trim()}
          >
            <Square size={20} />
            Clear
          </button>
        </div>
      </div>

      <div className="text-editor-section">
        <div className="editor-header">
          <h3>Speech Transcript</h3>
          <div className="status-indicator">
            {!recognition && (
              <div className="error-indicator">
                <span>Speech recognition not supported</span>
              </div>
            )}
            {recognition && !isListening && !isPaused && (
              <div className="ready-indicator">
                <span>Ready to listen</span>
              </div>
            )}
            {isListening && (
              <div className="listening-indicator">
                <div className="pulse"></div>
                <span>Listening...</span>
              </div>
            )}
            {isPaused && (
              <div className="paused-indicator">
                <span>Paused</span>
              </div>
            )}
            {aiAssistMode && (
              <div className="ai-indicator">
                <Bot size={16} />
                <span>AI Assist Active</span>
              </div>
            )}
          </div>
        </div>

        <div className="text-editor-container">
          <ReactQuill
            ref={quillRef}
            theme="snow"
            value={transcript}
            onChange={setTranscript}
            modules={quillModules}
            placeholder="Your speech will appear here... Click Start to begin recording."
            style={{
              height: '400px',
              fontFamily: selectedFont === 'Kruti' ? 'Kruti Dev, sans-serif' : selectedFont,
              fontSize: '16px'
            }}
          />
        </div>

        {/* Floating Punctuation Bar - Outside text editor */}
        <div className="floating-punctuation-bar">
          <div className="punctuation-bar-header">
            <span>Quick Punctuation:</span>
            <button
              className="voice-commands-help-btn"
              onClick={toggleVoiceCommandsHelp}
              title="Show Voice Commands Help"
            >
              🎤 Voice Commands
            </button>
          </div>
          <div className="punctuation-bar-buttons">
            {punctuationMarks.map((item, index) => (
              <button
                key={index}
                className="floating-punctuation-btn"
                onClick={() => addPunctuation(item.mark)}
                title={`Add ${item.name}`}
              >
                {item.mark}
              </button>
            ))}
          </div>
        </div>

        {aiAssistMode && (
          <div className="ai-assist-panel">
            <h4>AI Assistant</h4>
            <p>AI assistance is now active. The AI will help improve your transcript quality.</p>
            <div className="ai-suggestions">
              <button className="ai-suggestion-btn">Improve Grammar</button>
              <button className="ai-suggestion-btn">Summarize</button>
              <button className="ai-suggestion-btn">Translate</button>
            </div>
          </div>
        )}

        {showPunctuation && (
          <div className="punctuation-panel">
            <h4>Voice Commands & Manual Punctuation</h4>
            <p>Use voice commands while speaking or click punctuation marks manually.</p>
            
            <div className="voice-commands-section">
              <h5>🎤 Voice Commands (Say these while speaking):</h5>
              <div className="voice-commands-grid">
                <div className="command-group">
                  <h6>Punctuation:</h6>
                  <ul>
                    <li>"full stop" or "period" → .</li>
                    <li>"comma" → ,</li>
                    <li>"question mark" → ?</li>
                    <li>"exclamation mark" → !</li>
                    <li>"semicolon" → ;</li>
                    <li>"colon" → :</li>
                    <li>"dash" or "hyphen" → -</li>
                    <li>"double quote" → "</li>
                    <li>"single quote" → '</li>
                    <li>"apostrophe" → '</li>
                    <li>"ellipsis" or "three dots" → ...</li>
                  </ul>
                </div>
                <div className="command-group">
                  <h6>Formatting:</h6>
                  <ul>
                    <li>"new paragraph" → New paragraph</li>
                    <li>"new line" → Line break</li>
                    <li>"space" → Space</li>
                    <li>"double space" → Two spaces</li>
                    <li>"tab" → Tab</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="manual-punctuation-section">
              <h5>📝 Manual Punctuation (Click to add):</h5>
              <div className="punctuation-grid">
                {punctuationMarks.map((item, index) => (
                  <button
                    key={index}
                    className="punctuation-btn"
                    onClick={() => addPunctuation(item.mark)}
                    title={item.name}
                  >
                    {item.mark}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {showVoiceCommandsHelp && (
          <div className="voice-commands-popup">
            <div className="popup-header">
              <h3>🎤 Voice Commands Reference</h3>
              <button 
                className="close-popup-btn"
                onClick={toggleVoiceCommandsHelp}
              >
                ✕
              </button>
            </div>
            <div className="popup-content">
              <div className="commands-section">
                <h4>Punctuation Commands:</h4>
                <div className="commands-grid">
                  <div className="command-item">
                    <span className="command">"full stop" or "period"</span>
                    <span className="result">→ .</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"comma"</span>
                    <span className="result">→ ,</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"question mark"</span>
                    <span className="result">→ ?</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"exclamation mark"</span>
                    <span className="result">→ !</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"semicolon"</span>
                    <span className="result">→ ;</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"colon"</span>
                    <span className="result">→ :</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"dash" or "hyphen"</span>
                    <span className="result">→ -</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"double quote"</span>
                    <span className="result">→ "</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"single quote"</span>
                    <span className="result">→ '</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"ellipsis" or "three dots"</span>
                    <span className="result">→ ...</span>
                  </div>
                </div>
              </div>
              
              <div className="commands-section">
                <h4>Formatting Commands:</h4>
                <div className="commands-grid">
                  <div className="command-item">
                    <span className="command">"new para" or "new paragraph"</span>
                    <span className="result">→ New line with spacing</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"new line"</span>
                    <span className="result">→ Line break</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"space"</span>
                    <span className="result">→ Space</span>
                  </div>
                  <div className="command-item">
                    <span className="command">"double space"</span>
                    <span className="result">→ Two spaces</span>
                  </div>
                </div>
              </div>
              
              <div className="example-section">
                <h4>Example Usage:</h4>
                <div className="example-text">
                  <p><strong>Say:</strong> "Hello comma how are you question mark new para I am fine full stop"</p>
                  <p><strong>Result:</strong></p>
                  <div className="example-result">
                    Hello, how are you?<br/><br/>    I am fine.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeechToText;
