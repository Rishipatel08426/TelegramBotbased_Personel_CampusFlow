import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS } from '../firebase/collections';

export async function createOrUpdateUserProfile(user, phone = '') {
  const userRef = doc(db, COLLECTIONS.USERS, user.uid);
  await setDoc(
    userRef,
    {
      id: user.uid,
      name: user.displayName || user.email?.split('@')[0] || 'Student',
      email: user.email || '',
      phone,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function addTask(task) {
  return addDoc(collection(db, COLLECTIONS.TASKS), {
    ...task,
    status: task.status || 'pending',
    reminder24Sent: false,
    reminder12Sent: false,
    reminder1Sent: false,
    createdAt: serverTimestamp(),
  });
}

export async function updateTask(taskId, payload) {
  return updateDoc(doc(db, COLLECTIONS.TASKS, taskId), payload);
}

export async function deleteTask(taskId) {
  return deleteDoc(doc(db, COLLECTIONS.TASKS, taskId));
}

export async function addNote(note) {
  return addDoc(collection(db, COLLECTIONS.NOTES), {
    ...note,
    createdAt: serverTimestamp(),
  });
}

export async function addEvent(event) {
  return addDoc(collection(db, COLLECTIONS.EVENTS), {
    ...event,
    createdAt: serverTimestamp(),
  });
}

export async function addDocument(documentItem) {
  return addDoc(collection(db, COLLECTIONS.DOCUMENTS), {
    ...documentItem,
    createdAt: serverTimestamp(),
  });
}

export function subscribeToCollection(collectionName, userId, callback) {
  // Realtime listeners keep the dashboard and WhatsApp-triggered changes in sync.
  const baseQuery = query(collection(db, collectionName), where('userId', '==', userId));
  const orderedQuery = query(baseQuery, orderBy('createdAt', 'desc'));

  const mapSnapshot = (snapshot) => {
    const items = snapshot.docs
      .map((item) => ({
        id: item.id,
        ...item.data(),
      }))
      .sort((left, right) => {
        const leftTime = left.createdAt?.seconds || 0;
        const rightTime = right.createdAt?.seconds || 0;
        return rightTime - leftTime;
      });

    callback(items);
  };

  let fallbackUnsubscribe = null;

  const unsubscribe = onSnapshot(
    orderedQuery,
    mapSnapshot,
    (error) => {
      console.error(`CampusFlow ordered ${collectionName} subscription failed, using fallback query:`, error);
      if (!fallbackUnsubscribe) {
        fallbackUnsubscribe = onSnapshot(baseQuery, mapSnapshot);
      }
    },
  );

  return () => {
    unsubscribe();
    if (fallbackUnsubscribe) {
      fallbackUnsubscribe();
    }
  };
}
