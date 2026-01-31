"use client";

import { Modal } from "@/components/common/Modal";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Label } from "@/components/common/Label";

const contractTypes = [
    { value: "permanent", label: "Hợp đồng vĩnh viễn" },
    { value: "temporary", label: "Hợp đồng tạm thời" },
    { value: "seasonal", label: "Hợp đồng theo mùa" },
    { value: "probation", label: "Hợp đồng thử việc" },
];

export default function ContractFormModal({
    isOpen,
    onClose,
    onSubmit,
    formData,
    onFormChange,
    errors,
    employeeList,
    loading,
    mode = "create",
    selectedContract,
}) {
    const title = mode === "create" ? "Tạo hợp đồng mới" : "Chỉnh sửa hợp đồng";

    const handleInputChange = (field, value) => {
        onFormChange({
            ...formData,
            [field]: value,
        });
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            description={mode === "create" ? "Tạo một hợp đồng lao động mới" : "Cập nhật thông tin hợp đồng lao động"}
            size="lg"
        >
            <div className="space-y-4 mt-6">
                {/* Employee */}
                <div className="space-y-2">
                    <Label>Nhân viên *</Label>
                    <Select
                        value={formData.employeeId}
                        onChange={(e) => handleInputChange("employeeId", e.target.value)}
                        options={employeeList}
                        error={errors.employeeId}
                        disabled={mode === "edit"}
                    />
                </div>

                {/* Contract Type */}
                <div className="space-y-2">
                    <Label>Loại hợp đồng *</Label>
                    <Select
                        value={formData.contractType}
                        onChange={(e) => handleInputChange("contractType", e.target.value)}
                        options={contractTypes}
                        error={errors.contractType}
                    />
                </div>

                {/* Start Date */}
                <div className="space-y-2">
                    <Label>Ngày bắt đầu *</Label>
                    <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange("startDate", e.target.value)}
                        error={errors.startDate}
                    />
                </div>

                {/* End Date */}
                <div className="space-y-2">
                    <Label>Ngày kết thúc</Label>
                    <Input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange("endDate", e.target.value)}
                        error={errors.endDate}
                    />
                </div>

                {/* Salary */}
                <div className="space-y-2">
                    <Label>Lương *</Label>
                    <Input
                        type="number"
                        placeholder="Nhập lương"
                        value={formData.salary}
                        onChange={(e) => handleInputChange("salary", e.target.value)}
                        error={errors.salary}
                    />
                </div>

                {/* Position */}
                <div className="space-y-2">
                    <Label>Vị trí công việc *</Label>
                    <Input
                        placeholder="Nhập vị trí công việc"
                        value={formData.position}
                        onChange={(e) => handleInputChange("position", e.target.value)}
                        error={errors.position}
                    />
                </div>

                {/* Department */}
                <div className="space-y-2">
                    <Label>Phòng ban *</Label>
                    <Input
                        placeholder="Nhập tên phòng ban"
                        value={formData.department}
                        onChange={(e) => handleInputChange("department", e.target.value)}
                        error={errors.department}
                    />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <Label>Mô tả</Label>
                    <textarea
                        placeholder="Nhập mô tả hợp đồng"
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="flex min-h-20 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Hủy
                    </Button>
                    <Button onClick={onSubmit} loading={loading}>
                        {mode === "create" ? "Tạo mới" : "Cập nhật"}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
