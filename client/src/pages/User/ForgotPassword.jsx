import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../config/axiosInstance";
import HomeLayout from "../../layouts/HomeLayout";
import { Link } from "react-router-dom";

function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");

    function handleInputChange(e) {
        setEmail(e.target.value);
    }

    async function onFormSubmit(e) {
        e.preventDefault();

        if (!email) {
            toast.error("Email is required");
            return;
        }

        try {
            // Show loading toast
            const response = await toast.promise(
                axiosInstance.post("user/forgot-password", { email }),
                {
                    loading: "Sending reset email...",
                    success: "Password reset link sent successfully",
                    error: "Failed to send reset link"
                }
            );

            // Handle the response after toast is completed
            if (response?.data) {
                setEmail("");
                navigate("/signin");
            }
        } catch (e) {
            // Handle error if the promise fails
            toast.error(e.response?.data?.message || "Operation failed");
            console.log(e);
        }
    }

    return (
        <HomeLayout>
            <div className="flex items-center justify-center h-[90vh]">
                <form onSubmit={onFormSubmit} noValidate className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-80 min-h-[26rem] shadow-[0_0_10px_black]">
                    <h1 className="text-center text-2xl font-semibold">Forgot Password</h1>
                    <div className="flex flex-col gap-1 w-full">
                        <label htmlFor="email" className="text-lg font-semibold">Email Address</label>
                        <input
                            id="email"
                            className="bg-transparent px-2 py-1 border"
                            type="email"
                            placeholder="Enter your email"
                            name="email"
                            onChange={handleInputChange}
                            value={email}
                        />
                    </div>
                    <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 transition-all ease-in-out duration-300 rounded-sm py-2 cursor-pointer text-lg">
                        Send Reset Link
                    </button>
                    <Link to="/signin">
                        <p className="text-accent cursor-pointer flex items-center justify-center w-full gap-2 mt-2">
                            Remember your password? Login here
                        </p>
                    </Link>
                </form>
            </div>
        </HomeLayout>
    );
}

export default ForgotPassword;
