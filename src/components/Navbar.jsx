import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <div className="absolute top-6 right-6 z-50">
      <ThemeToggle />
    </div>
  );
};

export default Navbar;