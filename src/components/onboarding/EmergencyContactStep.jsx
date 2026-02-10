"use client";

import { Input } from "@/components/common/Input";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

export function EmergencyContactStep({ formData, onFormChange, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFormChange({ ...formData, [name]: value });
    };

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Liên hệ khẩn cấp</CardTitle>
                <CardDescription>
                    Cung cấp thông tin liên hệ người thân trong trường hợp khẩn cấp
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold text-slate-900 mb-4">Người liên hệ khẩn cấp 1</h3>
                    <div className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="emergency1Name">Tên *</Label>
                                <Input
                                    id="emergency1Name"
                                    name="emergency1Name"
                                    placeholder="Nguyễn Thị B"
                                    value={formData.emergency1Name || ""}
                                    onChange={handleChange}
                                    error={errors.emergency1Name}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="emergency1Relationship">Mối quan hệ *</Label>
                                <Select
                                    id="emergency1Relationship"
                                    name="emergency1Relationship"
                                    value={formData.emergency1Relationship || ""}
                                    onChange={handleChange}
                                    options={[
                                        { label: "Vợ/Chồng", value: "spouse" },
                                        { label: "Bố/Mẹ", value: "parent" },
                                        { label: "Con", value: "child" },
                                        { label: "Anh/Chị/Em", value: "sibling" },
                                        { label: "Người bạn", value: "friend" },
                                        { label: "Khác", value: "other" },
                                    ]}
                                    error={errors.emergency1Relationship}
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="emergency1Phone">Số điện thoại *</Label>
                                <Input
                                    id="emergency1Phone"
                                    name="emergency1Phone"
                                    placeholder="0912345678"
                                    value={formData.emergency1Phone || ""}
                                    onChange={handleChange}
                                    error={errors.emergency1Phone}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="emergency1Email">Email</Label>
                                <Input
                                    id="emergency1Email"
                                    name="emergency1Email"
                                    type="email"
                                    placeholder="nguyen.thi.b@example.com"
                                    value={formData.emergency1Email || ""}
                                    onChange={handleChange}
                                    error={errors.emergency1Email}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="emergency1Address">Địa chỉ</Label>
                            <Input
                                id="emergency1Address"
                                name="emergency1Address"
                                placeholder="123 Đường XYZ"
                                value={formData.emergency1Address || ""}
                                onChange={handleChange}
                                error={errors.emergency1Address}
                            />
                        </div>
                    </div>
                </div>

                <div className="border-t pt-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Người liên hệ khẩn cấp 2 (Tùy chọn)</h3>
                    <div className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="emergency2Name">Tên</Label>
                                <Input
                                    id="emergency2Name"
                                    name="emergency2Name"
                                    placeholder="Trần Văn C"
                                    value={formData.emergency2Name || ""}
                                    onChange={handleChange}
                                    error={errors.emergency2Name}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="emergency2Relationship">Mối quan hệ</Label>
                                <Select
                                    id="emergency2Relationship"
                                    name="emergency2Relationship"
                                    value={formData.emergency2Relationship || ""}
                                    onChange={handleChange}
                                    options={[
                                        { label: "Vợ/Chồng", value: "spouse" },
                                        { label: "Bố/Mẹ", value: "parent" },
                                        { label: "Con", value: "child" },
                                        { label: "Anh/Chị/Em", value: "sibling" },
                                        { label: "Người bạn", value: "friend" },
                                        { label: "Khác", value: "other" },
                                    ]}
                                    error={errors.emergency2Relationship}
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="emergency2Phone">Số điện thoại</Label>
                                <Input
                                    id="emergency2Phone"
                                    name="emergency2Phone"
                                    placeholder="0987654321"
                                    value={formData.emergency2Phone || ""}
                                    onChange={handleChange}
                                    error={errors.emergency2Phone}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="emergency2Email">Email</Label>
                                <Input
                                    id="emergency2Email"
                                    name="emergency2Email"
                                    type="email"
                                    placeholder="tran.van.c@example.com"
                                    value={formData.emergency2Email || ""}
                                    onChange={handleChange}
                                    error={errors.emergency2Email}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="emergency2Address">Địa chỉ</Label>
                            <Input
                                id="emergency2Address"
                                name="emergency2Address"
                                placeholder="456 Đường ABC"
                                value={formData.emergency2Address || ""}
                                onChange={handleChange}
                                error={errors.emergency2Address}
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
