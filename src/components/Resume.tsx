import { useEffect, useRef, useState } from 'react';
import { PageLayout, Stack } from '@primer/react';
import './Resume.css';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import {ArrowDownIcon} from '@primer/octicons-react'
import { Button } from '@primer/react-brand';
import NavBar from './NavBar';
import Footer from './Footer';
import resume from '../assets/AsfawHResume2026.pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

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
  document.title = 'Resume';
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageWidth, setPageWidth] = useState(1000);

  // Fit the PDF inside PageLayout's padded content area, up to 1000px
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(Math.min(1000, entry.contentRect.width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <PageLayout className="home-page">
      {NavBar()}
      <PageLayout.Content>
        <div ref={containerRef}>
          <Stack className="resume-content" align="start">
            <Button onClick={handleDownload}><ArrowDownIcon size={18}/> Download</Button>
            <Document file={resume}>
              <Page pageNumber={1} width={pageWidth} />
            </Document>
          </Stack>
        </div>
      </PageLayout.Content>
      {Footer()}
    </PageLayout>

  );
}
export default Resume;