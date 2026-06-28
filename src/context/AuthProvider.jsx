import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("currentUser")) || null;
    });

    useEffect(() => {

        const existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];

        const adminExists = existingUsers.find((user) => user.email === "admin123@gmail.com" );

        if (!adminExists) {

            const adminUser = {
                name: "Admin",
                email: "admin123@gmail.com",
                password: "Admin@123",
                role: "admin"
            };

            existingUsers.push(adminUser);

            localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));
        }

    }, []);

    const login = (userData) => {
        setUser(userData)
        localStorage.setItem("currentUser", JSON.stringify(userData))

    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("currentUser")

    }

    const register = (userData) => {

        const existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];

        const userExist = existingUsers.find((user) => user.email === userData.email);

        if (userExist) {
            alert("Email already Registerd");
            return false;
        }
        existingUsers.push(userData);
        localStorage.setItem("registeredUsers", JSON.stringify(existingUsers))
        return true;

    }

    return (
        <>
            <AuthContext.Provider value={{
                user,
                login,
                logout,
                register
            }}
            >
                {children}

            </AuthContext.Provider>
        </>
    )
}
export default AuthProvider;