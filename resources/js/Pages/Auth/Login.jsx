import React, { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Form, Button, Alert } from 'react-bootstrap';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Node Login" />

            {status && (
                <Alert variant="success" className="mb-4 bg-opacity-10 text-success border-success border-opacity-25 small fw-bold tracking-widest text-uppercase">
                    {status}
                </Alert>
            )}

            <h4 className="brand-font fw-black text-uppercase tracking-tight text-white mb-4">Node Authentication</h4>

            <Form onSubmit={submit}>
                <Form.Group className="mb-4 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Field Email</Form.Label>
                    <Form.Control
                        type="email"
                        value={data.email}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder="agent@safarisales.os"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoFocus
                    />
                    {errors.email && <div className="text-danger small mt-2 fw-bold">{errors.email}</div>}
                </Form.Group>

                <Form.Group className="mb-4 text-start">
                    <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Security Key</Form.Label>
                    <Form.Control
                        type="password"
                        value={data.password}
                        className="bg-obsidian border-white border-opacity-10 text-white rounded-3 py-3"
                        placeholder="••••••••"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    {errors.password && <div className="text-danger small mt-2 fw-bold">{errors.password}</div>}
                </Form.Group>

                <Form.Group className="mb-4 text-start">
                    <Form.Check 
                        type="checkbox"
                        id="remember"
                        label={<span className="small fw-bold text-muted text-uppercase tracking-widest ms-2">Persistent Session</span>}
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                </Form.Group>

                <div className="d-grid gap-3 mb-4">
                    <Button 
                        type="submit" 
                        className="btn-savanna py-3" 
                        disabled={processing}
                    >
                        {processing ? 'Decrypting...' : 'Initiate Access'}
                    </Button>
                </div>

                <div className="text-center">
                    {canResetPassword && (
                        <Link href={route('password.request')} className="text-primary small text-decoration-none fw-bold text-uppercase tracking-widest opacity-75 hover-opacity-100">
                            Lost Your Credentials?
                        </Link>
                    )}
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
