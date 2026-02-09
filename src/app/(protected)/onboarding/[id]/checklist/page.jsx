"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PageTitle } from "@/components/common/PageTitle";
import { useToast } from "@/components/common/Toast";
import { onboardingService } from "@/services";
import {
    ArrowLeft,
    CheckCircle,
    Clock,
    AlertCircle,
    FileText,
    MessageSquare,
    Upload,
    Filter,
    Sort,
    ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const taskTypeColors = {
    asset: { badge: "bg-orange-100 text-orange-800", icon: "🎁" },
    system: { badge: "bg-blue-100 text-blue-800", icon: "⚙️" },
    document: { badge: "bg-purple-100 text-purple-800", icon: "📄" },
    training: { badge: "bg-green-100 text-green-800", icon: "📚" },
    other: { badge: "bg-slate-100 text-slate-800", icon: "📌" },
};

const taskLabels = {
    asset: "Asset",
    system: "System",
    document: "Document",
    training: "Training",
    other: "Other",
};

export default function OnboardingChecklistPage() {
    const params = useParams();
    const router = useRouter();
    const { success, error } = useToast();

    const [planData, setPlanData] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedTask, setExpandedTask] = useState(null);
    const [completeLoading, setCompleteLoading] = useState(false);

    useEffect(() => {
        fetchChecklist();
    }, [params.id]);

    const fetchChecklist = async () => {
        setLoading(true);
        try {
            const response = await onboardingService.getChecklist(params.id);
            setPlanData(response.data?.plan || {});
            setTasks(response.data?.tasks || []);
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    const handleToggleTask = async (taskId) => {
        const task = tasks.find((t) => t.id === taskId);
        const newStatus = task.status === "completed" ? "pending" : "completed";

        try {
            await onboardingService.updateTaskStatus(params.id, taskId, newStatus);
            setTasks(
                tasks.map((t) =>
                    t.id === taskId ? { ...t, status: newStatus } : t
                )
            );
            success("Cập nhật trạng thái thành công");
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        }
    };

    const handleCompletePlan = async () => {
        if (!confirm("Bạn có chắc chắn muốn hoàn thành kế hoạch onboarding này?")) return;

        setCompleteLoading(true);
        try {
            const response = await onboardingService.completePlan(params.id);
            success(response.message || "Hoàn thành kế hoạch thành công");
            router.push("/onboarding");
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        } finally {
            setCompleteLoading(false);
        }
    };

    const completedCount = tasks.filter((t) => t.status === "completed").length;
    const totalCount = tasks.length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const pendingTasks = tasks.filter((t) => t.status === "pending");
    const completedTasks = tasks.filter((t) => t.status === "completed");

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-slate-500">Đang tải dữ liệu...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <PageTitle title="Danh sách kiểm tra Onboarding" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href="/onboarding">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-lg font-semibold text-indigo-600">
                                {planData.employeeName?.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                Danh sách kiểm tra: {planData.employeeName}
                            </h1>
                            <p className="text-slate-500">
                                {planData.jobRole} • Bắt đầu{" "}
                                {new Date(planData.startDate).toLocaleDateString("vi-VN")}
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-slate-600">
                                Tiến độ Onboarding:
                                <span className="ml-2 font-bold text-indigo-600">
                                    {progress}%
                                </span>
                                Hoàn thành
                            </span>
                        </div>
                        <span className="text-sm text-slate-600">
                            {completedCount}/{totalCount} nhiệm vụ
                        </span>
                    </div>
                    <div className="mt-3 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-indigo-500 transition-all"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Readiness Card */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-semibold text-slate-900">Sẵn sàng Onboarding</h3>
                        <p className="text-sm text-slate-600 mt-1">
                            {completedCount}/{totalCount} nhiệm vụ hoàn thành
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                            Dự kiến hoàn thành:{" "}
                            {new Date(planData.expectedCompletionDate).toLocaleDateString("vi-VN")}
                        </p>
                    </div>
                    {progress === 100 ? (
                        <Button
                            onClick={handleCompletePlan}
                            loading={completeLoading}
                            className="whitespace-nowrap"
                        >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Xác nhận hoàn thành
                        </Button>
                    ) : (
                        <div className="text-right">
                            <p className="text-sm font-medium text-slate-700">
                                Hành động bắt buộc
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                Hoàn thành 2 nhiệm vụ còn lại để kích hoạt tài khoản cuối cùng
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {/* Pending Tasks */}
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <AlertCircle className="h-5 w-5 text-orange-500" />
                        <h3 className="font-semibold text-slate-900">Nhiệm vụ chờ xử lý</h3>
                        <span className="ml-auto text-sm font-medium text-slate-600">
                            {pendingTasks.length}
                        </span>
                    </div>
                    <ul className="space-y-2">
                        {pendingTasks.slice(0, 2).map((task) => (
                            <li key={task.id} className="flex items-center gap-2 text-sm">
                                <span className="text-base">
                                    {taskTypeColors[task.type]?.icon}
                                </span>
                                <span className="font-medium text-slate-700">
                                    {task.description}
                                </span>
                            </li>
                        ))}
                    </ul>
                    {pendingTasks.length > 2 && (
                        <p className="text-xs text-slate-500 mt-3">
                            +{pendingTasks.length - 2} nhiệm vụ khác
                        </p>
                    )}
                </div>

                {/* Completed Tasks */}
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <h3 className="font-semibold text-slate-900">Nhiệm vụ hoàn thành</h3>
                        <span className="ml-auto text-sm font-medium text-slate-600">
                            {completedTasks.length}
                        </span>
                    </div>
                    <ul className="space-y-2">
                        {completedTasks.slice(0, 2).map((task) => (
                            <li
                                key={task.id}
                                className="flex items-center gap-2 text-sm line-through text-slate-500"
                            >
                                <span className="text-base">
                                    {taskTypeColors[task.type]?.icon}
                                </span>
                                <span>{task.description}</span>
                            </li>
                        ))}
                    </ul>
                    {completedTasks.length > 2 && (
                        <p className="text-xs text-slate-500 mt-3">
                            +{completedTasks.length - 2} nhiệm vụ khác
                        </p>
                    )}
                    {completedTasks.length === 0 && (
                        <p className="text-xs text-slate-500">Chưa có nhiệm vụ hoàn thành</p>
                    )}
                </div>
            </div>

            {/* Detailed Tasks */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-900">Chi tiết nhiệm vụ</h2>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                            <Filter className="h-4 w-4 mr-2" />
                            Bộ lọc
                        </Button>
                        <Button variant="outline" size="sm">
                            <Sort className="h-4 w-4 mr-2" />
                            Sắp xếp
                        </Button>
                    </div>
                </div>

                <div className="space-y-4">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className="border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                        >
                            {/* Task Header */}
                            <div
                                onClick={() =>
                                    setExpandedTask(
                                        expandedTask === task.id ? null : task.id
                                    )
                                }
                                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-slate-50"
                            >
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleToggleTask(task.id);
                                    }}
                                    className={cn(
                                        "flex-shrink-0 h-6 w-6 rounded border-2 flex items-center justify-center transition-all",
                                        task.status === "completed"
                                            ? "bg-green-500 border-green-500"
                                            : "border-slate-300 hover:border-slate-400"
                                    )}
                                >
                                    {task.status === "completed" && (
                                        <CheckCircle className="h-4 w-4 text-white" />
                                    )}
                                </button>

                                <div className="flex-1">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={cn(
                                                "inline-block px-2 py-1 rounded text-xs font-medium",
                                                taskTypeColors[task.type]?.badge
                                            )}
                                        >
                                            {taskLabels[task.type]}
                                        </span>
                                        <h3
                                            className={cn(
                                                "font-medium",
                                                task.status === "completed"
                                                    ? "line-through text-slate-400"
                                                    : "text-slate-900"
                                            )}
                                        >
                                            {task.description}
                                        </h3>
                                    </div>
                                    <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                                        <span>
                                            <span className="font-medium">Phụ trách:</span>{" "}
                                            {task.responsible}
                                        </span>
                                        <span>
                                            <span className="font-medium">Hạn:</span>{" "}
                                            {new Date(task.dueDate).toLocaleDateString("vi-VN")}
                                        </span>
                                        {task.required && (
                                            <span className="text-red-600 font-medium">
                                                Bắt buộc
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <ChevronDown
                                    className={cn(
                                        "h-5 w-5 text-slate-400 transition-transform",
                                        expandedTask === task.id ? "rotate-180" : ""
                                    )}
                                />
                            </div>

                            {/* Task Details */}
                            {expandedTask === task.id && (
                                <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-4">
                                    {/* Current Status */}
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">
                                            Trạng thái hiện tại
                                        </p>
                                        <div className="mt-2 flex gap-2">
                                            <span
                                                className={cn(
                                                    "inline-block px-3 py-1 rounded-lg text-sm font-medium",
                                                    task.status === "pending"
                                                        ? "bg-yellow-100 text-yellow-800"
                                                        : "bg-green-100 text-green-800"
                                                )}
                                            >
                                                {task.status === "pending"
                                                    ? "Đang xử lý"
                                                    : "Hoàn thành"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* HR Internal Comments */}
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                            <MessageSquare className="h-4 w-4" />
                                            Ghi chú nội bộ HR
                                        </p>
                                        <p className="mt-2 text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
                                            {task.comments ||
                                                "Chưa có ghi chú nào"}
                                        </p>
                                    </div>

                                    {/* Asset Code / Serial Number */}
                                    {task.type === "asset" && (
                                        <div>
                                            <p className="text-sm font-medium text-slate-900">
                                                Mã tài sản / Số sê-ri
                                            </p>
                                            <p className="mt-2 text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
                                                {task.assetCode || "Chưa cập nhật"}
                                            </p>
                                        </div>
                                    )}

                                    {/* Evidence / Receipt */}
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                            <FileText className="h-4 w-4" />
                                            Bằng chứng / Biên lai
                                        </p>
                                        <div className="mt-2 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                                            <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                                            <p className="text-sm text-slate-600">
                                                Nhấp để tải lên hoặc kéo thả
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                Hỗ trợ JPG, PNG, PDF (tối đa 5MB)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Final Confirmation */}
            {progress === 100 && (
                <div className="rounded-lg border-l-4 border-l-green-500 border border-slate-200 bg-green-50 p-6">
                    <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                            <h3 className="font-semibold text-green-900">
                                Sẵn sàng để kích hoạt tài khoản
                            </h3>
                            <p className="text-sm text-green-800 mt-1">
                                Tất cả các nhiệm vụ đã hoàn thành. Nhân viên có thể được chuyển sang trạng thái Hoạt động.
                            </p>
                            <p className="text-xs text-green-700 mt-2">
                                *Các tác vụ bị hủy cần được xác nhận trước khi xác nhận hoàn thành
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
