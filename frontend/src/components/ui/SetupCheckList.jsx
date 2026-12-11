import { Check } from "lucide-react";

const STEPS = [
  { title: "Account created" },
  {
    title: "Verify your profile",
    detail: "Name, date of birth and address. Takes about two minutes.",
    action: "Verify now",
  },
  {
    title: "Open your first account",
    detail: "Where money sits before and after a deal.",
    action: "Open account",
  },
];
function Marker({ status }) {
  if (status === "done") {
    return (
      <span className="bg-gray-900 rounded-full w-5 h-5 flex items-center justify-center shrink-0">
        <Check className="text-white" size={12} strokeWidth={3} />
      </span>
    );
  }
  if (status === "current") {
    return (
      <span className="rounded-full bg-white border border-blue-700 w-5 h-5 flex items-center justify-center shrink-0 shadow-md">
        <span className="h-1.5 w-1.5 bg-blue-700 rounded-full"></span>
      </span>
    );
  }
  return (
    <span className="rounded-full bg-white border border-gray-200 w-5 h-5 flex items-center justify-center shrink-0"></span>
  );
}
const SetupChecklist = ({ currentStep, onAction }) => {
  const completed = currentStep - 1;
  return (
    <div className="px-6 py-5 rounded-lg bg-white border border-gray-300">
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs text-gray-400 uppercase font-semibold">
          Finish setting up
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[11px] md:text-xs text-gray-500">
            {completed} of 3
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`w-5 h-1 rounded-full ${n <= completed ? "bg-gray-900" : "bg-gray-200"}`}
              ></span>
            ))}
          </div>
        </div>
      </div>
      {/* step list */}
      {STEPS.map((step, i) => {
        const n = i + 1;
        const status =
          n < currentStep ? "done" : n === currentStep ? "current" : "locked";
        const isCurrent = status === "current";
        const isLock = status === "locked";
        return (
          <div key={step.title}>
            {i > 0 && <div className="h-px bg-gray-200" />}
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 ${
                i === 0
                  ? "pb-[18px]"
                  : i === STEPS.length - 1
                    ? "pt-[18px]"
                    : "py-[18px]"
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Marker status={status} />
                <div className="flex-1 min-w-0">
                  <div
                    className={
                      isCurrent
                        ? "text-sm text-gray-900 font-semibold"
                        : "text-sm text-gray-500"
                    }
                  >
                    {step.title}
                  </div>
                  {step.detail && !(status === "done") && (
                    <div
                      className={
                        isLock
                          ? "mt-1 text-xs text-gray-300"
                          : "mt-1 text-xs text-gray-500"
                      }
                    >
                      {step.detail}
                    </div>
                  )}
                </div>
                {/* button */}
                {isCurrent ? (
                  <button
                    onClick={onAction}
                    className="bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white rounded-md cursor-pointer transition-all duration-200"
                  >
                    {step.action}
                  </button>
                ) : (
                  <span
                    className={
                      isLock
                        ? "mt-1 text-xs text-gray-300"
                        : "mt-1 text-xs text-gray-500"
                    }
                  >
                    {status === "done" ? "Done" : "Locked"}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SetupChecklist;
