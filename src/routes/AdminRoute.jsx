import { Navigate } from "react-router-dom";

export default function AdminRoute({ children, me, status, error, onRetry }) {
    if (status === "loading") {
        return (
            <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
                <span className="loading loading-spinner loading-lg" aria-label="Loading administrator profile" />
            </div>
        );
    }

    if (status === "error") {
        return (
            <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
                <h2 className="text-xl font-bold">Unable to load the admin dashboard</h2>
                <p className="text-sm text-base-content/70">{error || "Something went wrong while loading your account."}</p>
                <button type="button" className="btn btn-primary" onClick={onRetry}>Try again</button>
            </div>
        );
    }

    if (!me) return <Navigate to="/login" replace />;
    if (me.role !== "admin") return <Navigate to="/student" replace />;

    return children;
}
