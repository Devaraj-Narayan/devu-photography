<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>i.g_devu photography | Visual Storytelling</title>
  <!-- Tailwind CSS for responsive utilities -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Cormorant Garamond / Playfair Display & Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&family=Playfair+Display:wght@400;500&display=swap"
    rel="stylesheet"
  />
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            wine: {
              DEFAULT: '#3D0F1C',
              deep: '#2B0A13',
              darkest: '#1C050C',
              soft: '#541628',
            },
            beige: {
              DEFAULT: '#EAE0CE',
              light: '#F5EFE4',
              muted: '#CFC2AA',
            },
          },
          fontFamily: {
            serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['Inter', 'system-ui', 'sans-serif'],
          },
        },
      },
    };
  </script>
  <!-- Your External Stylesheet -->
  <link rel="stylesheet" href="style.css?v=15" />
</head>
<body class="bg-wine-deep text-beige-light antialiased selection:bg-beige selection:text-wine-deep">

  <!-- ==================== FIXED HEADER ==================== -->
  <header class="glass-header fixed top-0 left-0 right-0 z-50 w-full">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">

      <!-- Top Left: Rounded-Square Logo Badge + Stacked Brand Name -->
      <a href="#home" class="group flex items-center gap-3.5 focus:outline-none sm:gap-4">
        <div class="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-[#F5EFE4] shadow-md sm:h-13 sm:w-13">
          <img
            src="devu-logo.png"
            alt="i.g_devu Photography Logo"
            class="brand-logo-badge h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <!-- Stacked Typography: i.g_devu / PHOTOGRAPHY -->
        <div class="flex flex-col leading-none">
          <span class="font-serif text-xl font-normal tracking-wide text-beige-light sm:text-2xl">
            i.g_devu
          </span>
          <span class="mt-1 text-[9px] font-normal uppercase tracking-[0.32em] text-beige/85 sm:text-[10px]">
            Photography
          </span>
        </div>
      </a>

      <!-- Top Right: Navigation Links -->
      <nav class="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Primary Navigation">
        <a href="#portfolio" class="nav-link text-xs font-normal uppercase tracking-[0.2em] text-beige transition-colors hover:text-beige-light">Portfolio</a>
        <a href="#about" class="nav-link text-xs font-normal uppercase tracking-[0.2em] text-beige transition-colors hover:text-beige-light">About</a>
        <a href="#services" class="nav-link text-xs font-normal uppercase tracking-[0.2em] text-beige transition-colors hover:text-beige-light">Services</a>
        <a href="#contact" class="nav-link text-xs font-normal uppercase tracking-[0.2em] text-beige transition-colors hover:text-beige-light">Contact</a>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        id="mobileMenuBtn"
        type="button"
        aria-label="Toggle menu"
        aria-expanded="false"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige/30 text-beige-light transition hover:bg-beige/10 md:hidden"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </div>

    <!-- Mobile Dropdown -->
    <div id="mobileMenu" class="hidden border-t border-beige/15 bg-wine-deep/95 px-6 py-4 backdrop-blur-lg md:hidden">
      <nav class="flex flex-col space-y-4">
        <a href="#portfolio" class="text-sm uppercase tracking-[0.2em] text-beige hover:text-beige-light">Portfolio</a>
        <a href="#about" class="text-sm uppercase tracking-[0.2em] text-beige hover:text-beige-light">About</a>
        <a href="#services" class="text-sm uppercase tracking-[0.2em] text-beige hover:text-beige-light">Services</a>
        <a href="#contact" class="text-sm uppercase tracking-[0.2em] text-beige hover:text-beige-light">Contact</a>
      </nav>
    </div>
  </header>

  <!-- ==================== SLIDE 1: HERO SECTION (100vh Side-by-Side) ==================== -->
  <main
    id="home"
    class="hero-bg relative flex min-h-screen w-full items-center px-3 pt-24 pb-16 sm:px-5 lg:h-screen lg:min-h-[620px] lg:px-6 lg:pt-20 lg:pb-10"
  >
    <div class="grain-overlay absolute inset-0"></div>

    <div class="hero-grid relative z-10">
      <!-- LEFT COLUMN: Typography & CTA -->
      <div class="flex flex-col items-start text-left">
        <p id="heroEyebrowText" class="animate-fade-up delay-1 text-[11px] font-normal uppercase tracking-[0.25em] text-beige-muted sm:text-xs">
          PHOTOGRAPHY &middot; BENGALURU &middot; AVAILABLE FOR BOOKINGS
        </p>

        <h1 id="heroHeadlineText" class="animate-fade-up delay-2 mt-4 font-serif text-5xl font-normal leading-[1.02] tracking-tight text-beige-light sm:text-6xl lg:text-[4.6rem] xl:text-[5.25rem]">
          YOUR<br />
          STORY,<br />
          <span class="text-orange-400">THROUGH</span><br />
          MY LENS
        </h1>

        <p id="heroSubtitleText" class="animate-fade-up delay-3 mt-5 max-w-md text-sm font-light leading-relaxed text-beige-muted sm:text-[15px] sm:leading-[1.7]">
          We capture the little details, genuine emotions and unforgettable moments that make your story yours.
        </p>

        <div class="animate-fade-up delay-4 mt-7">
          <a
            href="#portfolio"
            class="group inline-flex items-center gap-3 rounded-sm bg-beige px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-wine-deep transition-all duration-300 hover:bg-beige-light hover:shadow-lg"
          >
            <span>Explore the Portfolio</span>
            <span class="inline-block text-sm leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">&#8599;</span>
          </a>
        </div>
      </div>

      <!-- RIGHT COLUMN: Prominent Framed 5-Photo Automatic Slideshow -->
      <div class="animate-fade-up delay-3 w-full">
        <div
          id="heroSlideshow"
          class="slideshow-frame"
          aria-roledescription="carousel"
          aria-label="Featured Photography Slideshow"
        >
          <div class="slide-item active" style="background: radial-gradient(circle at 65% 40%, #5c162a 0%, #2B0A13 60%, #19040A 100%);">
            <img src="https://res.cloudinary.com/jng8rx7w/image/upload/v1798473671/photo12.jpg" alt="Live Concert Frames" onerror="this.style.display='none';" />
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
          </div>
          <div class="slide-item" style="background: radial-gradient(circle at 65% 40%, #5c162a 0%, #2B0A13 60%, #19040A 100%);">
            <img src="https://res.cloudinary.com/jng8rx7w/image/upload/v1798473352/photo002.jpg" alt="Celebrity Frames" onerror="this.style.display='none';" />
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
          </div>
          <div class="slide-item" style="background: radial-gradient(circle at 30% 30%, #7a2c38 0%, #421220 55%, #1E070E 100%);">
            <img src="https://res.cloudinary.com/jng8rx7w/image/upload/v1798470750/2025_03_27_17_14_IMG_7936.jpg" alt="Modern Bridal Frames" onerror="this.style.display='none';" />
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
          </div>
          <div class="slide-item" style="background: radial-gradient(circle at 40% 25%, #691a30 0%, #360D19 55%, #1A050B 100%);">
            <img src="https://res.cloudinary.com/jng8rx7w/image/upload/v1798474710/photo07.jpg" alt="Cultural Frames" onerror="this.style.display='none';" />
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
          </div>
          <div class="slide-item" style="background: radial-gradient(circle at 50% 60%, #521829 0%, #2B0A13 58%, #160409 100%);">
            <img src="nature/YOUR_NATURE_IMAGE.jpg" alt="Moody Landscapes" onerror="this.style.display='none';" />
            <div class="absolute inset-0 bg-gradient-to-t from-wine-darkest/90 via-wine-darkest/20 to-transparent"></div>
          </div>

          <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
            <div class="mb-3 flex items-end justify-between gap-4">
              <div>
                <p id="slideCounter" class="hidden text-[10px] font-medium uppercase tracking-[0.26em] text-beige">01 / 05</p>
                <p id="slideCaption" class="mt-0.5 font-serif text-xl tracking-wide text-beige-light sm:text-2xl">Live Concert Frames</p>
              </div>
              <span id="slideshowStatus" class="hidden rounded-full border border-beige/30 bg-wine-darkest/50 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-beige-muted backdrop-blur-sm">Auto &middot; 2s</span>
            </div>
            <div class="pointer-events-auto grid grid-cols-5 gap-2" id="slideBars" aria-label="Slide progress indicators">
              <button type="button" data-index="0" aria-label="Slide 1" class="group py-2 focus:outline-none"><span class="block h-[2px] w-full bg-beige transition-all duration-300"></span></button>
              <button type="button" data-index="1" aria-label="Slide 2" class="group py-2 focus:outline-none"><span class="block h-[2px] w-full bg-beige/30 transition-all duration-300 group-hover:bg-beige/60"></span></button>
              <button type="button" data-index="2" aria-label="Slide 3" class="group py-2 focus:outline-none"><span class="block h-[2px] w-full bg-beige/30 transition-all duration-300 group-hover:bg-beige/60"></span></button>
              <button type="button" data-index="3" aria-label="Slide 4" class="group py-2 focus:outline-none"><span class="block h-[2px] w-full bg-beige/30 transition-all duration-300 group-hover:bg-beige/60"></span></button>
              <button type="button" data-index="4" aria-label="Slide 5" class="group py-2 focus:outline-none"><span class="block h-[2px] w-full bg-beige/30 transition-all duration-300 group-hover:bg-beige/60"></span></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <a href="#portfolio" aria-label="Scroll to next section" class="absolute bottom-5 left-1/2 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-beige/30 bg-wine-darkest/50 text-beige transition-all duration-300 hover:border-beige hover:bg-beige hover:text-wine-deep">
      <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14m0 0l-6-6m6 6l6-6" />
      </svg>
    </a>
  </main>

  <!-- ==================== SLIDE 2: PORTFOLIO SECTION (NATURAL MASONRY COLLAGE) ==================== -->
  <section
    id="portfolio"
    class="portfolio-section relative w-full px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
  >
    <div class="grain-overlay absolute inset-0"></div>

    <div class="relative z-10 mx-auto max-w-[1600px]">
      <div class="text-center">
        <h2 class="mt-2 font-serif text-2xl font-normal tracking-[0.18em] text-beige-light md:text-3xl">
          The Gallery
        </h2>
        <div class="mx-auto mt-3 h-[1px] w-16 bg-beige/40"></div>
      </div>

      <div
        id="portfolioFilters"
        class="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-8"
        role="tablist"
        aria-label="Portfolio Categories"
      >
        <button type="button" class="filter-btn active text-[11px] uppercase tracking-[0.2em]" data-filter="all">All</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="portraits">Portraits</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="pre-wedding">Pre-wedding shoots</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="model">Model shoot</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="celebrity">Celebrity shoot</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="events">Events</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="commercial">Commercial</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="food">Food</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="nature">Nature</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="sports">Sports</button>
        <button type="button" class="filter-btn text-[11px] uppercase tracking-[0.2em]" data-filter="auto-expo">Auto Expo</button>
      </div>

      <!-- Natural Aspect-Ratio Masonry Grid (3 cols mobile, 4 cols desktop via style.css) -->
      <div id="portfolioGrid" class="portfolio-masonry mt-12"></div>
    </div>
  </section>

  <!-- ==================== SLIDE 3: VIDEOGRAPHY & DRONE SHOTS ==================== -->
  <section
    id="videography"
    class="videography-section relative w-full px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
  >
    <div class="grain-overlay absolute inset-0"></div>

    <div class="relative z-10 mx-auto max-w-4xl">
      <!-- THE VIDEOGRAPHY -->
      <div class="text-center">
        <h2 class="mt-2 font-serif text-2xl font-normal tracking-[0.18em] text-beige-light md:text-3xl">
          The Videography
        </h2>
        <div class="mx-auto mt-3 h-[1px] w-16 bg-beige/40"></div>
      </div>

      <!-- 1 Wide Featured Video -->
      <div id="videographyFeatured" class="mt-7"></div>

      <!-- 2 Small Videos Side-by-Side -->
      <div id="videographyGrid" class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"></div>

      <!-- THE DRONE SHOTS -->
      <div class="mt-14 text-center">
        <h2 class="mt-2 font-serif text-2xl font-normal tracking-[0.18em] text-beige-light md:text-3xl">
          The Drone Shots
        </h2>
        <div class="mx-auto mt-3 h-[1px] w-16 bg-beige/40"></div>
      </div>

      <!-- 2 Drone Video Layouts Side-by-Side -->
      <div id="droneGrid" class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2"></div>

      <p class="mt-10 text-center text-[11px] uppercase tracking-[0.22em] text-beige-muted/75">
        Click any film to open the preview player
      </p>
    </div>
  </section>

  <!-- ==================== SLIDE 4: THE PROFILE / ABOUT SECTION ==================== -->
  <section id="about" class="profile-section relative flex min-h-screen w-full items-center px-5 pt-24 pb-10 sm:px-8 lg:h-screen lg:min-h-[620px] lg:px-12 lg:pt-20 lg:pb-8">
    <div class="grain-overlay absolute inset-0"></div>
    <div class="relative z-10 mx-auto w-full max-w-6xl">
      <div class="text-center">
        <p class="text-[11px] font-normal uppercase tracking-[0.28em] text-beige-muted sm:text-xs">The Story Behind the Lens</p>
        <h2 class="mt-1.5 font-serif text-2xl font-normal tracking-[0.18em] text-beige-light md:text-3xl">The Profile</h2>
        <div class="mx-auto mt-2.5 h-[1px] w-16 bg-beige/40"></div>
      </div>

      <div class="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-5">
          <div class="profile-portrait-card mx-auto w-full max-w-sm lg:max-h-[62vh] lg:max-w-[360px]">
            <div class="absolute inset-0 flex items-center justify-center" style="background: radial-gradient(circle at 50% 35%, #6a1d32 0%, #3A0A16 58%, #18040A 100%);"></div>
            <img src="images/profile.jpg" alt="Devaraj N., Founder and Photographer at Devu Photography" class="relative z-[1] h-full w-full object-cover" onerror="this.style.display='none';" />
            <div class="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-wine-darkest/92 via-wine-darkest/20 to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 z-[3] p-4 sm:p-5">
              <span class="inline-block rounded-full border border-beige/35 bg-wine-darkest/75 px-3 py-1 text-[10px] font-normal uppercase tracking-[0.18em] text-beige-light backdrop-blur-sm">Devaraj N. &middot; Photographer &middot; Bengaluru</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col items-start lg:col-span-7">
          <h3 id="profileHeadingText" class="font-serif text-3xl font-normal leading-snug tracking-wide text-beige-light sm:text-4xl">Hi! I&rsquo;m Devaraj N.</h3>
          <div class="mt-4 space-y-3 text-sm font-light leading-relaxed text-beige-muted sm:text-[14.5px] sm:leading-[1.68]">
            <p id="profileBio1Text">I'm a photographer based in Bengaluru with a passion for capturing moments and turning them into lasting memories. For me, photography is more than just taking pictures; it's about noticing the little details, capturing genuine emotions, and telling stories through my lens.</p>
            <p id="profileBio2Text">Through Devu Photography, I work across different styles of photography, including weddings, events, portraits, fashion, nature, and creative shoots. I enjoy meeting new people, understanding their ideas, and bringing their vision to life through my work.</p>
            <p id="profileBio3Text">My goal is to make every photoshoot a comfortable experience and create photographs that people will love looking back on for years to come.</p>
            <p id="profileSignoffText" class="pt-0.5 font-serif text-lg italic tracking-wide text-beige-light sm:text-xl">Every picture has a story, and I&rsquo;d love to capture yours!</p>
          </div>
          <div class="mt-5 w-full border-t border-beige/20 pt-4">
            <p class="text-[10px] uppercase tracking-[0.24em] text-beige-muted/80">What I Shoot</p>
            <div id="profileSpecialtiesList" class="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] uppercase tracking-[0.18em] text-beige"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== SLIDE 5: SERVICES ==================== -->
  <section id="services" class="services-section relative w-full px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div class="grain-overlay absolute inset-0"></div>
    <div class="relative z-10 mx-auto max-w-6xl">
      <div class="text-center">
        <p class="text-[11px] font-normal uppercase tracking-[0.28em] text-beige-muted sm:text-xs">What We Offer</p>
        <h2 class="mt-2 font-serif text-3xl font-normal tracking-wide text-beige-light sm:text-4xl lg:text-5xl">Photography &amp; Videography Services</h2>
        <p class="mx-auto mt-3 max-w-xl text-sm font-light text-beige-muted sm:text-[15px]">Made for your moments, your people and your story.</p>
      </div>
      <div class="mt-14 overflow-hidden border border-beige/20">
        <div id="servicesGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"></div>
      </div>
    </div>
  </section>

  <!-- ==================== SLIDE 6: CONTACT ==================== -->
  <section id="contact" class="contact-section relative w-full px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
    <div class="grain-overlay absolute inset-0"></div>
    <div class="relative z-10 mx-auto max-w-6xl">
      <div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-6">
          <p class="text-[11px] font-normal uppercase tracking-[0.28em] text-beige-muted sm:text-xs">Bookings &amp; Availability</p>
          <h2 class="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-beige-light sm:text-5xl lg:text-[3.4rem]">Let&rsquo;s create something lasting.</h2>
          <p class="mt-4 max-w-md text-sm font-light leading-relaxed text-beige-muted sm:text-[15px]">Reach out directly below to open a chat, email, or Instagram profile&mdash;or copy contact details in one click.</p>
          <div class="mt-9 space-y-4">
            <div class="contact-card flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4 sm:px-6 sm:py-5">
              <a id="contactEmailLink" href="mailto:devuphotography07@gmail.com" class="group min-w-0 flex-1 focus:outline-none">
                <span class="block text-[10px] font-normal uppercase tracking-[0.24em] text-beige-muted">Direct Email</span>
                <span id="contactEmailText" class="mt-1 block truncate text-base font-medium text-beige-light transition-colors group-hover:text-[#d4b98c] sm:text-lg">devuphotography07@gmail.com</span>
              </a>
              <button id="contactEmailCopyBtn" type="button" class="copy-btn shrink-0 rounded-full border border-beige/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-beige transition-all duration-200 hover:border-beige hover:bg-beige hover:text-wine-deep" data-copy="devuphotography07@gmail.com" data-label="COPY EMAIL">COPY EMAIL</button>
            </div>
            <div class="contact-card flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4 sm:px-6 sm:py-5">
              <button type="button" onclick="openWhatsAppChat()" class="group min-w-0 flex-1 text-left focus:outline-none">
                <span class="block text-[10px] font-normal uppercase tracking-[0.24em] text-beige-muted">Phone / WhatsApp</span>
                <span id="contactPhoneText" class="mt-1 block text-base font-medium text-beige-light transition-colors group-hover:text-[#d4b98c] sm:text-lg">+91 9591546214</span>
              </button>
              <button id="contactPhoneCopyBtn" type="button" class="copy-btn shrink-0 rounded-full border border-beige/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-beige transition-all duration-200 hover:border-beige hover:bg-beige hover:text-wine-deep" data-copy="+91 9591546214" data-label="COPY PHONE">COPY PHONE</button>
            </div>
            <div class="contact-card flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4 sm:px-6 sm:py-5">
              <a id="contactInstagramLink" href="https://instagram.com/i.g_dev_07" target="_blank" rel="noopener noreferrer" class="group min-w-0 flex-1 focus:outline-none">
                <span class="block text-[10px] font-normal uppercase tracking-[0.24em] text-beige-muted">Instagram</span>
                <span id="contactInstagramText" class="mt-1 block text-base font-medium text-beige-light transition-colors group-hover:text-[#d4b98c] sm:text-lg">@i.g_dev_07</span>
              </a>
              <button id="contactInstagramCopyBtn" type="button" class="copy-btn shrink-0 rounded-full border border-beige/30 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-beige transition-all duration-200 hover:border-beige hover:bg-beige hover:text-wine-deep" data-copy="@i.g_dev_07" data-label="COPY HANDLE">COPY HANDLE</button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="rounded-2xl border border-beige/20 bg-[#3a0d19]/55 p-6 shadow-2xl backdrop-blur-sm sm:p-8 lg:p-9">
            <form id="contactInquiryForm" class="space-y-5">
              <div><label for="inquiryName" class="block text-[10px] font-medium uppercase tracking-[0.22em] text-beige-muted">Your Name</label><input id="inquiryName" name="name" type="text" required placeholder="Clara Sterling" class="contact-input mt-2 w-full rounded-lg px-4 py-3 text-sm" /></div>
              <div><label for="inquiryEmail" class="block text-[10px] font-medium uppercase tracking-[0.22em] text-beige-muted">Email Address</label><input id="inquiryEmail" name="email" type="email" required placeholder="clara@company.com" class="contact-input mt-2 w-full rounded-lg px-4 py-3 text-sm" /></div>
              <div><label for="inquiryService" class="block text-[10px] font-medium uppercase tracking-[0.22em] text-beige-muted">Package / Service</label><select id="inquiryService" name="service" class="contact-input mt-2 w-full rounded-lg px-4 py-3 text-sm"></select></div>
              <div><label for="inquiryDetails" class="block text-[10px] font-medium uppercase tracking-[0.22em] text-beige-muted">Project Details</label><textarea id="inquiryDetails" name="details" rows="4" required placeholder="Tell me about your vision, location, and timeline..." class="contact-input mt-2 w-full resize-none rounded-lg px-4 py-3 text-sm"></textarea></div>
              <button type="submit" class="w-full rounded-full bg-[#d4b98c] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#23070e] transition-all duration-300 hover:bg-[#e8dcc8] hover:shadow-lg">Send Via WhatsApp</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== FOOTER ==================== -->
  <footer class="border-t border-beige/15 bg-[#19040a] px-5 py-8 sm:px-8 lg:px-12">
    <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
      <p class="text-[11px] uppercase tracking-[0.22em] text-beige-muted">&copy; 2026 Devu Photography &middot; Bengaluru</p>
      <nav class="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-[0.22em] text-beige-muted">
        <a href="#home" class="transition-colors hover:text-beige-light">Home</a>
        <a href="#portfolio" class="transition-colors hover:text-beige-light">Portfolio</a>
        <a href="#videography" class="transition-colors hover:text-beige-light">Videography</a>
        <a href="#about" class="transition-colors hover:text-beige-light">About</a>
        <a href="#services" class="transition-colors hover:text-beige-light">Services</a>
        <a href="#contact" class="transition-colors hover:text-beige-light">Contact</a>
      </nav>
    </div>
  </footer>

  <!-- ==================== VIDEO PREVIEW MODAL ==================== -->
  <div id="videoModal" class="fixed inset-0 z-[65] hidden items-center justify-center bg-wine-darkest/92 p-5 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
    <div class="relative w-full max-w-3xl overflow-hidden rounded-lg border border-beige/30 bg-wine-deep shadow-2xl">
      <button id="videoModalClose" type="button" aria-label="Close video player" class="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-beige/40 bg-wine-darkest/80 text-beige-light transition hover:bg-beige hover:text-wine-deep">&times;</button>
      <div class="relative aspect-video w-full overflow-hidden bg-wine-darkest">
        <div id="videoModalArt" class="absolute inset-0" style="background: radial-gradient(circle at 50% 45%, #5e182c 0%, #2B0A13 60%, #140308 100%);"></div>
        <div class="grain-overlay absolute inset-0"></div>
        <div class="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <span id="videoPlayStateLabel" class="rounded-full border border-beige/35 bg-wine-darkest/65 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-beige">Offline Cinema Preview</span>
          <p id="videoFileHint" class="mt-3 text-xs tracking-wide text-beige-muted/90">Drop local file at: <span class="text-beige">videos/reel.mp4</span></p>
        </div>
        <div class="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-5 pb-4 pt-8">
          <div id="videoProgressTrack" class="mb-3 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-beige/25"><div id="videoProgressFill" class="h-full w-0 rounded-full bg-beige transition-all duration-150"></div></div>
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <button id="videoPlayToggle" type="button" class="flex h-8 w-8 items-center justify-center rounded-full border border-beige/50 text-beige-light transition hover:bg-beige hover:text-wine-deep">
                <svg id="videoPlayIcon" class="ml-0.5 h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z" /></svg>
                <svg id="videoPauseIcon" class="hidden h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
              </button>
              <button id="videoMuteToggle" type="button" class="flex h-8 w-8 items-center justify-center rounded-full border border-beige/30 text-beige transition hover:border-beige hover:text-beige-light">
                <svg id="videoVolIcon" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07" /></svg>
                <svg id="videoMuteIcon" class="hidden h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" /></svg>
              </button>
              <span id="videoTimeDisplay" class="text-[11px] tracking-[0.16em] text-beige-muted">00:00 / 03:45</span>
            </div>
            <span class="hidden text-[10px] uppercase tracking-[0.22em] text-beige-muted/80 sm:inline">Ready for Local .MP4</span>
          </div>
        </div>
      </div>
      <div class="p-6 sm:p-7">
        <p id="videoModalCategory" class="text-[10px] uppercase tracking-[0.26em] text-beige"></p>
        <h3 id="videoModalTitle" class="mt-1 font-serif text-2xl text-beige-light sm:text-3xl"></h3>
        <p id="videoModalDesc" class="mt-2 text-sm font-light leading-relaxed text-beige-muted"></p>
      </div>
    </div>
  </div>

  <!-- ==================== LIGHTBOX PREVIEW MODAL (FULLSCREEN + SWIPE) ==================== -->
  <div id="lightboxModal" class="fixed inset-0 z-[60] hidden flex-col items-center justify-center bg-wine-darkest/95 p-3 backdrop-blur-md sm:p-6" role="dialog" aria-modal="true" aria-labelledby="lightboxTitle">
    <div class="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
      <span id="lightboxCounter" class="rounded-full border border-beige/25 bg-wine-deep/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-beige backdrop-blur-sm"></span>
      <button id="lightboxClose" type="button" aria-label="Close preview" class="flex h-10 w-10 items-center justify-center rounded-full border border-beige/40 bg-wine-deep/75 text-xl leading-none text-beige-light transition hover:bg-beige hover:text-wine-deep">&times;</button>
    </div>

    <button id="lightboxPrev" type="button" aria-label="Previous photo" class="fixed left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige/30 bg-wine-deep/75 text-beige-light transition hover:border-beige hover:bg-beige hover:text-wine-deep sm:left-5 sm:h-12 sm:w-12">
      <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
    </button>

    <button id="lightboxNext" type="button" aria-label="Next photo" class="fixed right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-beige/30 bg-wine-deep/75 text-beige-light transition hover:border-beige hover:bg-beige hover:text-wine-deep sm:right-5 sm:h-12 sm:w-12">
      <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>
    </button>

    <div id="lightboxStage" class="relative flex h-full w-full flex-col items-center justify-center pt-12 pb-20">
      <div id="lightboxArt" class="relative flex h-full w-full items-center justify-center overflow-hidden rounded-md"></div>
    </div>

    <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-wine-darkest/95 via-wine-darkest/60 to-transparent px-5 pb-5 pt-10 text-center">
      <p id="lightboxCategory" class="text-[10px] uppercase tracking-[0.26em] text-beige"></p>
      <h3 id="lightboxTitle" class="mt-0.5 font-sans text-base font-normal tracking-wide text-beige-light sm:text-lg [text-shadow:0_2px_6px_rgba(0,0,0,0.95)]"></h3>
      <p id="lightboxDesc" class="hidden mx-auto mt-1 max-w-2xl text-xs font-light leading-relaxed text-beige-muted sm:text-sm"></p>
    </div>
  </div>

  <div id="toast" class="pointer-events-none fixed bottom-6 right-6 z-50 translate-y-4 rounded-lg border border-beige/30 bg-wine-darkest/95 px-5 py-3 text-xs tracking-wide text-beige-light opacity-0 shadow-2xl backdrop-blur-md" role="status" aria-live="polite"></div>

  <!-- Your External JavaScript -->
  <script src="script.js?v=4"></script>
</body>
</html>
