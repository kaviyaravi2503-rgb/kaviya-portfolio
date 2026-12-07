import { motion } from 'motion/react';
import { ArrowRight, Box, Layers } from 'lucide-react';
import { HeroNeuralCanvas } from './HeroNeuralCanvas';

interface HeroSectionProps {
  lightweight3D: boolean;
  webglSupported: boolean;
  onToggle3DMode: () => void;
  onWebGLContextLost: () => void;
  onWebGLCapabilityChecked: (supported: boolean) => void;
  isMobile: boolean;
  onExploreWork: () => void;
  onStartProject: () => void;
}

export function HeroSection({
  lightweight3D,
  webglSupported,
  onToggle3DMode,
  onWebGLContextLost,
  onWebGLCapabilityChecked,
  isMobile,
  onExploreWork,
  onStartProject,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050711] pt-24 pb-10"
    >
      {/* 3D WebGL Canvas or Lightweight 2D Fallback */}
      <HeroNeuralCanvas
        lightweightMode={lightweight3D}
        isMobile={isMobile}
        onWebGLContextLost={onWebGLContextLost}
        onWebGLCapabilityChecked={onWebGLCapabilityChecked}
      />

      {/* Contrast Scrim for Left Typography Readability (no backdrop-filter over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050711]/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#050711]/95 lg:via-[#050711]/65 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050711] to-transparent"
      />

      {/* Main Hero Copy Overlay */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Clean unboxed attribution line (zero pill badges, zero pulsing dots) */}
          <p className="mb-4 text-xs sm:text-sm font-medium tracking-wide text-blue-300">
            Kaviya R. <span aria-hidden="true" className="mx-2 text-slate-500">·</span> Agentic AI Engineer &amp; Website Developer
          </p>

          <h1
            className="font-display font-extrabold tracking-tight text-slate-50 text-balance leading-[1.06]"
            style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4.15rem)' }}
          >
            AI Intelligence.{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Scalable Systems.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-slate-100">
            Building Intelligent AI Agents, Automation Systems &amp; Modern Digital Experiences.
          </p>

          <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-slate-300">
            We engineer intelligent AI solutions, automate workflows, and build scalable digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-blue-500/60 hover:bg-slate-800/90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Capabilities Strip & 3D Performance Toggle */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-7xl flex-col gap-6 border-t border-slate-800/80 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs sm:flex sm:flex-wrap sm:items-center sm:gap-8">
          <div className="text-slate-300">
            <span className="font-mono text-blue-400 mr-1.5">01.</span>
            Custom AI Agents
          </div>
          <div className="text-slate-300">
            <span className="font-mono text-violet-400 mr-1.5">02.</span>
            n8n &amp; Gmail Automation
          </div>
          <div className="text-slate-300">
            <span className="font-mono text-indigo-400 mr-1.5">03.</span>
            Modern Web Applications
          </div>
          <div className="text-slate-300">
            <span className="font-mono text-purple-400 mr-1.5">04.</span>
            Voice &amp; Multimodal AI
          </div>
        </div>

        {webglSupported && (
          <button
            type="button"
            onClick={onToggle3DMode}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer sm:self-auto"
          >
            {lightweight3D ? (
              <>
                <Box className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                Enable 3D Scene
              </>
            ) : (
              <>
                <Layers className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                2D Lite Mode
              </>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
