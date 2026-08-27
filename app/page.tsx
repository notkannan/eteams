import Image from "next/image";

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: "#ffffff" }}
    >
      {/* Logo */}
      <div className="mb-10">
        <Image
          src="/logo.png"
          alt="eTeams Corporation"
          width={220}
          height={140}
          priority
          className="object-contain"
        />
      </div>

      {/* Message */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#1a2332" }}>
        We&apos;ll be back soon.
      </h1>
      <p className="text-base sm:text-lg max-w-sm leading-relaxed" style={{ color: "#5a6a7a" }}>
        Our website is temporarily down while we work on something new.
      </p>

      {/* Contact */}
      <p className="mt-10 text-sm" style={{ color: "#8a9aaa" }}>
        In the meantime, reach us at{" "}
        <a
          href="mailto:contact@eteamscorp.com"
          className="underline underline-offset-4 transition-colors duration-200"
          style={{ color: "#2d6a5a" }}
        >
          contact@eteamscorp.com
        </a>
      </p>
    </main>
  );
}
