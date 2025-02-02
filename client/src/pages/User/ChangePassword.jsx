import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../config/axiosInstance";
import HomeLayout from "../../layouts/HomeLayout";
import { isValidPassword } from "../../helpers/regexMatcher";
import { Link } from "react-router-dom";

function ChangePassword() {
    const navigate = useNavigate();
    const [passwords, setPasswords] = useState({
        oldPassword: "",
        newPassword: "",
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
        
        if (!passwords.oldPassword || !passwords.newPassword || !passwords.confirmPassword) {
            toast.error("All fields are mandatory");
            return;
        }
        
        if (passwords.newPassword !== passwords.confirmPassword) {
            toast.error("New password and confirm password do not match");
            return;
        }
    
        if (!isValidPassword(passwords.newPassword)) {
            toast.error("Invalid password format. It should be 6-16 characters long with at least a number and a special character");
            return;
        }
    
        try {
            const updateResponse = axiosInstance.post("user/change-password", {
                oldPassword: passwords.oldPassword,
                newPassword: passwords.newPassword
            });
    
            toast.promise(updateResponse, {
                loading: "Updating password...",
                success: "Password changed successfully",
                error: "Failed to change password"
            });
    
            const responseData = await updateResponse;
            console.log(responseData);
    
            if (responseData?.data) {
                setPasswords({
                    oldPassword: "",
                    newPassword: "",
                    confirmPassword: ""
                });
                navigate("/");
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
                    <h1 className="text-center text-2xl font-semibold">Change Password</h1>
                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="oldPassword" className="text-lg font-semibold">Old Password</label>
                        <input 
                            id="oldPassword"
                            className="bg-transparent px-2 py-1 border"
                            type="password"
                            placeholder="Enter old password"
                            name="oldPassword"
                            onChange={handleInputChange}
                            value={passwords.oldPassword}
                        />
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="newPassword" className="text-lg font-semibold">New Password</label>
                        <input 
                            id="newPassword"
                            className="bg-transparent px-2 py-1 border"
                            type="password"
                            placeholder="Enter new password"
                            name="newPassword"
                            onChange={handleInputChange}
                            value={passwords.newPassword}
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
                        Change Password
                    </button>
                    <Link to="/user/forgotpassword">
                        <p className="text-accent cursor-pointer flex items-center justify-center w-full gap-2 mt-2">
                            Forgot your password? Reset here
                        </p>
                    </Link>
                </form>
            </div>
        </HomeLayout>
    );
}

export default ChangePassword;
