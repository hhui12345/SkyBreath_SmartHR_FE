import AdminLayout from "@/components/layout/AdminLayout";

export const metadata = {
    title: {
        default: "Dashboard",
        template: "%s | SmartHR"
    },
};

export default function Layout({ children }) {
    return <AdminLayout>{children}</AdminLayout>;
}
