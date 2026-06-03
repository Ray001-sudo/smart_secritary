export function Footer() {
  return (
    <footer className="bg-white border-t py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold mb-4">AI Secretary</h4>
          <ul className="text-sm space-y-2 text-slate-500">
            <li><a href="/dashboard">Handwriting to PDF</a></li>
            <li><a href="/dashboard">Swahili Translator</a></li>
            <li><a href="/dashboard">Legal Rewrite</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">PDF Tools</h4>
          <ul className="text-sm space-y-2 text-slate-500">
            <li><a href="/api/pdf/compress">Compressor</a></li>
            <li><a href="/api/pdf/redact">Redaction</a></li>
            <li><a href="/api/pdf/markdown">PDF to Markdown</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t text-center text-xs text-slate-400">
        Built for the Document Market of 2026. Data is encrypted and deleted hourly.
      </div>
    </footer>
  );
}