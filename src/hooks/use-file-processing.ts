// File Processing Hook
import { useState } from 'react';
import { transformDocument } from '@/actions/ai-transform';
import { toast } from 'sonner';

export function useFileProcessing() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedText, setProcessedText] = useState<string | null>(null);

  const processFile = async (formData: FormData) => {
    setIsProcessing(true);
    try {
      const result = await transformDocument(formData);
      if (result.success) {
        setProcessedText(result.text);
        toast.success("Document analyzed successfully!");
      } else {
        toast.error(result.error || "Processing failed");
      }
    } catch (error) {
      toast.error("A system error occurred.");
    } finally {
      setIsProcessing(false);
    }
  };

  return { isProcessing, processedText, processFile };
}