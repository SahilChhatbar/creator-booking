import { useEffect, useRef, useState } from 'react';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileCompletionModal } from './components/auth/ProfileCompletionModal';
import { AvailabilityScreen } from './components/bookings/AvailabilityScreen';
import { BookingsDashboardScreen } from './components/bookings/BookingsDashboardScreen';
import { BookingsIntroScreen } from './components/bookings/BookingsIntroScreen';
import { UpcomingCallNotification } from './components/bookings/UpcomingCallNotification';
import { PlaceholderDashboardScreen } from './components/dashboard/PlaceholderDashboardScreen';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Toast } from './components/ui';
import { WebsiteCustomizeScreen } from './components/website/WebsiteCustomizeScreen';

const DEFAULT_UPCOMING_NOTIFICATION_CALL = {
  id: 'up-kabir',
  initial: 'K',
  name: 'Kabir Singh',
  callType: 'Video',
  duration: '30 min',
};

export function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'customize' | 'dashboard'
  const [activeModal, setActiveModal] = useState(null); // null | 'auth' | 'profile'
  const [authFlow, setAuthFlow] = useState('auto'); // 'auto' | 'existing' | 'new'
  const [creatorProfile, setCreatorProfile] = useState(null);
  const [activeNavItem, setActiveNavItem] = useState('bookings');
  const [bookingsView, setBookingsView] = useState('intro'); // 'intro' | 'availability' | 'status'
  const [hasConfiguredBookings, setHasConfiguredBookings] = useState(false);
  const [notificationCall, setNotificationCall] = useState(DEFAULT_UPCOMING_NOTIFICATION_CALL);
  const [callPhase, setCallPhase] = useState('scheduled'); // 'scheduled' (C1) | 'window' (C48/C51) | 'live' (C50/C51b)
  const [callAlertOpen, setCallAlertOpen] = useState(false);
  const [callAlertEyebrow, setCallAlertEyebrow] = useState('STARTS IN 10 MIN');
  const [pendingLobbyCallId, setPendingLobbyCallId] = useState(null);
  const [globalToast, setGlobalToast] = useState('');
  const [availabilityDirty, setAvailabilityDirty] = useState(false);
  const [pendingLeaveTarget, setPendingLeaveTarget] = useState(null); // null | { kind: 'nav', item } | { kind: 'preview' } | { kind: 'lobby', callId }

  const windowTimerRef = useRef(null);
  const liveTimerRef = useRef(null);
  const alertTimerRef = useRef(null);
  const globalToastTimerRef = useRef(null);

  const clearCallTimers = () => {
    if (windowTimerRef.current) window.clearTimeout(windowTimerRef.current);
    if (liveTimerRef.current) window.clearTimeout(liveTimerRef.current);
    if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current);
    windowTimerRef.current = null;
    liveTimerRef.current = null;
    alertTimerRef.current = null;
  };

  useEffect(() => {
    return () => {
      clearCallTimers();
      if (globalToastTimerRef.current) window.clearTimeout(globalToastTimerRef.current);
    };
  }, []);

  const showGlobalToast = (message) => {
    if (globalToastTimerRef.current) window.clearTimeout(globalToastTimerRef.current);
    setGlobalToast(message);
    globalToastTimerRef.current = window.setTimeout(() => {
      setGlobalToast('');
      globalToastTimerRef.current = null;
    }, 2800);
  };

  const handleAvailabilitySaved = () => {
    const firstSave = !hasConfiguredBookings;
    setHasConfiguredBookings(true);
    setNotificationCall((prev) => prev || DEFAULT_UPCOMING_NOTIFICATION_CALL);
    if (firstSave) {
      clearCallTimers();
      windowTimerRef.current = window.setTimeout(() => {
        setCallPhase((prev) => (prev === 'scheduled' ? 'window' : prev));
        setCallAlertEyebrow('STARTS IN 10 MIN');
        setCallAlertOpen(true);
        windowTimerRef.current = null;
      }, 5000);
      liveTimerRef.current = window.setTimeout(() => {
        setCallPhase('live');
        setCallAlertOpen(true);
        if (alertTimerRef.current) {
          window.clearTimeout(alertTimerRef.current);
          alertTimerRef.current = null;
        }
        liveTimerRef.current = null;
      }, 11000);
    }
  };

  const handleCycleCallPhase = () => {
    clearCallTimers();
    const nextPhase =
      callPhase === 'scheduled'
        ? 'window'
        : callPhase === 'window'
          ? 'live'
          : 'scheduled';
    setCallPhase(nextPhase);
    if (nextPhase === 'scheduled') {
      setCallAlertOpen(false);
    } else if (nextPhase === 'window') {
      setCallAlertEyebrow('STARTS IN 10 MIN');
      setCallAlertOpen(true);
    } else {
      setCallAlertOpen(true);
    }
  };

  const handleRemindLater = () => {
    setCallAlertOpen(false);
    if (notificationCall) {
      const firstName = notificationCall.name.split(' ')[0];
      showGlobalToast(`Reminder snoozed · we'll notify you 5 min before ${firstName}'s call`);
      if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current);
      alertTimerRef.current = window.setTimeout(() => {
        setCallAlertEyebrow('STARTS IN 5 MIN');
        setCallAlertOpen(true);
        alertTimerRef.current = null;
      }, 5000);
    }
  };

  const executeLeaveTarget = (target, configuredOverride = hasConfiguredBookings) => {
    if (!target) return;
    if (target.kind === 'preview') {
      setScreen('customize');
    } else if (target.kind === 'lobby') {
      setCallAlertOpen(false);
      setActiveNavItem('bookings');
      setBookingsView('status');
      setPendingLobbyCallId(target.callId);
    } else if (target.kind === 'nav') {
      setActiveNavItem(target.item);
      if (target.item === 'bookings') {
        setBookingsView(configuredOverride ? 'status' : 'intro');
      }
    }
  };

  const guardAvailabilityLeave = (target) => {
    if (
      activeNavItem === 'bookings' &&
      bookingsView === 'availability' &&
      availabilityDirty
    ) {
      setPendingLeaveTarget(target);
      return;
    }
    executeLeaveTarget(target);
  };

  const handleOpenLobbyFromAlert = () => {
    if (!notificationCall) return;
    guardAvailabilityLeave({ kind: 'lobby', callId: notificationCall.id });
  };

  const openAuthModal = (flow = 'auto') => {
    setAuthFlow(flow);
    setActiveModal('auth');
  };

  if (screen === 'customize') {
    return (
      <WebsiteCustomizeScreen
        creator={creatorProfile ?? {}}
        onCompleteWebsite={() => {
          setActiveNavItem('bookings');
          setScreen('dashboard');
        }}
        onSkipToDashboard={() => {
          setActiveNavItem('bookings');
          setScreen('dashboard');
        }}
      />
    );
  }

  if (screen === 'dashboard') {
    return (
      <DashboardLayout
        activeItem={activeNavItem}
        onSelectItem={(item) => guardAvailabilityLeave({ kind: 'nav', item })}
        onOpenWebsitePreview={() => guardAvailabilityLeave({ kind: 'preview' })}
        creator={creatorProfile ?? {}}
      >
        {activeNavItem !== 'bookings' ? (
          <PlaceholderDashboardScreen
            activeItem={activeNavItem}
            creator={creatorProfile ?? {}}
          />
        ) : bookingsView === 'availability' ? (
          <AvailabilityScreen
            creator={creatorProfile ?? {}}
            onSaved={handleAvailabilitySaved}
            onDirtyChange={setAvailabilityDirty}
            externalLeaveRequested={Boolean(pendingLeaveTarget)}
            onCancelExternalLeave={() => setPendingLeaveTarget(null)}
            onConfirmExternalLeave={(didSave) => {
              const target = pendingLeaveTarget;
              setPendingLeaveTarget(null);
              executeLeaveTarget(target, didSave || hasConfiguredBookings);
            }}
            onBack={(didSave) =>
              setBookingsView(didSave || hasConfiguredBookings ? 'status' : 'intro')
            }
            onOpenBookingPage={() => setScreen('customize')}
          />
        ) : bookingsView === 'status' || hasConfiguredBookings ? (
          <BookingsDashboardScreen
            onManageAvailability={() => setBookingsView('availability')}
            onViewBrands={() => setActiveNavItem('brands')}
            callPhase={callPhase}
            onCycleCallPhase={handleCycleCallPhase}
            pendingLobbyCallId={pendingLobbyCallId}
            onClearPendingLobby={() => setPendingLobbyCallId(null)}
            onLobbyOpened={() => setCallAlertOpen(false)}
            onUpcomingChange={(nextUpcoming) => {
              const joinable = nextUpcoming.find((item) => item.joinOpen) || null;
              setNotificationCall(joinable);
              if (!joinable) {
                setCallAlertOpen(false);
                clearCallTimers();
              }
            }}
          />
        ) : (
          <BookingsIntroScreen
            onSetupBookings={() => setBookingsView('availability')}
            onSetHoursAndPrices={() => setBookingsView('availability')}
          />
        )}

        <UpcomingCallNotification
          isOpen={callAlertOpen && Boolean(notificationCall)}
          call={notificationCall}
          variant={callPhase === 'live' ? 'live' : 'upcoming'}
          eyebrow={callAlertEyebrow}
          onRemindLater={handleRemindLater}
          onOpenLobby={handleOpenLobbyFromAlert}
          onDismiss={() => setCallAlertOpen(false)}
        />

        <Toast isOpen={Boolean(globalToast)} variant="neutral" message={globalToast} />
      </DashboardLayout>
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
          onLogin={({ value, password }) => {
            if (
              password === 'wrong' ||
              password === 'wrongpass' ||
              password === 'incorrect' ||
              password.length < 6
            ) {
              throw new Error('Incorrect password. Try again or reset it.');
            }
            setCreatorProfile((prev) => ({ ...prev, email: value }));
            setActiveModal('profile');
          }}
          onCreateAccount={({ value }) => {
            setCreatorProfile((prev) => ({ ...prev, email: value }));
            setActiveModal('profile');
          }}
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
            setCreatorProfile((prev) => ({ ...prev, ...profile }));
            setActiveModal(null);
            setScreen('customize');
          }}
        />
      )}
    </div>
  );
}

export default App;
