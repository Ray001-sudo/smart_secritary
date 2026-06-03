// Dashboard Main Page
'use client';

import { useState, useTransition } from 'react';
import { transformDocument } from '@/actions/ai-transform';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { processDocument } from "@/actions/ai-transform";


export default function Workspace() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);

  async function handleAction(formData: FormData) {
    startTransition(async () => {
      const data = await transformDocument(formData);
      setResult(data.text);
    });
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Input Control */}
        <section className="space-y-6">
          <Card className="p-6">
            <form action={handleAction} className="space-y-4">
              <div className="group relative border-2 border-dashed border-slate-300 rounded-xl p-10 text-center hover:bg-slate-50 transition">
                <input type="file" name="image" accept="image/*" required className="absolute inset-0 opacity-0 cursor-pointer" />
                <p className="text-slate-500">Click to upload or drag & drop scan</p>
              </div>
              
              <select name="tone" className="w-full border p-3 rounded-lg bg-white">
                <option value="Formal">Formal Executive</option>
                <option value="Legal">Legal/Official</option>
                <option value="Academic">Academic Paper</option>
              </select>

              <Button type="submit" disabled={isPending} className="w-full h-12 text-lg">
                {isPending ? "AI is processing..." : "Transform Handwriting"}
              </Button>
            </form>
          </Card>
        </section>

        {/* Right: Smart Output & Utilities */}
        <section>
          {result ? (
            <Tabs defaultValue="document">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="document">Document</TabsTrigger>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="study">Study Aids</TabsTrigger>
              </TabsList>

              <TabsContent value="document" className="mt-4">
                <Card className="p-6 bg-white min-h-[400px]">
                  <div className="prose prose-blue max-w-none whitespace-pre-wrap font-serif">
                    {result}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="chat" className="mt-4">
                {/* AI Chat Component would go here */}
                <Card className="p-6 text-center text-slate-400">
                  Ask questions about this document...
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="h-full border-2 border-slate-100 rounded-xl flex items-center justify-center text-slate-300 italic">
              Upload a scan to begin...
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
