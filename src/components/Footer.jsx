export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-lg mb-2">
          © {currentYear} Village Profile. All rights reserved.
        </p>
        <p className="text-base opacity-90">Built with ❤️ for our Village</p>
      </div>
    </footer>
  );
}
