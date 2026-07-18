const Navbar = () => {
  return (
    <div className="flex justify-between p-3 bg-neutral-950/40 backdrop-blur-md border-b border-neutral-900/50 items-center px-6 fixed top-0 left-0 right-0 z-50">
      <a href="/" className="font-bold text-4xl text-white">Sam //</a>
      <ul className="flex gap-3 text-md ">
        <li>
          <a href="/" className="text-white hover:text-gray-300 transition-all">
            Home
          </a>
        </li>
        <li>
          <a href="/about" className="text-white hover:text-gray-300 transition-all">
            About
          </a>
        </li>
        <li>
          <a href="/protofolio" className="text-white hover:text-gray-300 transition-all">
            Protofolio
          </a>
        </li>
        <li>
          <a href="/jurnal" className="text-white hover:text-gray-300 transition-all">
            Jurnal
          </a>
        </li>
        <li>
          <a href="/todo" className="text-white hover:text-gray-300 transition-all">
            Todo App
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
