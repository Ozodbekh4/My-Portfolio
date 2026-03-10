import { FooterBackgroundGradient, TextHoverEffect } from '@/components/ui/hover-footer'

const Footer = () => (
  <footer className="py-8 px-4 border-t border-border/50 text-center">
    {/* Text hover effect */}
    <div className="hidden lg:flex h-[25rem] -mt-[100px] -mb-[120px]">
      <TextHoverEffect text="Ozodbek" className="z-50" />
    </div>

    <br />
    <br />

    <p className="text-muted-foreground text-sm">
      © 2026 <span className="gradient-text font-semibold">Ozodbek</span> — Web Developer
    </p>
  </footer>
)

export default Footer
