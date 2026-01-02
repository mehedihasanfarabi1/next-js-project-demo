"use client";

import Link from "next/link";
import { Star, Users, Clock, ArrowRight } from "lucide-react";

interface Course {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
  students: number;
  level: string;
  price: number;
}

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
      
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 dark:bg-gray-900/80 backdrop-blur-sm text-blue-600 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
            {course.category}
          </span>
        </div>
      </div>

      {/* Course Info */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating */}
        <div className="flex items-center space-x-2 mb-2 text-sm text-slate-500 dark:text-slate-300">
          <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
          <span className="font-semibold text-slate-900 dark:text-white">{course.rating}</span>
          <span>({course.students.toLocaleString()} students)</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-start space-x-4 mb-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>{course.level}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>24h content</span>
          </div>
        </div>

        {/* Price + Details */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-gray-700 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">${course.price}</span>
          <Link
            href={`/courses/${course.id}`}
            className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors"
          >
            Details
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
