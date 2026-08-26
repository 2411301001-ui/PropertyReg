const API_BASE = '/api';

export async function fetchProperties(params = {}) {
  const query = new URLSearchParams();
  if (params.query) query.append('query', params.query);
  if (params.district) query.append('district', params.district);
  if (params.state) query.append('state', params.state);
  if (params.type) query.append('type', params.type);

  const res = await fetch(`${API_BASE}/properties?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export async function fetchPropertyById(id) {
  const res = await fetch(`${API_BASE}/properties/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to fetch property details');
  return res.json();
}

export async function fetchApplications() {
  const res = await fetch(`${API_BASE}/applications`);
  if (!res.ok) throw new Error('Failed to fetch applications');
  return res.json();
}

export async function submitApplication(data) {
  const res = await fetch(`${API_BASE}/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to submit application');
  return res.json();
}

export async function fetchDocuments(params = {}) {
  const query = new URLSearchParams();
  if (params.propertyId) query.append('propertyId', params.propertyId);
  if (params.docType) query.append('docType', params.docType);

  const res = await fetch(`${API_BASE}/documents?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch documents');
  return res.json();
}

export async function uploadDocument(data) {
  const res = await fetch(`${API_BASE}/documents/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to upload document');
  return res.json();
}

export async function verifyIdentity(data) {
  const res = await fetch(`${API_BASE}/verify/identity`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Identity verification failed');
  }
  return res.json();
}

export async function calculateStampDuty(data) {
  const res = await fetch(`${API_BASE}/calculator/stamp-duty`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to calculate stamp duty');
  return res.json();
}

export async function fetchCertificate(id) {
  const res = await fetch(`${API_BASE}/certificates/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to fetch certificate');
  return res.json();
}

export async function fetchPortalStats() {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error('Failed to fetch portal stats');
  return res.json();
}
