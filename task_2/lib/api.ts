export interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user";
}

export interface Notification {
    id: string;
    type: "info" | "seccess";
    message: string;
    read: boolean;
}
export function getCurrentUser(): User {
    return {
        id: "user-123",
        name: "Maira Suleimen",
        email: "maira.suleimen@gmail.com",
        role: "admin",
};
}

export async function getNotifications(): Promise<Notification[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [
        { id: "1", type: "info", message: "Добро пожаловать", read: false },
        { id: "2", type: "success", message: "Профиль успешно обновлен", read: true },
    ];
}