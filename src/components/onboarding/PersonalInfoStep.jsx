"use client";

import { Input } from "@/components/common/Input";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

export function PersonalInfoStep({ formData, onFormChange, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFormChange({ ...formData, [name]: value });
    };

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Thông tin cá nhân</CardTitle>
                <CardDescription>
                    Cung cấp thông tin cơ bản về bạn
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">Họ *</Label>
                        <Input
                            id="firstName"
                            name="firstName"
                            placeholder="Nguyễn"
                            value={formData.firstName || ""}
                            onChange={handleChange}
                            error={errors.firstName}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Tên *</Label>
                        <Input
                            id="lastName"
                            name="lastName"
                            placeholder="Văn An"
                            value={formData.lastName || ""}
                            onChange={handleChange}
                            error={errors.lastName}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="nguyen.van.an@example.com"
                        value={formData.email || ""}
                        onChange={handleChange}
                        error={errors.email}
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="phone">Số điện thoại *</Label>
                        <Input
                            id="phone"
                            name="phone"
                            placeholder="0987654321"
                            value={formData.phone || ""}
                            onChange={handleChange}
                            error={errors.phone}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Ngày sinh *</Label>
                        <Input
                            id="dateOfBirth"
                            name="dateOfBirth"
                            type="date"
                            value={formData.dateOfBirth || ""}
                            onChange={handleChange}
                            error={errors.dateOfBirth}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="address">Địa chỉ *</Label>
                    <Input
                        id="address"
                        name="address"
                        placeholder="123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh"
                        value={formData.address || ""}
                        onChange={handleChange}
                        error={errors.address}
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="city">Thành phố *</Label>
                        <Input
                            id="city"
                            name="city"
                            placeholder="Hồ Chí Minh"
                            value={formData.city || ""}
                            onChange={handleChange}
                            error={errors.city}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gender">Giới tính</Label>
                        <Select
                            name="gender"
                            value={formData.gender || ""}
                            onChange={handleChange}
                            options={[
                                { label: "Nam", value: "male" },
                                { label: "Nữ", value: "female" },
                                { label: "Khác", value: "other" }
                            ]}
                            error={errors.gender}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
