"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { ProgressBar } from "@/components/common/ProgressBar";
import { StepIndicator } from "@/components/common/StepIndicator";
import { PersonalInfoStep } from "@/components/onboarding/PersonalInfoStep";
import { JobInfoStep } from "@/components/onboarding/JobInfoStep";
import { BankTaxStep } from "@/components/onboarding/BankTaxStep";
import { EmergencyContactStep } from "@/components/onboarding/EmergencyContactStep";
import { DocumentsStep } from "@/components/onboarding/DocumentsStep";
import { TeamAssignmentStep } from "@/components/onboarding/TeamAssignmentStep";
import { useToast } from "@/components/common/Toast";
import { validate, required, email, minLength } from "@/lib/validation";

const STEPS = [
    {
        id: "personal",
        title: "Thông tin cá nhân",
        description: "Nhập thông tin cơ bản"
    },
    {
        id: "job",
        title: "Thông tin công việc",
        description: "Chi tiết vị trí và phòng ban"
    },
    {
        id: "bank_tax",
        title: "Ngân hàng & Thuế",
        description: "Thông tin tài chính"
    },
    {
        id: "emergency",
        title: "Liên hệ khẩn cấp",
        description: "Người thân trong trường hợp khẩn cấp"
    },
    {
        id: "documents",
        title: "Tài liệu",
        description: "Tải lên giấy tờ cần thiết"
    },
    {
        id: "team",
        title: "Phân công nhóm",
        description: "Gán vào nhóm và quản lý"
    }
];

