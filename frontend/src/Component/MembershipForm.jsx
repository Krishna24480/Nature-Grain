import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./MembershipForm.css";

export default function MembershipForm() {
    const [form, setForm] = useState({
        fullName: "",
        age: "",
        gender: "",
        dob: "",
        familyMembers: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        // basic validation
        if (!form.fullName || !form.age || !form.gender || !form.dob) {
            alert("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/api/members/register",
                form
            );

           navigate("/pass",{
            state:{
                passId: response.data.passId,
                member:form
            }
           });

            // reset form
            setForm({
                fullName: "",
                age: "",
                gender: "",
                dob: "",
                familyMembers: ""
            });

        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const navigate = useNavigate();

    return (
        <div className="page">
            <div className="logo-box">🌾</div>

            <h1 className="brand">NatureGrain</h1>
            <p className="subtitle">Premium Organic Flour Membership</p>

            <div className="card">
                <h2>Join Our Family</h2>
                <p className="card-subtitle">
                    Fill in your details to get your digital yearly pass
                </p>

                <label>Full Name</label>
                <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                />

                <label>Age</label>
                <input
                    type="number"
                    name="age"
                    placeholder="Enter your age"
                    value={form.age}
                    onChange={handleChange}
                />

                <label>Gender</label>
                <div className="radio-group">
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={form.gender === "Male"}
                            onChange={handleChange}
                        /> Male
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={form.gender === "Female"}
                            onChange={handleChange}
                        /> Female
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Other"
                            checked={form.gender === "Other"}
                            onChange={handleChange}
                        /> Other
                    </label>
                </div>

                <label>Date of Birth</label>
                <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                />

                <label>Number of Family Members</label>
                <input
                    type="number"
                    name="familyMembers"
                    placeholder="Enter number of family members"
                    min="1"
                    value={form.familyMembers}
                    onChange={handleChange}
                />

                <button className="cta" onClick={handleSubmit} disabled={loading}>
                    {loading ? "Generating..." : "🌾 Generate My Yearly Pass"}
                </button>
            </div>
        </div>
    );
}