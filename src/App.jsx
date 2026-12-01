import { useEffect } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Charter from './pages/Charter';
import Checkout from './pages/Checkout';
import BookingDetails from './pages/BookingDetails';
import Track from './pages/Track';
import Account from './pages/Account';
import Destinations from './pages/Destinations';
import Experiences from './pages/Experiences';
import Fleet from './pages/Fleet';
import About from './pages/About';
import Contact from './pages/Contact';
import Policy from './pages/Policy';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Header />
      <main className="w-full flex-1 pt-16 lg:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="charter" element={<Charter />} />
        <Route path="checkout/:aircraftId" element={<Checkout />} />
        <Route path="booking/:ref" element={<BookingDetails />} />
        <Route path="track" element={<Track />} />
        <Route path="account" element={<Account />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="experiences" element={<Experiences />} />
        <Route path="fleet" element={<Fleet />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="policy/:slug" element={<Policy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
