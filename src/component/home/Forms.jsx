import React, { useState } from "react";
import ToothChart from "./ToothChart";

export default function Forms() {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    gender: "",
    doctorName: "",
    clinicName: "",
    phone: "",
    chiefComplaint: "",
    habits: {
      bruxism: false,
      tongueThrusting: false,
      thumbSucking: false,
    },
    periodontal: "good",
    treatmentPlan: {
      upperExtraction: false,
      upperNonExtraction: false,
      lowerExtraction: false,
      lowerNonExtraction: false,
    },
    notes: "",
  });

  const update = (path, value) => {
    setForm((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let cur = next;
      for (let i = 0; i < keys.length - 1; i++) {
        cur = cur[keys[i]];
      }
      cur[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting form", form);
    alert("Form submitted (check console).");
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Bala Dental Lab Work Authorization
          </h1>
          <p className="text-sm text-gray-600">Digital dental lab form</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">
            Order Date: {new Date().toLocaleDateString()}
          </div>
          <div className="mt-2 text-xs text-gray-400">Lab Use Only</div>
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        {/* --- PATIENT INFO --- */}
        <section className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Patient Name
            </label>
            <input
              value={form.patientName}
              onChange={(e) => update("patientName", e.target.value)}
              className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Age / Gender
            </label>
            <div className="flex gap-2 mt-1">
              <input
                value={form.age}
                onChange={(e) => update("age", e.target.value)}
                className="w-20 rounded border border-gray-300 px-3 py-2"
                placeholder="Age"
              />
              <select
                value={form.gender}
                onChange={(e) => update("gender", e.target.value)}
                className="rounded border border-gray-300 px-3 py-2"
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Doctor
            </label>
            <input
              value={form.doctorName}
              onChange={(e) => update("doctorName", e.target.value)}
              className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
              placeholder="Doctor's name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Clinic
            </label>
            <input
              value={form.clinicName}
              onChange={(e) => update("clinicName", e.target.value)}
              className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
              placeholder="Clinic name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone
            </label>
            <input
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
              placeholder="Contact number"
            />
          </div>
        </section>

        {/* --- CHIEF COMPLAINT + HABITS --- */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-2">
            Chief Complaint & Habits
          </h2>
          <textarea
            value={form.chiefComplaint}
            onChange={(e) => update("chiefComplaint", e.target.value)}
            className="w-full rounded border border-gray-300 p-2"
            rows={3}
            placeholder="Chief complaint / notes"
          />

          <div className="mt-4 grid grid-cols-3 gap-4">
            {["bruxism", "tongueThrusting", "thumbSucking"].map((habit) => (
              <label key={habit} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.habits[habit]}
                  onChange={(e) => update(`habits.${habit}`, e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm capitalize">{habit}</span>
              </label>
            ))}
          </div>
        </section>

        {/* --- TREATMENT PLAN --- */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Treatment Plan</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border rounded">
              <h3 className="font-medium">Upper</h3>
              <label className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  checked={form.treatmentPlan.upperExtraction}
                  onChange={(e) =>
                    update("treatmentPlan.upperExtraction", e.target.checked)
                  }
                  className="rounded border-gray-300"
                />
                <span>Extraction</span>
              </label>
              <label className="flex items-center gap-2 mt-1">
                <input
                  type="checkbox"
                  checked={form.treatmentPlan.upperNonExtraction}
                  onChange={(e) =>
                    update("treatmentPlan.upperNonExtraction", e.target.checked)
                  }
                  className="rounded border-gray-300"
                />
                <span>Non-Extraction</span>
              </label>
            </div>

            <div className="p-3 border rounded">
              <h3 className="font-medium">Lower</h3>
              <label className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  checked={form.treatmentPlan.lowerExtraction}
                  onChange={(e) =>
                    update("treatmentPlan.lowerExtraction", e.target.checked)
                  }
                  className="rounded border-gray-300"
                />
                <span>Extraction</span>
              </label>
              <label className="flex items-center gap-2 mt-1">
                <input
                  type="checkbox"
                  checked={form.treatmentPlan.lowerNonExtraction}
                  onChange={(e) =>
                    update("treatmentPlan.lowerNonExtraction", e.target.checked)
                  }
                  className="rounded border-gray-300"
                />
                <span>Non-Extraction</span>
              </label>
            </div>
          </div>
        </section>

        {/* --- TOOTH CHARTS --- */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Tooth Charts</h2>
          <div className="flex gap-6 items-center">
            <div className="flex flex-col items-center">
              <ToothChart upper />
              <div className="text-sm mt-2">Upper</div>
            </div>
            <div className="flex flex-col items-center">
              <ToothChart upper={false} />
              <div className="text-sm mt-2">Lower</div>
            </div>
          </div>
        </section>

        {/* --- NOTES --- */}
        <section className="mb-6">
          <label className="block text-sm font-medium text-gray-700">
            Notes / Special Instructions
          </label>
          <textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            className="w-full rounded border border-gray-300 p-2"
            rows={4}
            placeholder="Any special instructions for the lab"
          />
        </section>

        {/* --- FOOTER BUTTONS --- */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">Digital form</div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => console.log("Export feature")}
              className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-50"
            >
              Export
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
