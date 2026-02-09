"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/common/Button";
import { PageTitle } from "@/components/common/PageTitle";
import { useToast } from "@/components/common/Toast";
import { onboardingService } from "@/services";
import { Plus, Eye, Trash2, MoreVertical, Users, Hourglass, CheckCircle } from "lucide-react";
import { Pagination } from "@/components/common/Pagination";
import Link from "next/link";
import { cn } from "@/lib/utils";

const statusConfig = {
    "not-started": { label: "Chưa bắt đầu", color: "text-slate-500", bg: "bg-slate-50", badge: "bg-slate-200 text-slate-800" },
    "in-progress": { label: "Đang tiến hành", color: "text-blue-500", bg: "bg-blue-50", badge: "bg-blue-200 text-blue-800" },
    completed: { label: "Hoàn thành", color: "text-green-500", bg: "bg-green-50", badge: "bg-green-200 text-green-800" },
};

export default function OnboardingPage() {
    const { success, error } = useToast();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("all");
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
    const [totalPages, setTotalPages] = useState(1);
    const [stats, setStats] = useState({
        totalNewHires: 0,
        inProgress: 0,
        completed: 0,
    });

    // Fetch data
    const fetchOnboardingPlans = async () => {
        setLoading(true);
        try {
            const response = await onboardingService.getAll({
                page: pagination.pageIndex + 1,
                limit: pagination.pageSize,
                status: activeTab === "all" ? undefined : activeTab,
            });
            setData(response.data || []);
            setTotalPages(response.meta?.totalPages || 1);
            
            // Update stats
            if (response.stats) {
                setStats({
                    totalNewHires: response.stats.totalNewHires || 0,
                    inProgress: response.stats.inProgress || 0,
                    completed: response.stats.completed || 0,
                });
            }
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOnboardingPlans();
    }, [pagination.pageIndex, pagination.pageSize, activeTab]);

    const handleDelete = async (id) => {
        if (!confirm("Bạn có chắc chắn muốn xóa kế hoạch onboarding này?")) return;
        try {
            const response = await onboardingService.delete(id);
            success(response.message || "Xóa thành công");
            fetchOnboardingPlans();
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        }
    };

    const getProgressColor = (progress) => {
        if (progress >= 75) return "bg-green-500";
        if (progress >= 50) return "bg-blue-500";
        if (progress >= 25) return "bg-yellow-500";
        return "bg-slate-300";
    };

    const tabs = [
        { id: "all", label: "Tất cả kế hoạch", count: stats.totalNewHires },
        { id: "not-started", label: "Chưa bắt đầu", count: 12 },
        { id: "in-progress", label: "Đang tiến hành", count: stats.inProgress },
        { id: "completed", label: "Hoàn thành", count: stats.completed },
    ];

    return (
        <div className="space-y-6">
            <PageTitle title="Onboarding" />

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Quản lý Onboarding</h1>
                    <p className="text-slate-500">Theo dõi và quản lý hành trình onboarding của nhân viên mới</p>
                </div>
                <Link href="/onboarding/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Tạo kế hoạch
                    </Button>
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Tổng nhân viên mới</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.totalNewHires}</p>
                            <p className="mt-2 text-xs text-green-600">+12%</p>
                        </div>
                        <div className="rounded-lg bg-slate-100 p-3">
                            <Users className="h-6 w-6 text-slate-600" />
                        </div>
                    </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Đang tiến hành</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.inProgress}</p>
                            <p className="mt-2 text-xs text-blue-600">+5%</p>
                        </div>
                        <div className="rounded-lg bg-blue-100 p-3">
                            <Hourglass className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Hoàn thành</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.completed}</p>
                            <p className="mt-2 text-xs text-green-600">+18%</p>
                        </div>
                        <div className="rounded-lg bg-green-100 p-3">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200">
                <div className="flex gap-4 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "pb-4 px-1 font-medium text-sm whitespace-nowrap transition-colors border-b-2",
                                activeTab === tab.id
                                    ? "text-indigo-600 border-indigo-600"
                                    : "text-slate-500 border-transparent hover:text-slate-700"
                            )}
                        >
                            {tab.label} {tab.count}
                        </button>
                    ))}
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">Bộ lọc</Button>
                    <Button variant="outline" size="sm">Xuất</Button>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="border-b border-slate-200 bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Tên nhân viên</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Ngày bắt đầu</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Trạng thái</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Tiến độ</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                                        Đang tải dữ liệu...
                                    </td>
                                </tr>
                            ) : data.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                                        Không có dữ liệu
                                    </td>
                                </tr>
                            ) : (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                                    <span className="text-sm font-semibold text-indigo-600">
                                                        {item.employeeName?.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900">{item.employeeName}</p>
                                                    <p className="text-xs text-slate-500">{item.jobRole}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            {new Date(item.startDate).toLocaleDateString("vi-VN")}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={cn(
                                                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                                                statusConfig[item.status]?.badge || "bg-slate-200 text-slate-800"
                                            )}>
                                                {statusConfig[item.status]?.label || item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={cn(
                                                            "h-full transition-all",
                                                            getProgressColor(item.progress || 0)
                                                        )}
                                                        style={{ width: `${item.progress || 0}%` }}
                                                    />
                                                </div>
                                                <span className="text-sm font-medium text-slate-700 w-12 text-right">
                                                    {item.progress || 0}%
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Link href={`/onboarding/${item.id}/checklist`}>
                                                    <Button variant="ghost" size="sm" className="text-indigo-600">
                                                        <Eye className="h-4 w-4 mr-1" />
                                                        Xem danh sách
                                                    </Button>
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center">
                    <Pagination
                        currentPage={pagination.pageIndex + 1}
                        totalPages={totalPages}
                        onPageChange={(page) =>
                            setPagination({ ...pagination, pageIndex: page - 1 })
                        }
                    />
                </div>
            )}
        </div>
    );
}
