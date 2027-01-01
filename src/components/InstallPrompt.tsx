import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

const InstallPrompt: React.FC = () => {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [isDismissed, setIsDismissed] = useState(() => {
    return window.localStorage.getItem('bjp-hp-install-dismissed') === 'true';
  });

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const installApp = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  const dismissPrompt = () => {
    window.localStorage.setItem('bjp-hp-install-dismissed', 'true');
    setIsDismissed(true);
  };

  if (!installEvent || isDismissed) return null;

  return (
    <aside className="fixed bottom-24 left-4 right-4 z-[60] md:bottom-6 md:left-auto md:right-6 md:w-[360px] rounded-2xl border border-orange-100 bg-white p-4 shadow-2xl shadow-gray-900/15">
      <button
        type="button"
        onClick={dismissPrompt}
        aria-label="Dismiss app install prompt"
        className="absolute right-3 top-3 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
      >
        <X size={18} />
      </button>
      <div className="flex items-center gap-3 pr-6">
        <img src="/icons/icon-192.png" alt="" className="h-12 w-12 rounded-xl" />
        <div>
          <p className="text-sm font-semibold text-gray-900">Take BJP HP with you</p>
          <p className="mt-1 text-xs leading-5 text-gray-500">Install the official app for faster access to updates and live events.</p>
        </div>
      </div>
      <button
        type="button"
        onClick={installApp}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-bjp-saffron px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-bjp-darkSaffron focus:outline-none focus:ring-2 focus:ring-bjp-saffron focus:ring-offset-2"
      >
        <Download size={17} />
        Install app
      </button>
    </aside>
  );
};

export default InstallPrompt;
