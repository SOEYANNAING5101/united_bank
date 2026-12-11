import { Link } from "react-router-dom";
import {
  SearchX,
  UserX,
  CloudOff,
  LockKeyhole,
  FileQuestion,
} from "lucide-react";
const ART = {
  notFound: { Icon: SearchX, tone: "bg-blue-50 text-blue-700" },
  userNotFound: { Icon: UserX, tone: "bg-blue-50 text-blue-700" },
  offline: { Icon: CloudOff, tone: "bg-amber-50 text-amber-600" },
  noAccess: { Icon: LockKeyhole, tone: "bg-red-50 text-red-600" },
  pageMissing: { Icon: FileQuestion, tone: "bg-gray-100 text-gray-500" },
};
const Action = ({action,className}) =>
    action.to ? (
        <Link to={action.to} className={className}>{action.label}</Link>
    ):(
        <button type="button" className={className} onClick={action.onClick}>{action.label}</button>
    )
const PRIMARY =   "bg-blue-700 hover:bg-blue-800 px-3 py-2 text-xs md:text-sm text-white font-semibold rounded-md cursor-pointer transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
const SECONDARY = "bg-white hover:bg-gray-50 px-3 py-2 text-gray-500 border border-gray-300 rounded-md text-xs md:text-sm  cursor-pointer transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
const ErrorState = ({
  variant = "notFound",
  title,
  message,
  primary,
  secondary,
}) => {
  const { Icon, tone } = ART[variant];
  return (
    <div className="w-full min-h-[500px] bg-white border border-gray-300 rounded-lg px-6 flex flex-col items-center justify-center py-10 ">
      <div
        className={`w-24 h-24 rounded-full flex items-center justify-center ${tone}`}
      >
        <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h2 className="text-gray-900 font-semibold mt-6 text-center text-sm md:text-base">{title}</h2>
      <p className="mt-2 max-w-[380px] text-xs text-gray-500 leading-relaxed text-center">
        {message}
      </p>
      {(primary || secondary) && (
        <div className="flex gap-2 max-w-[320px] mt-6">
            {secondary && <Action action={secondary} className={SECONDARY}/>}
            {primary && <Action action={primary} className={PRIMARY}/>}
        </div>
      )}

    </div>
  );
};
export default ErrorState;
