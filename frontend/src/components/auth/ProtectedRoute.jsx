import { useAuth } from "@clerk/clerk-react";
import { Navigate, useLocation } from "react-router-dom";
import useProfileStatus from "@/hooks/useProfileStatus";

const BlankScreen = () => <div className="min-h-screen bg-gray-100" />;
const ProtectedRoute=({children,requireProfile=false,requireAdmin=false})=>{
    const { isLoaded,isSignedIn} = useAuth();
    const {data:profileStatus,isLoading:profileLoading} = useProfileStatus();
    const location = useLocation();


    if (!isLoaded)return <BlankScreen />
    if(!isSignedIn){
        return <Navigate to="/sign-in" state={{from:location}} replace/>

    };

    if (requireProfile || requireAdmin){
        if (profileLoading || profileStatus === undefined) return <BlankScreen />
        if (!profileStatus.isVerified){
            return <Navigate to="/onboarding-form" state={{location}} replace />
        }
        if (requireAdmin && profileStatus.role!='ADMIN'){
            return <Navigate to="/dashboard" replace />
        }
    };
    return children
};
export default ProtectedRoute