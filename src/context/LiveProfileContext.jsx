import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  certifications as fallbackCertifications,
  featuredProjects as fallbackProjects,
  profile as fallbackProfile,
} from '../data/portfolio.js';

const LIVE_PROFILE_URL = 'https://ravnoor-1407.github.io/ravnoor-1407/data/profile.json';

const normUrl = (u) => String(u || '').trim().replace(/\/+$/, '').toLowerCase();
const driveId = (u) => (String(u || '').match(/\/d\/([a-zA-Z0-9_-]+)/) || [])[1] || '';

const LiveProfileContext = createContext({
  profile: fallbackProfile,
  projects: fallbackProjects,
  certifications: fallbackCertifications,
});

function mergeProjects(localProjects, remoteProjects) {
  if (!Array.isArray(remoteProjects) || !remoteProjects.length) return localProjects;
  const seen = new Set(localProjects.map((p) => normUrl(p.repoUrl)));
  const extras = [];

  for (const r of remoteProjects) {
    if (!r?.repoUrl || seen.has(normUrl(r.repoUrl))) continue;
    // Skip Video Portfolio itself inside its own project showcase
    if (normUrl(r.repoUrl).includes('student-video-portfolio')) continue;
    seen.add(normUrl(r.repoUrl));
    extras.push({
      kicker: r.kicker || 'PROJECT · AUTO-SYNCED',
      title: r.title,
      description: `${r.detail1 || ''} ${r.detail2 || ''}`.trim() || r.tagline || '',
      tags: Array.isArray(r.chips) ? r.chips : [],
      metrics: Array.isArray(r.metrics)
        ? r.metrics.map(([v, l]) => `${v} ${l}`).join(' · ')
        : 'Synced from GitHub',
      repoUrl: r.repoUrl,
      ...(r.demoUrl ? { demoUrl: r.demoUrl } : {}),
    });
  }

  return extras.length ? [...localProjects, ...extras] : localProjects;
}

function mergeCertifications(localCerts, remoteCerts) {
  if (!Array.isArray(remoteCerts) || !remoteCerts.length) return localCerts;
  const seenIds = new Set(localCerts.map((c) => driveId(c.pdfUrl)).filter(Boolean));
  const seenUrls = new Set(localCerts.map((c) => normUrl(c.pdfUrl)));
  const extras = [];

  for (const r of remoteCerts) {
    if (!r?.pdfUrl) continue;
    const fid = driveId(r.pdfUrl);
    if ((fid && seenIds.has(fid)) || seenUrls.has(normUrl(r.pdfUrl))) continue;
    if (fid) seenIds.add(fid);
    seenUrls.add(normUrl(r.pdfUrl));
    extras.push({
      id: r.id || String(localCerts.length + extras.length + 1).padStart(2, '0'),
      category: r.category || `${String(r.issuer || 'CERT').split(/\s+/)[0].toUpperCase()} · CERT`,
      title: r.name || r.title,
      issuer: r.issuer || 'Verified Credential',
      date: r.date || '',
      pdfUrl: r.pdfUrl,
    });
  }

  return extras.length ? [...localCerts, ...extras] : localCerts;
}

export function LiveProfileProvider({ children }) {
  const [state, setState] = useState({
    profile: fallbackProfile,
    projects: fallbackProjects,
    certifications: fallbackCertifications,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    fetch(LIVE_PROFILE_URL, { signal: controller.signal, cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (!remote) return;
        const mergedProjects = mergeProjects(fallbackProjects, remote.projects);
        const mergedCerts = mergeCertifications(fallbackCertifications, remote.certifications);
        const mergedStats = fallbackProfile.stats.map((s) =>
          s.label === 'PDF Proofs' ? { ...s, value: String(mergedCerts.length) } : s
        );

        setState({
          profile: { ...fallbackProfile, stats: mergedStats },
          projects: mergedProjects,
          certifications: mergedCerts,
        });
      })
      .catch(() => {
        // Silently stay on local portfolio.js fallback
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return <LiveProfileContext.Provider value={state}>{children}</LiveProfileContext.Provider>;
}

export function useLiveProfile() {
  return useContext(LiveProfileContext);
}
