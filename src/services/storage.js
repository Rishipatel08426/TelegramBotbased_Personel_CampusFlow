import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase/config';

function delay(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Document upload timed out. Check Firebase Storage setup and try again.')), ms);
  });
}

export async function uploadDocument(userId, file) {
  const fileRef = ref(storage, `documents/${userId}/${Date.now()}-${file.name}`);
  try {
    await Promise.race([uploadBytes(fileRef, file), delay(15000)]);
    return getDownloadURL(fileRef);
  } catch (error) {
    if (error?.code === 'storage/unauthorized') {
      throw new Error('Firebase Storage denied the upload. Check Storage rules and make sure the user is signed in.');
    }

    if (error?.code === 'storage/bucket-not-found') {
      throw new Error('Firebase Storage bucket was not found. Verify VITE_FIREBASE_STORAGE_BUCKET and enable Storage in Firebase.');
    }

    throw error;
  }
}
