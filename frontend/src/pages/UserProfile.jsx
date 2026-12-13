import { Pencil, Lock, LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useUser, useClerk } from "@clerk/clerk-react";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import UserBaseModal from "@/components/profile/UserBaseModal";
import ContactForm from "@/components/profile/ContactForm";
import FinancialForm from "@/components/profile/FinancialForm";
import { usePageState } from "@/hooks/usePageState";
import UserProfileSkeleton from "@/components/skeleton/UserProfileSkeleton";
import SetupChecklist from "@/components/ui/SetupCheckList";
import PageError from "@/components/ui/PageError";
import { useApi } from "@/hooks/useApi";

const UserProfilePage = () => {
  const { state, retry } = usePageState();
  const navigate = useNavigate();

  if (state === "LOADING") return <UserProfileSkeleton />;

  if (state === "ERROR") {
    return (
      <PageError
        title="Profile"
        subtitle="Your details, as they appear on your accounts."
        heading="We couldn't load your profile"
        onRetry={retry}
      />
    );
  }

  if (state === "UNVERIFIED") {
    return (
      <PageShell>
        <IdentityCard verified={false} />
        <div className="mt-3.5">
          <SetupChecklist
            currentStep={2}
            onAction={() => navigate("/onboarding-form")}
          />
        </div>
      </PageShell>
    );
  }

  return <UserProfileRealLayout />;
};
export default UserProfilePage;

/* ---------- small pieces used only on this page ---------- */

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const PageShell = ({ children }) => {
  const { signOut } = useClerk();
  return (
    <div className="mt-15 max-w-7xl mx-auto px-4 pt-8 pb-20">
      <div className="flex flex-col w-full items-start gap-1 mb-2">
        <p className="md:text-2xl text-xl font-semibold">Profile</p>
        <p className="text-gray-500 text-xs md:text-sm ">
         Your details, as they appear on your accounts.
        </p>
      </div>
      <div className="mt-6">{children}</div>
      <button
        onClick={() => signOut({ redirectUrl: "/" })}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
      >
        <LogOut size={20} strokeWidth={2.5} />
        <span>Logout</span>
      </button>
    </div>
  );
};

const Field = ({ label, value, full }) => (
  <div className={`min-w-0 ${full ? "sm:col-span-2" : ""}`}>
    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
      {label}
    </p>
    <p className={`mt-1.5 text-[15px] font-medium text-gray-900 break-words `}>
      {value || "—"}
    </p>
  </div>
);

const CardHeader = ({ title, children }) => (
  <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-gray-100">
    <h2 className="text-base font-semibold text-gray-900">{title}</h2>
    {children}
  </div>
);

const EditButton = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
  >
    <Pencil size={13} />
    Edit
  </button>
);

/* Top card: picture, name, email, badge. Used by both verified and unverified. */
const IdentityCard = ({ verified, name, initials }) => {
  const { user } = useUser();
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setIsUploading(true);
      await user.setProfileImage({ file });
    } catch (error) {
      console.error("Failed to upload profile pic", error);
    } finally {
      setIsUploading(false);
    }
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", {
        month: "short",
        year: "numeric",
      })
    : "";
  const fallback = initials || user?.username?.[0]?.toUpperCase() || "?";

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col md:flex-row flex-wrap items-left md:items-center gap-4 md:gap-5">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        className="hidden"
      />
      <button
        type="button"
        aria-label="Change profile picture"
        onClick={() => fileInputRef.current.click()}
        disabled={isUploading}
        className="relative group w-15 h-15 shrink-0 rounded-full overflow-hidden bg-gray-900 text-white text-xl font-bold flex items-center justify-center cursor-pointer"
      >
        {user?.imageUrl ? (
          <img
            src={user.imageUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          fallback
        )}
        <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Pencil size={18} className="text-white" />
        </span>
        {isUploading && (
          <span className="absolute inset-0 bg-white flex items-center justify-center">
            <span className="w-5 h-5 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
          </span>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className="text-lg font-semibold tracking-tight text-gray-900 truncate">
          {name || user?.username}
        </p>
        <p className="mt-0.5 text-sm text-gray-600 truncate">
          {user?.primaryEmailAddress?.emailAddress}
        </p>
      </div>

      <div className="sm:text-right">
        {verified ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Verified
          </span>
        ) : (
          <span className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            Not verified
          </span>
        )}
        {memberSince && (
          <p className="mt-2 text-xs text-gray-400">
            Member since {memberSince}
          </p>
        )}
      </div>
    </div>
  );
};

/* ---------- verified page ---------- */

const UserProfileRealLayout = () => {
  const api = useApi();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isFinancialModalOpen, setIsFinancialModalOpen] = useState(false);

  const { data: p, isPending } = useQuery({
    queryKey: ["userProfile"],
    queryFn: () => api("/api/profile/"),
  });

  if (isPending) return <UserProfileSkeleton />;

  const fullName = [p?.first_name, p?.last_name].filter(Boolean).join(" ");
  const initials =
    `${p?.first_name?.[0] ?? ""}${p?.last_name?.[0] ?? ""}`.toUpperCase();
  const dob = p?.dob
    ? new Date(p.dob).toLocaleDateString("en-GB", {
        timeZone: "UTC",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <PageShell>
      <Toaster
        position="top-right"
        toastOptions={{
          className: "text-sm rounded-xl p-2 whitespace-nowrap min-w-max",
        }}
      />

      <IdentityCard verified name={fullName} initials={initials} />

      {/* Personal details */}
      <div className="mt-3.5 bg-white border border-gray-200 rounded-lg">
        <CardHeader title="Personal details">
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
            <Lock size={12} />
            Locked after verification
          </span>
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 p-6">
          <Field label="Legal name" value={fullName} />
          <Field label="Date of birth" value={dob} />
        </div>
      </div>

      {/* Contact */}
      <div className="mt-3.5 bg-white border border-gray-200 rounded-lg">
        <CardHeader title="Contact">
          <EditButton onClick={() => setIsContactModalOpen(true)} />
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 p-6">
          <Field label="Phone" value={p?.phone_number} />
          <Field label="Postal code" value={p?.postal_code} />
          <Field label="Address" value={p?.street_address} full />
          <Field label="City" value={p?.city} />
          <Field label="Country" value={p?.country} />
        </div>
      </div>

      {/* Financial profile */}
      <div className="mt-3.5 bg-white border border-gray-200 rounded-lg">
        <CardHeader title="Financial profile">
          <EditButton onClick={() => setIsFinancialModalOpen(true)} />
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 p-6">
          <Field label="Employment" value={cap(p?.employment_status)} />
          <Field label="Source of wealth" value={cap(p?.source_of_wealth)} />
          <Field
            label="Tax ID"
            value={p?.tax_id ? `•••• ${p.tax_id}` : ""}
            full
          />
        </div>
      </div>

      <UserBaseModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        title="Update contact information"
      >
        <ContactForm
          profileData={p}
          onClose={() => setIsContactModalOpen(false)}
        />
      </UserBaseModal>
      <UserBaseModal
        isOpen={isFinancialModalOpen}
        onClose={() => setIsFinancialModalOpen(false)}
        title="Update financial profile"
      >
        <FinancialForm
          profileData={p}
          onClose={() => setIsFinancialModalOpen(false)}
        />
      </UserBaseModal>
    </PageShell>
  );
};
