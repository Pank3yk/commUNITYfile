import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import './ReportViolation.css';
import './BottomNav.css';
import { AboutUsNavIcon } from './AboutUs';
import { ProfileAddressMapModal } from './ProfileAddressMapModal';
import { isFirebaseConfigured } from '../firebase/config';
import {
  createReportViolation,
  fetchReportViolationsForUser,
} from '../firebase/reportViolations';

const CATEGORIES = [
  { key: 'traffic', label: 'Traffic/Parking' },
  { key: 'sanitation', label: 'Sanitation' },
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'noise', label: 'Noise' },
];

const VIOLATIONS_BY_CATEGORY = {
  traffic: [
    'Obstruction on sidewalk',
    'Blocking Driveway',
    'Illegal parking',
    'Abandoned Vehicle',
  ],
  sanitation: ['Illegal Dumping', 'Stagnant Water'],
  infrastructure: [
    'Potholes',
    'Broken Street lights',
    'Damaged Sidewalks',
  ],
  noise: [
    'Loud parties (late night)',
    'Construction Outside Working Hours',
  ],
};

const STATUS_BADGE_CLASS = {
  Pending: 'bg-warning text-dark',
  'Under Review': 'bg-info text-dark',
  Resolved: 'bg-success',
  Dismissed: 'bg-secondary',
};

