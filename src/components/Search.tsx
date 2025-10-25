import { useEffect, useRef, useState } from "react";
import { CiSearch } from "react-icons/ci";

import useSearchStore from "../stores/useSearchStore";

const Search = () => {
  const [value, setValue] = useState("");

  const setTitle = useSearchStore((state) => state.setTitle);

  const handleTitle = (value: string) => {
    setTitle(value);
    setValue("");
  };

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [value]);

  return (
    <div className="mt-5 mb-14 flex items-center justify-center">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        ref={inputRef}
        type="text"
        placeholder="Type movie or tv series ..."
        className="rounded-l-xl border border-gray-400 py-1.5 pr-32 pl-2 text-white outline-0 placeholder:text-gray-500"
      />
      <button
        onClick={() => handleTitle(value)}
        className="cursor-pointer rounded-r-xl bg-indigo-500 px-3 py-1"
      >
        <CiSearch className="text-3xl text-gray-300" />
      </button>
    </div>
  );
};

export default Search;
