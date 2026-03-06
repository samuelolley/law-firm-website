export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white text-center py-8 mt-20">
      <p>© {new Date().getFullYear()} Kunle & Co Solicitors</p>
      <p className="text-sm mt-2">All Rights Reserved</p>
    </footer>
  );
}