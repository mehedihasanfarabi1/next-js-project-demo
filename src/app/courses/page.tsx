"use client";

import CourseCard from "@/components/CourseCard";

const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn React from scratch",
    thumbnail: "/b1.jpg",
    category: "Frontend",
    rating: 4.8,
    students: 1200,
    level: "Beginner",
    price: 49,
  },
  {
    id: 2,
    title: "Next.js 14",
    description: "Build production-ready apps",
    thumbnail: "/b3.jpg",
    category: "Frontend",
    rating: 4.9,
    students: 900,
    level: "Intermediate",
    price: 59,
  },
  {
    id: 3,
    title: "Django REST API",
    description: "Connect backend APIs",
    thumbnail: "/bg.jpeg",
    category: "Backend",
    rating: 4.7,
    students: 800,
    level: "Beginner",
    price: 39,
  },
];

export default function CoursesGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
