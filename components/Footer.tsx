export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
      <p>
        Designed & built by{" "}
        <span className="gradient-text font-semibold">Abinaya S</span> ·{" "}
        {new Date().getFullYear()}
      </p>
      <p className="mt-1">Built with Next.js, Three.js & Tailwind CSS</p>
    </footer>
  );
}