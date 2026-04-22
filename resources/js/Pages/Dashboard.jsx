import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { Users, Ticket, FileText, TrendingUp, ArrowUpRight, ArrowDownRight, Compass } from 'lucide-react';

export default function Dashboard({ stats, recentClients, recentBookings }) {
    return (
        <AppLayout title="Expedition Command Center">
            {/* ── KPI Grid ── */}
            <Row className="g-4 mb-5 animate-fade">
                <Col md={3}>
                    <StatCard 
                        title="Active Guests" 
                        value={stats?.totalClients ?? 0} 
                        trend="+12%" 
                        icon={<Users className="text-primary" />} 
                        up 
                    />
                </Col>
                <Col md={3}>
                    <StatCard 
                        title="Confirmed Bookings" 
                        value={stats?.activeBookings ?? 0} 
                        trend="+5%" 
                        icon={<Ticket className="text-primary" />} 
                        up 
                    />
                </Col>
                <Col md={3}>
                    <StatCard 
                        title="Pending Quotations" 
                        value={stats?.pendingQuotes ?? 0} 
                        trend="-2%" 
                        icon={<FileText className="text-primary" />} 
                    />
                </Col>
                <Col md={3}>
                    <StatCard 
                        title="Monthly Revenue" 
                        value={`$${(stats?.monthlyRevenue ?? 0).toLocaleString()}`} 
                        trend="+18%" 
                        icon={<TrendingUp className="text-primary" />} 
                        up 
                    />
                </Col>
            </Row>

            {/* ── Main Data View ── */}
            <Row className="g-4">
                {/* Recent Expeditions Table */}
                <Col lg={8}>
                    <Card className="glass-card border-0 h-100">
                        <Card.Header className="bg-transparent border-bottom border-white border-opacity-5 p-4 d-flex justify-content-between align-items-center">
                            <h3 className="h5 fw-black brand-font uppercase mb-0 tracking-widest text-glow">Recent Expeditions</h3>
                            <Button variant="outline-primary" size="sm" className="fw-bold px-3">View All Log</Button>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <Table responsive hover variant="dark" className="bg-transparent mb-0">
                                <thead className="small fw-black text-uppercase tracking-widest text-muted border-bottom border-white border-opacity-5">
                                    <tr>
                                        <th className="px-4 py-3">Guest / Group</th>
                                        <th className="py-3">Status</th>
                                        <th className="py-3 text-end px-4">Yield</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(recentBookings || []).map((booking) => (
                                        <tr key={booking.id} className="border-bottom border-white border-opacity-5 align-middle">
                                            <td className="px-4 py-4">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="bg-primary bg-opacity-10 p-2 rounded-circle">
                                                        <Compass size={20} className="text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="fw-bold mb-0 text-white">{booking.client?.first_name} {booking.client?.last_name}</p>
                                                        <p className="small text-muted mb-0">Expedition #{booking.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg="success" className="bg-opacity-10 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill uppercase fw-bold tracking-widest" style={{fontSize: '9px'}}>
                                                    Active Ops
                                                </Badge>
                                            </td>
                                            <td className="text-end px-4">
                                                <span className="fw-black text-white">$4,250</span>
                                            </td>
                                        </tr>
                                    ))}
                                    {(!recentBookings || recentBookings.length === 0) && (
                                        <tr>
                                            <td colSpan="3" className="text-center py-5 text-muted small italic">No active missions detected.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Recent Leads / Agents */}
                <Col lg={4}>
                    <Card className="glass-card border-0 h-100">
                        <Card.Header className="bg-transparent border-bottom border-white border-opacity-5 p-4 d-flex justify-content-between align-items-center">
                            <h3 className="h5 fw-black brand-font uppercase mb-0 tracking-widest text-glow">New Contacts</h3>
                            <Users size={20} className="text-primary opacity-50" />
                        </Card.Header>
                        <Card.Body className="p-4">
                            <div className="vertical-timeline space-y-6">
                                {(recentClients || []).map((client) => (
                                    <div key={client.id} className="d-flex align-items-start gap-4 mb-4 pb-4 border-bottom border-white border-opacity-5 last:border-0">
                                        <div className="p-2 bg-primary bg-opacity-20 rounded-circle text-primary">
                                            <Users size={16} />
                                        </div>
                                        <div>
                                            <p className="fw-bold mb-1 text-white">{client.first_name} {client.last_name}</p>
                                            <p className="small text-muted mb-2">{client.country || 'Global Client'}</p>
                                            <Badge bg="primary" className="bg-opacity-10 text-primary border border-primary border-opacity-25 uppercase px-2 py-1" style={{fontSize: '8px'}}>Lead</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <style>{`
                .max-w-700 { max-width: 700px; }
                .tracking-tightest { letter-spacing: -0.05em; }
                .table-hover tbody tr:hover { background-color: rgba(212, 168, 75, 0.05) !important; cursor: pointer; }
                .last\:border-0:last-child { border-bottom: none !important; }
            `}</style>
        </AppLayout>
    );
}

function StatCard({ title, value, trend, icon, up }) {
    return (
        <Card className="glass-card border-0 shadow-sm transition-all hover-translate-y">
            <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="p-3 bg-primary bg-opacity-10 rounded-4">
                        {icon}
                    </div>
                    <div className={`d-flex align-items-center gap-1 small fw-bold uppercase tracking-widest ${up ? 'text-success' : 'text-danger'}`}>
                        {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {trend}
                    </div>
                </div>
                <h6 className="small fw-black text-uppercase tracking-widest text-muted mb-2" style={{fontSize: '10px'}}>{title}</h6>
                <h2 className="display-6 fw-black brand-font mb-0 text-glow italic text-white">{value}</h2>
            </Card.Body>
        </Card>
    );
}
