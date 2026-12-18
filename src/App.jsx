import { useEffect, useRef, useState } from 'react';
import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileCompletionModal } from './components/auth/ProfileCompletionModal';
import { AvailabilityScreen } from './components/bookings/AvailabilityScreen';
import { BookingsDashboardScreen } from './components/bookings/BookingsDashboardScreen';
import { BookingsIntroScreen } from './components/bookings/BookingsIntroScreen';
import { UpcomingCallNotification } from './components/bookings/UpcomingCallNotification';
import {
  DEFAULT_AVAILABILITY_DATA,
  INITIAL_BOOKING_REQUESTS,
  INITIAL_UPCOMING_CALLS,
} from './components/bookings/bookingDefaults';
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

const VALID_DASHBOARD_SECTIONS = [
  'home',
  'messages',
  'analytics',
  'brands',
  'dm-automation',
  'scheduling',
  'wallet',
  'learn',
];

function DashboardSectionRoute({ creatorProfile }) {
  const { section } = useParams();
  if (!VALID_DASHBOARD_SECTIONS.includes(section)) {
    return <Navigate to="/dashboard/bookings" replace />;
  }
  return (
    <PlaceholderDashboardScreen
      activeItem={section}
      creator={creatorProfile ?? {}}
    />
  );
}

export function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeModal, setActiveModal] = useState(null); // null | 'auth' | 'profile'
  const [authFlow, setAuthFlow] = useState('auto'); // 'auto' | 'existing' | 'new'
  const [creatorProfile, setCreatorProfile] = useState(null);
  const [hasConfiguredBookings, setHasConfiguredBookings] = useState(false);
  const [savedAvailability, setSavedAvailability] = useState(DEFAULT_AVAILABILITY_DATA);
  const [bookingRequests, setBookingRequests] = useState(INITIAL_BOOKING_REQUESTS);
  const [upcomingCalls, setUpcomingCalls] = useState(INITIAL_UPCOMING_CALLS);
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

  const isAvailabilityRoute = location.pathname === '/dashboard/bookings/availability';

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

  const handleAvailabilitySaved = (nextAvailability) => {
    const firstSave = !hasConfiguredBookings;
    if (nextAvailability) {
      setSavedAvailability(nextAvailability);
    }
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
      navigate('/customize');
    } else if (target.kind === 'lobby') {
      setCallAlertOpen(false);
      setPendingLobbyCallId(target.callId);
      navigate('/dashboard/bookings', { state: { view: 'status' } });
    } else if (target.kind === 'nav') {
      if (target.item === 'bookings') {
        navigate(
          '/dashboard/bookings',
          configuredOverride ? { state: { view: 'status' } } : undefined
        );
      } else {
        navigate(`/dashboard/${target.item}`);
      }
    }
  };

  const guardAvailabilityLeave = (target, event) => {
    if (isAvailabilityRoute && availabilityDirty) {
      event?.preventDefault();
      setPendingLeaveTarget(target);
      return;
    }
    if (!event) {
      executeLeaveTarget(target);
    }
  };

  const handleOpenLobbyFromAlert = () => {
    if (!notificationCall) return;
    guardAvailabilityLeave({ kind: 'lobby', callId: notificationCall.id });
  };

  const openAuthModal = (flow = 'auto') => {
    setAuthFlow(flow);
    setActiveModal('auth');
  };

  const landingElement = (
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
            navigate('/customize');
          }}
        />
      )}
    </div>
  );

  const dashboardShellElement = (
    <DashboardLayout
      onSelectItem={(item, event) =>
        guardAvailabilityLeave({ kind: 'nav', item }, event)
      }
      onOpenWebsitePreview={(event) =>
        guardAvailabilityLeave({ kind: 'preview' }, event)
      }
      creator={creatorProfile ?? {}}
    >
      <Outlet />

      <UpcomingCallNotification
        isOpen={
          callAlertOpen &&
          Boolean(notificationCall) &&
          location.pathname !== '/dashboard/bookings'
        }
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

  const bookingsIndexElement =
    hasConfiguredBookings || location.state?.view === 'status' ? (
      <BookingsDashboardScreen
        creator={creatorProfile ?? {}}
        requests={bookingRequests}
        onRequestsChange={setBookingRequests}
        upcoming={upcomingCalls}
        onManageAvailability={() =>
          navigate('/dashboard/bookings/availability', { state: { tabbed: true } })
        }
        onViewBrands={() => navigate('/dashboard/brands')}
        onOpenBookingPage={() => navigate('/customize')}
        callPhase={callPhase}
        onCycleCallPhase={handleCycleCallPhase}
        pendingLobbyCallId={pendingLobbyCallId}
        onClearPendingLobby={() => setPendingLobbyCallId(null)}
        onLobbyOpened={() => setCallAlertOpen(false)}
        onUpcomingChange={(nextUpcoming) => {
          setUpcomingCalls(nextUpcoming);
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
        onSetupBookings={() => navigate('/dashboard/bookings/availability')}
        onSetHoursAndPrices={() => navigate('/dashboard/bookings/availability')}
      />
    );

  const showAvailabilityTabs = Boolean(location.state?.tabbed);

  return (
    <Routes>
      <Route path="/" element={landingElement} />
      <Route
        path="/customize"
        element={
          <WebsiteCustomizeScreen
            creator={creatorProfile ?? {}}
            onCompleteWebsite={() => navigate('/dashboard/bookings')}
            onSkipToDashboard={() => navigate('/dashboard/bookings')}
          />
        }
      />
      <Route path="/dashboard" element={dashboardShellElement}>
        <Route index element={<Navigate to="bookings" replace />} />
        <Route path="bookings" element={bookingsIndexElement} />
        <Route
          path="bookings/availability"
          element={
            <AvailabilityScreen
              creator={creatorProfile ?? {}}
              initialAvailability={savedAvailability}
              showTabs={showAvailabilityTabs}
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
                navigate(
                  '/dashboard/bookings',
                  didSave || hasConfiguredBookings
                    ? { state: { view: 'status' } }
                    : undefined
                )
              }
              onOpenBookingPage={() => navigate('/customize')}
            />
          }
        />
        <Route
          path=":section"
          element={<DashboardSectionRoute creatorProfile={creatorProfile} />}
        />
        <Route path="*" element={<Navigate to="bookings" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
