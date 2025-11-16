export default function Navbar({ isScrolled }) {
  const baseLink =
    "relative inline-block cursor-pointer text-black text-sm md:text-base whitespace-nowrap";

  const Underline = () => (
    <span className="absolute left-0 -bottom-[2px] h-px w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
  );

  const NavLink = ({ text }) => (
    <span className="group">
      <a href="#" className={baseLink}>
        {text}
        <Underline />
      </a>
    </span>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-20 px-6 py-4 transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center uppercase font-semibold tracking-wide w-full">

        {/* LEFT — headline, no hover */}
        <div className="flex items-center">
          <span className={`${baseLink} font-semibold`}>
            repeating image transition
          </span>
        </div>

        {/* CENTER — comma-separated with individual hover */}
        <div className="hidden md:flex items-center">
          <NavLink text="more info" />
          <span className="mx-1">,</span>
          <NavLink text="code" />
          <span className="mx-1">,</span>
          <NavLink text="all demos" />
        </div>

        {/* RIGHT — each independent hover */}
        <div className="hidden md:flex items-center ">
          <NavLink text="page transition," />
          <NavLink text="repetition," />
          <NavLink text="grid" />
        </div>

      </div>
    </nav>
  );
}
