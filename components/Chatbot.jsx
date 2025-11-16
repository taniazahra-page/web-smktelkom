'use client';

import { useEffect, useRef } from 'react';

export default function ChatbotScript() {
  const initialized = useRef(false);
  const observerRef = useRef(null);

  useEffect(() => {
    if (initialized.current || typeof window === 'undefined') return;
    initialized.current = true;

    // Muat script Voiceflow
    const script = document.createElement('script');
    script.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
    script.async = true;

    script.onload = () => {
      if (window.voiceflow && window.voiceflow.chat) {
        try {
          window.voiceflow.chat.load({
            verify: { projectID: '68f616ee696d8e9d6afde78d' },
            url: 'https://general-runtime.voiceflow.com',
            versionID: 'production',
          });

          // Tunggu widget Voiceflow muncul di DOM
          const observer = new MutationObserver(() => {
            const vfContainer = document.querySelector('.vf-chat');
            const vfIframe = document.querySelector('iframe[src*="voiceflow"]');

            // CSS fix seperti aksesibilitas
            const fixStyles = () => {
              if (vfContainer) {
                vfContainer.style.position = 'fixed';
                vfContainer.style.bottom = '90px'; // jarak dari bawah (biar tidak nabrak tombol aksesibilitas)
                vfContainer.style.right = '20px';
                vfContainer.style.zIndex = '99999';
                vfContainer.style.transform = 'none';
              }

              if (vfIframe) {
                vfIframe.style.position = 'fixed';
                vfIframe.style.bottom = '90px';
                vfIframe.style.right = '20px';
                vfIframe.style.zIndex = '99999';
                vfIframe.style.transform = 'none';
                vfIframe.style.pointerEvents = 'auto';
                vfIframe.style.transition = 'none';
                vfIframe.style.maxWidth = '100vw';
              }

              // Tambahkan CSS global seperti gaya aksesibilitas
              if (!document.getElementById('vf-fixed-style')) {
                const style = document.createElement('style');
                style.id = 'vf-fixed-style';
                style.innerHTML = `
                  .vf-chat, iframe[src*="voiceflow"] {
                    position: fixed !important;
                    transform: none !important;
                    z-index: 99999 !important;
                    bottom: 90px !important;
                    right: 20px !important;
                    transition: all 0.3s ease-in-out !important;
                  }

                  /* Responsif seperti tombol aksesibilitas */
                  @media (max-width: 768px) {
                    .vf-chat, iframe[src*="voiceflow"] {
                      bottom: 80px !important;
                      right: 16px !important;
                    }
                  }

                  /* Hindari posisi berubah saat scroll */
                  body {
                    overscroll-behavior: none !important;
                    overflow-anchor: none !important;
                  }
                `;
                document.head.appendChild(style);
              }
            };

            if (vfContainer || vfIframe) {
              fixStyles();
              observer.disconnect();
              observerRef.current = null;
            }
          });

          observerRef.current = observer;
          observer.observe(document.body, { childList: true, subtree: true });
        } catch (err) {
          console.warn('Voiceflow init error:', err);
        }
      } else {
        console.warn('Voiceflow library not loaded properly');
      }
    };

    script.onerror = () => console.error('Failed to load Voiceflow script');
    document.body.appendChild(script);

    // Bersihkan observer
    return () => {
      initialized.current = false;
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return null;
}
