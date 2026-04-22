import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index() {
    return (
        <AppLayout title="Index">
            <Head title="Index" />
            <div className="card"><p className="card__title">Index — Coming Soon</p></div>
        </AppLayout>
    );
}

