// Marketing Layout
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Smart Secretary | AI Handwriting to Professional PDF',
  description: 'Instantly transform handwritten Swahili or English notes into legal contracts and formal letters.',
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "RayScribe",
    "description": "AI Document Secretary for handwriting-to-digital workflows.",
    "applicationCategory": "BusinessApplication",
    "offers": { "@type": "Offer", "price": "0" },
    "featureList": [
      "Handwritten Swahili to English Translation",
      "Tone Transformation (Legal, Academic, Formal)",
      "Interactive AI Document Chat",
      "Automated PDF Redaction"
    ]
  };

  return (
    <section>
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </section>
  );
}