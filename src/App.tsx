function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground flex flex-col font-sans select-none">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* Glassmorphic Overlay for ambient darkness */}
      <div className="absolute inset-0 bg-black/40 z-[1] select-none pointer-events-none" />

      {/* Navigation Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="/" 
          className="text-3xl tracking-tight text-foreground transition-opacity hover:opacity-90"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Kai<sup className="text-xs">®</sup>
        </a>

        {/* Nav Links - Hidden on Mobile */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm font-medium text-foreground transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#projects" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Projects</a>
          <a href="#experience" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Experience</a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </nav>

        {/* Navigation CTA */}
        <button className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform duration-200 cursor-pointer">
          Begin Journey
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 md:py-[90px] max-w-7xl mx-auto">
        
        {/* Profile Avatar wrapped in Liquid Glass */}
        <div className="liquid-glass w-28 h-28 md:w-32 md:h-32 rounded-full mb-6 mx-auto flex items-center justify-center p-[2px]">
          <img
            src="/avatar_placeholder.jpg"
            alt="Phạm Tăng Thái (Kai)"
            className="w-full h-full rounded-full object-cover select-none pointer-events-none"
          />
        </div>

        {/* Pre-heading */}
        <span className="text-xs md:text-sm text-muted-foreground uppercase tracking-[0.25em] mb-4 block max-w-xl mx-auto font-medium">
          Phạm Tăng Thái (Kai) — Marketing Executive / Account Executive
        </span>

        {/* Main H1 Heading */}
        <h1 
          className="text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground max-w-5xl mx-auto animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Hành trình <em className="not-italic text-muted-foreground">vạn dặm</em> bắt đầu từ <em className="not-italic text-muted-foreground">một bước chân.</em>
        </h1>

        {/* Subtext */}
        <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay mx-auto font-normal">
          Sinh viên năm 3 QTKD tại APD. Đam mê truyền thông với 2 năm kinh nghiệm thực chiến Content, Video (Freelance Editor) và Sales. GSA 2026. We're designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        {/* Hero CTA Button */}
        <button className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-foreground mt-12 hover:scale-[1.03] transition-transform duration-200 cursor-pointer animate-fade-rise-delay-2">
          Begin Journey
        </button>

      </main>

    </div>
  )
}

export default App
