import { Button } from '@astryxdesign/core/Button';
import { Figure } from '../components/hairline/Figure';

/** The plug follows the cursor toward the socket and never quite gets there. */
export default function NotFound() {
  return (
    <section className="frame grid-bg relative min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,var(--color-background-body),transparent)]" />
      <div className="pad relative grid min-h-screen items-center gap-6 pb-16 pt-28 md:grid-cols-2">
        <div>
          <p className="mono dim">Error 404</p>
          <h1 className="mt-4 text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.98] tracking-[-0.055em]">No connection to this page.</h1>
          <p className="lede mt-6 max-w-[42ch]">The address is wrong or the page has moved. You can try the plug, but it has never once reached.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button label="Go home" size="lg" variant="primary" href="/#home" />
            <Button label="See projects" size="lg" variant="secondary" href="/projects" />
          </div>
        </div>
        <Figure name="plug" play intensity={1} className="mx-auto max-w-[560px]" />
      </div>
    </section>
  );
}
