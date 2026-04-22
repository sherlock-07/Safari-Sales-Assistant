import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Show() {
    return (
        <AppLayout title="Show">
            <Head title="Show" />
            <div className="card"><p className="card__title">Show — Coming Soon</p></div>
        </AppLayout>
    );
}

