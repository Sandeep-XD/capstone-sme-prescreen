import api from './api.js';

export const fetchRequirements = (loanType, businessType) =>
  api.get('/requirements', { params: { loanType, businessType } }).then((r) => r.data.data);

export const createApplication = (payload) => api.post('/applications', payload).then((r) => r.data.data);

export const getApplication = (id) => api.get(`/applications/${id}`).then((r) => r.data.data);

export const previewSubmit = (id) => api.get(`/applications/${id}/submit`).then((r) => r.data.data);

export const submitApplication = (id) => api.post(`/applications/${id}/submit`).then((r) => r.data);

export const uploadLocal = (applicationId, requirementKey, file, onUploadProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post(`/applications/${applicationId}/documents/${requirementKey}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress,
  });
};

export const uploadCloudinaryMetadata = (applicationId, requirementKey, meta) =>
  api.post(`/applications/${applicationId}/documents/${requirementKey}`, meta);

export const getUploadParams = (folder) => api.post('/documents/upload-params', { folder }).then((r) => r.data.data);

export const listApplications = () => api.get('/applications').then((r) => r.data.data);

export const staffValidateDocument = (id, status, reason) =>
  api.put(`/documents/${id}/validate`, { status, reason }).then((r) => r.data.data);

export const decideApplication = (id, status, reason) =>
  api.put(`/applications/${id}/decision`, { status, reason }).then((r) => r.data.data);

