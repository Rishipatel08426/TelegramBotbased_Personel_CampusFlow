import { useState } from 'react';

export default function DocumentUploader({ onUpload, loading }) {
  const [file, setFile] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!file) return;
    await onUpload(file);
    setFile(null);
    event.target.reset();
  }

  return (
    <form className="rounded-3xl border border-dashed border-white/15 bg-slate-950/40 p-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <input
          className="input cursor-pointer"
          type="file"
          accept=".pdf,image/*"
          onChange={(event) => setFile(event.target.files?.[0] || null)}
          required
        />
        <button className="btn-primary md:min-w-40" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload file'}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-500">Supports PDFs and images. Files are stored in Firebase Storage and synced to Firestore metadata.</p>
    </form>
  );
}
