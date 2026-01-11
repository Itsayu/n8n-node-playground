import { DraggableNode } from "./draggableNode";
import { MdInput, MdOutlineOutput, MdLightMode, MdDarkMode } from "react-icons/md";
import { TbBoxModel2, TbMultiplier2X } from "react-icons/tb";
import { CiText } from "react-icons/ci";
import { GoNumber } from "react-icons/go";
import { IoIosCheckboxOutline } from "react-icons/io";
import { VscSymbolString } from "react-icons/vsc";
import { IoColorPaletteOutline } from "react-icons/io5";
import { useState, useEffect } from "react";

export const PipelineToolbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full p-3 md:p-4 bg-[var(--node-bg)] border-b border-[var(--node-border)] backdrop-blur-sm bg-opacity-90 dark:bg-opacity-80 transition-colors duration-300 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
        
        <div className="flex flex-wrap gap-3 sm:gap-4 items-center overflow-x-auto no-scrollbar py-1">
          <DraggableNode type="customInput" label="Input" icon={<MdInput />} />
          <DraggableNode type="llm" label="LLM" icon={<TbBoxModel2 />} />
          <DraggableNode type="customOutput" label="Output" icon={<MdOutlineOutput />} />
          <DraggableNode type="text" label="Text" icon={<CiText />} />
          <DraggableNode type="numberInput" label="Number" icon={<GoNumber />} />
          <DraggableNode type="checkboxNode" label="Checkbox" icon={<IoIosCheckboxOutline />} />
          <DraggableNode type="stringConcatenate" label="Concat" icon={<VscSymbolString />} />
          <DraggableNode type="colorPicker" label="Color" icon={<IoColorPaletteOutline />} />
          <DraggableNode type="multiplierNode" label="Multiplier" icon={<TbMultiplier2X />} />
        </div>

        <button
          onClick={toggleTheme}
          className="relative flex items-center justify-center w-14 h-8 rounded-full bg-gradient-to-r from-yellow-200 to-orange-300 dark:from-gray-700 dark:to-gray-900 transition-all duration-500 shadow-lg border border-slate-300 dark:border-slate-600 hover:scale-105 focus:outline-none"
        >
          <div className={`absolute left-1 flex items-center justify-center w-6 h-6 rounded-full bg-white dark:bg-slate-900 shadow-md transform transition-transform duration-500 ${isDark ? 'translate-x-6' : 'translate-x-0'}`}>
            {isDark ? <MdDarkMode className="text-blue-500 w-5 h-5" /> : <MdLightMode className="text-yellow-500 w-5 h-5" />}
          </div>
        </button>
      </div>
    </nav>
  );
};
