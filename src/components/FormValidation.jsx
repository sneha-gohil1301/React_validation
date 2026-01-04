import { useState } from "react";

const FormValidation = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "",
        city: "",
        password: "",
        confirmPassword: "",
        agree: false,
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};

        if (!form.name) newErrors.name = "Name is required";
        if (!form.email) newErrors.email = "Email is required";
        if (!form.phone) newErrors.phone = "Phone is required";
        if (!form.password) newErrors.password = "Password is required";
        if (form.password !== form.confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";
        if (!form.agree) newErrors.agree = "Please accept terms";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Form Submitted Successfully ✅");
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl">
            <h2 className="text-xl font-bold mb-4">Registration Form</h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    className="input"
                    onChange={handleChange}
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    className="input"
                    onChange={handleChange}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter phone number"
                    className="input"
                    onChange={handleChange}
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

                <select
                    name="gender"
                    className="input"
                    onChange={handleChange}
                >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                </select>

                <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    className="input"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    className="input"
                    onChange={handleChange}
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    className="input"
                    onChange={handleChange}
                />
                {errors.confirmPassword && (
                    <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
                )}

                <label className="flex items-center gap-2">
                    <input type="checkbox" name="agree" onChange={handleChange} />
                    <span>I agree to Terms & Privacy Policy</span>
                </label>
                {errors.agree && <p className="text-red-500 text-sm">{errors.agree}</p>}

                <div className="flex gap-3">
                    <button type="reset" className="btn-secondary">Reset</button>
                    <button type="submit" className="btn-primary">Submit Form</button>
                </div>

            </form>
        </div>
    );
};

export default FormValidation;
