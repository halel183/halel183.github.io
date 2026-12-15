import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { PageLayout, Stack } from '@primer/react';
import './Resume.css';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import {ArrowDownIcon} from '@primer/octicons-react'
import { Button, Heading } from '@primer/react-brand';
import NavBar from './NavBar';
import Footer from './Footer';
import resume from '../assets/AsfawHResume2026.pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const pdfFallback = (
  <p>Couldn't display the resume here. <a href={resume}>Open the PDF</a></p>
);

// pdf.js throws during render in browsers it doesn't support, which would otherwise take down the page
class PdfErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? pdfFallback : this.props.children;
  }
}

function handleDownload(event: React.MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
  const link = document.createElement('a');
  link.href = resume;
  link.download = 'AsfawHResume2026.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function Resume() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(1000);

  // Fit the PDF inside PageLayout's padded content area, up to 1000px
  useEffect(() => {
    document.title = 'resume';
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(Math.min(1000, entry.contentRect.width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <PageLayout>
      <PageLayout.Header>
        {NavBar()}
        <Heading as="h1" aria-label="Title" className="title">
          resume
        </Heading>
      </PageLayout.Header>
      <PageLayout.Content>
        <div ref={containerRef}>
          <Stack className="resume-content" align="start">
            <Button onClick={handleDownload}><ArrowDownIcon size={18}/> Download</Button>
            <PdfErrorBoundary>
              <Document file={resume} error={pdfFallback}>
                <Page pageNumber={1} width={pageWidth} />
              </Document>
            </PdfErrorBoundary>
          </Stack>
        </div>
      </PageLayout.Content>
      {Footer()}
    </PageLayout>

  );
}
export default Resume;