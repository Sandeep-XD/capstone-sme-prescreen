import { create } from 'zustand';
import {
  createApplication,
  getApplication,
  previewSubmit,
  submitApplication,
  uploadLocal,
  uploadCloudinaryMetadata,
} from '../services/application.service.js';

const useApplicationStore = create((set, get) => ({
  current: null,
  loading: false,
  missing: [],
  invalid: [],
  setCurrent: (app) => set({ current: app }),
  create: async (payload) => {
    set({ loading: true });
    try {
      const app = await createApplication(payload);
      set({ current: app });
      return app;
    } finally {
      set({ loading: false });
    }
  },
  load: async (id) => {
    set({ loading: true });
    try {
      const app = await getApplication(id);
      set({ current: app });
      return app;
    } finally {
      set({ loading: false });
    }
  },
  upload: async ({ applicationId, requirementKey, file, metadata, onUploadProgress }) => {
    if (file) {
      return uploadLocal(applicationId, requirementKey, file, onUploadProgress).then((r) => r.data.data);
    }
    return uploadCloudinaryMetadata(applicationId, requirementKey, metadata).then((r) => r.data.data);
  },
  checkSubmit: async (id) => {
    const res = await previewSubmit(id);
    set({ missing: res.missing || [], invalid: res.invalid || [] });
    return res;
  },
  submit: async (id) => {
    try {
      const res = await submitApplication(id);
      if (res.missing || res.invalid) {
        set({ missing: res.missing || [], invalid: res.invalid || [] });
      }
      return res;
    } catch (err) {
      if (err.response?.status === 400) {
        set({ missing: err.response.data.missing || [], invalid: err.response.data.invalid || [] });
      }
      throw err;
    }
  },
}));

export default useApplicationStore;

