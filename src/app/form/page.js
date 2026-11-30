
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  TrendingUp,
  Factory,
  Lightbulb,
  Target,
  ClipboardCheck,
  Settings,
  Users,
  Cpu,
  ShieldCheck,
  Package,
} from "lucide-react";

const steps = [
  "Business Details",
  "Operating Profile",
  "Key Challenges",
  "Reviews and Submit",
];

const challenges = [
  { label: "Productivity & Efficiency", icon: Settings },
  { label: "Cost Management", icon: TrendingUp },
  { label: "Quality Improvement", icon: ShieldCheck },
  { label: "Supply Chain & Logistics", icon: Package },
  { label: "Skilled Manpower & Training", icon: Users },
  { label: "Technology Adoption", icon: Cpu },
  { label: "Market Expansion (Export / Domestic)", icon: Target },
  { label: "Regulatory & Compliance", icon: ClipboardCheck },
];

const initialForm = {
  companyName: "",
  industry: "",
  companySize: "",
  location: "",
  primaryActivity: "",
  annualTurnover: "",
  employees: "",
  markets: ["Domestic"],
  productionModel: "In House Manufacturing",
  challenges: ["Productivity & Efficiency"],
  comments: "",
  confirmed: false,
};

export default function AssessmentPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleMarket = (market) => {
    setForm((prev) => ({
      ...prev,
      markets: prev.markets.includes(market)
        ? prev.markets.filter((item) => item !== market)
        : [...prev.markets, market],
    }));
  };

  const toggleChallenge = (challenge) => {
    setForm((prev) => ({
      ...prev,
      challenges: prev.challenges.includes(challenge)
        ? prev.challenges.filter((item) => item !== challenge)
        : [...prev.challenges, challenge],
    }));
  };

  const nextStep = () => {
    if (step === 1) {
      if (
        !form.companyName.trim() ||
        !form.industry ||
        !form.companySize ||
        !form.location.trim()
      ) {
        alert("Please complete all Business Details fields.");
        return;
      }
    }

    if (step === 2) {
      if (
        !form.primaryActivity ||
        !form.annualTurnover ||
        !form.employees ||
        form.markets.length === 0
      ) {
        alert("Please complete all Operating Profile fields.");
        return;
      }
    }

    if (step === 3 && form.challenges.length === 0) {
      alert("Please select at least one challenge.");
      return;
    }

    setStep((prev) => Math.min(prev + 1, 4));
  };

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.confirmed) {
      alert("Please confirm your information before submitting.");
      return;
    }

    // Connect your backend/API here.
    console.log("Assessment Submitted:", form);
    alert("Your business assessment has been submitted successfully!");
  };

  const sideContent = [
    {
      icon: '/analyticsIcon.png',
      title: "Every improvement starts with understanding.",
      description:
        "Share a few basic details about your business so we can provide relevant insights for your industry and scale.",
      image: "/analytics1.png",
    },
    {
      icon: '/analyticsIcon2.png',
      title: "A clearer picture. A stronger roadmap.",
      description:
        "Your operating profile helps us benchmark your performance and identify relevant opportunities.",
      image: "/analytics2.png",
    },
    {
      icon: '/analyticsIcon1.png',
      title: "Identifying today's challenges builds tomorrow's opportunities.",
      description:
        "Your inputs help us focus on the areas that matter most to your growth and competitiveness.",
      image: "/analytics3.png",
    },
    {
      icon: '/analyticsIcon4.png',
      title: "You're one step closer to measurable growth.",
      description:
        "Submit your details and get a personalized diagnostic report with insights and recommendations from our experts.",
      image: "/analytics4.png",
    },
  ];

  const currentSide = sideContent[step - 1];
  

  const inputClass =
    "mt-1.5 h-9 w-full rounded border border-black bg-white px-2.5 text-[16px] text-black outline-none transition focus:border-[#C9A45D] focus:ring-1 focus:ring-[#C9A45D]";

  const labelClass = "text-[16px] font-regular text-black";

  return (
    <main className="min-h-screen bg-white px-4  text-[#102B45] sm:px-8 pt-[150px]">

      <div className="mx-auto max-w-[1050px]">

        {/* PROGRESS STEPPER */}
        <div className="mb-7 flex items-center justify-between">
          {steps.map((item, index) => {
            const number = index + 1;
            const completed = step > number;
            const active = step === number;

            return (
              <div key={item} className="flex flex-1 items-center">
                <div className="flex shrink-0 items-center gap-1.5">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[16px] font-semibold ${
                      active || completed
                        ? "bg-[#CBA768] text-white"
                        : "bg-[#939393] text-white"
                    }`}
                  >
                    {completed ? <Check size={15} /> : number}
                  </div>

                  <span
                    className={`hidden text-[16px] sm:block ${
                      active || completed
                        ? "font-medium text-black"
                        : "text-black"
                    }`}
                  >
                    {item}
                  </span>
                </div>

                {index !== 3 && (
                  <div className="mx-2 h-px flex-1 bg-[#D9D9D9]" />
                )}
              </div>
            );
          })}
        </div>

        {/* STEP HEADING */}
        <div className="mb-6">
          <p className="mb-1 text-[16px] font-medium uppercase tracking-wide text-[#CBA768]">
            Step {step} of 4
          </p>

          <h1 className="font-medium text-[30px] text-[#00256E]">
            {steps[step - 1] === "Reviews and Submit"
              ? "Review & Submit"
              : steps[step - 1]}
          </h1>

          <p className="mt-1 text-[16px] text-[#808EAA] font-medium">
            {step === 1 && "Tell us about your organization to help us tailor the analysis."}
            {step === 2 && "Help us understand how your business currently operates."}
            {step === 3 && "Tell us about the key areas where you seek improvement."}
            {step === 4 && "Review your information before submitting the analysis."}
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-3 lg:grid-cols-[1fr_225px]">

          {/* FORM PANEL */}
          <div className="rounded-md border border-black bg-white p-4 sm:p-5">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <h2 className="mb-4 font-medium text-3xl text-black">
                  Business Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Company Name</label>
                    <input
                      className={inputClass}
                      placeholder="Enter your company name"
                      value={form.companyName}
                      onChange={(e) =>
                        updateField("companyName", e.target.value)
                      }
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Industry</label>
                      <select
                        className={inputClass}
                        value={form.industry}
                        onChange={(e) =>
                          updateField("industry", e.target.value)
                        }
                      >
                        <option value="">Select Industry</option>
                        <option>Manufacturing</option>
                        <option>Jewellery Manufacturing</option>
                        <option>Automotive</option>
                        <option>Textile</option>
                        <option>Food Processing</option>
                        <option>Engineering</option>
                        <option>Pharmaceuticals</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Company Size</label>
                      <select
                        className={inputClass}
                        value={form.companySize}
                        onChange={(e) =>
                          updateField("companySize", e.target.value)
                        }
                      >
                        <option value="">Select Company Size</option>
                        <option>Micro (1-10 Employees)</option>
                        <option>Small (11-50 Employees)</option>
                        <option>Medium (51-250 Employees)</option>
                        <option>Large (251+ Employees)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      placeholder="Select Location"
                      value={form.location}
                      onChange={(e) =>
                        updateField("location", e.target.value)
                      }
                    />
                  </div>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h2 className="mb-4 font-serif text-xl text-black">
                  Operations Overview
                </h2>

                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Primary Business Activity
                      </label>
                      <select
                        className={inputClass}
                        value={form.primaryActivity}
                        onChange={(e) =>
                          updateField("primaryActivity", e.target.value)
                        }
                      >
                        <option value="">Select Activity</option>
                        <option>Jewelry Manufacturing</option>
                        <option>Automotive Manufacturing</option>
                        <option>Textile Manufacturing</option>
                        <option>Food Processing</option>
                        <option>Engineering</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Annual Turnover (INR)
                      </label>
                      <select
                        className={inputClass}
                        value={form.annualTurnover}
                        onChange={(e) =>
                          updateField("annualTurnover", e.target.value)
                        }
                      >
                        <option value="">Select Range</option>
                        <option>Below ₹1 Crore</option>
                        <option>₹1 - 10 Crore</option>
                        <option>₹10 - 50 Crore</option>
                        <option>₹50 - 100 Crore</option>
                        <option>Above ₹100 Crore</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Number of Employees
                      </label>
                      <select
                        className={inputClass}
                        value={form.employees}
                        onChange={(e) =>
                          updateField("employees", e.target.value)
                        }
                      >
                        <option value="">Select Range</option>
                        <option>1-20</option>
                        <option>21-50</option>
                        <option>51-200</option>
                        <option>201-500</option>
                        <option>500+</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Markets</label>
                      <div className="mt-3 flex flex-wrap gap-3 text-[16px]">
                        {["Domestic", "Export"].map((market) => (
                          <label
                            key={market}
                            className="flex items-center gap-1.5"
                          >
                            <input
                              type="checkbox"
                              checked={form.markets.includes(market)}
                              onChange={() => toggleMarket(market)}
                              className="accent-[#123D70]"
                            />
                            {market}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Production Model</label>

                    <div className="mt-3 flex flex-wrap gap-4 text-[16px]">
                      {[
                        "In House Manufacturing",
                        "Outsourced",
                        "Mixed",
                      ].map((model) => (
                        <label
                          key={model}
                          className="flex items-center gap-1.5"
                        >
                          <input
                            type="radio"
                            name="productionModel"
                            checked={form.productionModel === model}
                            onChange={() =>
                              updateField("productionModel", model)
                            }
                            className="accent-[#C9A45D]"
                          />
                          {model}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <h2 className="font-medium text-2xl text-black">
                  Select Your Key Challenges
                </h2>

                <p className="mb-3 text-[16px] font-medium text-black">
                  You can select multiple options
                </p>

                <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
                  {challenges.map((item) => {
                    const Icon = item.icon;
                    const selected = form.challenges.includes(item.label);

                    return (
                      <button
                        type="button"
                        key={item.label}
                        onClick={() => toggleChallenge(item.label)}
                        className={`flex min-h-[85px] flex-col items-center justify-center gap-2 border p-2 text-center transition ${
                          selected
                            ? "border-[#C9A45D] bg-[#C9A45D]/10"
                            : "border-gray-400 hover:border-[#C9A45D]"
                        }`}
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.4}
                          className="text-gray-700"
                        />

                        <span className="text-[15px] font-semibold leading-6 text-black">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <label className={labelClass}>
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.comments}
                    onChange={(e) =>
                      updateField("comments", e.target.value)
                    }
                    placeholder="Share any specific challenges or goals ..."
                    className="mt-1.5 w-full resize-none rounded border border-gray-400 p-2.5 text-[16px] outline-none focus:border-[#C9A45D]"
                  />
                </div>
              </>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-medium text-xl text-black">
                    Summary
                  </h2>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[15px] text-black hover:cursor-pointer hover:underline"
                  >
                    Edit
                  </button>
                </div>

                <div className="space-y-4 text-[16px] font-medium">
                  <div className="grid grid-cols-[32%_1fr] gap-3 border-b border-gray-300 pb-3">
                    <p className="font-medium">Business Details</p>
                    <div className="space-y-1">
                      <p>Company Name: {form.companyName}</p>
                      <p>Industry: {form.industry}</p>
                      <p>Company Size: {form.companySize}</p>
                      <p>Location: {form.location}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-[32%_1fr] gap-3 border-b border-gray-300 pb-3">
                    <p className="font-medium">Operating Profile</p>
                    <div className="space-y-1">
                      <p>Primary Activity: {form.primaryActivity}</p>
                      <p>Annual Turnover: {form.annualTurnover}</p>
                      <p>Employees: {form.employees}</p>
                      <p>Markets: {form.markets.join(", ")}</p>
                      <p>Production Model: {form.productionModel}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-[32%_1fr] gap-3 border-b border-gray-300 pb-3">
                    <p className="font-medium">Key Challenges</p>
                    <p>{form.challenges.join(", ")}</p>
                  </div>

                  {form.comments && (
                    <div className="grid grid-cols-[32%_1fr] gap-3">
                      <p className="font-medium">Additional Comments</p>
                      <p>{form.comments}</p>
                    </div>
                  )}
                </div>

                <label className="mt-5 flex items-start gap-2 text-[16px] text-black">
                  <input
                    type="checkbox"
                    checked={form.confirmed}
                    onChange={(e) =>
                      updateField("confirmed", e.target.checked)
                    }
                    className="mt-0.5 accent-[#00256E] bg-[#00256E] w-8 h-4"
                  />
                  I confirm that the information provided is accurate to the
                  best of my knowledge.
                </label>
              </>
            )}

            {/* NAVIGATION BUTTONS */}
            <div className="mt-6 flex items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={previousStep}
                  className="inline-flex items-center gap-1 border border-[#CBA768] px-3 py-2 text-[18px] text-[#CBA768] hover:bg-[#C9A45D]/10"
                >
                  <ArrowLeft size={13} /> Back
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center border border-[#CBA768] gap-2 rounded-sm bg-[#CAA362] px-6 py-2 text-[18px] font-medium text-[#102B45] transition hover:bg-[#b9914f]"
                >
                  Next Step <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#CAA362] px-5 py-2 text-[18px] font-medium text-[#00256E] border border-[#00256E] transition hover:bg-[#b9914f]"
                >
                  Submit Analysis <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT INFORMATION CARD */}
          <aside className="overflow-hidden rounded-md border border-black bg-white p-2">
          <Image
  src={currentSide.icon}
  alt="Assessment step icon"
  width={30}
  height={30}
  className="mb-2 h-[30px] w-[30px] object-contain"
/>

            <h3 className=" text-[18px] font-semibold leading-[20px] text-black">
              {currentSide.title}
            </h3>

            <p className="mt-2 text-[15px] leading-[20px] text-black">
              {currentSide.description}
            </p>

            <div className="relative mt-2 h-[190px] w-full overflow-hidden rounded-sm">
              <Image
                src={currentSide.image}
                alt={currentSide.title}
                fill
                sizes="225px"
                className="object-cover"
              />
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
