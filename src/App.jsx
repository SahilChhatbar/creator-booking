import { useState } from 'react';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileCompletionModal } from './components/auth/ProfileCompletionModal';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { WebsiteCustomizeScreen } from './components/website/WebsiteCustomizeScreen';

export function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'customize'
  const [activeModal, setActiveModal] = useState(null); // null | 'auth' | 'profile'
  const [authFlow, setAuthFlow] = useState('auto'); // 'auto' | 'existing' | 'new'
  const [creatorProfile, setCreatorProfile] = useState(null);

  const openAuthModal = (flow = 'auto') => {
    setAuthFlow(flow);
    setActiveModal('auth');
  };

  if (screen === 'customize') {
    return (
      <WebsiteCustomizeScreen
        creator={creatorProfile ?? {}}
        onCompleteWebsite={() => setScreen('landing')}
        onSkipToDashboard={() => setScreen('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar
        onSignInClick={() => openAuthModal('existing')}
        onCtaClick={() => openAuthModal('auto')}
      />
      <main className="flex-1 flex flex-col">
        <Hero onPrimaryClick={() => openAuthModal('auto')} />
      </main>

      {activeModal === 'auth' && (
        <AuthModal
          isOpen
          flow={authFlow}
          onClose={() => setActiveModal(null)}
          onLogin={({ password }) => {
            if (
              password === 'wrong' ||
              password === 'wrongpass' ||
              password === 'incorrect' ||
              password.length < 6
            ) {
              throw new Error('Incorrect password. Try again or reset it.');
            }
            setActiveModal('profile');
          }}
          onCreateAccount={() => setActiveModal('profile')}
          onVerifyOtp={({ code }) => {
            if (code === '000000') {
              throw new Error("That code didn't match. Try again.");
            }
            setActiveModal('profile');
          }}
          onGoogleSignIn={() => setActiveModal('profile')}
          onAppleSignIn={() => setActiveModal('profile')}
        />
      )}

      {activeModal === 'profile' && (
        <ProfileCompletionModal
          isOpen
          onClose={() => setActiveModal(null)}
          onComplete={(profile) => {
            setCreatorProfile(profile);
            setActiveModal(null);
            setScreen('customize');
          }}
        />
      )}
    </div>
  );
}

export default App;
