"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  BookOpen, 
  Clock, 
  FileText, 
  Hash, 
  Layers, 
  X,
  ChevronRight,
  CheckCircle
} from "lucide-react";

const departments = {
  Engineering: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  MBA: ["Quantitative Aptitude", "Verbal Ability", "Logical Reasoning"],
  UG: ["General Studies", "Aptitude"],
  PG: ["Advanced Mathematics", "Research Methods"],
};

const testTypes = [
  { id: "mock", label: "Mock Test", icon: "📊", description: "Simulate real exam conditions" },
  { id: "practice", label: "Practice Test", icon: "📝", description: "Focus on learning and improvement" },
  { id: "sectional", label: "Sectional Test", icon: "📑", description: "Test specific topics or sections" },
];

export default function CreateTestStepOne() {
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState("");
  const [testTitle, setTestTitle] = useState("");
  const [numQuestions, setNumQuestions] = useState("");
  const [duration, setDuration] = useState("");
  const [selectedType, setSelectedType] = useState("mock");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      window.location.href = "/material/tests/create/questions";
    }, 800);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50/30 p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header with breadcrumb */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <a href="/material/tests" className="hover:text-blue-600 transition-colors">
              Tests
            </a>
            <ChevronRight size={14} />
            <span className="font-medium text-blue-600">Create New Test</span>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Create New Test
              </h1>
              <p className="text-gray-600 mt-2">
                Step 1: Configure basic test parameters and settings
              </p>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            {/* Progress line */}
            <div className="absolute left-0 right-0 top-4 h-0.5 bg-gray-200 -z-10" />
            <div className="absolute left-0 top-4 h-0.5 bg-blue-600 -z-10 w-1/3" />
            
            {[
              { label: "Basic Info", status: "active" },
              { label: "Questions", status: "upcoming" },
              { label: "Review & Publish", status: "upcoming" },
            ].map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2
                  ${step.status === "active" 
                    ? "bg-blue-600 text-white border-4 border-blue-100" 
                    : "bg-white text-gray-500 border-2 border-gray-300"
                  } font-medium`}
                >
                  {step.status === "active" ? (
                    <FileText size={14} />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  step.status === "active" ? "text-blue-600" : "text-gray-500"
                }`}>
                  {step.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
        >
          {/* Card Header */}
          {/* <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <BookOpen className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Test Configuration
                </h2>
                <p className="text-blue-100 text-sm">
                  Fill in the details below to create your test
                </p>
              </div>
            </div>
          </div> */}

          {/* Form Content */}
          <div className="p-6 space-y-8">
            {/* Department & Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                whileFocus={{ scale: 1.01 }}
                className="space-y-2"
              >
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Layers size={16} />
                  Department
                </label>
                <div className="relative">
                  <select
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      setSubject("");
                    }}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                             transition-all duration-200 appearance-none bg-white
                             hover:border-gray-300 cursor-pointer"
                  >
                    <option value="">Select Department</option>
                    {Object.keys(departments).map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <ChevronRight className="text-gray-400 rotate-90" size={20} />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                whileFocus={{ scale: 1.01 }}
                className="space-y-2"
              >
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <BookOpen size={16} />
                  Subject
                </label>
                <div className="relative">
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full border-2 rounded-xl px-4 py-3.5 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                             transition-all duration-200 appearance-none
                             ${!department 
                               ? "bg-gray-50 border-gray-200 cursor-not-allowed" 
                               : "bg-white border-gray-200 hover:border-gray-300 cursor-pointer"
                             }`}
                    disabled={!department}
                  >
                    <option value="">Select Subject</option>
                    {department &&
                      departments[department as keyof typeof departments].map(
                        (sub) => <option key={sub}>{sub}</option>
                      )}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <ChevronRight className="text-gray-400 rotate-90" size={20} />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Test Title */}
            <motion.div 
              whileFocus={{ scale: 1.01 }}
              className="space-y-2"
            >
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <FileText size={16} />
                Test Title
              </label>
              <input
                type="text"
                value={testTitle}
                onChange={(e) => setTestTitle(e.target.value)}
                placeholder="e.g., JEE Main Full Test – 1"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 
                         focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                         transition-all duration-200 hover:border-gray-300
                         placeholder:text-gray-400"
              />
            </motion.div>

            {/* Questions & Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                whileFocus={{ scale: 1.01 }}
                className="space-y-2"
              >
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Hash size={16} />
                  Number of Questions
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(e.target.value)}
                    placeholder="e.g., 90"
                    min="1"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                             transition-all duration-200 hover:border-gray-300
                             appearance-none"
                  />
                </div>
              </motion.div>

              <motion.div 
                whileFocus={{ scale: 1.01 }}
                className="space-y-2"
              >
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Clock size={16} />
                  Duration (Minutes)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g., 180"
                    min="1"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3.5 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                             transition-all duration-200 hover:border-gray-300
                             appearance-none"
                  />
                </div>
              </motion.div>
            </div>

            {/* Test Type */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Test Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <AnimatePresence>
                  {testTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200
                               ${selectedType === type.id 
                                 ? "border-blue-500 bg-blue-50 shadow-md" 
                                 : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                               }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{type.icon}</span>
                        <div className="text-left">
                          <h3 className="font-medium text-gray-900">
                            {type.label}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            {type.description}
                          </p>
                        </div>
                        {selectedType === type.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto"
                          >
                            <CheckCircle className="text-blue-500" size={20} />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Actions Footer */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex justify-between items-center">
              <button 
                onClick={() => window.history.back()}
                className="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 
                         font-medium hover:bg-gray-100 transition-all duration-200
                         hover:border-gray-400 active:scale-95"
              >
                Cancel
              </button>
              
                <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleNext}
      disabled={isLoading}
      className="
        w-full md:w-auto
        px-6 md:px-8 py-3 rounded-xl
        bg-gradient-to-r from-blue-600 to-blue-700
        text-white font-medium flex items-center justify-center gap-2
        hover:from-blue-700 hover:to-blue-800 transition-all duration-200
        shadow-lg hover:shadow-xl
        disabled:opacity-50 disabled:cursor-not-allowed
      "
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full"
          />
          <span className="text-sm md:text-base">Processing...</span>
        </div>
      ) : (
        <>
          <span className="text-sm md:text-base">Continue </span> 
          <ArrowRight size={18} />
        </>
      )}
    </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Quick Tips */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-4 bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <CheckCircle className="text-blue-600" size={20} />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Pro Tip</h4>
              <p className="text-sm text-gray-600">
                Make sure to select the correct department and subject as these cannot be changed later. 
                You can always edit the questions in the next step.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}