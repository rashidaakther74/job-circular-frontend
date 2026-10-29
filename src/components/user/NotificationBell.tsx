'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, CheckCheck, ExternalLink, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api-client';

interface NotificationItem {
    id: string;
    title: string;
    message: string;
    isRead: boolean;
    actionUrl?: string;
    createdAt: string;
}

interface NotificationBellProps {
    token: string;
}

export default function NotificationBell({ token }: NotificationBellProps) {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // নোটিফিকেশন ফেচ করা
    const fetchNotifications = async () => {
        if (!token) return;
        try {
            const res: any = await apiClient.getNotifications(token);
            const data = res?.data || res || {};
            setNotifications(data.notifications || []);
            setUnreadCount(data.unreadCount || 0);
        } catch (err) {
            console.error('Failed to load notifications:', err);
        }
    };

    useEffect(() => {
        fetchNotifications();
        // প্রতি ৬০ সেকেন্ডে নতুন নোটিফিকেশন চেক করবে
        const interval = setInterval(fetchNotifications, 60000);
        return () => clearInterval(interval);
    }, [token]);

    // ড্রপডাউনের বাইরে ক্লিক করলে বন্ধ হবে
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // নির্দিষ্ট একটি নোটিফিকেশন রিড হিসেবে মার্ক করা
    const handleItemClick = async (notif: NotificationItem) => {
        if (!notif.isRead) {
            try {
                await apiClient.markNotificationAsRead(notif.id, token);
                setNotifications((prev) =>
                    prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
                );
                setUnreadCount((prev) => Math.max(0, prev - 1));
            } catch (err) {
                console.error('Failed to mark read:', err);
            }
        }

        setIsOpen(false);
        if (notif.actionUrl) {
            router.push(notif.actionUrl);
        }
    };

    // সব নোটিফিকেশন এক ক্লিকে রিড করা
    const handleMarkAllRead = async () => {
        if (unreadCount === 0) return;
        setLoading(true);
        try {
            await apiClient.markAllNotificationsAsRead(token);
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
            setUnreadCount(0);
        } catch (err) {
            console.error('Failed to mark all as read:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
            {/* Bell Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'relative',
                    background: 'var(--bg-subtle, #F1F5F9)',
                    border: '1px solid var(--border-subtle, #E2E8F0)',
                    borderRadius: '8px',
                    width: '2.5rem',
                    height: '2.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--text-primary, #0F172A)',
                    transition: 'all 0.15s ease',
                }}
                className="hover:border-blue-500"
                aria-label="Notifications"
            >
                <Bell size={18} />
                {unreadCount > 0 && (
                    <span
                        style={{
                            position: 'absolute',
                            top: '-4px',
                            right: '-4px',
                            background: '#EF4444',
                            color: '#FFFFFF',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            minWidth: '18px',
                            height: '18px',
                            borderRadius: '999px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '0 4px',
                            border: '2px solid var(--bg-card, #FFFFFF)',
                        }}
                    >
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown Drawer */}
            {isOpen && (
                <div
                    style={{
                        position: 'absolute',
                        top: 'calc(100% + 0.6rem)',
                        right: 0,
                        width: '340px',
                        maxWidth: '90vw',
                        background: 'var(--bg-card, #FFFFFF)',
                        border: '1px solid var(--border-subtle, #E2E8F0)',
                        borderRadius: '12px',
                        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.12)',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.85rem 1rem',
                            borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
                            background: 'var(--bg-subtle, #F8FAFC)',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <span style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-primary, #0F172A)' }}>
                                Notifications
                            </span>
                            {unreadCount > 0 && (
                                <span
                                    style={{
                                        background: '#EFF6FF',
                                        color: '#2563EB',
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        padding: '0.15rem 0.45rem',
                                        borderRadius: '4px',
                                    }}
                                >
                                    {unreadCount} new
                                </span>
                            )}
                        </div>

                        {unreadCount > 0 && (
                            <button
                                type="button"
                                onClick={handleMarkAllRead}
                                disabled={loading}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#2563EB',
                                    fontSize: '0.74rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.3rem',
                                }}
                            >
                                {loading ? <Loader2 size={12} className="animate-spin" /> : <CheckCheck size={13} />}
                                <span>Mark all read</span>
                            </button>
                        )}
                    </div>

                    {/* List */}
                    <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                            <div style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--text-secondary, #64748B)' }}>
                                <Bell size={24} style={{ margin: '0 auto 0.5rem auto', opacity: 0.4 }} />
                                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>No notifications yet</div>
                            </div>
                        ) : (
                            notifications.map((notif) => (
                                <div
                                    key={notif.id}
                                    onClick={() => handleItemClick(notif)}
                                    style={{
                                        padding: '0.85rem 1rem',
                                        borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
                                        background: notif.isRead ? 'transparent' : 'rgba(37, 99, 235, 0.04)',
                                        cursor: 'pointer',
                                        transition: 'background 0.15s ease',
                                    }}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800"
                                >
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                                        <h5
                                            style={{
                                                fontSize: '0.82rem',
                                                fontWeight: notif.isRead ? 600 : 800,
                                                color: 'var(--text-primary, #0F172A)',
                                                margin: 0,
                                            }}
                                        >
                                            {notif.title}
                                        </h5>
                                        {!notif.isRead && (
                                            <span
                                                style={{
                                                    width: '6px',
                                                    height: '6px',
                                                    borderRadius: '50%',
                                                    background: '#2563EB',
                                                    marginTop: '4px',
                                                    flexShrink: 0,
                                                }}
                                            />
                                        )}
                                    </div>
                                    <p
                                        style={{
                                            fontSize: '0.76rem',
                                            color: 'var(--text-secondary, #64748B)',
                                            margin: '0.25rem 0 0.45rem 0',
                                            lineHeight: 1.45,
                                        }}
                                    >
                                        {notif.message}
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted, #94A3B8)' }}>
                                            {new Date(notif.createdAt).toLocaleDateString()}
                                        </span>
                                        {notif.actionUrl && (
                                            <span
                                                style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '0.2rem',
                                                    fontSize: '0.7rem',
                                                    fontWeight: 700,
                                                    color: '#2563EB',
                                                }}
                                            >
                                                <span>View</span>
                                                <ExternalLink size={10} />
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}