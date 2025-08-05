import { Button } from "@/components/ui/button";
import { Menu, Shirt, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Upload", href: "#upload" },
    { label: "About", href: "#about" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-fashion-purple/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Shirt className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              StyleAI
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-fashion-dark hover:text-fashion-purple transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/signin">
  <Button variant="ghost" className="text-fashion-dark hover:text-fashion-purple">
    Sign In
  </Button>
</Link>

          <Link to="/signup">
  <Button variant="fashion">
    Get Started
  </Button>
</Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-fashion-dark hover:text-fashion-purple transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-fashion-purple/10 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-fashion-dark hover:text-fashion-purple transition-colors font-medium px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-fashion-purple/10">
               <Link to="/signin">
                <Button variant="ghost" className="justify-start">
                  Sign In
                </Button>
                </Link>
                <Link to="/signup">
  <Button variant="fashion" className="justify-start">
    Get Started
  </Button>
</Link>

              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;