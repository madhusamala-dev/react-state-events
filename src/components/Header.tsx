import logo from "../assets/logo.png";

const Header = () => {
  return (
    <header className="bg-[#e3e6f3] shadow-md h-[10vh] flex items-center">
      <div className="container mx-auto flex justify-between items-center px-4">
        <img src={logo} alt="Logo" className="w-[120px]" />

        <nav>
          <ul className="flex gap-8 font-semibold">
            <li>
              <a
                href="#"
                className="text-[#088178] border-b border-[#088178] pb-1"
              >
                Home
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#088178]">
                Admin
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
