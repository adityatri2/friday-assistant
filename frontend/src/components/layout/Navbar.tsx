import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../../lib/constants';
import { fadeIn } from '../../lib/motion';

interface NavbarProps {
  connected: boolean;
  loading: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function Navbar({ connected, loading, onConnect, onDisconnect }: NavbarProps) {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar-inner">
        {/* Logo */}
        <div className="nav-logo">
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 12px var(--cyan)', marginRight: 6 }} />
          FRIDAY <span className="nav-logo-slash">/v1.0</span>
        </div>

        {/* Links */}
        <div className="nav-links">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-actions">
          <AnimatePresence mode="wait">
            {connected ? (
              <motion.button
                key="disconnect"
                className="btn-end-session"
                onClick={onDisconnect}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                ✕ End Session
              </motion.button>
            ) : (
              <motion.div
                key="connect-actions"
                style={{ display: 'flex', gap: 8 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button className="btn btn-ghost" style={{ padding: '8px 18px', fontSize: '0.8rem' }}>
                  Sign in
                </button>
                <button
                  id="navbar-initiate"
                  className="btn btn-primary"
                  style={{ padding: '8px 18px', fontSize: '0.8rem' }}
                  onClick={onConnect}
                  disabled={loading}
                >
                  {loading && <span className="spinner" style={{ borderTopColor: '#000', borderColor: 'rgba(0,0,0,0.15)' }} />}
                  {loading ? 'Connecting...' : 'Initiate'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}
