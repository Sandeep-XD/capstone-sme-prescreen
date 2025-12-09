import { useState } from 'react';
import useApplicationStore from '../store/applicationStore.js';
import { getUploadParams } from '../services/application.service.js';
import useAuthStore from '../store/authStore.js';

const STORAGE_MODE = import.meta.env.VITE_STORAGE_MODE || 'local';

function FileUploader({ applicationId, requirementKey, onUploadComplete }) {
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const upload = useApplicationStore((s) => s.upload);
  const { user } = useAuthStore();

  const handleLocalUpload = async (file) => {
    setUploading(true);
    const res = await upload({
      applicationId,
      requirementKey,
      file,
      onUploadProgress: (evt) => {
        if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100));
      },
    });
    setUploading(false);
    setProgress(0);
    onUploadComplete?.(res);
  };

  const handleCloudUpload = async (file) => {
    setUploading(true);
    const folder = `applications/${applicationId}/${requirementKey}`;
    const params = await getUploadParams(folder);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    formData.append('timestamp', params.timestamp);
    formData.append('api_key', params.apiKey);
    formData.append('signature', params.signature);

    const cloudUrl = `https://api.cloudinary.com/v1_1/${params.cloudName}/auto/upload`;
    const response = await fetch(cloudUrl, {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();
    await upload({ applicationId, requirementKey, metadata: data });
    setUploading(false);
    setProgress(0);
    onUploadComplete?.(data);
  };

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!user) return;
    if (STORAGE_MODE === 'cloudinary') {
      await handleCloudUpload(file);
    } else {
      await handleLocalUpload(file);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-sm hover:border-indigo-400">
        <input type="file" className="hidden" onChange={onFileChange} disabled={uploading} />
        <span className="font-medium text-indigo-600">{uploading ? 'Uploading...' : 'Upload file'}</span>
      </label>
      {uploading && (
        <div className="h-2 rounded-full bg-slate-200">
          <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
}

export default FileUploader;

