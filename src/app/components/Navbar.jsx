export default function Navbar() {
  return (
    <nav className="w-full p-4 bg-black text-white">
      <div className="max-w-6xl mx-auto flex justify-between">
        <h1 className="font-bold">Law Firm</h1>
        <div className="space-x-4">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
