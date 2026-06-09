import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { useForm } from "react-hook-form"
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { API_ENDPOINTS } from '../../config/api'

const Login = () => {

    const navigate = useNavigate();

    React.useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            navigate('/admin/dashboard');
        }
    }, [navigate]);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {

        try {

            const response = await fetch(
                API_ENDPOINTS.AUTHENTICATE,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            // if login failed (checking both response.ok and Laravel status field)
            if (!response.ok || result.status === false) {
                toast.error(result.message || "Invalid email or password");
                return;
            }

            // login success - save token and user ID
            localStorage.setItem('adminToken', result.access_token);
            localStorage.setItem('adminUser', JSON.stringify({ id: result.id }));

            toast.success(result.message || "Login successful");

            console.log("Success:", result);
            navigate('/admin/dashboard');

        } catch (error) {
            toast.error("Something went wrong");
            console.error("Error:", error);
        }
    };

    //    console.log(watch("example")) // watch input value by passing the name of it
    return (
        <>
            <Header />

            <main>
                <div className="container my-5 d-flex justify-content-center align-items-center">
                    <div className="login-form my-5">
                        <div className="card border-0 shadow">
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <h4 className="mb-3">Admin Login</h4>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">
                                            Email address
                                        </label>

                                        <input
                                            {...register("email", {
                                                required: "Email is required",
                                                pattern: {
                                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                                                    message: "Invalid email address",
                                                },
                                            })}
                                            type="email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            id="email"
                                            placeholder="Enter email"
                                        />

                                        {
                                            errors.email &&
                                            <p className="invalid-feedback">
                                                {errors.email.message}
                                            </p>
                                        }
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <input
                                            {...register("password", {
                                                required: "Password is required"
                                            })}

                                            type="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="password" placeholder="Password" />

                                        {
                                            errors.password &&
                                            <p className="invalid-feedback">
                                                {errors.password.message}
                                            </p>
                                        }


                                    </div>
                                    <button type="submit" className="btn btn-primary">Login</button>
                                </form>
                            </div>
                        </div>

                    </div>

                </div>
            </main>
            <Footer />
        </>
    )
}

export default Login