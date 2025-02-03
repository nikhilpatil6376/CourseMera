import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../config/axiosInstance";
import HomeLayout from "../../layouts/HomeLayout";

function ResetPassword() {
    const navigate = useNavigate();
    const { resetToken } = useParams();
    const [passwords, setPasswords] = useState({
        password: "",
        confirmPassword: ""
    });

    function handleInputChange(e) {
        const { name, value } = e.target;
        setPasswords({
            ...passwords,
            [name]: value
        });
    }

    async function onFormSubmit(e) {
        e.preventDefault();
    
        if (!passwords.password || !passwords.confirmPassword) {
            toast.error("Both password fields are required");
            return;
        }
    
        if (passwords.password !== passwords.confirmPassword) {
            toast.error("Password and Confirm Password do not match");
            return;
        }
    
        try {
            const response = await toast.promise(
                axiosInstance.post(`user/reset/${resetToken}`, { password: passwords.password }),
                {
                    loading: "Resetting password...",
                    success: "Password reset successfully",
                    error: "Failed to reset password"
                }
            );
    
            if (response?.data) {
                setPasswords({
                    password: "",
                    confirmPassword: ""
                });
                navigate("/signin");
            }
        } catch (e) {
            toast.error(e.response?.data?.message || "Operation failed");
            console.log(e);
        }
    }    

    return (
        <HomeLayout>
            <div className="flex items-center justify-center h-[90vh]">
                <form onSubmit={onFormSubmit} noValidate className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-80 min-h-[26rem] shadow-[0_0_10px_black]">
                    <h1 className="text-center text-2xl font-semibold">Reset Password</h1>
                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="password" className="text-lg font-semibold">New Password</label>
                        <input
                            id="password"
                            className="bg-transparent px-2 py-1 border"
                            type="password"
                            placeholder="Enter new password"
                            name="password"
                            onChange={handleInputChange}
                            value={passwords.password}
                        />
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="confirmPassword" className="text-lg font-semibold">Confirm Password</label>
                        <input
                            id="confirmPassword"
                            className="bg-transparent px-2 py-1 border"
                            type="password"
                            placeholder="Confirm new password"
                            name="confirmPassword"
                            onChange={handleInputChange}
                            value={passwords.confirmPassword}
                        />
                    </div>
                    <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 transition-all ease-in-out duration-300 rounded-sm py-2 cursor-pointer text-lg">
                        Reset Password
                    </button>
                </form>
            </div>
        </HomeLayout>
    );
}

export default ResetPassword;