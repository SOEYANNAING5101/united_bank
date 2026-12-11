import  ErrorState  from "@/components/ui/ErrorState";
const PageError = ({ title, subtitle, heading, onRetry }) => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 pb-20 mt-15 flex flex-col gap-2 ">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <p className="md:text-2xl text-xl font-semibold">{title}</p>
        {subtitle && (
          <p className="text-gray-500 text-xs md:text-sm ">{subtitle}</p>
        )}
      </div>
      <ErrorState
        variant="offline"
        title={heading}
        message="This is usually a connection hiccup on our side. Your money is safe and nothing has moved."
        primary={{ label: "Try again", onClick: onRetry }}
        secondary={{ label: "Back to dashboard", onClick: "/dashboard" }}
      />
    </div>
  );
};
export default PageError;
