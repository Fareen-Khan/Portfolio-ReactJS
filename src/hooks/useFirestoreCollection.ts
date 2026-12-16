import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  orderBy,
  query,
  type FirestoreDataConverter,
} from "firebase/firestore/lite";
import { db } from "@/lib/firebase";

type State<T> = { data: T[]; loading: boolean; error: Error | null };

/** Fetches a whole collection once, newest first by `orderField`. */
export function useFirestoreCollection<T>(
  path: string,
  converter: FirestoreDataConverter<T>,
  orderField: string,
): State<T> {
  const [state, setState] = useState<State<T>>({ data: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    const q = query(collection(db, path), orderBy(orderField, "desc")).withConverter(converter);

    getDocs(q)
      .then((snap) => {
        if (!cancelled) setState({ data: snap.docs.map((d) => d.data()), loading: false, error: null });
      })
      .catch((error: Error) => {
        console.error(`Failed to load "${path}"`, error);
        if (!cancelled) setState({ data: [], loading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, [path, converter, orderField]);

  return state;
}
