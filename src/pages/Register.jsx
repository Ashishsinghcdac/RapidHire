import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import logo4 from '../assets/images/logo4.png'; // Adjust path if needed
import { signUP } from '../components/authentication/user-service';
import { getAllServices } from '../components/authentication/user-service';

function Register() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        role: '',
        services: []
    });
    const [allServices, setAllServices] = useState([]);

    useEffect(() => {
        if (form.role === "SERVICE_PROVIDER") {
            getAllServices().then((data) => {
                setAllServices(data);
            }).catch(err => {
                console.error("Error fetching services", err);
            });
        }
    }, [form.role]);

    const handleServiceChange = (serviceId) => {
        setFormData((prev) => {
            const selected = prev.services.includes(serviceId)
                ? prev.services.filter((id) => id !== serviceId)
                : [...prev.services, serviceId];
            return { ...prev, services: selected };
        });
    };

    const [error, setError] = useState('');
    const navigate = useNavigate();

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    const phoneRegex = /^\d{10}$/;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.phone || !form.address || !form.role) {
        toast.error('Please fill in all fields.');
        setError('Please fill in all fields.');
        return;
    }

    if (form.role === "SERVICE_PROVIDER" && form.services.length === 0) {
        toast.error('Please select a service.');
        setError('Please select a service.');
        return;
    }

    if (!passwordRegex.test(form.password)) {
        toast.error('Password must be at least 8 characters and include one uppercase, one lowercase, one number, and one special character.');
        setError('Password must be at least 8 characters and include one uppercase, one lowercase, one number, and one special character.');
        return;
    }

    if (!phoneRegex.test(form.phone)) {
        toast.error('Phone number must be exactly 10 digits.');
        setError('Phone number must be exactly 10 digits.');
        return;
    }

    setError('');

    let transformedForm = { ...form };

    if (form.role === "SERVICE_PROVIDER") {
        // Backend expects serviceId instead of id
        transformedForm = {
            ...form,
            services: form.services.map(id => ({ serviceId: id }))
        };
    }

    // Call the signUP function with the transformed form data
    signUP(transformedForm)
        .then(data => {
            if (data) {
                toast.success('Registration successful! Please login to continue.');
                setForm({
                    name: '',
                    email: '',
                    password: '',
                    phone: '',
                    address: '',
                    role: '',
                    services: []
                });
                navigate('/login');
            }
        })
        .catch(err => {
            console.error(err);
            setError('Registration failed. Please try again.');
        });
};


    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', background: '#e3f2fd' }}>
            <form
                className="p-4 rounded-4 shadow"
                style={{
                    minWidth: 340,
                    maxWidth: 400,
                    width: '100%',
                    background: '#E6E6FA',
                    border: '1.5px solid #e0e0e0',
                    boxShadow: '0 6px 32px 0 rgba(44,62,80,0.10), 0 1.5px 4px 0 rgba(44,62,80,0.08)'
                }}
                onSubmit={handleSubmit}
            >
                <div className="text-center mb-3">
                    <img src={logo4} alt="RapidHire Logo" style={{ height: 70, borderRadius: 8, marginBottom: 8 }} />
                    <h3 className="mb-2" style={{ color: '#232526', fontWeight: 700, letterSpacing: 1 }}>Welcome to RAPID HIRE</h3>
                    <div style={{ color: '#888', fontSize: 15, marginBottom: 8 }}>Register</div>
                </div>
                {error && <div className="alert alert-danger py-2">{error}</div>}
                <div className="mb-3">
                    <label htmlFor="name" className="form-label" style={{ fontWeight: 500 }}>Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label" style={{ fontWeight: 500 }}>Email address</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label" style={{ fontWeight: 500 }}>Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="phone" className="form-label" style={{ fontWeight: 500 }}>Phone Number</label>
                    <input
                        type="text"
                        className="form-control"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Enter 10 digit phone number"
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="address" className="form-label" style={{ fontWeight: 500 }}>Address</label>
                    <input
                        type="text"
                        className="form-control"
                        id="address"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="Enter your address"
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="role" className="form-label" style={{ fontWeight: 500 }}>Role</label>
                    <select
                        className="form-select"
                        id="role"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        required
                        style={{ background: '#fff', borderRadius: 6 }}
                    >
                        <option value="">Select Role</option>
                        <option value="USER">Customer</option>
                        <option value="SERVICE_PROVIDER">Service Provider</option>
                    </select>
                </div>
                {form.role === "SERVICE_PROVIDER" && (
                    <div className="mb-3">
                        <label htmlFor="services" className="form-label" style={{ fontWeight: 500 }}>
                            Select Services
                        </label>
                        <select
                            multiple
                            className="form-select"
                            id="services"
                            name="services"
                            value={form.services}
                            onChange={(e) => {
                                const selectedOptions = Array.from(e.target.selectedOptions).map(
                                    (option) => parseInt(option.value)
                                );
                                setForm({ ...form, services: selectedOptions });
                            }}
                            style={{ background: '#fff', borderRadius: 6 }}
                        >
                            {allServices.map((service) => (
                                <option key={service.id} value={service.id}>
                                    {service.name}
                                </option>
                            ))}
                        </select>
                        <small className="form-text text-muted">Hold Ctrl (Windows) or ⌘ (Mac) to select multiple.</small>
                    </div>
                )}


                <button
                    type="submit"
                    className="btn btn-dark w-100 py-2"
                    style={{
                        fontWeight: 600,
                        letterSpacing: 1,
                        background: '#505050',
                        border: 'none',
                        borderRadius: 6,
                    }}
                >
                    Register
                </button>
                <div className="text-center mt-3" style={{ fontSize: 14 }}>
                    <span>Already have an account? </span>
                    <a href="/login" className="text-decoration-none" style={{ color: '#232526', fontWeight: 500 }}>
                        Login
                    </a>
                </div>
            </form>
        </div>
    );
}

export default Register;