const ReportViolation = ({
  firebaseUser,
  onGoHome,
  onGoProfile,
  onGoAbout,
  onGoNotifications,
  notificationCount = 0,
}) => {
  const [category, setCategory] = useState('traffic');
  const [nature, setNature] = useState('');
  const [evidenceName, setEvidenceName] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [violations, setViolations] = useState([]);
  const [loadError, setLoadError] = useState('');

  const fileInputRef = useRef(null);

  const natureOptions = useMemo(
    () => VIOLATIONS_BY_CATEGORY[category] || [],
    [category]
  );

  useEffect(() => {
    setNature('');
  }, [category]);

  const loadViolations = useCallback(async () => {
    const uid = firebaseUser?.uid;
    if (!uid || !isFirebaseConfigured()) {
      setLoadError('');
      setViolations([]);
      return;
    }
    setLoadError('');
    try {
      const list = await fetchReportViolationsForUser(uid);
      setViolations(list);
    } catch (e) {
      console.error(e);
      setLoadError('Could not load your reports.');
      setViolations([]);
    }
  }, [firebaseUser?.uid]);

  useEffect(() => {
    loadViolations();
  }, [loadViolations]);

  const handleEvidenceClick = () => {
    fileInputRef.current?.click();
  };

  const handleEvidenceChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setEvidenceName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!firebaseUser?.uid) {
      setSubmitError('You must be signed in to submit a report.');
      return;
    }
    if (!isFirebaseConfigured()) {
      setSubmitError('Firebase is not configured.');
      return;
    }
    const categoryLabel =
      CATEGORIES.find((c) => c.key === category)?.label ?? category;
    setSubmitting(true);
    try {
      await createReportViolation(firebaseUser.uid, {
        category: categoryLabel,
        violation: nature,
        evidence: evidenceName ?? '',
        location: locationLabel ?? '',
      });
      setNature('');
      setEvidenceName('');
      setLocationLabel('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      await loadViolations();
    } catch (err) {
      console.error(err);
      setSubmitError(
        err?.message ||
          'Could not save your report. Check Firestore rules and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="reportviolation-page page-fade-in">
      <div className="reportviolation-content">
        <h1 className="reportviolation-title">Report Violation</h1>
        <p className="reportviolation-subtitle">
          Report local issues safely to the proper authorities. Add a real-time
          photo and pin the location so your report can be reviewed quickly.
        </p>

        <div className="reportviolation-card">
          <p className="reportviolation-section-label">New report</p>
          <form onSubmit={handleSubmit}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="d-none"
              onChange={handleEvidenceChange}
            />

            <label className="form-label small fw-semibold text-dark mb-2">
              Category
            </label>
            <div className="reportviolation-chip-row mb-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  className={`btn btn-sm reportviolation-chip ${
                    category === cat.key
                      ? 'btn-dark'
                      : 'btn-outline-secondary'
                  }`}
                  onClick={() => setCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <p className="small text-danger mb-3">
              Note: Images should be taken in real-time to avoid false reports.
            </p>

            <div className="mb-3">
              <label className="form-label small text-muted mb-1">
                Evidence (camera)
              </label>
              <button
                type="button"
                className="form-control text-start py-2 rounded-3"
                onClick={handleEvidenceClick}
              >
                {evidenceName || 'Tap to open camera and capture evidence'}
              </button>
            </div>

            <div className="mb-3">
              <label className="form-label small text-muted mb-1">
                Location
              </label>
              <button
                type="button"
                className="form-control text-start py-2 rounded-3"
                onClick={() => setShowLocationModal(true)}
              >
                {locationLabel || 'Tap to set location on map'}
              </button>
            </div>

            <div className="mb-3">
              <label
                htmlFor="violationNatureSelect"
                className="form-label small text-muted mb-1"
              >
                Nature of violation
              </label>
              <select
                id="violationNatureSelect"
                className="form-select rounded-3"
                value={nature}
                onChange={(e) => setNature(e.target.value)}
                required
              >
                <option value="">Select…</option>
                {natureOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {submitError ? (
              <p className="text-danger small mb-2" role="alert">
                {submitError}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn btn-dark w-100 reportviolation-submit"
              disabled={submitting}
            >
              {submitting ? 'SUBMITTING…' : 'SUBMIT REPORT'}
            </button>
          </form>
        </div>

        <div className="reportviolation-list-section">
          <p className="reportviolation-section-label">Your reports</p>
          {loadError ? (
            <p className="text-danger small">{loadError}</p>
          ) : violations.length === 0 ? (
            <p className="text-muted small mb-0">
              You have no reports yet. Submit one above to track status here.
            </p>
          ) : (
            <ul className="list-unstyled mb-0">
              {violations.map((v) => (
                <li
                  key={v.id}
                  className="card border mb-3 reportviolation-status-item"
                >
                  <div className="card-body py-3 px-3">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <span className="small fw-semibold text-dark">
                        {v.categoryLabel}
                      </span>
                      <span
                        className={`badge rounded-pill ${
                          STATUS_BADGE_CLASS[v.status] || 'bg-secondary'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <p className="small mb-1 text-dark">{v.nature}</p>
                    <p className="small text-muted mb-1">
                      <span className="fw-semibold">Location:</span>{' '}
                      {v.location || '—'}
                    </p>
                    {v.evidenceName ? (
                      <p className="small text-muted mb-1">
                        <span className="fw-semibold">Evidence:</span>{' '}
                        {v.evidenceName}
                      </p>
                    ) : null}
                    <p className="small text-muted mb-0">
                      <span className="fw-semibold">Submitted:</span>{' '}
                      {v.submittedAt}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ProfileAddressMapModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        onPickAddress={(address) => {
          setLocationLabel(address);
          setShowLocationModal(false);
        }}
        title="Violation location"
        hint="Move the pin to where the issue is (or use your current location), then confirm."
        confirmLabel="Use this location"
      />

      <nav className="bottom-nav" aria-label="Main navigation">
        <button
          type="button"
          className="nav-icon-btn nav-icon-active"
          onClick={onGoHome}
          aria-label="Home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </button>
        <button
          type="button"
          className="nav-icon-btn nav-icon-btn-bell"
          onClick={onGoNotifications}
          aria-label="Notifications"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 17h5l-1.4-1.4a2 2 0 0 1-.6-1.4V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5" />
            <path d="M9 17a3 3 0 0 0 6 0" />
          </svg>
          {notificationCount > 0 ? (
            <span className="nav-notification-badge">
              {notificationCount > 99 ? '99+' : notificationCount}
            </span>
          ) : null}
        </button>
        <button
          type="button"
          className="nav-icon-btn"
          onClick={onGoAbout}
          aria-label="About us"
        >
          <AboutUsNavIcon />
        </button>
        <button
          type="button"
          className="nav-icon-btn"
          onClick={onGoProfile}
          aria-label="Profile"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
      </nav>
    </div>
  );
};

export default ReportViolation;
