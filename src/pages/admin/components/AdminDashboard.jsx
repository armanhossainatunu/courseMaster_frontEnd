import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { getMe } from "../../../services/auth.api";
import AdminRoute from "../../../routes/AdminRoute";
import AdminSidebar from "./AdminSidebar";

export default function AdminDashboard() {
    const [me, setMe] = useState(null);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;

        const run = async () => {
            setStatus("loading");
            setError("");
            try {
                const response = await getMe();
                const user = response?.data?.user ?? response?.data;
                if (!user || typeof user !== "object") {
                    throw new Error("The server returned an invalid user profile.");
                }
                if (active) {
                    setMe(user);
                    setStatus("success");
                }
            } catch (requestError) {
                if (active) {
                    setMe(null);
                    setError(
                        requestError.response?.data?.message ||
                        requestError.message ||
                        "Please check your connection and try again."
                    );
                    setStatus("error");
                }
            }
        };

        run();
        return () => {
            active = false;
        };
    }, [attempt]);

    const handleRetry = () => setAttempt((current) => current + 1);

    return (
        <AdminRoute me={me} status={status} error={error} onRetry={handleRetry}>
            <div className="flex min-h-[80vh] w-full max-w-none flex-col lg:flex-row">
                <div className="hidden shrink-0 lg:block">
                    <AdminSidebar />
                </div>
                <div className="lg:hidden">
                    <AdminSidebar />
                </div>
                <main className="w-full flex-1 bg-base-100 p-2 sm:p-4 lg:p-5">
                    <Outlet />
                </main>
            </div>
        </AdminRoute>
    );
}
