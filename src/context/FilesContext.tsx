import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface SavedFile {
  id: string;
  name: string;
  size: string;
  date: string;
  encrypted: boolean;
  encryptionKey?: string;
  encryptedContent?: string;
}

interface FilesContextType {
  files: SavedFile[];
  addFile: (file: SavedFile) => void;
  removeFile: (id: string) => void;
  clearAllFiles: () => void;
}

const FilesContext = createContext<FilesContextType | undefined>(undefined);

export function FilesProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<SavedFile[]>(() => {
    // Load files from localStorage on initial render
    const savedFiles = localStorage.getItem('encryptedFiles');
    return savedFiles ? JSON.parse(savedFiles) : [];
  });

  // Save to localStorage whenever files change
  useEffect(() => {
    localStorage.setItem('encryptedFiles', JSON.stringify(files));
  }, [files]);

  const addFile = (file: SavedFile) => {
    setFiles(prev => [file, ...prev]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const clearAllFiles = () => {
    setFiles([]);
    localStorage.removeItem('encryptedFiles');
  };

  return (
    <FilesContext.Provider value={{ files, addFile, removeFile, clearAllFiles }}>
      {children}
    </FilesContext.Provider>
  );
}

export function useFiles() {
  const context = useContext(FilesContext);
  if (!context) {
    throw new Error('useFiles must be used within FilesProvider');
  }
  return context;
}
