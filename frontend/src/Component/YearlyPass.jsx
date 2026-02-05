import { useLocation, useNavigate } from "react-router-dom";
import "./YearlyPass.css";

export default function YearlyPass() {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) {
        return (
            <div className="page">
                <h2>No pass found</h2>
                <button onClick={() => navigate("/")}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="pass-card">

                <h2 className="congrats">🎉 Congratulations!</h2>

                <p className="welcome-text">
                    You are now a proud member of the <strong>NatureGrain Family</strong> 🌾  
                    <br />
                    Thank you for joining us.
                </p>

                <button onClick={() => navigate("/")}>
                    ➕ Register Another Member
                </button>

            </div>
        </div>
    );
}