import { useState } from 'react';
import { toast } from 'sonner';

export function useOCR() {
  const [isExtracting, setIsExtracting] = useState(false);

  const extractText = async (file: File) => {
    setIsExtracting(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      // Logic to call your AI transformation action
      return { success: true };
    } catch (err) {
      toast.error("Failed to read handwriting. Please ensure the photo is clear.");
      return { success: false };
    } finally {
      setIsExtracting(false);
    }
  };

  return { isExtracting, extractText };
}