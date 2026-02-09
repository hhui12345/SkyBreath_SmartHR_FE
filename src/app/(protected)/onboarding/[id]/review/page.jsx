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
    FileText,
    MessageSquare,
    Settings,
    AlertCircle,
    ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const categoryColors = {
    asset: "bg-orange-100 text-orange-800",
    system: "bg-blue-100 text-blue-800",
    document: "bg-purple-100 text-purple-800",
    training: "bg-green-100 text-green-800",
    other: "bg-slate-100 text-slate-800",
};

const categoryLabels = {
    asset: "Asset/Thiết bị",
    system: "Hệ thống truy cập",
    document: "Tài liệu",
    training: "Đào tạo",
    other: "Khác",
};

export default function FinalReviewPage() {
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

    const handleCompletePlan = async () => {
        if (
            !confirm(
                "Xác nhận rằng tất cả các tác vụ đã được hoàn thành và nhân viên sẵn sàng được kích hoạt?"
            )
        )
            return;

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

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-slate-500">Đang tải dữ liệu...</p>
            </div>
        );
    }

    const completedTasks = tasks.filter((t) => t.status === "completed");
    const pendingTasks = tasks.filter((t) => t.status === "pending");
    const totalTasks = tasks.length;
    const completionPercentage = totalTasks > 0
        ? Math.round((completedTasks.length / totalTasks) * 100)
        : 0;

    // Group tasks by category
    const tasksByCategory = tasks.reduce((acc, task) => {
        if (!acc[task.type]) {
            acc[task.type] = [];
        }
        acc[task.type].push(task);
        return acc;
    }, {});

    return (
        <div className="space-y-6">
            <PageTitle title="Đánh giá cuối cùng Onboarding" />

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={`/onboarding/${params.id}/checklist`}>
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-lg font-semibold text-indigo-600">
                                {planData.employeeName?.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                Đánh giá cuối cùng: {planData.employeeName}
                            </h1>
                            <p className="text-slate-500">
                                {planData.jobRole} •{" "}
                                {planData.employeeId}
                            </p>
                        </div>
                        <div className="ml-auto text-right">
                            <p className="text-xs font-medium text-slate-600 uppercase tracking-wide">
                                TIẾN độ ONBOARDING
                            </p>
                            <p className="text-3xl font-bold text-indigo-600 mt-1">
                                {completionPercentage}%
                            </p>
                            <p className="text-sm text-slate-500">
                                Hoàn thành
                            </p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">{completedTasks.length}/{totalTasks}</span>
                            <span className="text-slate-600">Dự kiến hoàn thành Hôm nay</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-indigo-600 transition-all"
                                style={{ width: `${completionPercentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Onboarding Readiness & Action Required */}
            <div className="grid gap-4 md:grid-cols-2">
                {/* Readiness Card */}
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <h3 className="font-semibold text-slate-900">Sẵn sàng Onboarding</h3>
                    </div>
                    <p className="text-sm text-slate-600 mb-4">
                        {completedTasks.length}/{totalTasks} (
                        {completionPercentage}%)
                    </p>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-600">Bắt đầu:</span>
                            <span className="font-medium">
                                {new Date(planData.startDate).toLocaleDateString("vi-VN")}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-600">Dự kiến hoàn thành:</span>
                            <span className="font-medium">Hôm nay</span>
                        </div>
                    </div>
                </div>

                {/* Action Required Card */}
                <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <AlertCircle className="h-5 w-5 text-yellow-600" />
                        <h3 className="font-semibold text-slate-900">Hành động bắt buộc</h3>
                    </div>
                    <p className="text-sm text-slate-700 mb-4">
                        Hoàn thành 2 nhiệm vụ bắt buộc còn lại để kích hoạt tài khoản cuối cùng
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                        <FileText className="h-4 w-4 mr-2" />
                        Xem danh sách bắt buộc
                    </Button>
                </div>
            </div>

            {/* Pending Tasks */}
            {pendingTasks.length > 0 && (
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Nhiệm vụ chờ xử lý</h3>
                    <div className="space-y-3">
                        {pendingTasks.map((task) => (
                            <div
                                key={task.id}
                                className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg"
                            >
                                <span
                                    className={cn(
                                        "inline-block px-2 py-1 rounded text-xs font-medium flex-shrink-0",
                                        categoryColors[task.type]
                                    )}
                                >
                                    {categoryLabels[task.type]}
                                </span>
                                <div className="flex-1">
                                    <p className="font-medium text-slate-900">
                                        {task.description}
                                    </p>
                                    <div className="mt-1 flex items-center gap-4 text-xs text-slate-500">
                                        <span>
                                            <span className="font-medium">Phụ trách:</span> {task.responsible}
                                        </span>
                                        <span>
                                            <span className="font-medium">Hạn:</span>{" "}
                                            {new Date(task.dueDate).toLocaleDateString("vi-VN")}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Completed Tasks */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Nhiệm vụ hoàn thành</h3>
                <div className="space-y-3">
                    {completedTasks.length === 0 ? (
                        <p className="text-sm text-slate-500">Chưa có nhiệm vụ hoàn thành</p>
                    ) : (
                        completedTasks.map((task) => (
                            <div
                                key={task.id}
                                className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200"
                            >
                                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <div className="flex-1">
                                    <p className="font-medium text-slate-900">
                                        {task.description}
                                    </p>
                                    <div className="mt-1 flex items-center gap-4 text-xs text-slate-500">
                                        <span>
                                            <span className="font-medium">Phụ trách:</span> {task.responsible}
                                        </span>
                                        <span>
                                            <span className="font-medium">Hoàn thành:</span>{" "}
                                            {new Date(task.completedDate || Date.now()).toLocaleDateString(
                                                "vi-VN"
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Detailed Task Breakdown */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Chi tiết nhiệm vụ theo danh mục</h3>

                <div className="space-y-4">
                    {Object.entries(tasksByCategory).map(([category, categoryTasks]) => {
                        const categoryCompleted = categoryTasks.filter(
                            (t) => t.status === "completed"
                        ).length;

                        return (
                            <div
                                key={category}
                                className="border border-slate-200 rounded-lg overflow-hidden"
                            >
                                <button
                                    onClick={() =>
                                        setExpandedTask(
                                            expandedTask === category ? null : category
                                        )
                                    }
                                    className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={cn(
                                                "inline-block px-3 py-1 rounded text-sm font-medium",
                                                categoryColors[category]
                                            )}
                                        >
                                            {categoryLabels[category]}
                                        </span>
                                        <span className="text-sm text-slate-600">
                                            {categoryCompleted}/{categoryTasks.length}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={cn(
                                            "h-5 w-5 text-slate-400 transition-transform",
                                            expandedTask === category ? "rotate-180" : ""
                                        )}
                                    />
                                </button>

                                {expandedTask === category && (
                                    <div className="border-t border-slate-200 p-4 bg-slate-50 space-y-3">
                                        {categoryTasks.map((task) => (
                                            <div
                                                key={task.id}
                                                className="bg-white p-3 rounded border border-slate-200"
                                            >
                                                <div className="flex items-start gap-3">
                                                    {task.status === "completed" ? (
                                                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                                                    ) : (
                                                        <Clock className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                                    )}
                                                    <div className="flex-1">
                                                        <p
                                                            className={cn(
                                                                "font-medium",
                                                                task.status === "completed"
                                                                    ? "line-through text-slate-400"
                                                                    : "text-slate-900"
                                                            )}
                                                        >
                                                            {task.description}
                                                        </p>
                                                        <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                                                            <span>Phụ trách: {task.responsible}</span>
                                                            <span>
                                                                Hạn:{" "}
                                                                {new Date(
                                                                    task.dueDate
                                                                ).toLocaleDateString("vi-VN")}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Final Confirmation */}
            <div className="rounded-lg border-l-4 border-l-blue-500 border border-slate-200 bg-blue-50 p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Xác nhận cuối cùng</h3>
                <p className="text-sm text-slate-700 mb-4">
                    Sau khi xác nhận, hồ sơ của Jane sẽ được chuyển sang trạng thái Hoạt động. Bạn có
                    thể hoàn tác hành động này từ menu tùy chọn nhân viên trong quy trình.
                </p>

                <div className="flex items-center gap-2 mb-4">
                    <input type="checkbox" id="confirm" className="w-4 h-4 rounded border-slate-300" />
                    <label htmlFor="confirm" className="text-sm text-slate-700">
                        Xác nhận rằng tất cả các tác vụ bắt buộc đã được hoàn thành
                    </label>
                </div>

                <div className="flex gap-3">
                    <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Ghi chú cập nhật
                    </Button>
                    <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Cài đặt hồ sơ
                    </Button>
                    <Button
                        onClick={handleCompletePlan}
                        loading={completeLoading}
                        className="ml-auto"
                    >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Xác nhận hoàn thành
                    </Button>
                </div>
            </div>

            {/* Last Updated */}
            <div className="text-xs text-slate-500 text-center">
                Cập nhật cuối cùng bởi Admin · Hôm nay lúc 22:45 PM
            </div>
        </div>
    );
}
