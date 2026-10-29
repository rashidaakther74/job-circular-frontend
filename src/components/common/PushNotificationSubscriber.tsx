'use client';

import { useEffect } from 'react';
import { apiClient } from '@/lib/api-client';

function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

export default function PushNotificationSubscriber({ token }: { token: string }) {
    useEffect(() => {
        if (!token || typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) {
            return;
        }

        const registerAndSubscribe = async () => {
            try {
                // ১. Service Worker রেজিস্ট্রেশন
                const registration = await navigator.serviceWorker.register('/sw.js');
                await navigator.serviceWorker.ready;

                // ২. ইউজার ইতিমধ্যে সাবস্ক্রাইবড কি না চেক
                const existingSubscription = await registration.pushManager.getSubscription();
                if (existingSubscription) {
                    return;
                }

                // ৩. পারমিশন চাওয়া
                const permission = await Notification.requestPermission();
                if (permission !== 'granted') {
                    return;
                }

                // ৪. ব্যাকএন্ড থেকে VAPID Public Key আনা
                const keyRes: any = await apiClient.getVapidPublicKey(token);
                const publicKey = keyRes?.data?.publicKey || keyRes?.publicKey;

                if (!publicKey) return;

                // ৫. ব্রাউজার পুশ ম্যানেজার দিয়ে সাবস্ক্রাইব করা
                const subscription = await registration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: urlBase64ToUint8Array(publicKey),
                });

                // ৬. সাবস্ক্রিপশন ব্যাকএন্ডে পাঠানো
                await apiClient.subscribePushNotification(subscription.toJSON(), token);
            } catch (error) {
                console.error('Push Notification subscription failed:', error);
            }
        };

        registerAndSubscribe();
    }, [token]);

    return null;
}