import { LenisProvider } from "@/components/motion/lenis-provider";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <ScrollProgress />
      {children}
    </LenisProvider>
  );
}
