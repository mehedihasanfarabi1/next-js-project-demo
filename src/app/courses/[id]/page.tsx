"use client";

import React from "react";
import Link from "next/link";
import { PlayCircle, CheckCircle2, Star, Users, Clock, Languages, ChevronRight } from "lucide-react";
import { MOCK_COURSES } from "@/constants";
import { useParams } from "next/navigation";

const CourseDetail: React.FC = () => {
  const params = useParams();
  const courseId = params.id; // from URL /courses/[id]
  const course = MOCK_COURSES.find((c) => c.id === parseInt(courseId));

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-4">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link href="/courses" className="text-blue-600 font-bold hover:underline">
          Back to all courses
        </Link>
      </div>
    );
  }

  const curriculum = [
    { title: "Course Introduction", duration: "12:45", preview: true },
    { title: "Environment Setup", duration: "25:30", preview: true },
    { title: "Core Foundations", duration: "1:15:00", preview: false },
    { title: "Building Your First Project", duration: "2:45:00", preview: false },
    { title: "Advanced Patterns & Best Practices", duration: "1:30:00", preview: false },
    { title: "Final Deployment & Testing", duration: "45:00", preview: false },
  ];

  return (
    <div className="pb-24">
      {/* Course Header */}
      <section className="bg-slate-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm tracking-widest uppercase">
              <Link href="/courses" className="hover:text-blue-300">
                Courses
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span>{course.category}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {course.title}
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              {course.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm font-medium">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="h-5 w-5 fill-amber-400" />
                <span className="text-white font-bold">{course.rating}</span>
                <span className="text-slate-400">(4,200 ratings)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Users className="h-5 w-5 text-blue-500" />
                <span>{course.students.toLocaleString()} students enrolled</span>
              </div>
              <div className="text-slate-300">
                Created by{" "}
                <span className="text-blue-400 font-bold underline cursor-pointer">
                  {course.instructor}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6 pt-4 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Last updated 08/2024
              </div>
              <div className="flex items-center gap-1">
                <Languages className="h-4 w-4" />
                English, Spanish [Auto]
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200">
              <div className="relative group cursor-pointer aspect-video bg-slate-200">
                <img src={course.thumbnail} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="h-16 w-16 text-white" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white/50" />
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">${course.price}</span>
                  <span className="text-slate-400 line-through text-lg">$199.99</span>
                </div>
                <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
                  Buy This Course
                </button>
                <button className="w-full border-2 border-slate-200 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors">
                  Add to Wishlist
                </button>
                <div className="space-y-4 pt-4">
                  <h4 className="font-bold text-slate-900 text-sm">This course includes:</h4>
                  {[
                    "24 hours on-demand video",
                    "18 downloadable resources",
                    "Full lifetime access",
                    "Access on mobile and TV",
                    "Certificate of completion",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="max-w-7xl mx-auto px-4 mt-16 md:mt-24">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900">What you'll learn</h2>
              <div className="grid md:grid-cols-2 gap-4 bg-white p-8 rounded-2xl border border-slate-200">
                {[
                  "Comprehensive understanding of core concepts",
                  "Build real-world professional projects",
                  "Industry-standard best practices",
                  "Master advanced problem-solving techniques",
                  "Access to expert support community",
                  "Pre-built assets for your portfolio",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900">Course Curriculum</h2>
              <div className="space-y-4">
                {curriculum.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-5 bg-white border border-slate-200 rounded-xl hover:border-blue-600 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      {item.preview ? (
                        <PlayCircle className="h-5 w-5 text-blue-600" />
                      ) : (
                        <div className="h-5 w-5 border-2 border-slate-300 rounded-full" />
                      )}
                      <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      {item.preview && (
                        <span className="text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded text-[10px] uppercase">
                          Preview
                        </span>
                      )}
                      <span className="text-slate-500">{item.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900">Description</h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                <p>{course.longDescription}</p>
                <p>
                  Welcome to the most comprehensive {course.category} course on the platform. This course has been carefully
                  designed to take you from zero to expert, with practical hands-on exercises that will solidify your learning.
                </p>
                <p>
                  By the end of this course, you will have a deep understanding of {course.title} and a stunning portfolio of projects
                  to show to potential employers.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-200">
              <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">Your Instructor</h2>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center gap-8">
                <img
                  src={`https://i.pravatar.cc/150?u=${course.instructor}`}
                  alt={course.instructor}
                  className="w-32 h-32 rounded-3xl object-cover ring-4 ring-blue-50"
                />
                <div className="text-center md:text-left space-y-2">
                  <h3 className="text-2xl font-black text-slate-900">{course.instructor}</h3>
                  <p className="text-blue-600 font-bold">Expert {course.category} Professional</p>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                    Over 12 years of industry experience and a passion for teaching. {course.instructor} has taught over 100k students globally.
                  </p>
                  <div className="flex items-center justify-center md:justify-start gap-4 pt-4 text-xs font-bold text-slate-900 uppercase tracking-widest">
                    <div className="flex flex-col items-center md:items-start">
                      <span>4.9 Instructor Rating</span>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="flex flex-col items-center md:items-start">
                      <span>124,562 Students</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
