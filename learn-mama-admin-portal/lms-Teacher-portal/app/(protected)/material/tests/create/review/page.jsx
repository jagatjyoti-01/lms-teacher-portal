"use client";

import { useState } from "react";
import { 
  CheckCircle, 
  Edit, 
  Clock, 
  FileText, 
  Eye, 
  Download,
  Share2,
  Lock,
  Globe,
  Users,
  Calendar,
  BarChart,
  Shield,
  ChevronLeft,
  AlertCircle,
  BookOpen,
  Hash,
  Layers,
  Timer
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReviewPage() {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);

  // Dummy data (later backend se ayega)
  const testData = {
    department: "Engineering",
    subject: "Physics",
    totalQuestions: 50,
    duration: "90 minutes",
    mode: "Manual Entry",
    status: "Draft",
    testTitle: "JEE Advanced Physics Mock Test - Series 1",
    difficulty: "Medium",
    passingScore: 60,
    maxAttempts: 3,
    availability: "Public",
    scheduleDate: "15 Dec 2024, 10:00 AM",
    totalMarks: 200,
    negativeMarking: "0.25 per wrong answer",
    sections: [
      { name: "Mechanics", questions: 20, marks: 80 },
      { name: "Thermodynamics", questions: 15, marks: 60 },
      { name: "Optics & Waves", questions: 15, marks: 60 }
    ]
  };

  const handlePublish = () => {
    setIsPublishing(true);
    // Simulate API call
    setTimeout(() => {
      setIsPublishing(false);
      setIsPublished(true);
    }, 1500);
  };

  const handleSaveDraft = () => {
    // Save draft logic
    console.log("Saving as draft...");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50/30 p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <a href="/material/tests" className="hover:text-blue-600 transition-colors">
              Tests
            </a>
            <ChevronLeft size={14} className="rotate-180" />
            <a href="/material/tests/create" className="hover:text-blue-600 transition-colors">
              Create Test
            </a>
            <ChevronLeft size={14} className="rotate-180" />
            <span className="font-medium text-blue-600">Review & Publish</span>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Review & Publish Test
              </h1>
              <p className="text-gray-600 mt-2">
                Final step: Review all details before making the test live
              </p>
            </div>
            <button 
              onClick={() => window.history.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>

        {/* Step Indicator (Unchanged as requested) */}
        <div className="flex items-center gap-4 mb-10">
          <Step label="Basic Info" done />
          <Divider />
          <Step label="Questions" done />
          <Divider />
          <Step label="Review" active />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Test Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Test Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-linear-to-r from-blue-600 to-blue-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      {testData.testTitle}
                    </h2>
                    <p className="text-blue-100 text-sm mt-1">
                      Complete test overview and configuration
                    </p>
                  </div>
                  <div className="px-3 py-1 bg-white/20 rounded-full">
                    <span className="text-sm text-white font-medium">
                      {testData.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-6">
                {/* Basic Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InfoBox 
                    icon={Layers}
                    label="Department"
                    value={testData.department}
                    color="blue"
                  />
                  <InfoBox 
                    icon={BookOpen}
                    label="Subject"
                    value={testData.subject}
                    color="green"
                  />
                  <InfoBox 
                    icon={Hash}
                    label="Total Questions"
                    value={testData.totalQuestions}
                    valueSuffix=" questions"
                    color="purple"
                  />
                  <InfoBox 
                    icon={Timer}
                    label="Duration"
                    value={testData.duration}
                    color="orange"
                  />
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Test Settings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoBox 
                      icon={BarChart}
                      label="Difficulty Level"
                      value={testData.difficulty}
                      color="yellow"
                    />
                    <InfoBox 
                      icon={Shield}
                      label="Passing Score"
                      value={testData.passingScore}
                      valueSuffix="%"
                      color="red"
                    />
                    <InfoBox 
                      icon={Users}
                      label="Max Attempts"
                      value={testData.maxAttempts}
                      color="indigo"
                    />
                    <InfoBox 
                      icon={Globe}
                      label="Availability"
                      value={testData.availability}
                      color="teal"
                    />
                  </div>
                </div>

                {/* Sections Breakdown */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Sections Breakdown
                  </h3>
                  <div className="space-y-3">
                    {testData.sections.map((section, index) => (
                      <motion.div
                        key={section.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {index + 1}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{section.name}</h4>
                            <p className="text-sm text-gray-500">
                              {section.questions} questions • {section.marks} marks
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {Math.round((section.questions / testData.totalQuestions) * 100)}%
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="text-amber-600 mt-0.5" size={18} />
                      <div>
                        <h4 className="font-medium text-amber-900">Negative Marking</h4>
                        <p className="text-sm text-amber-700 mt-1">
                          {testData.negativeMarking}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-start gap-3">
                      <Calendar className="text-blue-600 mt-0.5" size={18} />
                      <div>
                        <h4 className="font-medium text-blue-900">Scheduled Date</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          {testData.scheduleDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Edit Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Need to make changes?
              </h3>
              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-4 py-3 border-2 border-gray-300 
                           rounded-xl text-gray-700 font-medium hover:bg-gray-50 
                           hover:border-gray-400 transition-all duration-200"
                >
                  <Edit size={16} />
                  Edit Basic Information
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-4 py-3 border-2 border-gray-300 
                           rounded-xl text-gray-700 font-medium hover:bg-gray-50 
                           hover:border-gray-400 transition-all duration-200"
                >
                  <Edit size={16} />
                  Edit Questions
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-4 py-3 border-2 border-gray-300 
                           rounded-xl text-gray-700 font-medium hover:bg-gray-50 
                           hover:border-gray-400 transition-all duration-200"
                >
                  <Eye size={16} />
                  Preview Test
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Actions & Status */}
          <div className="space-y-6">
            {/* Publish Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6"
            >
              <AnimatePresence mode="wait">
                {isPublished ? (
                  <motion.div
                    key="published"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="text-green-600" size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Test Published Successfully!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Your test is now live and available for students.
                    </p>
                    <div className="space-y-3">
                      <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                        View Test Dashboard
                      </button>
                      <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                        Share Test Link
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="publish"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">
                      Publish Test
                    </h3>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700">Test Status</span>
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                          {testData.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="text-gray-700">Visibility</span>
                        <span className="flex items-center gap-2 text-sm">
                          <Globe size={14} />
                          {testData.availability}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handlePublish}
                        disabled={isPublishing}
                        className="w-full py-3 bg-linear-to-r from-green-600 to-emerald-600 
                                 text-white rounded-xl font-medium flex items-center justify-center gap-2
                                 hover:from-green-700 hover:to-emerald-700 transition-all duration-200
                                 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                      >
                        {isPublishing ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Publishing...
                          </>
                        ) : (
                          <>
                            <CheckCircle size={18} />
                            Publish Test
                          </>
                        )}
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSaveDraft}
                        className="w-full py-3 border-2 border-gray-300 text-gray-700 
                                 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200"
                      >
                        Save as Draft
                      </motion.button>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <div className="flex items-start gap-3">
                        <Lock size={16} className="text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-medium text-blue-900">Security Note</h4>
                          <p className="text-xs text-blue-700 mt-1">
                            Once published, basic test details cannot be changed. Questions can still be edited.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                  <span className="text-gray-700 group-hover:text-gray-900">Download Test PDF</span>
                  <Download size={16} className="text-gray-400 group-hover:text-gray-600" />
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                  <span className="text-gray-700 group-hover:text-gray-900">Share with Students</span>
                  <Share2 size={16} className="text-gray-400 group-hover:text-gray-600" />
                </button>
                <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                  <span className="text-gray-700 group-hover:text-gray-900">View Analytics</span>
                  <BarChart size={16} className="text-gray-400 group-hover:text-gray-600" />
                </button>
              </div>
            </motion.div>

            {/* Status Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Test Status
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge icon={FileText} text={testData.mode} />
                <Badge icon={Clock} text={testData.duration} />
                <Badge 
                  icon={CheckCircle} 
                  text={testData.status} 
                  color="bg-yellow-100 text-yellow-700"
                />
                <Badge 
                  icon={Users} 
                  text={`${testData.maxAttempts} attempts`} 
                  color="bg-indigo-100 text-indigo-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Components (Unchanged Step Indicator) ---------- */

function Step({ label, active, done }) {
  return (
    <div
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        active
          ? "bg-blue-600 text-white"
          : done
          ? "bg-green-500 text-white"
          : "bg-gray-200 text-gray-600"
      }`}
    >
      {label}
    </div>
  );
}

function Divider() {
  return <div className="flex-1 h-px bg-gray-300" />;
}

/* ---------- New Enhanced Components ---------- */

function InfoBox({ icon: Icon, label, value, valueSuffix = "", color = "blue" }) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    yellow: "bg-yellow-100 text-yellow-600",
    red: "bg-red-100 text-red-600",
    indigo: "bg-indigo-100 text-indigo-600",
    teal: "bg-teal-100 text-teal-600"
  };

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="p-4 border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon size={18} />
        </div>
        <span className="text-sm text-gray-500">{label}</span>
      </div>
      <p className="text-lg font-semibold text-gray-900">
        {value}
        {valueSuffix && <span className="text-sm font-normal text-gray-600 ml-1">{valueSuffix}</span>}
      </p>
    </motion.div>
  );
}

function Badge({ icon: Icon, text, color = "bg-blue-100 text-blue-700" }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${color}`}
    >
      <Icon size={14} />
      {text}
    </div>
  );
}