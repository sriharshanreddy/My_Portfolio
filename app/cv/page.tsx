import { ArrowLeft, Download } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CVPage() {
  const cvPdfPath = '/M_CV.pdf'

  return (
    <main className="min-h-screen pt-20 sm:pt-24 pb-10 sm:pb-12 bg-background flex flex-col items-center">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-col h-[calc(100vh-9rem)] sm:h-[calc(100vh-8rem)]">
        {/* Header with back button and download icon */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
          <Button variant="ghost" asChild className="w-full sm:w-auto justify-center sm:justify-start hover:bg-secondary">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>

          <Button className="w-full sm:w-auto glow-primary bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href={cvPdfPath} download="Sriharshan_Reddy_CV.pdf" type="application/pdf">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </div>

        {/* PDF container - native browser PDF rendering keeps text/images sharp at all zoom levels */}
        <div className="flex-1 w-full bg-card rounded-xl border border-border shadow-lg overflow-hidden">
          <iframe
            src={`${cvPdfPath}#view=FitH&zoom=page-width`}
            title="Sriharshan Reddy CV"
            className="h-full w-full"
          />
        </div>

        <p className="mt-3 text-center text-xs sm:text-sm text-muted-foreground px-2">
          If the preview does not load on your browser, use the{' '}
          <a href={cvPdfPath} download="Sriharshan_Reddy_CV.pdf" className="underline underline-offset-4">
            direct high-quality PDF download
          </a>
          .
        </p>
      </div>
    </main>
  )
}
