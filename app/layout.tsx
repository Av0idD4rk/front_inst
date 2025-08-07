import "../globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
    title: "CTF Dashboard",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className="min-h-screen bg-gray-50">
        <AuthProvider>
            <header className="bg-white shadow p-4">
                <h1 className="text-2xl font-bold">CTF Dashboard</h1>
            </header>
            <main className="p-6">{children}</main>
        </AuthProvider>
        </body>
        </html>
    );
}
