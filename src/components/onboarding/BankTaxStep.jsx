"use client";

import { Input } from "@/components/common/Input";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Select } from "@/components/common/Select";

export function BankTaxStep({ formData, onFormChange, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFormChange({ ...formData, [name]: value });
    };

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Thông tin ngân hàng & Thuế</CardTitle>
                <CardDescription>
                    Cung cấp thông tin tài chính để xử lý lương bổng
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                        ℹ️ Thông tin này sẽ được bảo mật hoàn toàn và chỉ được sử dụng cho mục đích xử lý lương bổng.
                    </p>
                </div>

                <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Thông tin ngân hàng</h3>
                    
                    <div className="space-y-2">
                        <Label htmlFor="bankName">Tên ngân hàng *</Label>
                        <Input
                            id="bankName"
                            name="bankName"
                            placeholder="VietcomBank, TechcomBank, ..."
                            value={formData.bankName || ""}
                            onChange={handleChange}
                            error={errors.bankName}
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="accountNumber">Số tài khoản *</Label>
                            <Input
                                id="accountNumber"
                                name="accountNumber"
                                placeholder="1234567890"
                                value={formData.accountNumber || ""}
                                onChange={handleChange}
                                error={errors.accountNumber}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="accountHolder">Chủ tài khoản *</Label>
                            <Input
                                id="accountHolder"
                                name="accountHolder"
                                placeholder="Nguyễn Văn An"
                                value={formData.accountHolder || ""}
                                onChange={handleChange}
                                error={errors.accountHolder}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bankBranch">Chi nhánh ngân hàng</Label>
                        <Input
                            id="bankBranch"
                            name="bankBranch"
                            placeholder="Hồ Chí Minh"
                            value={formData.bankBranch || ""}
                            onChange={handleChange}
                            error={errors.bankBranch}
                        />
                    </div>
                </div>

                <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold text-slate-900">Thông tin thuế</h3>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="taxId">Mã số thuế cá nhân (TIN) *</Label>
                            <Input
                                id="taxId"
                                name="taxId"
                                placeholder="01234567890"
                                value={formData.taxId || ""}
                                onChange={handleChange}
                                error={errors.taxId}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="idType">Loại giấy tờ tùy thân *</Label>
                            <Select
                                id="idType"
                                name="idType"
                                value={formData.idType || ""}
                                onChange={handleChange}
                                options={[
                                    { label: "CCCD/CMND", value: "id_card" },
                                    { label: "Hộ chiếu", value: "passport" },
                                    { label: "Giấy phép lao động", value: "work_permit" },
                                ]}
                                error={errors.idType}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="idNumber">Số giấy tờ tùy thân *</Label>
                            <Input
                                id="idNumber"
                                name="idNumber"
                                placeholder="123456789012345"
                                value={formData.idNumber || ""}
                                onChange={handleChange}
                                error={errors.idNumber}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="idIssuedDate">Ngày cấp *</Label>
                            <Input
                                id="idIssuedDate"
                                name="idIssuedDate"
                                type="date"
                                value={formData.idIssuedDate || ""}
                                onChange={handleChange}
                                error={errors.idIssuedDate}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="idIssuedPlace">Nơi cấp *</Label>
                        <Input
                            id="idIssuedPlace"
                            name="idIssuedPlace"
                            placeholder="Công an TP. Hồ Chí Minh"
                            value={formData.idIssuedPlace || ""}
                            onChange={handleChange}
                            error={errors.idIssuedPlace}
                        />
                    </div>
                </div>

                <div className="space-y-4 border-t pt-6">
                    <h3 className="font-semibold text-slate-900">Bảo hiểm</h3>
                    
                    <div className="space-y-2">
                        <Label htmlFor="insuranceNumber">Số BHXH</Label>
                        <Input
                            id="insuranceNumber"
                            name="insuranceNumber"
                            placeholder="987654321012"
                            value={formData.insuranceNumber || ""}
                            onChange={handleChange}
                            error={errors.insuranceNumber}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
