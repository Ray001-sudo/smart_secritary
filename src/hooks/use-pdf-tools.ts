import { useState } from 'react';
import { redactPII } from '@/actions/pdf-utils';
import { toast } from 'sonner';

export function usePDFTools() {
  const [isRedacting, setIsRedacting] = useState(false);

  const autoRedact = async (text: string) => {
    setIsRedacting(true);
    try {
      const result = await redactPII(text);
      if (result.success) {
        toast.success("Sensitive information masked.");
        return result.redactedText;
      }
    } catch (e) {
      toast.error("Redaction engine failed.");
    } finally {
      setIsRedacting(false);
    }
    return text;
  };

  return { isRedacting, autoRedact };
}