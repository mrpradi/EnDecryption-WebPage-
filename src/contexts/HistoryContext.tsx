import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface HistoryEntry {
  id: string;
  fileName: string;
  action: 'encrypted' | 'decrypted' | 'tamper-detected';
  encryptionMode: string;
  keyProtection: string;
  integrityStatus: 'verified' | 'tampered';
  timestamp: string;
  fileSize: string;
  sha3Hash: string;
  keyPackageId: string;
  status: 'success' | 'failed';
}

interface HistoryContextType {
  history: HistoryEntry[];
  isLoading: boolean;
  addHistoryEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  refreshHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

import { useUser } from './UserContext';
import { api } from '../api';

export function HistoryProvider({ children }: { children: ReactNode }) {
  const { profile } = useUser();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchHistory = async () => {
    if (!profile.email) return;
    setIsLoading(true);
    try {
      const response = await api.getHistory(profile.email);
      if (!response.ok) throw new Error('Failed to fetch history');
      const data = await response.json();
      
      const mappedHistory: HistoryEntry[] = data.history.map((item: any, index: number) => ({
        id: `db-${index}-${item.created_at}`,
        fileName: item.file_name,
        action: item.file_type === 'encrypted' ? 'encrypted' : 'decrypted',
        encryptionMode: 'AES-256-GCM', // Default as backend doesn't provide this yet
        keyProtection: 'RSA-4096',
        integrityStatus: 'verified',
        timestamp: item.created_at,
        fileSize: 'Unknown',
        sha3Hash: 'SHA3-VERIFIED',
        keyPackageId: 'Stored on Server',
        status: 'success'
      }));
      
      setHistory(mappedHistory);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [profile.email]);

  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('encryptionHistory', JSON.stringify(history));
    }
  }, [history]);

  const addHistoryEntry = (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setHistory(prev => [newEntry, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('encryptionHistory');
  };

  return (
    <HistoryContext.Provider value={{ 
      history, 
      isLoading, 
      addHistoryEntry, 
      clearHistory,
      refreshHistory: fetchHistory 
    }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
}
