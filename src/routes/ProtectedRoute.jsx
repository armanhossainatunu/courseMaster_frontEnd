import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getToken } from "../utils/auth";
import { getMe } from "../services/auth.api";

export default function ProtectedRoute({ children }) {
    const location = useLocation();
    const token = getToken();
    const [status, setStatus] = useState(() =>
        token ? "checking" : "unauthenticated"
    );

    useEffect(() => {
        let active = true;

        if (!token) return undefined;

        getMe()
            .then(() => {
                if (active) setStatus("authenticated");
            })
            .catch(() => {
                // Never trust token presence alone when the server cannot verify it.
                if (active) setStatus("unauthenticated");
            });

        return () => {
            active = false;
        };
    }, [token]);

    if (status === "checking") {
        return (
            <div className="flex min-h-screen items-center justify-center" role="status" aria-live="polite">
                <span className="loading loading-spinner loading-lg" aria-label="Checking authentication" />
            </div>
        );
    }

    if (status !== "authenticated") {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return children;
}
