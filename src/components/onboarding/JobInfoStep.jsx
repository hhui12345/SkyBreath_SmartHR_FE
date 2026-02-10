"use client";

import { Input } from "@/components/common/Input";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

export function JobInfoStep({ formData, onFormChange, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFormChange({ ...formData, [name]: value });
    };

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Thông tin công việc</CardTitle>
                <CardDescription>
                    Nhập chi tiết về vị trí công việc của bạn
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="department">Phòng ban *</Label>
                        <Select
                            id="department"
                            name="department"
                            value={formData.department || ""}
                            onChange={handleChange}
                            options={[
                                { label: "Kỹ thuật", value: "engineering" },
                                { label: "Bán hàng", value: "sales" },
                                { label: "Marketing", value: "marketing" },
                                { label: "Nhân sự", value: "hr" },
                                { label: "Tài chính", value: "finance" },
                            ]}
                            error={errors.department}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="position">Chức vụ *</Label>
                        <Input
                            id="position"
                            name="position"
                            placeholder="Ví dụ: Senior Developer"
                            value={formData.position || ""}
                            onChange={handleChange}
                            error={errors.position}
                        />
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="employmentType">Loại hình việc làm *</Label>
                        <Select
                            id="employmentType"
                            name="employmentType"
                            value={formData.employmentType || ""}
                            onChange={handleChange}
                            options={[
                                { label: "Toàn thời gian", value: "fulltime" },
                                { label: "Bán thời gian", value: "parttime" },
                                { label: "Hợp đồng", value: "contract" },
                                { label: "Thực tập sinh", value: "intern" },
                            ]}
                            error={errors.employmentType}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="startDate">Ngày bắt đầu *</Label>
                        <Input
                            id="startDate"
                            name="startDate"
                            type="date"
                            value={formData.startDate || ""}
                            onChange={handleChange}
                            error={errors.startDate}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="employeeId">Mã nhân viên *</Label>
                    <Input
                        id="employeeId"
                        name="employeeId"
                        placeholder="EMP-2024-001"
                        value={formData.employeeId || ""}
                        onChange={handleChange}
                        error={errors.employeeId}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="reportsTo">Báo cáo cho</Label>
                    <Input
                        id="reportsTo"
                        name="reportsTo"
                        placeholder="Tên quản lý trực tiếp"
                        value={formData.reportsTo || ""}
                        onChange={handleChange}
                        error={errors.reportsTo}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="officeLocation">Địa điểm làm việc *</Label>
                    <Select
                        id="officeLocation"
                        name="officeLocation"
                        value={formData.officeLocation || ""}
                        onChange={handleChange}
                        options={[
                            { label: "Hà Nội", value: "hanoi" },
                            { label: "Hồ Chí Minh", value: "hcm" },
                            { label: "Đà Nẵng", value: "danang" },
                            { label: "Remote", value: "remote" },
                        ]}
                        error={errors.officeLocation}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
