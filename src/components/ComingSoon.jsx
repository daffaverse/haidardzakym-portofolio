function ComingSoon() {
  return (
    <section className="w-full px-6 py-16 animate-fade-in">
      <div className="mx-auto max-w-3xl text-center">
        {/* Badge kecil di atas heading */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-4 py-1.5 text-sm font-medium text-blue-700 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
          </span>
          In Development
        </div>

        {/* Heading utama */}
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl animate-slide-up">
          Coming{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Soon
          </span>
        </h1>

        {/* Subheading */}
        <p className="mb-10 text-lg text-gray-600 sm:text-xl text-balance">
          Portofolio ini sedang dalam pengembangan. Stay tuned untuk update
          selanjutnya — project, sertifikat, dan cerita dari perjalanan magang
          akan segera hadir di sini.
        </p>

        {/* Animated dots loader */}
        <div className="mb-12 flex items-center justify-center gap-2" aria-label="Loading">
          <span className="h-3 w-3 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]"></span>
          <span className="h-3 w-3 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]"></span>
          <span className="h-3 w-3 animate-bounce rounded-full bg-blue-500"></span>
        </div>

        {/* Placeholder CTA — bisa diganti link sosmed / contact nanti */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Hubungi Saya
            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
          <a
            href="#footer"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Learn More
          </a>
        </div>

        {/* Estimasi small text */}
        <p className="mt-12 text-sm text-gray-500">
          Target peluncuran: Q1 2026
        </p>
      </div>
    </section>
  );
}

export default ComingSoon;
