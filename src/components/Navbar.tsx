import { HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenGuide: () => void;
}

export const Navbar = ({ onOpenGuide }: NavbarProps) => {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <img
              src="/WaynuengMedia Logo No BG.png"
              alt="WayNueng Media"
              className="h-10 w-auto"
            />
            <div className="hidden sm:block border-l border-gray-700 pl-3 ml-3">
              <span className="text-white font-semibold text-lg">Excel Export Rebel</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenGuide}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-md"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="font-medium">User Guide</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
