const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center bg-gray-900 text-gray-400 py-6 gap-1">
      <span className="text-2xl mb-1">⚽</span>
      <p className="text-sm font-semibold text-gray-200">El Pulso del Fútbol</p>
      <p className="text-xs">Bogotá · Periódico El País &copy; {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
