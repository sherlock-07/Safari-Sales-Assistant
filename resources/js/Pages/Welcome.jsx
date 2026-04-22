import React from 'react';
import { Link, Head } from '@inertiajs/react';
import { Navbar, Container, Nav, Row, Col, Button, Card } from 'react-bootstrap';
import { Compass, Zap, Layers, Shield, ChevronRight, ArrowRight, WifiOff, Users } from 'lucide-react';

export default function Welcome({ auth }) {
    return (
        <div className="safari-grid min-h-screen">
            <Head title="Safari Sales OS - Mastered Efficiency" />

            {/* ── Navigation ── */}
            <Navbar variant="dark" expand="lg" fixed="top" className="glass-panel py-3">
                <Container>
                    <Navbar.Brand className="brand-font d-flex align-items-center gap-3">
                        <img src="/assets/logo_master.png" width="40" height="40" alt="Logo" />
                        <span className="fs-3 fw-black text-uppercase italic">
                            Safari <span className="text-primary">Sales</span>
                        </span>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav" className="justify-content-center">
                        <Nav className="gap-lg-5 text-uppercase fw-bold small tracking-widest text-muted">
                            <Nav.Link href="#expeditions" className="hover-text-primary">Expeditions</Nav.Link>
                            <Nav.Link href="#ops" className="hover-text-primary">Wild Ops</Nav.Link>
                            <Nav.Link href="#tech" className="hover-text-primary">Technology</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                    <Nav className="gap-3 align-items-center">
                        {auth.user ? (
                            <Link href={route('dashboard')}>
                                <Button className="btn-savanna btn-sm px-4">Dashboard</Button>
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="text-white text-decoration-none small fw-bold text-uppercase tracking-widest">Login</Link>
                                <Link href={route('register')}>
                                    <Button className="btn-savanna btn-sm px-4">Join The Pride</Button>
                                </Link>
                            </>
                        )}
                    </Nav>
                </Container>
            </Navbar>

            {/* ── Hero Section ── */}
            <header className="vh-100 d-flex align-items-center position-relative overflow-hidden">
                <div className="position-absolute top-0 start-0 w-100 h-100 opacity-50 z-n1">
                    <img src="/assets/hero_banner.png" className="w-100 h-100 object-fit-cover" alt="Hero" />
                    <div className="position-absolute bottom-0 start-0 w-100 h-50 bg-gradient-to-t from-dark"></div>
                </div>

                <Container className="text-center animate-fade">
                    <div className="d-inline-flex align-items-center gap-2 px-3 py-1 border border-primary border-opacity-25 rounded-pill mb-4 bg-primary bg-opacity-10">
                        <span className="small text-primary fw-black text-uppercase tracking-widest">Elite Expedition Engine</span>
                    </div>
                    <h1 className="display-1 fw-black brand-font mb-4 text-glow italic">
                        COMMAND THE <br/>
                        <span className="text-primary">UNKNOWN.</span>
                    </h1>
                    <p className="lead text-muted mx-auto mb-5 max-w-700 font-medium">
                        A mission-critical operating system for global safari operators. 
                        Precision logistics from the Serengeti to the Skeleton Coast.
                    </p>
                    <div className="d-flex flex-column flex-sm-row justify-content-center gap-4">
                        <Link href={route('register')}>
                            <Button className="btn-savanna py-3 px-5 fs-5">Initiate Sequence</Button>
                        </Link>
                        <Button variant="outline-light" className="py-3 px-5 rounded-3 fw-bold flex items-center justify-center gap-2">
                            The Expedition Video <Zap size={18} />
                        </Button>
                    </div>
                </Container>
            </header>

            {/* ── Core Modules ── */}
            <section id="expeditions" className="py-5 bg-dark bg-opacity-50">
                <Container className="py-5">
                    <Row className="g-5 align-items-center">
                        <Col lg={6}>
                            <h2 className="display-4 fw-black brand-font mb-4 text-uppercase">
                                MODULAR <br/>
                                <span className="text-primary italic">EFFICIENCY.</span>
                            </h2>
                            <p className="text-muted mb-5 fs-5">
                                Every tool you need to manage a high-stakes safari agency, 
                                consolidated into a single, lightning-fast interface.
                            </p>
                            <div className="d-flex flex-column gap-4">
                                <FeatureItem 
                                    icon={<Layers className="text-primary" />} 
                                    title="Itinerary Orchestration" 
                                    desc="Complex, multi-stop adventure planning with real-time lodge availability."
                                />
                                <FeatureItem 
                                    icon={<Shield className="text-primary" />} 
                                    title="Guest Security Hub" 
                                    desc="Encrypted profile management for discerning global travelers."
                                />
                            </div>
                        </Col>
                        <Col lg={6}>
                            <div className="position-relative">
                                <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 bg-primary opacity-10 blur-100 rounded-circle"></div>
                                <img src="/assets/lifestyle_luxury.png" className="w-100 rounded-5 shadow-lg position-relative z-1" alt="Luxury" />
                                <Card className="glass-card position-absolute bottom-0 start-0 mb-n5 ms-n4 border-0 p-4 shadow-xl z-2">
                                    <Card.Body className="d-flex align-items-center gap-4">
                                        <Users size={48} className="text-primary" />
                                        <div>
                                            <h4 className="fw-black mb-0 brand-font fs-3 text-white">500+</h4>
                                            <p className="small text-uppercase fw-bold text-muted mb-0">Active Agencies</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* ── PWA / Offline ── */}
            <section id="ops" className="py-5 text-center">
                <Container className="py-5">
                    <div className="p-3 bg-primary bg-opacity-10 rounded-pill d-inline-flex mb-4">
                        <WifiOff size={40} className="text-primary" />
                    </div>
                    <h2 className="display-3 fw-black brand-font mb-4 text-glow italic">WILD OPS CAPABLE.</h2>
                    <p className="lead text-muted mx-auto mb-5 max-w-700">
                        Signal is a luxury in the deep bush. Our OS handles it. 
                        Offline persistence ensures your data travels as far as your Land Rovers.
                    </p>
                    <Row className="g-4 text-start">
                        <Col md={4}>
                            <Card className="glass-card h-100 p-4 border-0 shadow-sm transition-all hover-translate-y">
                                <Card.Body>
                                    <div className="p-2 bg-primary bg-opacity-10 rounded-3 d-inline-flex mb-4">
                                        <Zap size={24} className="text-primary" />
                                    </div>
                                    <h4 className="fw-black brand-font text-white mb-3 text-uppercase">Atomic Sync</h4>
                                    <p className="text-muted small mb-0">Instant background synchronization once connectivity is restored.</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        {/* More Cols can go here */}
                    </Row>
                </Container>
            </section>

            {/* ── Footer ── */}
            <footer className="py-5 border-top border-white border-opacity-5">
                <Container className="text-center py-4">
                    <img src="/assets/logo_master.png" width="60" className="opacity-25 mb-4" alt="Footer Logo" />
                    <p className="small text-muted fw-bold text-uppercase tracking-[0.4em]">Safari Sales Operating System</p>
                    <div className="d-flex justify-content-center gap-4 mt-4 small fw-black text-uppercase text-muted opacity-50">
                        <a href="#" className="text-white">Imprint</a>
                        <a href="#" className="text-white">Registry</a>
                        <a href="#" className="text-white">Encapsulation</a>
                    </div>
                </Container>
            </footer>

            <style>{`
                .max-w-700 { max-width: 700px; }
                .hover-text-primary:hover { color: var(--bs-primary) !important; }
                .hover-translate-y:hover { transform: translateY(-10px); }
                .blur-100 { filter: blur(100px); }
                .italic { font-style: italic; }
            `}</style>
        </div>
    );
}

function FeatureItem({ icon, title, desc }) {
    return (
        <div className="d-flex gap-4 p-4 rounded-4 glass-card border-0 transition-all hover-translate-y">
            <div className="p-3 bg-primary bg-opacity-10 rounded-3 h-fit text-primary">
                {React.cloneElement(icon, { size: 24 })}
            </div>
            <div>
                <h5 className="fw-black brand-font text-white mb-2 text-uppercase">{title}</h5>
                <p className="text-muted small mb-0 leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}
