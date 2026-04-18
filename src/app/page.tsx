import ScrollyCanvas from "@/components/ScrollyCanvas";
import Resume from "@/components/Resume";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* 500vh container handled inside ScrollyCanvas, but we can wrap here or use as designed.
          ScrollyCanvas component has h-[400vh] inline. Let's let it manage its own height. */}
      <ScrollyCanvas />
      
      {/* Resume / Experience details */}
      <Resume />

      {/* Work Grid */}
      <Projects />
      
      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center relative z-20 bg-[#101010]">
        <p className="text-gray-500 font-light text-sm">
          © {new Date().getFullYear()} NAMAN BAINS. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
