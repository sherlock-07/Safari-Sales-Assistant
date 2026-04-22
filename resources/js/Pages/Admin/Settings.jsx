import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { Settings as SettingsIcon, Save, Globe, Lock, Shield } from 'lucide-react';

export default function Settings() {
    return (
        <AppLayout title="Node Global Settings">
            <Container fluid className="px-0 animate-fade">
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h2 className="brand-font fw-black text-uppercase italic text-glow mb-2">System Infrastructure</h2>
                        <p className="text-muted small fw-bold text-uppercase tracking-widest mb-0">Configure global node parameters and security protocols.</p>
                    </div>
                </div>

                <Row className="g-4">
                    <Col lg={8}>
                        <Card className="glass-card border-0 mb-4">
                            <Card.Header className="bg-transparent border-bottom border-white border-opacity-5 p-4">
                                <h3 className="h6 fw-black brand-font uppercase mb-0 tracking-widest text-primary">Branding & Identity</h3>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Form>
                                    <Row className="mb-4">
                                        <Col md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Agency Name</Form.Label>
                                                <Form.Control className="bg-obsidian border-white border-opacity-10 text-white py-3 px-4" defaultValue="Safari Sales OS Default" />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group>
                                                <Form.Label className="small fw-black text-uppercase tracking-widest text-muted">Primary Currency</Form.Label>
                                                <Form.Select className="bg-obsidian border-white border-opacity-10 text-white py-3 px-4 shadow-none">
                                                    <option>USD - US Dollar</option>
                                                    <option>EUR - Euro</option>
                                                    <option>ZAR - South African Rand</option>
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Button className="btn-savanna d-flex align-items-center gap-2">
                                        <Save size={18} /> Update Infrastructure
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>

                        <Card className="glass-card border-0">
                            <Card.Header className="bg-transparent border-bottom border-white border-opacity-5 p-4">
                                <h3 className="h6 fw-black brand-font uppercase mb-0 tracking-widest text-danger">Security Matrix</h3>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <div className="d-flex align-items-center justify-content-between p-3 rounded-4 bg-dark bg-opacity-25 border border-white border-opacity-5 mb-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <Shield size={24} className="text-primary" />
                                        <div>
                                            <p className="fw-bold text-white mb-0">Two-Factor Authentication</p>
                                            <p className="small text-muted mb-0">Requires physical key for operational access.</p>
                                        </div>
                                    </div>
                                    <Button variant="outline-primary" size="sm" className="fw-bold px-3">Enable</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col lg={4}>
                        <Card className="glass-card border-0 mb-4 text-center p-4">
                            <div className="p-4 bg-primary bg-opacity-10 rounded-circle w-fit mx-auto mb-4">
                                <Globe size={48} className="text-primary" />
                            </div>
                            <h4 className="fw-black brand-font uppercase mb-2">PWA Sync Stats</h4>
                            <p className="small text-muted mb-4 tracking-widest uppercase fw-bold">Dexie Persistence Layer</p>
                            <div className="d-flex justify-content-between px-4 py-2 border-bottom border-white border-opacity-5">
                                <span className="small text-muted">Local Objects</span>
                                <span className="small fw-black text-white">4,256</span>
                            </div>
                            <div className="d-flex justify-content-between px-4 py-2">
                                <span className="small text-muted">Last Cloud Sync</span>
                                <span className="small fw-black text-white text-uppercase">Active</span>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>

            <style>{`
                .form-control:focus, .form-select:focus {
                    background-color: #050C0A;
                    border-color: #D4A84B;
                    color: #fff;
                    box-shadow: 0 0 0 0.25rem rgba(212, 168, 75, 0.1);
                }
            `}</style>
        </AppLayout>
    );
}
