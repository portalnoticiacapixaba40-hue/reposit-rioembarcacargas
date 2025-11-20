
'use client';

import { create } from 'zustand';
import { useEffect }from 'react';
import { useFirebaseApp } from '@/firebase';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

interface LogoUrlState {
  logoUrl: string | null;
  isLoading: boolean;
  error: Error | null;
  setLogoUrl: (url: string | null) => void;
  fetchLogoUrl: (storage: any) => Promise<void>;
}

const useLogoUrlStore = create<LogoUrlState>((set) => ({
  logoUrl: null,
  isLoading: true,
  error: null,
  setLogoUrl: (url) => set({ logoUrl: url, isLoading: false, error: null }),
  fetchLogoUrl: async (storage) => {
    set({ isLoading: true, error: null });
    try {
      const logoRef = ref(storage, 'site/logo');
      const url = await getDownloadURL(logoRef);
      set({ logoUrl: url, isLoading: false });
    } catch (error: any) {
      // It's okay if the logo doesn't exist, we'll use the default SVG
      if (error.code === 'storage/object-not-found') {
        set({ logoUrl: null, isLoading: false });
      } else {
        console.error("Failed to fetch logo:", error);
        set({ error, isLoading: false });
      }
    }
  },
}));

export const useLogoUrl = () => {
    const { logoUrl, isLoading, error, setLogoUrl, fetchLogoUrl } = useLogoUrlStore();
    const firebaseApp = useFirebaseApp();

    useEffect(() => {
        // Only fetch if it hasn't been fetched or there was an error
        if (firebaseApp && logoUrl === null && !isLoading && !error) {
             const storage = getStorage(firebaseApp);
             fetchLogoUrl(storage);
        }
    }, [firebaseApp, logoUrl, isLoading, error, fetchLogoUrl]);
    
    return { logoUrl, isLoading, error, setLogoUrl };
};
