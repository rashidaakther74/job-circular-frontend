import Link from 'next/link';
import {
    Users,
    Shield,
    UserCheck,
    UserX,
    Briefcase,
    Bookmark,
    Mail,
    ChevronLeft,
    ChevronRight,
    Search,
    EyeOff
} from '@/components/common/Icons';
import { revalidatePath } from 'next/cache';
import { getAccessToken } from '@/lib/auth';
import DeleteUserButton from './DeleteUserButton';

// সার্ভার অ্যাকশন: স্ট্যাটাস টগল
async function toggleUserStatusAction(userId: string, currentStatus: boolean) {
    'use server';
    const token = await getAccessToken();
    const backendUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    const nextStatus = !currentStatus;

    await fetch(`${backendUrl}/admin/users/${userId}/status`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
            isActive: nextStatus,
            status: nextStatus,
        }),
    });

    revalidatePath('/admin/users');
}

// সার্ভার অ্যাকশন: রোল পরিবর্তন
async function changeUserRoleAction(userId: string, newRole: string) {
    'use server';
    const token = await getAccessToken();
    const backendUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    await fetch(`${backendUrl}/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ role: newRole }),
    });

    revalidatePath('/admin/users');
}

// সার্ভার অ্যাকশন: ইউজার পার্মানেন্ট ডিলিট
export async function deleteUserAction(userId: string) {
    'use server';
    console.log("👉 [Server Action] Triggered delete for ID:", userId);

    if (!userId || typeof userId !== 'string') {
        console.error("❌ [Server Action] Invalid User ID passed:", userId);
        throw new Error('Valid User ID is required for deletion');
    }

    const token = await getAccessToken();
    const backendUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    const targetUrl = `${backendUrl}/admin/users/${userId}`;
    console.log("👉 [Server Action] Requesting URL:", targetUrl);

    const res = await fetch(targetUrl, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
        },
    });

    const resData = await res.json().catch(() => null);
    console.log("👉 [Server Action] Response Status:", res.status);
    console.log("👉 [Server Action] Response Body:", resData);

    if (!res.ok) {
        throw new Error(resData?.message || `Failed to delete user (Status: ${res.status})`);
    }

    revalidatePath('/admin/users');
}

export default async function AdminUsersPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; search?: string; role?: string; view?: string }>;
}) {
    const resolvedParams = await searchParams;
    const currentPage = Number(resolvedParams?.page) || 1;
    const searchTerm = resolvedParams?.search || '';
    const selectedRole = resolvedParams?.role || '';
    const isTableView = resolvedParams?.view === 'all';

    const token = await getAccessToken();
    const backendUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

    let users: any[] = [];
    let pagination = { total: 0, page: 1, limit: 10, totalPages: 1 };
    let fetchError = '';

    try {
        const queryParams = new URLSearchParams({
            page: String(currentPage),
            limit: '10',
        });
        if (searchTerm) queryParams.set('search', searchTerm);
        if (selectedRole) queryParams.set('role', selectedRole);

        const res = await fetch(`${backendUrl}/admin/users?${queryParams.toString()}`, {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            next: { revalidate: 0 },
        });

        const data = await res.json();
        if (res.ok && data?.success !== false) {
            const payload = data.data || data;
            users = payload.users || (Array.isArray(payload) ? payload : []);
            if (payload.pagination) pagination = payload.pagination;
        } else {
            fetchError = data?.message || 'Access denied or server error.';
        }
    } catch {
        fetchError = 'Could not contact backend API.';
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
            {/* ১. প্রিমিয়াম হেডার কার্ড */}
            <div
                style={{
                    background: 'var(--bg-card)',
                    borderRadius: '16px',
                    border: '1px solid var(--border-subtle)',
                    padding: '2rem 2.25rem',
                    boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                }}
            >
                <div>
                    <span
                        style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: '#2563EB',
                            background: 'var(--secondary-light)',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '6px',
                            display: 'inline-block',
                        }}
                    >
                        User Administration
                    </span>
                    <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0.6rem 0 0.35rem 0' }}>
                        System Users
                    </h1>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                        Inspect portal candidates, manage access rights, and assign platform roles.
                    </p>
                </div>

                {/* View All / Hide Users বাটন */}
                <div>
                    <Link
                        href={isTableView ? '/admin/users' : '/admin/users?view=all'}
                        prefetch={true}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: isTableView ? '#F1F5F9' : '#0F172A',
                            color: isTableView ? '#475569' : '#FFFFFF',
                            padding: '0.75rem 1.4rem',
                            borderRadius: '10px',
                            fontSize: '0.88rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            border: isTableView ? '1px solid var(--border-strong)' : 'none',
                            boxShadow: isTableView ? 'none' : '0 4px 12px rgba(15, 23, 42, 0.25)',
                        }}
                    >
                        {isTableView ? (
                            <>
                                <EyeOff size={17} />
                                <span>Hide User Table</span>
                            </>
                        ) : (
                            <>
                                <Users size={17} color="#60A5FA" />
                                <span>View All Users ({pagination.total || users.length})</span>
                            </>
                        )}
                    </Link>
                </div>
            </div>

            {/* ২. ডিফল্ট প্রিভিউ কার্ড (টেবিল হাইড অবস্থায় যা দেখাবে) */}
            {!isTableView && !searchTerm && !selectedRole && (
                <div
                    style={{
                        background: 'var(--bg-card)',
                        borderRadius: '16px',
                        border: '1px solid var(--border-subtle)',
                        padding: '2.5rem',
                        boxShadow: '0 2px 4px rgba(15, 23, 42, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                            style={{
                                width: '42px',
                                height: '42px',
                                borderRadius: '10px',
                                background: 'var(--secondary-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#2563EB',
                            }}
                        >
                            <Shield size={22} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                                Platform Control & Security Guardrails
                            </h2>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '3px 0 0 0' }}>
                                Administrative protocols for user directory and security actions.
                            </p>
                        </div>
                    </div>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                            gap: '1.25rem',
                            marginTop: '1rem',
                        }}
                    >
                        <div style={{ padding: '1.25rem', background: 'var(--bg-subtle)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                                Total Accounts
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                                Currently <strong>{pagination.total || users.length}</strong> registered candidate accounts exist in the database.
                            </p>
                        </div>

                        <div style={{ padding: '1.25rem', background: 'var(--bg-subtle)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                                Role Delegation
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                                Promote candidates to ADMIN or adjust privileges directly via dropdown controls.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* ৩. ইউজার টেবিল */}
            {(isTableView || searchTerm || selectedRole) && (
                <div
                    style={{
                        background: 'var(--bg-card)',
                        borderRadius: '16px',
                        border: '1px solid var(--border-subtle)',
                        boxShadow: '0 2px 4px rgba(15, 23, 42, 0.04)',
                        overflow: 'hidden',
                    }}
                >
                    {/* সার্চ ও রোল ফিল্টার সাব-হেডার */}
                    <div
                        style={{
                            padding: '1.25rem 1.75rem',
                            borderBottom: '1px solid var(--border-subtle)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '1rem',
                            background: '#FAFAFC',
                        }}
                    >
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            All System Users ({pagination.total || users.length})
                        </div>

                        <form method="GET" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                            <input type="hidden" name="view" value="all" />

                            <select
                                name="role"
                                defaultValue={selectedRole}
                                style={{
                                    padding: '0.55rem 0.85rem',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-strong)',
                                    borderRadius: '8px',
                                    fontSize: '0.84rem',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    cursor: 'pointer',
                                }}
                            >
                                <option value="">All Roles</option>
                                <option value="USER">USER</option>
                                <option value="ADMIN">ADMIN</option>
                            </select>

                            <div style={{ position: 'relative', width: '240px' }}>
                                <Search
                                    size={15}
                                    style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--text-muted)',
                                    }}
                                />
                                <input
                                    type="text"
                                    name="search"
                                    defaultValue={searchTerm}
                                    placeholder="Filter name or email..."
                                    style={{
                                        width: '100%',
                                        padding: '0.55rem 0.75rem 0.55rem 2.3rem',
                                        background: 'var(--bg-card)',
                                        border: '1px solid var(--border-strong)',
                                        borderRadius: '8px',
                                        fontSize: '0.84rem',
                                        color: 'var(--text-primary)',
                                        outline: 'none',
                                        boxSizing: 'border-box',
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                style={{
                                    padding: '0.55rem 0.95rem',
                                    background: '#2563EB',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: '#FFFFFF',
                                    fontSize: '0.84rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                }}
                            >
                                Filter
                            </button>
                        </form>
                    </div>

                    {fetchError && (
                        <div style={{ background: '#FEF2F2', borderBottom: '1px solid #FECACA', color: '#DC2626', padding: '0.9rem 1.5rem', fontSize: '0.85rem' }}>
                            {fetchError}
                        </div>
                    )}

                    {/* ডেটা টেবিল */}
                    <div style={{ overflowX: 'auto', width: '100%' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>User Details</th>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role / Privilege</th>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Engagement</th>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Registered</th>
                                    <th style={{ padding: '0.9rem 1.5rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>Admin Controls</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} style={{ padding: '3.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                                            No registered users found matching the query.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user, idx) => {
                                        const toggleStatus = toggleUserStatusAction.bind(null, user.id, user.isActive);

                                        return (
                                            <tr
                                                key={user.id}
                                                style={{
                                                    borderBottom: idx === users.length - 1 ? 'none' : '1px solid var(--border-subtle)',
                                                    background: user.isActive ? '#FFFFFF' : '#FEF2F2',
                                                    transition: 'background 0.15s ease',
                                                }}
                                            >
                                                <td style={{ padding: '1rem 1.5rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                                        <div
                                                            style={{
                                                                width: '38px',
                                                                height: '38px',
                                                                borderRadius: '50%',
                                                                background: 'var(--bg-subtle)',
                                                                border: '1px solid var(--border-strong)',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 700,
                                                                color: 'var(--text-secondary)',
                                                                overflow: 'hidden',
                                                                flexShrink: 0,
                                                            }}
                                                        >
                                                            {user.image ? (
                                                                <img src={user.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                            ) : (
                                                                (user.name || user.email || 'U').charAt(0).toUpperCase()
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                                                {user.name || 'Candidate User'}
                                                            </div>
                                                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '2px' }}>
                                                                <Mail size={12} />
                                                                {user.email}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* রোল পরিবর্তন ড্রপডাউন */}
                                                <td style={{ padding: '1rem 1.5rem' }}>
                                                    <form
                                                        action={async (formData) => {
                                                            'use server';
                                                            const role = formData.get('role') as string;
                                                            await changeUserRoleAction(user.id, role);
                                                        }}
                                                    >
                                                        <select
                                                            name="role"
                                                            defaultValue={user.role}
                                                            style={{
                                                                fontSize: '0.78rem',
                                                                fontWeight: 700,
                                                                padding: '0.3rem 0.55rem',
                                                                borderRadius: '6px',
                                                                border: user.role === 'ADMIN' ? '1px solid #DDD6FE' : '1px solid var(--border-strong)',
                                                                background: user.role === 'ADMIN' ? '#F5F3FF' : '#F8FAFC',
                                                                color: user.role === 'ADMIN' ? '#7C3AED' : '#334155',
                                                                cursor: 'pointer',
                                                                outline: 'none',
                                                            }}
                                                        >
                                                            <option value="USER">USER</option>
                                                            <option value="ADMIN">ADMIN</option>
                                                        </select>
                                                    </form>
                                                </td>

                                                <td style={{ padding: '1rem 1.5rem' }}>
                                                    <span
                                                        style={{
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            padding: '0.2rem 0.55rem',
                                                            borderRadius: '6px',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 700,
                                                            background: user.isActive ? '#ECFDF5' : '#FEE2E2',
                                                            color: user.isActive ? '#059669' : '#DC2626',
                                                            border: user.isActive ? '1px solid #A7F3D0' : '1px solid #FECACA',
                                                        }}
                                                    >
                                                        {user.isActive ? 'Active' : 'Suspended'}
                                                    </span>
                                                </td>

                                                <td style={{ padding: '1rem 1.5rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Submitted Applications">
                                                            <Briefcase size={13} color="#94A3B8" />
                                                            {user._count?.applications ?? 0}
                                                        </span>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Saved Jobs">
                                                            <Bookmark size={13} color="#94A3B8" />
                                                            {user._count?.savedJobs ?? 0}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                                                    {new Date(user.createdAt).toLocaleDateString()}
                                                </td>

                                                <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        {/* ব্লক / আনব্লক বাটন */}
                                                        <form action={toggleStatus}>
                                                            <button
                                                                type="submit"
                                                                title={user.isActive ? 'Suspend User Access (Block)' : 'Activate User Access (Unblock)'}
                                                                style={{
                                                                    background: user.isActive ? '#FFFBEB' : '#ECFDF5',
                                                                    border: user.isActive ? '1px solid #FDE68A' : '1px solid #A7F3D0',
                                                                    color: user.isActive ? '#D97706' : '#059669',
                                                                    borderRadius: '8px',
                                                                    padding: '0.45rem',
                                                                    cursor: 'pointer',
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                }}
                                                            >
                                                                {user.isActive ? <UserX size={15} /> : <UserCheck size={15} />}
                                                            </button>
                                                        </form>

                                                        <DeleteUserButton
                                                            userId={user.id}
                                                            userName={user.name || user.email}
                                                            userEmail={user.email}
                                                            onDeleteAction={deleteUserAction}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* পেজিনেশন */}
                    {pagination.totalPages > 1 && (
                        <div
                            style={{
                                padding: '1rem 1.5rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                borderTop: '1px solid var(--border-subtle)',
                                background: 'var(--bg-subtle)',
                                fontSize: '0.85rem',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            <div>
                                Page <strong>{pagination.page}</strong> of <strong>{pagination.totalPages}</strong>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {currentPage > 1 && (
                                    <Link
                                        href={`/admin/users?view=all&page=${currentPage - 1}${searchTerm ? `&search=${searchTerm}` : ''}${selectedRole ? `&role=${selectedRole}` : ''}`}
                                        prefetch={true}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            padding: '0.35rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong)',
                                            background: 'var(--bg-card)',
                                            color: 'var(--text-secondary)',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        <ChevronLeft size={15} />
                                        <span>Prev</span>
                                    </Link>
                                )}

                                {currentPage < pagination.totalPages && (
                                    <Link
                                        href={`/admin/users?view=all&page=${currentPage + 1}${searchTerm ? `&search=${searchTerm}` : ''}${selectedRole ? `&role=${selectedRole}` : ''}`}
                                        prefetch={true}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            padding: '0.35rem 0.75rem',
                                            borderRadius: '6px',
                                            border: '1px solid var(--border-strong)',
                                            background: 'var(--bg-card)',
                                            color: 'var(--text-secondary)',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        <span>Next</span>
                                        <ChevronRight size={15} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}