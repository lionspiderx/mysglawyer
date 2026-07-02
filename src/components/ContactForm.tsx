"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/schema";

const practiceAreaOptions = [
  "Probate & Estate Administration",
  "Employment Law",
  "Civil & Commercial Litigation",
  "Family Law",
  "Criminal Defence",
  "Workplace Safety & Health",
  "Other",
];

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      practiceArea: "",
      message: "",
      preferredContact: "email",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Something went wrong");
      }

      setSubmitStatus("success");
      reset();
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    }
  };

  const inputClasses =
    "w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 transition-colors";
  const labelClasses = "block text-sm font-medium text-navy-700 mb-1.5";
  const errorClasses = "mt-1 text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClasses}>
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="Your full name"
          className={inputClasses}
          {...register("name")}
        />
        {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="your@email.com"
          className={inputClasses}
          {...register("email")}
        />
        {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="+65 XXXX XXXX"
          className={inputClasses}
          {...register("phone")}
        />
        {errors.phone && <p className={errorClasses}>{errors.phone.message}</p>}
      </div>

      {/* Practice Area */}
      <div>
        <label htmlFor="practiceArea" className={labelClasses}>
          Practice Area <span className="text-red-500">*</span>
        </label>
        <select
          id="practiceArea"
          className={inputClasses}
          {...register("practiceArea")}
        >
          <option value="">Select a practice area</option>
          {practiceAreaOptions.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
        {errors.practiceArea && (
          <p className={errorClasses}>{errors.practiceArea.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClasses}>
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="How can we help you?"
          className={inputClasses}
          {...register("message")}
        />
        {errors.message && (
          <p className={errorClasses}>{errors.message.message}</p>
        )}
      </div>

      {/* Preferred Contact Method */}
      <div>
        <span className={labelClasses}>
          Preferred Contact Method <span className="text-red-500">*</span>
        </span>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="email"
              className="w-4 h-4 text-gold-600 border-navy-300 focus:ring-gold-500"
              {...register("preferredContact")}
            />
            <span className="text-navy-700">Email</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="phone"
              className="w-4 h-4 text-gold-600 border-navy-300 focus:ring-gold-500"
              {...register("preferredContact")}
            />
            <span className="text-navy-700">Phone</span>
          </label>
        </div>
        {errors.preferredContact && (
          <p className={errorClasses}>{errors.preferredContact.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-gold-600 px-6 py-3.5 text-white font-semibold hover:bg-gold-700 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {/* Status Messages */}
      {submitStatus === "success" && (
        <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-green-800">
          <p className="font-medium">Message sent successfully!</p>
          <p className="text-sm mt-1">
            We will get back to you within 1-2 business days.
          </p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-800">
          <p className="font-medium">Failed to send message</p>
          <p className="text-sm mt-1">{errorMessage}</p>
        </div>
      )}
    </form>
  );
}
