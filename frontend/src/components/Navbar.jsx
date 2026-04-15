import React from "react";
import { Brain, Upload, Info, Home } from "lucide-react";

const NavBar = ({ currentPage, onNavigate }) => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-semibold text-gray-800">
              BoneAge AI
            </span>
          </div>
          <div className="flex space-x-4">
            {[
              { id: "home", icon: Home, label: "Home" },
              { id: "upload", icon: Upload, label: "Upload" },
              { id: "about", icon: Info, label: "About" },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${
                    currentPage === id
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