export default function OnboardingPage() {
    const { error: toastError, success: toastSuccess } = useToast();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});

    const validateStep = (stepNumber) => {
        const stepErrors = {};

        switch (stepNumber) {
            case 1: // Personal Info
                const personalValidation = validate(
                    formData,
                    {
                        firstName: [required("Họ là bắt buộc")],
                        lastName: [required("Tên là bắt buộc")],
                        email: [required("Email là bắt buộc"), email()],
                        phone: [required("Số điện thoại là bắt buộc")],
                        dateOfBirth: [required("Ngày sinh là bắt buộc")],
                        address: [required("Địa chỉ là bắt buộc")],
                        city: [required("Thành phố là bắt buộc")]
                    }
                );
                return personalValidation || {};

            case 2: // Job Info
                const jobValidation = validate(
                    formData,
                    {
                        department: [required("Phòng ban là bắt buộc")],
                        position: [required("Chức vụ là bắt buộc")],
                        employmentType: [required("Loại hình việc làm là bắt buộc")],
                        startDate: [required("Ngày bắt đầu là bắt buộc")],
                        employeeId: [required("Mã nhân viên là bắt buộc")],
                        officeLocation: [required("Địa điểm làm việc là bắt buộc")]
                    }
                );
                return jobValidation || {};

            case 3: // Bank & Tax
                const bankValidation = validate(
                    formData,
                    {
                        bankName: [required("Tên ngân hàng là bắt buộc")],
                        accountNumber: [required("Số tài khoản là bắt buộc")],
                        accountHolder: [required("Chủ tài khoản là bắt buộc")],
                        taxId: [required("Mã số thuế là bắt buộc")],
                        idType: [required("Loại giấy tờ tùy thân là bắt buộc")],
                        idNumber: [required("Số giấy tờ tùy thân là bắt buộc")],
                        idIssuedDate: [required("Ngày cấp là bắt buộc")],
                        idIssuedPlace: [required("Nơi cấp là bắt buộc")]
                    }
                );
                return bankValidation || {};

            case 4: // Emergency Contact
                const emergencyValidation = validate(
                    formData,
                    {
                        emergency1Name: [required("Tên liên hệ khẩn cấp 1 là bắt buộc")],
                        emergency1Relationship: [required("Mối quan hệ là bắt buộc")],
                        emergency1Phone: [required("Số điện thoại là bắt buộc")]
                    }
                );
                return emergencyValidation || {};

            case 5: // Documents
                const documentErrors = {};
                if (!formData.documents?.idCard) {
                    documentErrors.idCard = "CCCD/CMND là bắt buộc";
                }
                if (!formData.documents?.certificate) {
                    documentErrors.certificate = "Bằng cấp là bắt buộc";
                }
                if (!formData.documents?.resume) {
                    documentErrors.resume = "CV là bắt buộc";
                }
                return Object.keys(documentErrors).length > 0 ? documentErrors : {};

            case 6: // Team Assignment
                const teamValidation = validate(
                    formData,
                    {
                        team: [required("Nhóm công việc là bắt buộc")],
                        manager: [required("Quản lý trực tiếp là bắt buộc")],
                        accessLevel: [required("Cấp độ truy cập là bắt buộc")]
                    }
                );
                return teamValidation || {};

            default:
                return {};
        }
    };

    const handleNext = () => {
        const stepErrors = validateStep(currentStep);

        if (Object.keys(stepErrors).length > 0) {
            setErrors(stepErrors);
            toastError("Vui lòng điền đầy đủ các trường bắt buộc");
            return;
        }

        setErrors({});

        if (currentStep < STEPS.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        setErrors({});
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        const stepErrors = validateStep(currentStep);

        if (Object.keys(stepErrors).length > 0) {
            setErrors(stepErrors);
            toastError("Vui lòng điền đầy đủ các trường bắt buộc");
            return;
        }

        setLoading(true);

        try {
            // TODO: Replace with actual API call
            console.log("[v0] Submitting onboarding data:", formData);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            toastSuccess("Hoàn tất onboarding thành công!");
            // TODO: Redirect to dashboard or next page
            // router.push("/dashboard");
        } catch (err) {
            toastError(err.message || "Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <PersonalInfoStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            case 2:
                return (
                    <JobInfoStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            case 3:
                return (
                    <BankTaxStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            case 4:
                return (
                    <EmergencyContactStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            case 5:
                return (
                    <DocumentsStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            case 6:
                return (
                    <TeamAssignmentStep
                        formData={formData}
                        onFormChange={setFormData}
                        errors={errors}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-slate-50 min-h-full">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                        Quy trình Onboarding nhân viên
                    </h1>
                    <p className="text-sm md:text-base text-slate-600">
                        Hoàn tất các bước dưới đây để hoàn thành quá trình onboarding
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8 bg-white rounded-xl p-4 md:p-6 shadow-sm border border-slate-200">
                    <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} />
                </div>

                <div className="grid gap-6 md:gap-8 lg:grid-cols-4">
                    {/* Step Indicator - Left Sidebar */}
                    <div className="lg:col-span-1 order-2 lg:order-1">
                        <div className="hidden lg:block sticky top-8 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                            <StepIndicator steps={STEPS} currentStep={currentStep} />
                        </div>
                        {/* Mobile Step Indicator */}
                        <div className="lg:hidden bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                            <p className="text-center font-semibold text-slate-900">
                                Bước {currentStep} / {STEPS.length}: {STEPS[currentStep - 1].title}
                            </p>
                        </div>
                    </div>

                    {/* Form Content - Main Area */}
                    <div className="lg:col-span-3 order-1 lg:order-2">
                        <div className="mb-6 md:mb-8">
                            {renderStep()}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between">
                            <Button
                                variant="outline"
                                onClick={handlePrevious}
                                disabled={currentStep === 1}
                                className="w-full sm:w-auto"
                            >
                                ← Quay lại
                            </Button>

                            <div className="flex gap-3 w-full sm:w-auto">
                                {currentStep < STEPS.length ? (
                                    <Button onClick={handleNext} className="flex-1 sm:flex-initial">
                                        Tiếp theo →
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handleSubmit}
                                        loading={loading}
                                        className="flex-1 sm:flex-initial"
                                    >
                                        Hoàn tất Onboarding
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Summary - Last Step */}
                        {currentStep === STEPS.length && (
                            <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-green-900 mb-2">
                                    ✓ Sẵn sàng hoàn tất
                                </h3>
                                <p className="text-green-700 mb-4">
                                    Tất cả thông tin đã được điền đầy đủ. Nhấp nút "Hoàn tất Onboarding" để lưu lại.
                                </p>
                                <div className="space-y-1 text-sm text-green-700">
                                    <p>✓ Thông tin cá nhân</p>
                                    <p>✓ Thông tin công việc</p>
                                    <p>✓ Thông tin ngân hàng & thuế</p>
                                    <p>✓ Liên hệ khẩn cấp</p>
                                    <p>✓ Tài liệu cần thiết</p>
                                    <p>✓ Phân công nhóm</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
