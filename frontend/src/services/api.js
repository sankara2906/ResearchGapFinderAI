/**
 * Centralized API service layer.
 * Base URL is /api — proxied by Vite to http://localhost:8080 in development.
 * In production, configure your reverse proxy (nginx/cloud) similarly.
 */

const API_BASE = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL + '/api' : '/api';

// ─── Token / User persistence ──────────────────────────────────────────────
export const getToken  = () => localStorage.getItem('research-gap-token');
export const setToken  = (t) => localStorage.setItem('research-gap-token', t);
export const removeToken = () => localStorage.removeItem('research-gap-token');

export const getUser   = () => {
  const u = localStorage.getItem('research-gap-user');
  return u ? JSON.parse(u) : null;
};
export const setUser   = (u) => localStorage.setItem('research-gap-user', JSON.stringify(u));
export const removeUser = () => localStorage.removeItem('research-gap-user');

// ─── Base request helper ───────────────────────────────────────────────────
const authHeaders = (extra = {}) => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
};

const handleResponse = async (res) => {
  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem('research-gap-token');
    localStorage.removeItem('research-gap-user');
    if (window.location.pathname !== '/') {
      window.location.href = '/';
    }
  }
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      msg = body.message || msg;
    } catch (_) {}
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  // 204 No Content
  if (res.status === 204) return null;
  return res.json();
};

// ─── API object ────────────────────────────────────────────────────────────
export const api = {

  // ── Auth ──────────────────────────────────────────────────────────────────
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await handleResponse(res);
    if (data?.token) {
      setToken(data.token);
      // Backend returns user without passwordHash, safe to persist
      if (data.user) setUser(data.user);
    }
    return data;
  },

  register: async (fullName, email, password) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password }),
    });
    return handleResponse(res);
  },

  logout: async () => {
    const token = getToken();
    if (token) {
      try {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (_) {}
    }
    removeToken();
    removeUser();
  },

  // ── User Profile ─────────────────────────────────────────────────────────
  getUserProfile: async () => {
    const res = await fetch(`${API_BASE}/users/profile`, {
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  // ── Upload ────────────────────────────────────────────────────────────────
  /**
   * Upload a PDF file. Returns { paperId, message }.
   * onProgress(percent: number) is called as data is written.
   */
  upload: async (file, onProgress) => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', file);

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API_BASE}/upload`);

      const token = getToken();
      if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable && onProgress) {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      });

      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(data);
          } else {
            reject(new Error(data.message || `Upload failed (${xhr.status})`));
          }
        } catch (e) {
          reject(new Error('Unexpected server response'));
        }
      };

      xhr.onerror = () => reject(new Error('Network error during upload'));
      xhr.send(formData);
    });
  },

  // ── Analyze ───────────────────────────────────────────────────────────────
  /**
   * Triggers Gemini analysis for a given paper.
   * Returns AnalysisResult { success, analysis: AnalysisResponse, processingTime }
   */
  analyze: async (paperId) => {
    const res = await fetch(`${API_BASE}/analyze`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ paperId }),
    });
    return handleResponse(res);
  },

  // ── Reports ───────────────────────────────────────────────────────────────
  /**
   * Save a completed analysis as a report.
   * Returns the saved Report document with its MongoDB id.
   */
  saveReport: async (reportPayload) => {
    const res = await fetch(`${API_BASE}/report/save`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(reportPayload),
    });
    return handleResponse(res);
  },

  getReport: async (id) => {
    const res = await fetch(`${API_BASE}/report/${id}`, {
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  deleteReport: async (id) => {
    const res = await fetch(`${API_BASE}/report/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    return handleResponse(res);
  },

  /**
   * Download a PDF report. Triggers browser file download automatically.
   */
  downloadReport: async (id, filename = 'Research_Gap_Report.pdf') => {
    const res = await fetch(`${API_BASE}/report/download/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    if (!res.ok) {
      let msg = `Download failed (${res.status})`;
      try { const b = await res.json(); msg = b.message || msg; } catch (_) {}
      throw new Error(msg);
    }
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // ── History ───────────────────────────────────────────────────────────────
  /**
   * Returns HistoryEntry[] from backend:
   *   { id, userId, reportId, paperTitle, analysisDate, status }
   * We normalise each entry so the rest of the frontend can use consistent field names.
   */
  getHistory: async () => {
    const res = await fetch(`${API_BASE}/history`, {
      headers: authHeaders(),
    });
    const data = await handleResponse(res);
    // Normalise HistoryEntry → UI-friendly shape
    return (Array.isArray(data) ? data : []).map(normaliseHistoryEntry);
  },

  deleteHistoryEntry: async (historyId) => {
    const res = await fetch(`${API_BASE}/history/${historyId}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    return handleResponse(res);
  },
};

/**
 * Normalise a backend HistoryEntry to a consistent shape used across the UI.
 * Backend field  →  UI field
 *  paperTitle    →  filename / paperName
 *  analysisDate  →  generatedAt / analyzedAt
 *  reportId      →  reportId (unchanged)
 */
export const normaliseHistoryEntry = (entry) => ({
  // keep originals
  ...entry,
  // aliases used in various UI components
  filename:    entry.paperTitle  || entry.filename    || 'Untitled Paper',
  paperName:   entry.paperTitle  || entry.paperName   || 'Untitled Paper',
  generatedAt: entry.analysisDate || entry.generatedAt || entry.createdAt,
  analyzedAt:  entry.analysisDate || entry.analyzedAt  || entry.createdAt,
  // make sure reportId is always accessible
  reportId:    entry.reportId || entry.id,
  // default confidence if not present
  confidenceScore: entry.confidenceScore ?? 0,
});
