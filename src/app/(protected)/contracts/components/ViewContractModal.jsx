"use client";

import { Modal } from "@/components/common/Modal";
import { Button } from "@/components/common/Button";
import { Download } from "lucide-react";

const contractTypeLabels = {
    permanent: "Hợp đồng vĩnh viễn",
    temporary: "Hợp đồng tạm thời",
    seasonal: "Hợp đồng theo mùa",
    probation: "Hợp đồng thử việc",
};

const contractStatusLabels = {
    active: "Đang hiệu lực",
    inactive: "Chưa hiệu lực",
    terminated: "Chấm dứt",
    expired: "Hết hạn",
};

const contractStatusColors = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    terminated: "bg-red-100 text-red-800",
    expired: "bg-yellow-100 text-yellow-800",
};

export default function ViewContractModal({
    isOpen,
    onClose,
    contract,
    loading,
}) {
    if (!contract) return null;

    const handleDownload = () => {
        // In a real app, this would download the contract file or generate a PDF
        console.log("Downloading contract:", contract.id);
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Chi tiết hợp đồng"
            size="lg"
        >
            <div className="space-y-6 mt-6">
                {/* Header Section */}
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">
                            {contract.employee?.fullName}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                            ID: {contract.id}
                        </p>
                    </div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${contractStatusColors[contract.status]}`}>
                        {contractStatusLabels[contract.status] || contract.status}
                    </span>
                </div>

                {/* Contract Information */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Loại hợp đồng</p>
                        <p className="text-sm font-medium text-slate-900 mt-1">
                            {contractTypeLabels[contract.contractType] || contract.contractType}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Vị trí công việc</p>
                        <p className="text-sm font-medium text-slate-900 mt-1">
                            {contract.position || "-"}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Phòng ban</p>
                        <p className="text-sm font-medium text-slate-900 mt-1">
                            {contract.department || "-"}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Lương</p>
                        <p className="text-sm font-medium text-slate-900 mt-1">
                            {contract.salary ? contract.salary.toLocaleString("vi-VN", { style: "currency", currency: "VND" }) : "-"}
                        </p>
                    </div>
                </div>

                {/* Date Information */}
                <div className="border-t border-slate-200 pt-4">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Thời gian hợp đồng</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ngày bắt đầu</p>
                            <p className="text-sm font-medium text-slate-900 mt-1">
                                {contract.startDate ? new Date(contract.startDate).toLocaleDateString("vi-VN") : "-"}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ngày kết thúc</p>
                            <p className="text-sm font-medium text-slate-900 mt-1">
                                {contract.endDate ? new Date(contract.endDate).toLocaleDateString("vi-VN") : "Vĩnh viễn"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Termination Information */}
                {contract.status === "terminated" && (
                    <div className="border-t border-slate-200 pt-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-3">Thông tin chấm dứt</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ngày chấm dứt</p>
                                <p className="text-sm font-medium text-slate-900 mt-1">
                                    {contract.terminationDate ? new Date(contract.terminationDate).toLocaleDateString("vi-VN") : "-"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Lý do</p>
                                <p className="text-sm font-medium text-slate-900 mt-1">
                                    {contract.terminationReason || "-"}
                                </p>
                            </div>
                            {contract.severancePay && (
                                <div>
                                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Tiền bồi thường</p>
                                    <p className="text-sm font-medium text-slate-900 mt-1">
                                        {contract.severancePay.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Description */}
                {contract.description && (
                    <div className="border-t border-slate-200 pt-4">
                        <h4 className="text-sm font-semibold text-slate-900 mb-2">Mô tả</h4>
                        <p className="text-sm text-slate-600 whitespace-pre-wrap">
                            {contract.description}
                        </p>
                    </div>
                )}

                {/* Created Information */}
                <div className="border-t border-slate-200 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ngày tạo</p>
                            <p className="text-sm text-slate-600 mt-1">
                                {contract.createdAt ? new Date(contract.createdAt).toLocaleDateString("vi-VN") : "-"}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Cập nhật lần cuối</p>
                            <p className="text-sm text-slate-600 mt-1">
                                {contract.updatedAt ? new Date(contract.updatedAt).toLocaleDateString("vi-VN") : "-"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                    <Button variant="outline" onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Tải xuống
                    </Button>
                    <Button variant="outline" onClick={onClose}>
                        Đóng
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
