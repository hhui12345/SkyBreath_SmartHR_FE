"use client";

import { Input } from "@/components/common/Input";
import { Label } from "@/components/common/Label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Checkbox } from "@/components/common/Checkbox";

export function TeamAssignmentStep({ formData, onFormChange, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFormChange({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (e, skillId) => {
        const skills = formData.skills || [];
        if (e.target.checked) {
            onFormChange({
                ...formData,
                skills: [...skills, skillId]
            });
        } else {
            onFormChange({
                ...formData,
                skills: skills.filter(s => s !== skillId)
            });
        }
    };

    const teams = [
        { label: "Team A", value: "team_a" },
        { label: "Team B", value: "team_b" },
        { label: "Team C", value: "team_c" },
        { label: "Team D", value: "team_d" }
    ];

    const managers = [
        { label: "Nguyễn Văn A", value: "manager_1" },
        { label: "Trần Thị B", value: "manager_2" },
        { label: "Phạm Văn C", value: "manager_3" }
    ];

    const skills = [
        { id: "reactjs", label: "React.js" },
        { id: "nodejs", label: "Node.js" },
        { id: "python", label: "Python" },
        { id: "java", label: "Java" },
        { id: "sql", label: "SQL" },
        { id: "marketing", label: "Marketing" },
        { id: "sales", label: "Sales" },
        { id: "communication", label: "Giao tiếp" }
    ];

    return (
        <Card className="border-none shadow-xl shadow-slate-200/50">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">Phân công nhóm</CardTitle>
                <CardDescription>
                    Gán nhân viên cho nhóm và quản lý phù hợp
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="team">Nhóm công việc *</Label>
                        <Select
                            id="team"
                            name="team"
                            value={formData.team || ""}
                            onChange={handleChange}
                            options={teams}
                            error={errors.team}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="manager">Quản lý trực tiếp *</Label>
                        <Select
                            id="manager"
                            name="manager"
                            value={formData.manager || ""}
                            onChange={handleChange}
                            options={managers}
                            error={errors.manager}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="workstation">Vị trí làm việc</Label>
                    <Input
                        id="workstation"
                        name="workstation"
                        placeholder="Ví dụ: Bàn B3"
                        value={formData.workstation || ""}
                        onChange={handleChange}
                        error={errors.workstation}
                    />
                </div>

                <div className="border-t pt-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Kỹ năng chuyên môn</h3>
                    <p className="text-sm text-slate-600 mb-4">
                        Chọn các kỹ năng mà nhân viên này sở hữu
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        {skills.map((skill) => (
                            <label key={skill.id} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={(formData.skills || []).includes(skill.id)}
                                    onChange={(e) => handleCheckboxChange(e, skill.id)}
                                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 cursor-pointer"
                                />
                                <span className="text-sm text-slate-700">{skill.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="border-t pt-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Thông tin bổ sung</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="computerAsset">Tài sản được cấp (Máy tính, ...)</Label>
                            <Input
                                id="computerAsset"
                                name="computerAsset"
                                placeholder="Ví dụ: MacBook Pro 2023, Monitor Dell 27in"
                                value={formData.computerAsset || ""}
                                onChange={handleChange}
                                error={errors.computerAsset}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="accessLevel">Cấp độ truy cập *</Label>
                            <Select
                                id="accessLevel"
                                name="accessLevel"
                                value={formData.accessLevel || ""}
                                onChange={handleChange}
                                options={[
                                    { label: "Nhân viên", value: "employee" },
                                    { label: "Trưởng nhóm", value: "team_lead" },
                                    { label: "Quản lý", value: "manager" },
                                    { label: "Quản trị viên", value: "admin" }
                                ]}
                                error={errors.accessLevel}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="notes">Ghi chú thêm</Label>
                            <textarea
                                id="notes"
                                name="notes"
                                className="flex min-h-24 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Thêm các ghi chú khác nếu cần thiết..."
                                value={formData.notes || ""}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
