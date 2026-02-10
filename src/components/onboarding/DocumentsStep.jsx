"use client";

import { useState } from "react";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Upload, X, File } from "lucide-react";

export function DocumentsStep({ formData, onFormChange, errors }) {
    const handleFileChange = (e, docType) => {
        const file = e.target.files?.[0];
        if (file) {
            const updatedDocs = formData.documents || {};
            updatedDocs[docType] = file;
            onFormChange({
                ...formData,
                documents: updatedDocs
            });
        }
    };

    const removeDocument = (docType) => {
        const updatedDocs = { ...formData.documents };
        delete updatedDocs[docType];
        onFormChange({
            ...formData,
            documents: updatedDocs
        });
    };

    const documentTypes = [
        {
            key: "idCard",
            label: "CCCD/CMND",
            description: "Ảnh rõ ràng của CCCD hoặc CMND (2 mặt)",
            required: true
        },
        {
            key: "certificate",
            label: "Bằng cấp / Chứng chỉ",
            description: "Bằng đại học, cao đẳng hoặc chứng chỉ liên quan",
            required: true
        },
        {
            key: "healthCertificate",
            label: "Giấy khám sức khỏe",
            description: "Giấy chứng nhận sức khỏe từ bệnh viện",
            required: false
        },
        {
            key: "workExperience",
            label: "Giấy xác nhận kinh nghiệm làm việc",
            description: "Giấy xác nhận từ công ty cũ (nếu có)",
            required: false
        },
        {
            key: "resume",
            label: "CV/Sơ yếu lý lịch",
            description: "Tài liệu chi tiết về kinh nghiệm và kỹ năng",
            required: true
        }
    ];

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Tài liệu</CardTitle>
                <CardDescription>
                    Tải lên các tài liệu cần thiết để hoàn thành quy trình onboarding
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-amber-800">
                        ⚠️ Vui lòng tải lên các tài liệu rõ ràng và đầy đủ. Các tài liệu sẽ được lưu trữ an toàn.
                    </p>
                </div>

                <div className="space-y-4">
                    {documentTypes.map((doc) => {
                        const hasFile = formData.documents?.[doc.key];
                        return (
                            <div key={doc.key} className="border border-slate-200 rounded-lg p-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="font-medium text-slate-900">
                                            {doc.label}
                                            {doc.required && <span className="text-red-500 ml-1">*</span>}
                                        </h3>
                                        <p className="text-sm text-slate-500 mt-1">
                                            {doc.description}
                                        </p>
                                    </div>
                                </div>

                                {!hasFile ? (
                                    <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition">
                                        <Upload className="h-8 w-8 text-slate-400 mb-2" />
                                        <p className="text-sm font-medium text-slate-700">
                                            Nhấp để tải lên hoặc kéo thả tại đây
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            PNG, JPG, PDF (tối đa 10MB)
                                        </p>
                                        <input
                                            type="file"
                                            className="hidden"
                                            onChange={(e) => handleFileChange(e, doc.key)}
                                            accept=".png,.jpg,.jpeg,.pdf"
                                        />
                                    </label>
                                ) : (
                                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <File className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="text-sm font-medium text-green-900">
                                                    {hasFile.name}
                                                </p>
                                                <p className="text-xs text-green-700">
                                                    {(hasFile.size / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeDocument(doc.key)}
                                            className="p-1 text-red-600 hover:bg-red-100 rounded transition"
                                        >
                                            <X className="h-5 w-5" />
                                        </button>
                                    </div>
                                )}

                                {errors[doc.key] && (
                                    <p className="text-xs text-red-500 mt-2">{errors[doc.key]}</p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
