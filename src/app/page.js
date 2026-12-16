'use client';
import {
  ErrorBoundary,
  GlobalErrorHandler,
  OfflineBanner,
} from '@/components/error';
import { Nav, Footer } from '@/components/shared';
import { GrainOverlay } from '@/atoms';
import { Hero, Work, Process, Ai, Journey, Skills, Cv, Contact } from '@/views';

export default function Home() {
  return (
    <ErrorBoundary>
      <OfflineBanner />
      <GlobalErrorHandler />
      <GrainOverlay />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Process />
        <Ai />
        <Journey />
        <Skills />
        <Cv />
        <Contact />
      </main>
      <Footer />
    </ErrorBoundary>
  );
}
