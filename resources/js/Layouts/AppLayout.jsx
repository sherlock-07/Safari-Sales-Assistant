import React, { useState, useEffect } from 'react';
import { Link, usePage, router, Head } from '@inertiajs/react';
import { Container, Navbar, Nav, NavDropdown, Offcanvas, Button, Badge, Row, Col } from 'react-bootstrap';
import { 
    Wifi, 
    WifiOff, 
    Bell, 
    Menu, 
    X, 
    ChevronDown, 
    Compass, 
    Users, 
    FileText, 
    Ticket, 
    Map, 
    Package, 
    Calendar, 
    PawPrint, 
    Target, 
    Truck, 
    Home, 
    CreditCard, 
    BarChart, 
    Settings, 
    Globe
} from 'lucide-react';

export default function AppLayout({ children, title }) {
    const { auth } = usePage().props;
    const [showSidebar, setShowSidebar] = useState(false);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const navSections = [
        {
            label: 'Sales Control',
            items: [
                { name: 'Dashboard', href: route('dashboard'), icon: <BarChart size={18} /> },
                { name: 'Guest CRM', href: route('crm.index'), icon: <Users size={18} /> },
                { name: 'Quotations', href: route('quotations.index'), icon: <FileText size={18} /> },
                { name: 'Bookings', href: route('bookings.index'), icon: <Ticket size={18} /> },
            ],
        },
        {
            label: 'Product Inventory',
            items: [
                { name: 'Destinations', href: route('destinations.index'), icon: <Map size={18} /> },
                { name: 'Packages', href: route('packages.index'), icon: <Package size={18} /> },
                { name: 'Itineraries', href: route('itineraries.index'), icon: <Calendar size={18} /> },
            ],
        },
        {
            label: 'Wild Ops',
            items: [
                { name: 'Expeditions', href: route('safaris.index'), icon: <PawPrint size={18} /> },
                { name: 'Guides', href: route('guides.index'), icon: <Target size={18} /> },
                { name: 'Fleet', href: route('vehicles.index'), icon: <Truck size={18} /> },
                { name: 'Lodges', href: route('accommodations.index'), icon: <Home size={18} /> },
            ],
        },
        {
            label: 'Back Office',
            items: [
                { name: 'Finance', href: route('payments.index'), icon: <CreditCard size={18} /> },
                { name: 'Admin Hub', href: route('admin.team'), icon: <Settings size={18} /> },
            ],
        },
    ];

    const sidebarContent = (
        <div className="d-flex flex-column h-100 py-4 px-3">
            <div className="brand-font px-3 mb-5 d-flex align-items-center gap-3">
                <img src="/assets/logo_master.png" width="32" height="32" alt="Logo" />
                <div className="lh-1">
                    <span className="fs-5 fw-black text-uppercase italic text-primary">Safari Sales</span>
                    <p className="text-muted small mb-0 fw-bold tracking-widest uppercase" style={{fontSize: '9px'}}>Operations Platform</p>
                </div>
            </div>

            <Nav className="flex-column flex-grow-1 gap-4">
                {navSections.map((section) => (
                    <div key={section.label} className="mb-2">
                        <p className="text-muted small fw-black text-uppercase tracking-widest px-3 mb-3" style={{fontSize: '10px'}}>{section.label}</p>
                        {section.items.map((item) => (
                            <Link 
                                key={item.name} 
                                href={item.href}
                                className={`nav-link text-sand fw-bold d-flex align-items-center gap-3 px-3 py-2 rounded-3 mb-1 border-0 hover-bg-primary transition-all ${route().current(item.href) ? 'bg-primary text-obsidian' : ''}`}
                            >
                                <span className={route().current(item.href) ? 'text-obsidian' : 'text-primary'}>{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </div>
                ))}
            </Nav>

            <div className={`mt-auto p-3 rounded-4 d-flex align-items-center gap-3 ${isOnline ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}`}>
                {isOnline ? <Wifi size={16} /> : <WifiOff size={16} />}
                <span className="small fw-black text-uppercase tracking-widest">{isOnline ? 'Node Online' : 'Wild Mode Only'}</span>
            </div>
        </div>
    );

    return (
        <div className="d-flex bg-obsidian text-sand min-h-screen">
            <Head title={title} />
            
            {/* ── Sidebar (Desktop) ── */}
            <aside className="d-none d-lg-block border-end border-white border-opacity-5" style={{ width: '280px', flexShrink: 0 }}>
                {sidebarContent}
            </aside>

            {/* ── Mobile Sidebar (Offcanvas) ── */}
            <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} className="bg-obsidian border-end border-white border-opacity-5" style={{ width: '280px' }}>
                <Offcanvas.Body className="p-0">
                    {sidebarContent}
                </Offcanvas.Body>
            </Offcanvas>

            {/* ── Main Content ── */}
            <div className="flex-grow-1 d-flex flex-column h-screen overflow-hidden">
                <Navbar expand="lg" variant="dark" className="border-bottom border-white border-opacity-5 py-3 glass-panel">
                    <Container fluid className="px-4">
                        <Button 
                            variant="link" 
                            className="d-lg-none text-sand p-0 me-3" 
                            onClick={() => setShowSidebar(true)}
                        >
                            <Menu size={24} />
                        </Button>
                        
                        <h1 className="h5 fw-black brand-font text-uppercase mb-0 tracking-tightest">{title}</h1>

                        <Nav className="ms-auto flex-row align-items-center gap-4">
                            {/* Team Switcher */}
                            {auth.user?.current_team && (
                                <NavDropdown 
                                    title={<span className="fw-bold small text-uppercase tracking-widest opacity-75">{auth.user.current_team.name}</span>}
                                    id="team-nav-dropdown"
                                    align="end"
                                    className="d-none d-sm-block text-glow"
                                >
                                    <div className="p-2 small fw-black text-uppercase tracking-widest text-[#D4A84B]">Current Node</div>
                                    <Link href={route('teams.show', auth.user.current_team)} className="dropdown-item small">Node Settings</Link>
                                    <NavDropdown.Divider />
                                    <div className="p-2 small fw-black text-uppercase tracking-widest text-[#D4A84B]">Switch Network</div>
                                    {auth.user.all_teams?.map((team) => (
                                        <button 
                                            key={team.id} 
                                            onClick={() => router.put(route('current-team.update'), { team_id: team.id })}
                                            className="dropdown-item small d-flex align-items-center gap-2"
                                        >
                                            {team.id === auth.user.current_team_id && <Badge bg="primary" pill style={{width: 8, height: 8, padding: 0}}> </Badge>}
                                            {team.name}
                                        </button>
                                    ))}
                                </NavDropdown>
                            )}

                            <NavDropdown 
                                title={
                                    <div className="d-flex align-items-center gap-2 hover-text-primary transition-all">
                                        <div className="p-1 border border-primary border-opacity-25 rounded-circle">
                                            <div className="bg-primary bg-opacity-20 flex items-center justify-center rounded-circle" style={{width: 32, height: 32}}>
                                                <span className="small fw-black text-primary uppercase">{auth.user.name[0]}</span>
                                            </div>
                                        </div>
                                        <ChevronDown size={14} className="opacity-50" />
                                    </div>
                                }
                                id="user-nav-dropdown" 
                                align="end"
                            >
                                <div className="p-3 border-bottom border-white border-opacity-5 bg-dark bg-opacity-50">
                                    <p className="small mb-0 fw-black brand-font uppercase text-white">{auth.user.name}</p>
                                    <p className="small mb-0 text-muted" style={{fontSize: '10px'}}>{auth.user.email}</p>
                                </div>
                                <Link href={route('profile.show')} className="dropdown-item small py-2 mt-1">Operational Profile</Link>
                                <Link href={route('api-tokens.index')} className="dropdown-item small py-2">API Control Node</Link>
                                <NavDropdown.Divider />
                                <button 
                                    onClick={() => router.post(route('logout'))}
                                    className="dropdown-item small text-danger py-2"
                                >
                                    Deactivate Session
                                </button>
                            </NavDropdown>
                        </Nav>
                    </Container>
                </Navbar>

                <main className="flex-grow-1 overflow-auto safari-grid">
                    <Container fluid className="py-5 px-4 h-100">
                        {children}
                    </Container>
                </main>
            </div>

            <style>{`
                .hover-bg-primary:hover { background: rgba(212, 168, 75, 0.15); }
                .tracking-tightest { letter-spacing: -0.05em; }
                .max-w-xs { max-width: 250px; }
                .italic { font-style: italic; }
                .h-screen { height: 100vh; }
                .bg-obsidian { background-color: #050C0A; }
                .text-sand { color: #F1EDE4; }
                .text-obsidian { color: #050C0A; }
                .dropdown-menu { 
                    background: #0F2A1E; 
                    border: 1px solid rgba(212, 168, 75, 0.2); 
                    box-shadow: 0 15px 30px rgba(0,0,0,0.5); 
                }
                .dropdown-item { color: #F1EDE4; font-weight: 600; }
                .dropdown-item:hover { background: rgba(212, 168, 75, 0.1); color: #D4A84B; }
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: rgba(212, 168, 75, 0.2); border-radius: 10px; }
            `}</style>
        </div>
    );
}
