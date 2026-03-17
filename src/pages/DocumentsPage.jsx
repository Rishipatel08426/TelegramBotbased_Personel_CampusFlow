import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import DocumentUploader from '../components/DocumentUploader';
import { COLLECTIONS } from '../firebase/collections';
import { useAuth } from '../context/AuthContext';
import { useCollection } from '../hooks/useCollection';
import { addDocument } from '../services/firestore';
import { uploadDocument } from '../services/storage';

export default function DocumentsPage() {
  const { user } = useAuth();
  const { items: documents } = useCollection(COLLECTIONS.DOCUMENTS, user?.uid);
  const [loading, setLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');

  async function handleUpload(file) {
    setLoading(true);
    setUploadMessage('');
    try {
      const fileUrl = await uploadDocument(user.uid, file);
      await addDocument({
        userId: user.uid,
        fileName: file.name,
        fileUrl,
      });
      setUploadMessage('Document uploaded successfully.');
    } catch (error) {
      setUploadMessage(error.message || 'Document upload failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Documents"
        title="Store PDFs and images for quick retrieval"
        description="Uploads go to Firebase Storage and the metadata is saved to Firestore so the web app and WhatsApp workflow can list the same documents."
      />

      <DocumentUploader onUpload={handleUpload} loading={loading} />
      {uploadMessage ? <p className="mt-4 text-sm text-slate-300">{uploadMessage}</p> : null}

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {documents.map((documentItem) => (
          <div key={documentItem.id} className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
            <p className="truncate text-lg font-semibold text-white">{documentItem.fileName}</p>
            <a
              href={documentItem.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-brand-300"
            >
              Open file <ExternalLink size={14} />
            </a>
          </div>
        ))}
        {!documents.length ? <p className="text-sm text-slate-500">No documents uploaded yet.</p> : null}
      </div>
    </div>
  );
}
