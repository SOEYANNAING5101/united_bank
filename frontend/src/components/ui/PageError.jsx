import { useNavigate } from "react-router-dom";
import { CloudOff } from "lucide-react";
const PageError = ({ title, subtitle, heading, onRetry }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-[640px] mx-auto p-4 pb-20 mt-15 flex flex-col gap-2 ">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <p className="md:text-2xl text-xl font-semibold">{title}</p>
        <p className="text-gray-500 text-xs md:text-sm ">{subtitle}</p>
      </div>
      <div className="bg-white rounded-lg px-6  py-10 border border-gray-300 w-full flex flex-col items-center justify-center text-center">
        <div className="bg-gray-100 flex items-center justify-center rounded-full w-25 h-25">
          <CloudOff size={80} strokeWidth={1.6} className="text-gray-400" />
        </div>
        <h2 className="text-gray-900 font-semibold mt-6">
          {heading}
        </h2>
        <p className="mt-2 max-w-[380px] text-xs text-gray-500 leading-relaxed">
          This is usually a connection hiccup on our side. Your money is safe
          and nothing has moved.
        </p>
        <div className="mt-6 flex gap-2 w-full max-w-[320px]">
          <button
            onClick={() => navigate("/dashboard")}
            className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-500 rounded-md text-xs p-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500"
          >
            Back to dashboard
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="flex-1 items-center justify-center bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm text-white rounded-md cursor-pointer transition-all duration-200
                disabled:pointer-events-none disabled:bg-gray-400"
          >Try again
          </button>
        </div>
        <p className="mt-6 pt-4 w-full border-t border-dashed border-gray-200 text-[11px] text-gray-500">
          Still not working? Check your connection or try again in a minute.
        </p>

      </div>
    </div>
  );
};
export default PageError;
