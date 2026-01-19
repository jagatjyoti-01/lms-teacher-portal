"use client";

import { useState } from "react";
import { 
  Upload, 
  Edit3, 
  FileText, 
  Plus, 
  Trash2, 
  CheckCircle,
  Download,
  FileSpreadsheet,
  FileType,
  FileCode,
  ChevronLeft,
  Image as ImageIcon,
  Hash,
  Clock,
  Eye,
  Copy,
  X,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function QuestionsPage() {
  const [mode, setMode] = useState(null);
  const [questions, setQuestions] = useState([
    { id: 1, text: "What is the formula for Newton's Second Law of Motion?", options: ["F=ma", "E=mc²", "P=mv", "V=IR"], correct: 0, marks: 2, difficulty: "Medium" },
    { id: 2, text: "Which law states that every action has an equal and opposite reaction?", options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"], correct: 2, marks: 1, difficulty: "Easy" }
  ]);
  const [currentQuestion, setCurrentQuestion] = useState({
    text: "",
    options: ["", "", "", ""],
    correct: null,
    marks: 1,
    difficulty: "Medium"
  });
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleAddQuestion = () => {
    if (!currentQuestion.text.trim()) {
      alert("Please enter question text");
      return;
    }
    
    const newQuestion = {
      id: questions.length + 1,
      ...currentQuestion,
      options: [...currentQuestion.options]
    };
    
    setQuestions([...questions, newQuestion]);
    setCurrentQuestion({
      text: "",
      options: ["", "", "", ""],
      correct: null,
      marks: 1,
      difficulty: "Medium"
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentQuestion.options];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB",
        type: file.type
      });
    }
  };

  const handleRemoveQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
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
            <span className="font-medium text-blue-600">Add Questions</span>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Add Questions
              </h1>
              <p className="text-gray-600 mt-2">
                Step 2: Choose your preferred method to add questions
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
          <Step label="Questions" active />
          <Divider />
          <Step label="Review" />
        </div>

        <AnimatePresence mode="wait">
          {/* Mode Selection */}
          {!mode && (
            <motion.div
              key="mode-select"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  How would you like to add questions?
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Choose between bulk upload or manual entry based on your preference
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ModeCard
                  icon={Upload}
                  title="Upload Question File"
                  description="Upload Excel, CSV, or Docs files containing questions and answers"
                  features={[
                    "Supports .xlsx, .csv, .docx formats",
                    "Bulk upload hundreds of questions",
                    "Auto-detect question types",
                    "Template download available"
                  ]}
                  color="from-blue-500 to-blue-600"
                  onClick={() => setMode("upload")}
                />

                <ModeCard
                  icon={Edit3}
                  title="Manual Question Entry"
                  description="Create questions individually with full control over formatting"
                  features={[
                    "Rich text editor support",
                    "Add images to questions",
                    "Custom scoring per question",
                    "Instant preview"
                  ]}
                  color="from-green-500 to-emerald-600"
                  onClick={() => setMode("manual")}
                />
              </div>

              {/* Template Download */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 ">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileSpreadsheet className="text-blue-600" size={20} />
                    </div>
                    <div >
                      <h3 className="font-semibold text-gray-800 ">Need a template?</h3>
                      <p className="text-sm text-gray-600 hidden md:inline">
                        Download our Excel template to prepare questions in bulk
                      </p>
                    </div>
                  </div>
                  <button className="flex items-center md:gap-2 md:px-4 md:py-2.5 gap-0.5 px-2 py-1 bg-[#00778B] text-white rounded-xl hover:bg-[#00778B] transition-colors">
                    <Download size={16} />
                    Download Template
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* UPLOAD MODE */}
          {mode === "upload" && (
            <motion.div
              key="upload-mode"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Upload Questions
                  </h2>
                  <p className="text-gray-600">
                    Upload your prepared question file in supported formats
                  </p>
                </div>
                <button
                  onClick={() => setMode(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Upload Area */}
                <motion.div 
                  className="lg:col-span-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="p-6">
                      <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors bg-linear-to-br from-gray-50 to-white">
                        <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                          <Upload className="text-blue-600" size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          Drag & drop your file here
                        </h3>
                        <p className="text-gray-600 mb-4">
                          or click to browse files
                        </p>
                        
                        <label className="inline-block cursor-pointer">
                          <input
                            type="file"
                            accept=".xlsx,.csv,.docx,.txt"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <span className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                            Choose File
                          </span>
                        </label>
                        
                        <p className="text-xs text-gray-400 mt-4">
                          Maximum file size: 10MB
                        </p>
                      </div>

                      {uploadedFile && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="text-green-600" size={20} />
                              <div>
                                <h4 className="font-medium text-green-900">
                                  {uploadedFile.name}
                                </h4>
                                <p className="text-sm text-green-700">
                                  {uploadedFile.size} • Ready to process
                                </p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setUploadedFile(null)}
                              className="p-1 hover:bg-green-100 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Format Info */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      Supported Formats
                    </h3>
                    <div className="space-y-3">
                      <FormatInfo icon={FileSpreadsheet} format="Excel (.xlsx)" />
                      <FormatInfo icon={FileType} format="CSV (.csv)" />
                      <FormatInfo icon={FileCode} format="Text (.txt)" />
                      <FormatInfo icon={FileText} format="Word (.docx)" />
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      Tips for Upload
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={14} className="text-green-500 mt-0.5" />
                        <span>Use our template for best results</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={14} className="text-green-500 mt-0.5" />
                        <span>Include question text and options in separate columns</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={14} className="text-green-500 mt-0.5" />
                        <span>Mark correct answer with * or in separate column</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              </div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow border border-gray-200 p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button
                    onClick={() => setMode(null)}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    Back to Selection
                  </button>
                  <div className="flex items-center gap-3">
                    <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all">
                      Preview Questions
                    </button>
                    <a href="/material/tests/create/review">
                      <button 
                        disabled={!uploadedFile}
                        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                         Continue
                      </button>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* MANUAL MODE */}
          {mode === "manual" && (
            <motion.div
              key="manual-mode"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Manual Question Builder
                  </h2>
                  <p className="text-gray-600">
                    Create questions individually with full customization options
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {questions.length} Questions Added
                  </span>
                  <button
                    onClick={() => setMode(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Question Editor */}
                <motion.div 
                  className="lg:col-span-2 space-y-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {/* Question Card */}
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-linear-to-r from-blue-600 to-blue-700 p-6">
                      <h3 className="text-lg font-semibold text-white">
                        Create New Question
                      </h3>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      {/* Question Text */}
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Question Text
                        </label>
                        <textarea
                          value={currentQuestion.text}
                          onChange={(e) => setCurrentQuestion({...currentQuestion, text: e.target.value})}
                          placeholder="Enter your question here... You can use rich text formatting."
                          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 h-32 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
                        />
                      </div>

                      {/* Options */}
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Options (Select the correct answer)
                        </label>
                        {currentQuestion.options.map((option, index) => (
                          <motion.div 
                            key={index}
                            whileHover={{ x: 2 }}
                            className="flex items-center gap-3"
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="radio"
                                name="correct"
                                checked={currentQuestion.correct === index}
                                onChange={() => setCurrentQuestion({...currentQuestion, correct: index})}
                                className="w-4 h-4 text-blue-600"
                              />
                              <span className="font-medium text-gray-700 w-6">
                                {String.fromCharCode(65 + index)}.
                              </span>
                            </div>
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => handleOptionChange(index, e.target.value)}
                              placeholder={`Option ${String.fromCharCode(65 + index)}`}
                              className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                            />
                          </motion.div>
                        ))}
                      </div>

                      {/* Settings */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Marks
                          </label>
                          <input
                            type="number"
                            value={currentQuestion.marks}
                            onChange={(e) => setCurrentQuestion({...currentQuestion, marks: parseInt(e.target.value) || 1})}
                            min="1"
                            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Difficulty
                          </label>
                          <select
                            value={currentQuestion.difficulty}
                            onChange={(e) => setCurrentQuestion({...currentQuestion, difficulty: e.target.value})}
                            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          >
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                          </select>
                        </div>
                      </div>

                      {/* Add Question Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAddQuestion}
                        className="w-full py-3.5 bg-linear-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:from-green-700 hover:to-emerald-700 transition-all"
                      >
                        <Plus size={18} />
                        Add This Question
                      </motion.button>
                    </div>
                  </div>

                  {/* Added Questions */}
                  {questions.length > 0 && (
                    <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Added Questions ({questions.length})
                      </h3>
                      <div className="space-y-3">
                        {questions.map((q, index) => (
                          <motion.div
                            key={q.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-4 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                                    Q{index + 1}
                                  </span>
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    q.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                    q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                  }`}>
                                    {q.difficulty}
                                  </span>
                                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                    {q.marks} marks
                                  </span>
                                </div>
                                <p className="text-gray-800 mb-2">{q.text}</p>
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                  {q.options.map((opt, i) => (
                                    <div key={i} className={`p-2 rounded ${i === q.correct ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-700'}`}>
                                      <span className="font-medium">{String.fromCharCode(65 + i)}.</span> {opt}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <button
                                onClick={() => handleRemoveQuestion(q.id)}
                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Sidebar */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-2">
                      <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left">
                        <ImageIcon size={18} className="text-gray-500" />
                        <span className="text-gray-700">Add Image to Question</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left">
                        <Copy size={18} className="text-gray-500" />
                        <span className="text-gray-700">Duplicate Last Question</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left">
                        <Eye size={18} className="text-gray-500" />
                        <span className="text-gray-700">Preview Question</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      Test Summary
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Questions</span>
                        <span className="font-medium">{questions.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Marks</span>
                        <span className="font-medium">{questions.reduce((sum, q) => sum + q.marks, 0)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Average Difficulty</span>
                        <span className="font-medium">Medium</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow border border-gray-200 p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button
                    onClick={() => setMode(null)}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    Back to Selection
                  </button>
                  <div className="flex items-center gap-3">
                    <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all">
                      Save as Draft
                    </button>
                    <a href="/material/tests/create/review">
                      <button 
                        disabled={questions.length === 0}
                        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue to Review ({questions.length})
                      </button>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ---------- Components ---------- */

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

function ModeCard({ icon: Icon, title, description, features, color, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="cursor-pointer bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className={`h-2 bg-linear-to-r ${color}`} />
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-3 rounded-xl bg-linear-to-r ${color}`}>
            <Icon className="text-white" size={24} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600 mb-6">{description}</p>
        
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function FormatInfo({ icon: Icon, format }) {
  return (
    <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
      <div className="p-2 bg-gray-100 rounded-lg">
        <Icon size={18} className="text-gray-700" />
      </div>
      <span className="font-medium text-gray-800">{format}</span>
    </div>
  );
}