import React, { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Form, Button } from 'react-bootstrap';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        terms: false,
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Node Enrollment" />

            <h4 className="brand-font fw-black text-uppercase tracking-tight text-white mb-4">Node Enrollment</h4>
            <p className="small text-muted fw-bold text-uppercase tracking-widest mb-4">Initialize your operator identity.</p>

            <Form onSubmit={submit}>
                <Form.Group className="mb-3 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Legal Name</Form.Label>
                    <Form.Control
                        type="text"
                        value={data.name}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder="John Doe"
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoFocus
                    />
                    {errors.name && <div className="text-danger small mt-2 fw-bold">{errors.name}</div>}
                </Form.Group>

                <Form.Group className="mb-3 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Field Email</Form.Label>
                    <Form.Control
                        type="email"
                        value={data.email}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder="agent@safarisales.os"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    {errors.email && <div className="text-danger small mt-2 fw-bold">{errors.email}</div>}
                </Form.Group>

                <Form.Group className="mb-3 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Security Key</Form.Label>
                    <Form.Control
                        type="password"
                        value={data.password}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder={'\u2022'.repeat(8)}
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    {errors.password && <div className="text-danger small mt-2 fw-bold">{errors.password}</div>}
                </Form.Group>

                <Form.Group className="mb-4 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Confirm Key</Form.Label>
                    <Form.Control
                        type="password"
                        value={data.password_confirmation}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder={'\u2022'.repeat(8)}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    {errors.password_confirmation && <div className="text-danger small mt-2 fw-bold">{errors.password_confirmation}</div>}
                </Form.Group>

                <div className="d-grid gap-3 mb-4">
                    <Button 
                        type="submit" 
                        className="btn-savanna py-3" 
                        disabled={processing}
                    >
                        {processing ? 'Enrolling...' : 'Establish Identity'}
                    </Button>
                </div>

                <div className="text-center">
                    <Link href={route('login')} className="text-primary small text-decoration-none fw-bold text-uppercase tracking-widest opacity-75 hover-opacity-100">
                        Already have a node? Log In
                    </Link>
                </div>
            </Form>

            <style>{`
                .form-control:focus {
                    background-color: #050C0A;
                    border-color: #D4A84B;
                    color: #fff;
                    box-shadow: 0 0 0 0.25rem rgba(212, 168, 75, 0.1);
                }
                .hover-opacity-100:hover { opacity: 1 !important; }
            `}</style>
        </GuestLayout>
    );
}
