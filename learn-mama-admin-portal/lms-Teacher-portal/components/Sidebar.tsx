"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Users,
  Settings,
  FileText,
  Video,
  Award,
  ClipboardList,
  UserCheck,
  Layers,
  Calendar,
  MessageCircle,
  BarChart2,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function Sidebar({ onNavigate }:{ onNavigate?: () => void }) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [studentsOpen, setStudentsOpen] = useState(false);
  const [teachersOpen, setTeachersOpen] = useState(false);
  const [examOpen, setExamOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [communicationOpen, setCommunicationOpen] = useState(false);
  const [TestSeriesOpen, setTestSeriesOpen] = useState(false)
  const [materialOpen, setMaterialOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);

  const pathname = usePathname();
  const isActive = (href: string) => pathname?.startsWith(href);
  const isParentActive = (prefix: string) => pathname?.startsWith(prefix);
  const navLink = (href: string, extra = "") =>
    `block w-full text-left ${extra} p-2 rounded-md transition ${isActive(href) ? "bg-[#00778B] text-white font-medium shadow-sm" : "hover:bg-[#00778B]/10 text-gray-800"}`;

  return (
    <div className="w-full md:w-72 md:h-screen text-gray-800 flex flex-col p-4 shadow-lg bg-white">

      {/* Logo */}
      <div className="flex items-center gap-3 p-2 mb-6">
        {/* Logo */}
        <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center shadow-md">
          <BookOpen size={20} className="text-white" />
        </div>

        {/* Name */}
        <div className="flex flex-col">
          <span className="text-xl font-bold text-primary">EdTech LMS</span>
          <span className="text-sm text-gray-700">Teacher Portal</span>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto">
        {/* Dashboard */}
        <Link href="/dashboard" className={navLink('/dashboard', 'flex items-center gap-3')} aria-current={isActive('/dashboard') ? 'page' : undefined} onClick={() => onNavigate?.()}>
          <Home size={20} /> Dashboard
        </Link>

        {/* Courses */}
        <div>
          <button
            onClick={() => setCoursesOpen(!coursesOpen)}
            aria-expanded={coursesOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/courses') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <BookOpen size={20} /> Courses
            </div>
            {coursesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {coursesOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <span className="font-semibold mt-2">Entrance Exams</span>
              <Link href="/courses/jee" className={navLink('/courses/jee')} aria-current={isActive('/courses/jee') ? 'page' : undefined} onClick={() => onNavigate?.()}>JEE</Link>
              <Link href="/courses/neet" className={navLink('/courses/neet')} aria-current={isActive('/courses/neet') ? 'page' : undefined} onClick={() => onNavigate?.()}>NEET</Link>
              <Link href="/courses/foundation" className={navLink('/courses/foundation')} aria-current={isActive('/courses/foundation') ? 'page' : undefined} onClick={() => onNavigate?.()}>Foundation</Link>

              <span className="font-semibold mt-2">College Courses</span>
              <Link href="/courses/engineering/ug" className={navLink('/courses/engineering/ug')}>Engineering UG</Link>
              <Link href="/courses/engineering/pg" className={navLink('/courses/engineering/pg')}>Engineering PG</Link>
              <Link href="/courses/mba" className={navLink('/courses/mba')}>MBA</Link>
              <Link href="/courses/mca" className={navLink('/courses/mca')}>MCA</Link>

              <span className="font-semibold mt-2">Professional & Certification</span>
              <Link href="/courses/skill" className={navLink('/courses/skill')}>Skill Development</Link>
              <Link href="/courses/certifications" className={navLink('/courses/certifications')}>Certifications</Link>
            </div>
          )}
        </div>

        {/* Students */}
        <div>
          <button
            onClick={() => setStudentsOpen(!studentsOpen)}
            aria-expanded={studentsOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/students') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <Users size={20} /> Students
            </div>
            {studentsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {studentsOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <Link href="/students" className={navLink('/students')} aria-current={isActive('/students') ? 'page' : undefined} onClick={() => onNavigate?.()}>All Students</Link>
              <Link href="/students/enrolled" className={navLink('/students/enrolled')} aria-current={isActive('/students/enrolled') ? 'page' : undefined} onClick={() => onNavigate?.()}>Enrolled</Link>
              <Link href="/students/completed" className={navLink('/students/completed')} aria-current={isActive('/students/completed') ? 'page' : undefined} onClick={() => onNavigate?.()}>Completed</Link>
              <Link href="/students/blocked" className={navLink('/students/blocked')} aria-current={isActive('/students/blocked') ? 'page' : undefined} onClick={() => onNavigate?.()}>Blocked</Link>
            </div>
          )}
        </div>

        {/* Teachers */}
        {/* <div>
          <button
            onClick={() => setTeachersOpen(!teachersOpen)}
            aria-expanded={teachersOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/teachers') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <UserCheck size={20} /> Teachers
            </div>
            {teachersOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {teachersOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <Link href="/teachers/all" className={navLink('/teachers/all')} aria-current={isActive('/teachers/all') ? 'page' : undefined} onClick={() => onNavigate?.()}>All Teachers</Link>
              <Link href="/teachers/active" className={navLink('/teachers/active')} aria-current={isActive('/teachers/active') ? 'page' : undefined} onClick={() => onNavigate?.()}>Active</Link>
              <Link href="/teachers/inactive" className={navLink('/teachers/inactive')} aria-current={isActive('/teachers/inactive') ? 'page' : undefined} onClick={() => onNavigate?.()}>Inactive</Link>
              <Link href="/teachers/assignments" className={navLink('/teachers/assignments')} aria-current={isActive('/teachers/assignments') ? 'page' : undefined} onClick={() => onNavigate?.()}>Assignments</Link>
            </div>
          )}
        </div> */}

        {/* Exams */}
        <div>
          {/* Test Series Menu */}
          <button
            onClick={() => setTestSeriesOpen(!TestSeriesOpen)}
            aria-expanded={TestSeriesOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/material/tests') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <ClipboardList size={20} /> Test Series
            </div>
            {TestSeriesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {TestSeriesOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <Link href="/material/tests" className={navLink('/material/tests')} aria-current={isActive('/material/tests') ? 'page' : undefined} onClick={() => onNavigate?.()}> All Tests</Link>
              <Link href="/material/tests/create" className={navLink('/material/tests/create')} aria-current={isActive('/material/tests/create') ? 'page' : undefined} onClick={() => onNavigate?.()}>Create Test</Link>
              <Link href="/material/tests/results" className={navLink('/material/tests/results')} aria-current={isActive('/material/tests/results') ? 'page' : undefined} onClick={() => onNavigate?.()}>Results</Link>
              <Link href="/teachers/assignments" className={navLink('/teachers/assignments')}>Question Bank</Link>
              <Link href="/teachers/assignments" className={navLink('/teachers/assignments')}>Scheduled</Link>
            </div>
          )}

         
        </div>


<div>
  {/* Study Material Menu */}
  <button
    onClick={() => setMaterialOpen(!materialOpen)}
    aria-expanded={materialOpen}
    className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/material/study-material') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
  >
    <div className="flex items-center gap-3">
      <BookOpen size={20} /> Study Material
    </div>
    {materialOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
  </button>

  {materialOpen && (
    <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
      <Link
        href="/material/study-material"
        className={navLink('/material/study-material')}
        aria-current={isActive('/material/study-material') ? 'page' : undefined}
        onClick={() => onNavigate?.()}
      >
        All Materials
      </Link>

      <Link
        href="/material/study-material/create"
        className={navLink('/material/study-material/create')}
        aria-current={isActive('/material/study-material/create') ? 'page' : undefined}
        onClick={() => onNavigate?.()}
      >
        Create Material
      </Link>

      <Link
        href="/material/study-material/categories"
        className={navLink('/material/study-material/categories')}
        aria-current={isActive('/material/study-material/categories') ? 'page' : undefined}
        onClick={() => onNavigate?.()}
      >
        Categories
      </Link>

      <Link
        href="/material/study-material/uploads"
        className={navLink('/material/study-material/uploads')}
        aria-current={isActive('/material/study-material/uploads') ? 'page' : undefined}
        onClick={() => onNavigate?.()}
      >
        Upload History
      </Link>
    </div>
  )}
</div>


        {/* Resources */}
        <div>
          <button
            onClick={() => setResourcesOpen(!resourcesOpen)}
            aria-expanded={resourcesOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/resources') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <FileText size={20} /> Resources
            </div>
            {resourcesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {resourcesOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <Link href="/resources/books" className={navLink('/resources/books')} aria-current={isActive('/resources/books') ? 'page' : undefined} onClick={() => onNavigate?.()}>Books</Link>
              <Link href="/resources/notes" className={navLink('/resources/notes')} aria-current={isActive('/resources/notes') ? 'page' : undefined} onClick={() => onNavigate?.()}>Notes</Link>
              <Link href="/resources/videos" className={navLink('/resources/videos')} aria-current={isActive('/resources/videos') ? 'page' : undefined} onClick={() => onNavigate?.()}>Videos</Link>
              <Link href="/resources/assignments" className={navLink('/resources/assignments')} aria-current={isActive('/resources/assignments') ? 'page' : undefined} onClick={() => onNavigate?.()}>Assignments</Link>
            </div>
          )}
        </div>

        {/* Analytics */}
     




        {/* Communication */}
        {/* <div>
          <button
            onClick={() => setCommunicationOpen(!communicationOpen)}
            aria-expanded={communicationOpen}
            className={`flex items-center justify-between w-full p-2 rounded mt-2 hover:bg-[#00778B]/10 transition ${isParentActive('/messages') ? 'bg-[#00778B] text-white ring-2 ring-offset-2 ring-[#00778B]/20 shadow-sm' : ''}`}
          >
            <div className="flex items-center gap-3">
              <MessageCircle size={20} /> Communication
            </div>
            {communicationOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {communicationOpen && (
            <div className="ml-4 mt-2 flex flex-col gap-1 text-primary">
              <Link href="/messages" className={navLink('/messages')} aria-current={isActive('/messages') ? 'page' : undefined} onClick={() => onNavigate?.()}>Messages</Link>
              <Link href="/notifications" className={navLink('/notifications')} aria-current={isActive('/notifications') ? 'page' : undefined} onClick={() => onNavigate?.()}>Notifications</Link>
              <Link href="/announcements" className={navLink('/announcements')} aria-current={isActive('/announcements') ? 'page' : undefined} onClick={() => onNavigate?.()}>Announcements</Link>
            </div>
          )}
        </div> */}

        {/* Calendar */}
        <Link href="/calendar" className={navLink('/calendar', 'flex items-center gap-3 mt-2')} aria-current={isActive('/calendar') ? 'page' : undefined} onClick={() => onNavigate?.()}>
          <Calendar size={20} /> Calendar
        </Link>

        {/* Certificates */}
        {/* <Link href="/certificates" className={navLink('/certificates', 'flex items-center gap-3 mt-2')} aria-current={isActive('/certificates') ? 'page' : undefined} onClick={() => onNavigate?.()}>
          <Award size={20} /> Certificates
        </Link> */}

        {/* Settings */}
        <Link href="/settings" className={navLink('/settings', 'flex items-center gap-3 mt-auto')} aria-current={isActive('/settings') ? 'page' : undefined} onClick={() => onNavigate?.()}>
          <Settings size={20} /> Settings
        </Link>
      </nav>

      {/* Footer */}
      <div className="text-primary text-sm mt-4 text-center font-semibold">
        EdTech LMS Admin <br /> &copy; 2025
      </div>
    </div>
  );
}