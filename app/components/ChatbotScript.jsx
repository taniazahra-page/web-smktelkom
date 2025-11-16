'use client';

import { useEffect, useRef } from 'react';

export default function ChatbotScript() {
  const initialized = useRef(false);

  useEffect(() => {
    // Prevent multiple initializations during development
    if (initialized.current || typeof window === 'undefined') {
      return;
    }

    initialized.current = true;

    // Load Voiceflow script only once
    const script = document.createElement('script');
    script.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
    script.async = true;

    script.onload = () => {
      // Initialize Voiceflow chat with error handling
      if (window.voiceflow && window.voiceflow.chat) {
        try {
          window.voiceflow.chat.load({
            verify: { projectID: 'YOUR_PROJECT_ID' }, // Replace with your actual project ID
            url: 'https://general-runtime.voiceflow.com',
            versionID: 'production'
          });
        } catch (error) {
          console.warn('Voiceflow initialization error:', error);
        }
      }
    };

    document.body.appendChild(script);

    // Cleanup function
    return () => {
      initialized.current = false;
    };
  }, []);

  return null; // This component doesn't render anything
}
