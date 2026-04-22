import React from 'react';
import { Link } from '@inertiajs/react';
import { Container, Card } from 'react-bootstrap';

export default function GuestLayout({ children }) {
    return (
        <div className="safari-grid min-h-screen d-flex flex-column align-items-center justify-content-center bg-obsidian py-5 px-3">
            <div className="animate-fade text-center mb-5">
                <Link href="/" className="text-decoration-none">
                    <img src="/assets/logo_master.png" width="80" height="80" alt="Logo" className="mb-4" />
                    <h2 className="brand-font fw-black text-uppercase italic text-primary fs-3">Safari Sales <span className="text-white">OS</span></h2>
                </Link>
            </div>

            <Card className="glass-card border-0 shadow-lg animate-fade delay-100" style={{ maxWidth: '450px', width: '100%' }}>
                <Card.Body className="p-5">
                    {children}
                </Card.Body>
            </Card>

            <div className="mt-5 text-center">
                <p className="small fw-bold text-muted text-uppercase tracking-widest opacity-50">© 2026 Operations Infrastructure</p>
            </div>

            <style>{`
                .delay-100 { animation-delay: 0.1s; }
            `}</style>
        </div>
    );
}
