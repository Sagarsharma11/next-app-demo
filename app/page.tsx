"use client";
import { FieldConfig, FormField } from "@/components/FormField";
import { useState } from "react";

export default function Home() {
  const fieldConfigs: FieldConfig[] = [
    {
      name: "name",
      label: "Name",
      type: "text",
      required: true,
      minLength: 2,
      maxLength: 50,
      placeholder: "Enter your name",
    },
    {
      name: "age",
      label: "Age",
      type: "number",
      required: true,
      min: 1,
      max: 120,
      placeholder: "Enter your age",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "you@example.com",
    },
    {
      name: "phone",
      label: "Phone number",
      type: "tel",
      required: false,
      minLength: 10,
      maxLength: 10,
      placeholder: "+91 98765 43210",
    },
  ];

  const [values, setValues] = useState<Record<string, string>>({
    name: "",
    age: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {

    setSubmitted(false);
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const hanldeSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    fieldConfigs.forEach((field) => {
      const value = values[field.name].trim();

      if (field.required && !value) {
        newErrors[field.name] = `${field.label} is required.`;
        return;
      }

      if (field.minLength && value.length < field.minLength) {
        newErrors[field.name] =
          `${field.label} must be at least ${field.minLength} characters.`;
        return;
      }

      if (field.maxLength && value.length > field.maxLength) {
        newErrors[field.name] =
          `${field.label} must be at most ${field.maxLength} characters.`;
        return;
      }

      if (field.type === "number") {
        const numValue = Number(value);
        if (isNaN(numValue)) {
          newErrors[field.name] = `${field.label} must be a number.`;
          return;
        }
        if (field.min !== undefined && numValue < field.min) {
          newErrors[field.name] =
            `${field.label} must be at least ${field.min}.`;
          return;
        }
        if (field.max !== undefined && numValue > field.max) {
          newErrors[field.name] =
            `${field.label} must be at most ${field.max}.`;
          return;
        }
      }

      if (field.type === "email" && value) {
        const hasAt = value.includes("@");
        const parts = value.split("@");

        if (!hasAt || parts.length !== 2) {
          newErrors[field.name] =
            `${field.label} must be a valid email address.`;
          return;
        }

        const [local, domain] = parts;

        if (!local || !domain || !domain.includes(".")) {
          newErrors[field.name] =
            `${field.label} must be a valid email address.`;
          return;
        }
      }

      if (field.type === "tel" && value) {
        const isAllDigits = [...value].every(
          (char) => char >= "0" && char <= "9",
        );

        if (!isAllDigits || value.length !== 10) {
          newErrors[field.name] =
            `${field.label} must be a valid 10-digit phone number.`;
          return;
        }
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      alert("Form submitted successfully!");
    }
  };

  const clearFormData = () => {
    setValues({
      name: "",
      age: "",
      email: "",
      phone: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center  p-24">
      <div className="flex ">
        <div className="border p-5 rounded w-[30rem] flex flex-col gap-5">
          <form onSubmit={hanldeSubmit}>
            {fieldConfigs.map((config) => (
              <FormField
                key={config.name}
                config={config}
                value={values[config.name]}
                error={errors[config.name]}
                onChange={handleChange}
              />
            ))}
            <input
              className="btn border-t-cyan-600 bg-blue-400 text-white px-2 py-1 rounded"
              type="submit"
            />
          </form>
          <button
            onClick={clearFormData}
            className="btn border-t-gray-600 bg-gray-400 text-white px-2 py-1 rounded"
          >
            clear
          </button>
        </div>
        <div className="border p-5 rounded w-[30rem] flex flex-col gap-2 ml-10">
          {submitted &&
            Object.values(values).every((value) => value.trim() !== "") &&
            Object.values(errors).every((error) => error === "") && (
              <>
                <h2 className="text-lg font-medium mb-4">Form Values:</h2>

                {Object.entries(values).map(([key, value]) => (
                  <p key={key}>
                    <strong>{key}:</strong> {value}
                  </p>
                ))}
              </>
            )}
        </div>
      </div>
    </main>
  );
}
