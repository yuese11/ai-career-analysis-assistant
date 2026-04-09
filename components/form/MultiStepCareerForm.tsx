"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/form/FormField";
import { ProgressSteps } from "@/components/ui/ProgressSteps";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { INITIAL_FORM_DATA } from "@/lib/constants";
import { saveFormData } from "@/lib/storage";
import type { CareerFormData } from "@/types";

export function MultiStepCareerForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CareerFormData>(INITIAL_FORM_DATA);

  const isLastStep = step === 4;

  const currentStepFields = useMemo(() => {
    if (step === 1) {
      return [formData.education, formData.school, formData.major, formData.preferredCity];
    }

    if (step === 2) {
      return [formData.skills, formData.strengths, formData.weaknesses];
    }

    if (step === 3) {
      return [formData.currentApplications, formData.biggestConfusion, formData.biggestConcern];
    }

    return [formData.targetIndustryRole, formData.personalityStyle];
  }, [formData, step]);

  function updateField<Key extends keyof CareerFormData>(key: Key, value: CareerFormData[Key]) {
    setFormData((prev) => ({
      ...prev,
      [key]: value
    }));
  }

  function handleNext() {
    if (currentStepFields.some((value) => !String(value).trim())) {
      window.alert("请先填写当前步骤中的必填项。");
      return;
    }

    setStep((prev) => Math.min(prev + 1, 4));
  }

  function handlePrevious() {
    setStep((prev) => Math.max(prev - 1, 1));
  }

  function handleSubmit() {
    if ([formData.targetIndustryRole, formData.personalityStyle].some((value) => !value.trim())) {
      window.alert("请完成最后一步的必填内容。");
      return;
    }

    saveFormData(formData);
    router.push("/result");
  }

  return (
    <div className="rounded-[32px] border border-white/80 bg-white/80 p-6 shadow-card backdrop-blur sm:p-8">
      <ProgressSteps currentStep={step} />

      <div className="mt-8 grid gap-5">
        {step === 1 ? (
          <>
            <FormField label="学历" required inputProps={{ value: formData.education, onChange: (event) => updateField("education", event.target.value), placeholder: "例如：本科 / 硕士" }} />
            <FormField label="学校" required inputProps={{ value: formData.school, onChange: (event) => updateField("school", event.target.value), placeholder: "例如：XX 大学" }} />
            <FormField label="专业" required inputProps={{ value: formData.major, onChange: (event) => updateField("major", event.target.value), placeholder: "例如：计算机科学与技术" }} />
            <FormField label="城市偏好" required inputProps={{ value: formData.preferredCity, onChange: (event) => updateField("preferredCity", event.target.value), placeholder: "例如：上海 / 深圳 / 可接受异地" }} />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <FormField
              label="是否有实习经历"
              required
              as="select"
              selectProps={{
                value: formData.internshipExperience,
                onChange: (event) => updateField("internshipExperience", event.target.value as CareerFormData["internshipExperience"])
              }}
            >
              <option value="没有">没有</option>
              <option value="有">有</option>
            </FormField>
            <FormField
              label="实习内容"
              hint="没有实习也可以写校园项目、课程项目或留空"
              as="textarea"
              textareaProps={{
                value: formData.internshipContent,
                onChange: (event) => updateField("internshipContent", event.target.value),
                placeholder: "写你做过什么、负责什么、结果如何"
              }}
            />
            <FormField
              label="已掌握技能"
              required
              as="textarea"
              textareaProps={{
                value: formData.skills,
                onChange: (event) => updateField("skills", event.target.value),
                placeholder: "例如：Excel、SQL、Python、剪映、Figma、沟通协调"
              }}
            />
            <FormField
              label="最明显优势"
              required
              as="textarea"
              textareaProps={{
                value: formData.strengths,
                onChange: (event) => updateField("strengths", event.target.value),
                placeholder: "例如：执行力强、表达清晰、做事细致"
              }}
            />
            <FormField
              label="最大短板"
              required
              as="textarea"
              textareaProps={{
                value: formData.weaknesses,
                onChange: (event) => updateField("weaknesses", event.target.value),
                placeholder: "例如：缺实习、项目少、面试不稳定"
              }}
            />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <FormField
              label="当前投递方向"
              required
              as="textarea"
              textareaProps={{
                value: formData.currentApplications,
                onChange: (event) => updateField("currentApplications", event.target.value),
                placeholder: "例如：运营、产品助理、数据分析实习转正"
              }}
            />
            <FormField
              label="当前最大困惑"
              required
              as="textarea"
              textareaProps={{
                value: formData.biggestConfusion,
                onChange: (event) => updateField("biggestConfusion", event.target.value),
                placeholder: "例如：不知道该先投哪个方向"
              }}
            />
            <FormField
              label="当前最担心的问题"
              required
              as="textarea"
              textareaProps={{
                value: formData.biggestConcern,
                onChange: (event) => updateField("biggestConcern", event.target.value),
                placeholder: "例如：学历普通、没实习、怕找不到工作"
              }}
            />
          </>
        ) : null}

        {step === 4 ? (
          <>
            <FormField
              label="期望行业 / 岗位"
              required
              as="textarea"
              textareaProps={{
                value: formData.targetIndustryRole,
                onChange: (event) => updateField("targetIndustryRole", event.target.value),
                placeholder: "例如：互联网运营、新消费品牌、电商数据分析"
              }}
            />
            <FormField
              label="性格和做事风格"
              required
              as="textarea"
              textareaProps={{
                value: formData.personalityStyle,
                onChange: (event) => updateField("personalityStyle", event.target.value),
                placeholder: "例如：偏理性、执行快、适合有明确目标的工作"
              }}
            />
            <FormField
              label="是否接受更直接的建议"
              required
              as="select"
              selectProps={{
                value: formData.acceptDirectAdvice,
                onChange: (event) => updateField("acceptDirectAdvice", event.target.value as CareerFormData["acceptDirectAdvice"])
              }}
            >
              <option value="接受">接受</option>
              <option value="希望委婉一些">希望委婉一些</option>
            </FormField>
            <FormField
              label="是否需要 3 个月行动计划"
              required
              as="select"
              selectProps={{
                value: formData.needActionPlan,
                onChange: (event) => updateField("needActionPlan", event.target.value as CareerFormData["needActionPlan"])
              }}
            >
              <option value="需要">需要</option>
              <option value="暂时不需要">暂时不需要</option>
            </FormField>
          </>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <PrimaryButton type="button" variant="ghost" onClick={handlePrevious} disabled={step === 1}>
          上一步
        </PrimaryButton>

        {isLastStep ? (
          <PrimaryButton type="button" onClick={handleSubmit}>
            生成职业分析报告
          </PrimaryButton>
        ) : (
          <PrimaryButton type="button" onClick={handleNext}>
            下一步
          </PrimaryButton>
        )}
      </div>
    </div>
  );
}
