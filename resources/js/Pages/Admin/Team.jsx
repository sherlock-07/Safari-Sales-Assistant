import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Container, Card, Table, Button, Badge } from 'react-bootstrap';
import { Users, UserPlus, Shield, Settings } from 'lucide-react';

export default function Team() {
    return (
        <AppLayout title="Node Team Management">
            <Container fluid className="px-0 animate-fade">
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h2 className="brand-font fw-black text-uppercase italic text-glow mb-2">Team Personnel</h2>
                        <p className="text-muted small fw-bold text-uppercase tracking-widest mb-0">Manage operators and node permissions.</p>
                    </div>
                    <Button className="btn-savanna d-flex align-items-center gap-2">
                        <UserPlus size={18} /> Enroll Operator
                    </Button>
                </div>

                <Card className="glass-card border-0 shadow-lg">
                    <Card.Header className="bg-transparent border-bottom border-white border-opacity-5 p-4">
                        <h3 className="h6 fw-black brand-font uppercase mb-0 tracking-widest text-primary">Active Operators</h3>
                    </Card.Header>
                    <Card.Body className="p-0">
                        <Table responsive hover variant="dark" className="bg-transparent mb-0">
                            <thead className="small fw-black text-uppercase tracking-widest text-muted border-bottom border-white border-opacity-5">
                                <tr>
                                    <th className="px-4 py-3">Operator</th>
                                    <th className="py-3">Role</th>
                                    <th className="py-3">Status</th>
                                    <th className="py-3 text-end px-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-bottom border-white border-opacity-5 align-middle">
                                    <td className="px-4 py-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="bg-primary bg-opacity-10 p-2 rounded-circle">
                                                <Users size={20} className="text-primary" />
                                            </div>
                                            <div>
                                                <p className="fw-bold mb-0 text-white">Lead Operator</p>
                                                <p className="small text-muted mb-0 font-monospace">admin@safarisales.os</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 uppercase px-3 py-2 rounded-pill fw-bold tracking-widest" style={{fontSize: '9px'}}>
                                            Command
                                        </Badge>
                                    </td>
                                    <td>
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="bg-success rounded-circle" style={{width: 8, height: 8}}></div>
                                            <span className="small fw-bold text-muted uppercase tracking-widest">Active</span>
                                        </div>
                                    </td>
                                    <td className="text-end px-4">
                                        <Button variant="link" className="text-primary p-0">
                                            <Settings size={18} />
                                        </Button>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            </Container>
        </AppLayout>
    );
}
