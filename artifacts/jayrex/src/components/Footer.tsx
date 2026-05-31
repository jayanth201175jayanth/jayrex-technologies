export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="flex items-center gap-3">
            <img src="/jx-logo.png" alt="JX Logo" className="w-10 h-10 object-contain opacity-80" />
            <span className="font-display font-bold text-xl tracking-wider text-white">
              JAYREX<span className="text-primary">.</span>
            </span>
          </div>
          
          <div className="flex gap-6">
            <a href="#home" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</a>
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</a>
            <a href="#portfolio" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Portfolio</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Jayrex Technologies. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with precision by</span>
            <span className="text-white font-medium">Jayanth</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
