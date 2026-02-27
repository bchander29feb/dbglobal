import React from "react";

const Loading = ({ text = "Loading..." }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-white">
      {/* Spinner */}
      <div className="h-12 w-12 border-4 border-zinc-600 border-t-blue-500 rounded-full animate-spin"></div>

      {/* Text */}
      <p className="mt-4 text-zinc-400 text-sm">{text}</p>
    </div>
  );
};

export default Loading;
