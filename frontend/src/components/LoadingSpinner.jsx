export default function LoadingSpinner() {
    return (
        <div className="d-flex align-items-center justify-content-center gap-2 my-4">

            <div className="spinner-border text-primary" role="status" />
            <span>Loading...</span>
        </div>
    );
}