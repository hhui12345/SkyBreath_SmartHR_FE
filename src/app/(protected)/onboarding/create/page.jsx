"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Label } from "@/components/common/Label";
import { PageTitle } from "@/components/common/PageTitle";
import { useToast } from "@/components/common/Toast";
import { onboardingService, employeesService } from "@/services";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const taskTypes = [
    { value: "asset", label: "Asset - Tài sản/Thiết bị" },
    { value: "system", label: "System - Hệ thống truy cập" },
    { value: "document", label: "Document - Tài liệu" },
    { value: "training", label: "Training - Đào tạo" },
    { value: "other", label: "Other - Khác" },
];

const taskTypeColors = {
    asset: "bg-orange-100 text-orange-700",
    system: "bg-blue-100 text-blue-700",
    document: "bg-purple-100 text-purple-700",
    training: "bg-green-100 text-green-700",
    other: "bg-slate-100 text-slate-700",
};

export default function CreateOnboardingPage() {
    const router = useRouter();
    const { success, error } = useToast();

    const [formData, setFormData] = useState({
        employeeId: "",
        jobRole: "",
        startDate: "",
    });

    const [tasks, setTasks] = useState([]);
    const [employeeList, setEmployeeList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        setLoading(true);
        try {
            const response = await employeesService.getList();
            setEmployeeList(
                (response.data || []).map((e) => ({
                    value: e.id,
                    label: `${e.fullName} - ${e.jobRole}`,
                }))
            );
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = () => {
        setTasks([
            ...tasks,
            {
                id: Date.now(),
                type: "asset",
                description: "",
                responsible: "",
                dueDate: "",
                required: false,
            },
        ]);
    };

    const handleRemoveTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const handleTaskChange = (id, field, value) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, [field]: value } : task
            )
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.employeeId || !formData.startDate) {
            error("Vui lòng điền đầy đủ thông tin nhân viên");
            return;
        }

        if (tasks.length === 0) {
            error("Vui lòng thêm ít nhất một nhiệm vụ");
            return;
        }

        setSubmitting(true);
        try {
            const response = await onboardingService.create({
                employeeId: Number(formData.employeeId),
                startDate: formData.startDate,
                tasks: tasks.map((task) => ({
                    type: task.type,
                    description: task.description,
                    responsible: task.responsible,
                    dueDate: task.dueDate,
                    required: task.required,
                })),
            });
            success(response.message || "Tạo kế hoạch thành công");
            router.push("/onboarding");
        } catch (err) {
            error(err.response?.data?.message || "Có lỗi xảy ra");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <PageTitle title="Tạo kế hoạch Onboarding" />

            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/onboarding">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Tạo kế hoạch Onboarding</h1>
                    <p className="text-slate-500">Thiết kế một kế hoạch onboarding tùy chỉnh cho nhân viên mới của bạn</p>
                </div>
            </div>

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Employee Details Section */}
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-slate-900">Thông tin nhân viên</h2>

                    <div className="grid gap-6 md:grid-cols-3">
                        <div>
                            <Label htmlFor="employee">Chọn nhân viên</Label>
                            <Select
                                id="employee"
                                options={employeeList}
                                value={formData.employeeId}
                                onChange={(e) =>
                                    setFormData({ ...formData, employeeId: e.target.value })
                                }
                                placeholder="Chọn nhân viên..."
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <Label htmlFor="jobRole">Vị trí công việc</Label>
                            <Input
                                id="jobRole"
                                value={formData.jobRole}
                                onChange={(e) =>
                                    setFormData({ ...formData, jobRole: e.target.value })
                                }
                                placeholder="e.g., Senior Product Engineer"
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <Label htmlFor="startDate">Ngày bắt đầu</Label>
                            <Input
                                id="startDate"
                                type="date"
                                value={formData.startDate}
                                onChange={(e) =>
                                    setFormData({ ...formData, startDate: e.target.value })
                                }
                                className="mt-2"
                            />
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="mt-6 rounded-lg bg-gradient-to-br from-indigo-50 to-blue-50 p-8 text-center">
                        <div className="text-6xl">🎓</div>
                    </div>
                </div>

                {/* Onboarding Tasks Section */}
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-900">Nhiệm vụ Onboarding</h2>
                        <button
                            type="button"
                            onClick={handleAddTask}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            <Plus className="inline h-4 w-4 mr-1" />
                            Thêm nhiệm vụ
                        </button>
                    </div>

                    {tasks.length === 0 ? (
                        <div className="rounded-lg border-2 border-dashed border-slate-200 p-8 text-center">
                            <p className="text-slate-500 mb-4">Bạn chưa thêm nhiệm vụ nào</p>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleAddTask}
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                Thêm nhiệm vụ đầu tiên
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Table Header */}
                            <div className="grid gap-4 md:grid-cols-12 text-xs font-medium text-slate-700 uppercase tracking-wider pb-4 border-b border-slate-200">
                                <div className="md:col-span-2">Loại</div>
                                <div className="md:col-span-3">Mô tả</div>
                                <div className="md:col-span-2">Phụ trách</div>
                                <div className="md:col-span-2">Ngày hạn</div>
                                <div className="md:col-span-2">Bắt buộc</div>
                                <div className="md:col-span-1">Hành động</div>
                            </div>

                            {/* Table Rows */}
                            {tasks.map((task) => (
                                <div key={task.id} className="grid gap-4 md:grid-cols-12 items-end p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                                    <div className="md:col-span-2">
                                        <select
                                            value={task.type}
                                            onChange={(e) =>
                                                handleTaskChange(task.id, "type", e.target.value)
                                            }
                                            className={cn(
                                                "w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium",
                                                taskTypeColors[task.type]
                                            )}
                                        >
                                            {taskTypes.map((type) => (
                                                <option key={type.value} value={type.value}>
                                                    {type.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="md:col-span-3">
                                        <Input
                                            value={task.description}
                                            onChange={(e) =>
                                                handleTaskChange(
                                                    task.id,
                                                    "description",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Nhập mô tả..."
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <Input
                                            value={task.responsible}
                                            onChange={(e) =>
                                                handleTaskChange(
                                                    task.id,
                                                    "responsible",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Tên phòng ban"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <Input
                                            type="date"
                                            value={task.dueDate}
                                            onChange={(e) =>
                                                handleTaskChange(
                                                    task.id,
                                                    "dueDate",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={task.required}
                                                onChange={(e) =>
                                                    handleTaskChange(
                                                        task.id,
                                                        "required",
                                                        e.target.checked
                                                    )
                                                }
                                                className="w-4 h-4 rounded border-slate-300"
                                            />
                                            <span className="text-sm text-slate-600">Bắt buộc</span>
                                        </label>
                                    </div>

                                    <div className="md:col-span-1">
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveTask(task.id)}
                                            className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {/* Add New Task Button */}
                            <button
                                type="button"
                                onClick={handleAddTask}
                                className="w-full py-3 border-2 border-dashed border-indigo-300 rounded-lg text-indigo-600 font-medium hover:bg-indigo-50 transition-colors"
                            >
                                <Plus className="inline h-4 w-4 mr-2" />
                                Thêm nhiệm vụ mới
                            </button>
                        </div>
                    )}
                </div>

                {/* Ready to Launch Section */}
                <div className="rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
                    <div className="flex items-center gap-4">
                        <div className="text-4xl">🚀</div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-slate-900">Sẵn sàng phát hành kế hoạch này?</h3>
                            <p className="text-sm text-slate-600 mt-1">
                                Sau khi lưu, các phòng ban có trách nhiệm sẽ được thông báo và có thể xem những tác vụ của họ trên trang điều khiển
                            </p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between gap-4">
                    <Link href="/onboarding">
                        <Button variant="outline">Hủy</Button>
                    </Link>
                    <Button type="submit" loading={submitting} size="lg">
                        Lưu và phát hành kế hoạch
                    </Button>
                </div>
            </form>
        </div>
    );
}
