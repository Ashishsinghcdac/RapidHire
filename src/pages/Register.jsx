import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import logo4 from '../assets/images/logo4.png';
import { signUP, getAllServices } from '../components/authentication/user-service';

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
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (form.role === "SERVICE_PROVIDER") {
            getAllServices().then((data) => {
                setAllServices(data);
            }).catch(err => {
                console.error("Error fetching services", err);
            });
        }
    }, [form.role]);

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
            transformedForm = {
                ...form,
                services: form.services.map(id => ({ serviceId: id }))
            };
        }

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
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(120deg, #e0e7ff 0%, #f5f7fa 100%)'
            }}
        >
            <div className="row w-100 justify-content-center align-items-center" style={{ maxWidth: 1100 }}>
                {/* Left Side: Branding */}
                <div className="col-lg-6 d-none d-lg-flex flex-column align-items-center justify-content-center">
                    <img src={logo4} alt="RapidHire Logo" style={{ width: 120, borderRadius: 16, marginBottom: 24, boxShadow: "0 2px 12px #e0e0e0" }} />
                    <h1 className="fw-bold mb-3" style={{ color: "#4B3BB6", letterSpacing: 2 }}>Welcome to RAPID HIRE</h1>
                    <p className="lead text-secondary" style={{ maxWidth: 400 }}>
                        Join India's most trusted on-demand service platform.<br />
                        Book, provide, and manage services with ease.
                    </p>
                    <img
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80"
                        alt="Service"
                        style={{
                            width: 320,
                            borderRadius: 18,
                            marginTop: 30,
                            boxShadow: "0 8px 32px rgba(44,62,80,0.10)"
                        }}
                    />
                </div>
                {/* Right Side: Registration Form */}
                <div className="col-12 col-lg-6">
                    <form
                        className="p-4 rounded-4 shadow-lg bg-white"
                        style={{
                            minWidth: 340,
                            maxWidth: 420,
                            width: '100%',
                            margin: "0 auto",
                            border: '1.5px solid #e0e0e0',
                            boxShadow: '0 6px 32px 0 rgba(44,62,80,0.10), 0 1.5px 4px 0 rgba(44,62,80,0.08)'
                        }}
                        onSubmit={handleSubmit}
                    >
                        <div className="text-center mb-3 d-lg-none">
                            <img src={logo4} alt="RapidHire Logo" style={{ height: 60, borderRadius: 8, marginBottom: 8 }} />
                            <h3 className="mb-2" style={{ color: '#232526', fontWeight: 700, letterSpacing: 1 }}>Register</h3>
                        </div>
                        {error && <div className="alert alert-danger py-2">{error}</div>}
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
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
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                />
                            </div>
                            <div className="col-12 col-md-6">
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
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                />
                            </div>
                            <div className="col-12 col-md-6">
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
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                />
                                <small className="form-text text-muted">
                                    Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.
                                </small>
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="phone" className="form-label" style={{ fontWeight: 500 }}>Phone Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="phone"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="10 digit phone"
                                    required
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                />
                            </div>
                            <div className="col-12">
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
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                />
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="role" className="form-label" style={{ fontWeight: 500 }}>Role</label>
                                <select
                                    className="form-select"
                                    id="role"
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    required
                                    style={{ background: '#f8f9fa', borderRadius: 6 }}
                                >
                                    <option value="">Select Role</option>
                                    <option value="USER">Customer</option>
                                    <option value="SERVICE_PROVIDER">Service Provider</option>
                                </select>
                            </div>
                            {form.role === "SERVICE_PROVIDER" && (
                                <div className="col-12 col-md-6">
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
                                        style={{ background: '#f8f9fa', borderRadius: 6 }}
                                    >
                                        {allServices.map((service) => (
                                            <option key={service.id} value={service.id}>
                                                {service.name}
                                            </option>
                                        ))}
                                    </select>
                                    <small className="form-text text-muted">
                                        Hold Ctrl (Windows) or ⌘ (Mac) to select multiple.
                                    </small>
                                </div>
                            )}
                        </div>
                        <button
                            type="submit"
                            className="btn w-100 py-2 mt-4"
                            style={{
                                fontWeight: 600,
                                letterSpacing: 1,
                                background: 'linear-gradient(90deg, #4B3BB6 0%, #6C63FF 100%)',
                                border: 'none',
                                borderRadius: 6,
                                color: "#fff",
                                fontSize: 17,
                                boxShadow: "0 2px 8px #e0e0e0"
                            }}
                        >
                            Register
                        </button>
                        <div className="text-center mt-3" style={{ fontSize: 15 }}>
                            <span>Already have an account? </span>
                            <a href="/login" className="text-decoration-none" style={{ color: '#4B3BB6', fontWeight: 600 }}>
                                Login
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;