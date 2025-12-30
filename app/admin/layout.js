import AdminLayoutClient from "../../components/Admin/AdminLayoutClient";

export const metadata = {
    title: "NextGen Admin | Dashboard",
    description: "Secure Admin Dashboard for NextGen Drive",
};

export default function AdminLayout({ children }) {
    return (
        <AdminLayoutClient>
            {children}
        </AdminLayoutClient>
    );
}
