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
        <>
            <style>{`
        .users-desktop-table {
          display: block;
          width: 100%;
        }
        .users-mobile-list {
          display: none;
        }

        @media (max-width: 768px) {
          .users-desktop-table {
            display: none !important;
          }
          .users-mobile-list {
            display: flex !important;
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }
        }
      `}</style>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', width: '100%', boxSizing: 'border-box' }}>

                {/* ১. প্রিমিয়াম হেডার কার্ড */}
                <div
                    style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        border: '1px solid #E2E8F0',
                        padding: '1.75rem',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1.25rem',
                        boxSizing: 'border-box',
                    }}
                >
                    <div>
                        <span
                            style={{
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                color: '#1D4ED8',
                                backgroundColor: '#EFF6FF',
                                border: '1px solid #DBEAFE',
                                padding: '0.25rem 0.65rem',
                                borderRadius: '9999px',
                                display: 'inline-block',
                                marginBottom: '0.5rem',
                            }}
                        >
                            User Administration
                        </span>
                        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
                            System Users
                        </h1>
                        <p style={{ fontSize: '0.85rem', color: '#64748B', margin: 0 }}>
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
                                backgroundColor: isTableView ? '#F1F5F9' : '#2563EB',
                                color: isTableView ? '#475569' : '#FFFFFF',
                                padding: '0.75rem 1.4rem',
                                borderRadius: '10px',
                                fontSize: '0.86rem',
                                fontWeight: 700,
                                textDecoration: 'none',
                                border: isTableView ? '1px solid #CBD5E1' : 'none',
                                boxShadow: isTableView ? 'none' : '0 2px 8px rgba(37, 99, 235, 0.25)',
                            }}
                        >
                            {isTableView ? (
                                <>
                                    <EyeOff size={16} />
                                    <span>Hide User Table</span>
                                </>
                            ) : (
                                <>
                                    <Users size={16} />
                                    <span>View All Users ({pagination.total || users.length})</span>
                                </>
                            )}
                        </Link>
                    </div>
                </div>

                {/* ২. ডিফল্ট প্রিভিউ কার্ড (টেবিল বন্ধ থাকলে দেখাবে) */}
                {!isTableView && !searchTerm && !selectedRole && (
                    <div
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: '16px',
                            border: '1px solid #E2E8F0',
                            padding: '2rem',
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.25rem',
                            boxSizing: 'border-box',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                            <div
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    borderRadius: '12px',
                                    backgroundColor: '#EFF6FF',
                                    border: '1px solid #DBEAFE',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#2563EB',
                                    flexShrink: 0,
                                }}
                            >
                                <Shield size={22} />
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                                    Platform Control & Security Guardrails
                                </h2>
                                <p style={{ fontSize: '0.82rem', color: '#64748B', margin: '3px 0 0 0' }}>
                                    Administrative protocols for user directory and security actions.
                                </p>
                            </div>
                        </div>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                gap: '1.25rem',
                                marginTop: '0.5rem',
                            }}
                        >
                            <div style={{ padding: '1.25rem', backgroundColor: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                                    Total Accounts
                                </div>
                                <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0, lineHeight: 1.5 }}>
                                    Currently <strong>{pagination.total || users.length}</strong> registered candidate accounts exist in the database.
                                </p>
                            </div>

                            <div style={{ padding: '1.25rem', backgroundColor: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.35rem' }}>
                                    Role Delegation
                                </div>
                                <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0, lineHeight: 1.5 }}>
                                    Promote candidates to ADMIN or adjust privileges directly via dropdown controls.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* ৩. ইউজার তালিকা কন্টেইনার */}
                {(isTableView || searchTerm || selectedRole) && (
                    <div
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: '16px',
                            border: '1px solid #E2E8F0',
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                            overflow: 'hidden',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* সার্চ ও রোল ফিল্টার বার */}
                        <div
                            style={{
                                padding: '1.25rem 1.5rem',
                                borderBottom: '1px solid #E2E8F0',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '1rem',
                                backgroundColor: '#F8FAFC',
                            }}
                        >
                            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F172A' }}>
                                All System Users ({pagination.total || users.length})
                            </div>

                            <form method="GET" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                                <input type="hidden" name="view" value="all" />

                                <select
                                    name="role"
                                    defaultValue={selectedRole}
                                    style={{
                                        padding: '0.55rem 0.85rem',
                                        backgroundColor: '#FFFFFF',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '8px',
                                        fontSize: '0.84rem',
                                        color: '#0F172A',
                                        outline: 'none',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <option value="">All Roles</option>
                                    <option value="USER">USER</option>
                                    <option value="ADMIN">ADMIN</option>
                                </select>

                                <div style={{ position: 'relative', width: '220px' }}>
                                    <Search
                                        size={15}
                                        style={{
                                            position: 'absolute',
                                            left: '10px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            color: '#94A3B8',
                                        }}
                                    />
                                    <input
                                        type="text"
                                        name="search"
                                        defaultValue={searchTerm}
                                        placeholder="Filter name or email..."
                                        style={{
                                            width: '100%',
                                            padding: '0.55rem 0.75rem 0.55rem 2.2rem',
                                            backgroundColor: '#FFFFFF',
                                            border: '1px solid #CBD5E1',
                                            borderRadius: '8px',
                                            fontSize: '0.84rem',
                                            color: '#0F172A',
                                            outline: 'none',
                                            boxSizing: 'border-box',
                                        }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    style={{
                                        padding: '0.55rem 1rem',
                                        backgroundColor: '#2563EB',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: '#FFFFFF',
                                        fontSize: '0.84rem',
                                        fontWeight: 700,
                                        cursor: 'pointer',
                                    }}
                                >
                                    Filter
                                </button>
                            </form>
                        </div>

                        {fetchError && (
                            <div style={{ backgroundColor: '#FEF2F2', borderBottom: '1px solid #FECACA', color: '#DC2626', padding: '0.9rem 1.5rem', fontSize: '0.85rem' }}>
                                {fetchError}
                            </div>
                        )}

                        {users.length === 0 ? (
                            <div style={{ padding: '3.5rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.88rem' }}>
                                No registered users found matching the query.
                            </div>
                        ) : (
                            <>
                                {/* ৩.১ ডেস্কটপ টেবিল ভিউ */}
                                <div className="users-desktop-table" style={{ overflowX: 'auto', width: '100%' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px', fontSize: '0.85rem' }}>
                                        <thead>
                                            <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#64748B' }}>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>User Details</th>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>Role / Privilege</th>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>Status</th>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>Engagement</th>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em' }}>Registered</th>
                                                <th style={{ padding: '0.85rem 1.25rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.05em', textAlign: 'right' }}>Admin Controls</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user, idx) => {
                                                const toggleStatus = toggleUserStatusAction.bind(null, user.id, user.isActive);

                                                return (
                                                    <tr
                                                        key={user.id}
                                                        style={{
                                                            borderBottom: idx === users.length - 1 ? 'none' : '1px solid #F1F5F9',
                                                            backgroundColor: user.isActive ? '#FFFFFF' : '#FEF2F2',
                                                        }}
                                                    >
                                                        <td style={{ padding: '1rem 1.25rem' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                                                <div
                                                                    style={{
                                                                        width: '38px',
                                                                        height: '38px',
                                                                        borderRadius: '50%',
                                                                        backgroundColor: '#EFF6FF',
                                                                        border: '1px solid #DBEAFE',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        fontWeight: 700,
                                                                        color: '#2563EB',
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
                                                                    <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.88rem' }}>
                                                                        {user.name || 'Candidate User'}
                                                                    </div>
                                                                    <div style={{ fontSize: '0.75rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '2px' }}>
                                                                        <Mail size={12} />
                                                                        <span>{user.email}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td style={{ padding: '1rem 1.25rem' }}>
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
                                                                        fontSize: '0.76rem',
                                                                        fontWeight: 700,
                                                                        padding: '0.3rem 0.55rem',
                                                                        borderRadius: '6px',
                                                                        border: user.role === 'ADMIN' ? '1px solid #DDD6FE' : '1px solid #CBD5E1',
                                                                        backgroundColor: user.role === 'ADMIN' ? '#F5F3FF' : '#F8FAFC',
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

                                                        <td style={{ padding: '1rem 1.25rem' }}>
                                                            <span
                                                                style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    padding: '0.2rem 0.55rem',
                                                                    borderRadius: '9999px',
                                                                    fontSize: '0.72rem',
                                                                    fontWeight: 700,
                                                                    backgroundColor: user.isActive ? '#ECFDF5' : '#FEE2E2',
                                                                    color: user.isActive ? '#059669' : '#DC2626',
                                                                    border: user.isActive ? '1px solid #A7F3D0' : '1px solid #FECACA',
                                                                }}
                                                            >
                                                                {user.isActive ? 'Active' : 'Suspended'}
                                                            </span>
                                                        </td>

                                                        <td style={{ padding: '1rem 1.25rem' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.8rem', color: '#64748B' }}>
                                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Submitted Applications">
                                                                    <Briefcase size={13} color="#94A3B8" />
                                                                    <span>{user._count?.applications ?? 0}</span>
                                                                </span>
                                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Saved Jobs">
                                                                    <Bookmark size={13} color="#94A3B8" />
                                                                    <span>{user._count?.savedJobs ?? 0}</span>
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td style={{ padding: '1rem 1.25rem', color: '#64748B', fontSize: '0.8rem' }}>
                                                            {new Date(user.createdAt).toLocaleDateString()}
                                                        </td>

                                                        <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                                                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                                                <form action={toggleStatus}>
                                                                    <button
                                                                        type="submit"
                                                                        title={user.isActive ? 'Suspend User Access (Block)' : 'Activate User Access (Unblock)'}
                                                                        style={{
                                                                            backgroundColor: user.isActive ? '#FFFBEB' : '#ECFDF5',
                                                                            border: user.isActive ? '1px solid #FDE68A' : '1px solid #A7F3D0',
                                                                            color: user.isActive ? '#D97706' : '#059669',
                                                                            borderRadius: '8px',
                                                                            padding: '0.4rem',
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
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {/* ৩.২ মোবাইল কার্ড লিস্ট ভিউ (<= 768px) */}
                                <div className="users-mobile-list">
                                    {users.map((user) => {
                                        const toggleStatus = toggleUserStatusAction.bind(null, user.id, user.isActive);

                                        return (
                                            <div
                                                key={user.id}
                                                style={{
                                                    backgroundColor: user.isActive ? '#FFFFFF' : '#FEF2F2',
                                                    border: '1px solid #E2E8F0',
                                                    borderRadius: '12px',
                                                    padding: '1rem',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '0.85rem',
                                                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
                                                }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                                                        <div
                                                            style={{
                                                                width: '36px',
                                                                height: '36px',
                                                                borderRadius: '50%',
                                                                backgroundColor: '#EFF6FF',
                                                                border: '1px solid #DBEAFE',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 700,
                                                                color: '#2563EB',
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
                                                        <div style={{ minWidth: 0 }}>
                                                            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                                {user.name || 'Candidate User'}
                                                            </span>
                                                            <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                <Mail size={11} /> {user.email}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <span
                                                        style={{
                                                            padding: '0.2rem 0.5rem',
                                                            borderRadius: '9999px',
                                                            fontSize: '0.7rem',
                                                            fontWeight: 700,
                                                            backgroundColor: user.isActive ? '#ECFDF5' : '#FEE2E2',
                                                            color: user.isActive ? '#059669' : '#DC2626',
                                                            border: user.isActive ? '1px solid #A7F3D0' : '1px solid #FECACA',
                                                            flexShrink: 0,
                                                        }}
                                                    >
                                                        {user.isActive ? 'Active' : 'Suspended'}
                                                    </span>
                                                </div>

                                                {/* এনগেজমেন্ট ও রেজিস্ট্রেশন মেটা */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: '#64748B', borderTop: '1px solid #F1F5F9', paddingTop: '0.65rem' }}>
                                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                            <Briefcase size={12} color="#94A3B8" /> {user._count?.applications ?? 0} Apps
                                                        </span>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                            <Bookmark size={12} color="#94A3B8" /> {user._count?.savedJobs ?? 0} Saved
                                                        </span>
                                                    </div>
                                                    <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                                                </div>

                                                {/* রোল পরিবর্তন এবং কন্ট্রোল বাটন */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F1F5F9', paddingTop: '0.65rem' }}>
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
                                                                fontSize: '0.76rem',
                                                                fontWeight: 700,
                                                                padding: '0.3rem 0.55rem',
                                                                borderRadius: '6px',
                                                                border: user.role === 'ADMIN' ? '1px solid #DDD6FE' : '1px solid #CBD5E1',
                                                                backgroundColor: user.role === 'ADMIN' ? '#F5F3FF' : '#FFFFFF',
                                                                color: user.role === 'ADMIN' ? '#7C3AED' : '#334155',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            <option value="USER">USER</option>
                                                            <option value="ADMIN">ADMIN</option>
                                                        </select>
                                                    </form>

                                                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                                                        <form action={toggleStatus}>
                                                            <button
                                                                type="submit"
                                                                style={{
                                                                    backgroundColor: user.isActive ? '#FFFBEB' : '#ECFDF5',
                                                                    border: user.isActive ? '1px solid #FDE68A' : '1px solid #A7F3D0',
                                                                    color: user.isActive ? '#D97706' : '#059669',
                                                                    borderRadius: '8px',
                                                                    padding: '0.4rem',
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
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
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </>
                        )}

                        {/* ৪. পেজিনেশন */}
                        {pagination.totalPages > 1 && (
                            <div
                                style={{
                                    padding: '1rem 1.5rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderTop: '1px solid #E2E8F0',
                                    backgroundColor: '#F8FAFC',
                                    fontSize: '0.85rem',
                                    color: '#64748B',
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
                                                border: '1px solid #CBD5E1',
                                                backgroundColor: '#FFFFFF',
                                                color: '#475569',
                                                textDecoration: 'none',
                                                fontWeight: 600,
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
                                                border: '1px solid #CBD5E1',
                                                backgroundColor: '#FFFFFF',
                                                color: '#475569',
                                                textDecoration: 'none',
                                                fontWeight: 600,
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
        </>
    );
}