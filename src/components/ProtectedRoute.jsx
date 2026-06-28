import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";


const ProtectedRoute = ({requiredRole, children})=> {
    const {user} = useContext(AuthContext);

//login check
    if(!user) {
        return <Navigate to="/login"/>;
    }
    
//role check
    if(requiredRole && requiredRole !== user.role){       //the && operator is using short-circuit evaluation
        return <Navigate to="/login"/>;
    }

    return children;
};
export default ProtectedRoute;