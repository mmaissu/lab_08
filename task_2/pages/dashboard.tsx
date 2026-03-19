import { GetServerSideProps } from "next";
import { User, Notification, getCurrentUser, getNotifications } from "../lib/api";

interface DashboardProps {
    user: User;
    notifications: Notification[];
    currentTime: string;
    analytics: { pageViews: number };
}

export default function Dashboard({ user, notifications, currentTime, analytics }: DashboardProps) {
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <header>
                <h1>Ваша роль: <strong>{user.role}</strong></h1>
            </header>

            <section style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px' }}>
                <h2>Статистика (Live)</h2>
                <p>Просмотры страницы: {analytics.pageViews}</p>
                <p style={{ color: '#666' }}>Обновлено: {currentTime}</p>
            </section>

            <section>
                <h2>Уведомления</h2>
                <ul>
                    {notifications.map(n => (
                        <li key={n.id} style={{ marginBottom: '10px' }}>
                            [{n.type.toUpperCase()}] {n.message}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export const getServerSideProps: GetServerSideProps<DashboardProps> = async () => {
    const user = getCurrentUser();
    const notifications = await getNotifications();
    return {
        props: {
            user,
            notifications,
            currentTime: new Date().toLocaleTimeString(),
            analytics: { pageViews: Math.floor(Math.random() * 1000) + 100 },
        },
    };
};