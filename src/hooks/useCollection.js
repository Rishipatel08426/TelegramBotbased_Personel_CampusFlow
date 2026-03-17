import { useEffect, useState } from 'react';
import { subscribeToCollection } from '../services/firestore';

export function useCollection(collectionName, userId) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setItems([]);
      setLoading(false);
      return undefined;
    }

    const unsubscribe = subscribeToCollection(collectionName, userId, (snapshot) => {
      setItems(snapshot);
      setLoading(false);
    });

    return unsubscribe;
  }, [collectionName, userId]);

  return { items, loading };
}
