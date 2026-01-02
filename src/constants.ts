
import { Course, Testimonial } from './types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Modern React & TypeScript Masterclass',
    description: 'Master the latest React features with TypeScript from scratch to advanced.',
    longDescription: 'This comprehensive course covers everything you need to know about building robust, scalable web applications using React and TypeScript. From basics like components and hooks to advanced patterns, performance optimization, and testing.',
    instructor: 'Alex Rivers',
    price: 89.99,
    rating: 4.8,
    students: 12450,
    thumbnail: 'https://picsum.photos/seed/react/800/450',
    category: 'Development',
    level: 'Intermediate'
  },
  {
    id: '2',
    title: 'UI/UX Design Essentials',
    description: 'Learn Figma, user research, and prototyping to build beautiful user interfaces.',
    longDescription: 'Dive deep into the world of design. We start with the core principles of UI/UX, then move into hands-on projects using Figma. You will learn how to conduct user research, create wireframes, and build interactive prototypes.',
    instructor: 'Sarah Jenkins',
    price: 74.99,
    rating: 4.9,
    students: 8300,
    thumbnail: 'https://picsum.photos/seed/uiux/800/450',
    category: 'Design',
    level: 'Beginner'
  },
  {
    id: '3',
    title: 'Advanced Data Science with Python',
    description: 'Analyze large datasets and build machine learning models using Python.',
    longDescription: 'Go beyond the basics of Python for data analysis. This course covers advanced libraries like Pandas, NumPy, Scikit-Learn, and TensorFlow to prepare you for real-world data science roles.',
    instructor: 'Dr. Michael Chen',
    price: 129.99,
    rating: 4.7,
    students: 5600,
    thumbnail: 'https://picsum.photos/seed/datascience/800/450',
    category: 'Data Science',
    level: 'Advanced'
  },
  {
    id: '4',
    title: 'Digital Marketing Strategy 2024',
    description: 'Comprehensive guide to SEO, SEM, and social media marketing in the modern era.',
    longDescription: 'Stay ahead of the curve with our updated digital marketing course. Learn the latest strategies for SEO, content marketing, and paid advertising on platforms like Meta, Google, and TikTok.',
    instructor: 'Emma Thompson',
    price: 49.99,
    rating: 4.6,
    students: 15000,
    thumbnail: 'https://picsum.photos/seed/marketing/800/450',
    category: 'Marketing',
    level: 'Beginner'
  },
  {
    id: '5',
    title: 'Full Stack Next.js & Node.js',
    description: 'Build and deploy a full-scale e-commerce application using Next.js 14.',
    longDescription: 'Learn to build server-side rendered applications, implement authentication, handle payments with Stripe, and manage databases with PostgreSQL and Prisma.',
    instructor: 'David Miller',
    price: 99.99,
    rating: 4.9,
    students: 2100,
    thumbnail: 'https://picsum.photos/seed/fullstack/800/450',
    category: 'Development',
    level: 'Advanced'
  },
  {
    id: '6',
    title: 'Photography Masterclass',
    description: 'Learn composition, lighting, and post-processing like a professional.',
    longDescription: 'Whether you use a DSLR or a smartphone, this course will teach you how to see light and capture stunning images. Includes a complete section on Adobe Lightroom.',
    instructor: 'Lucas Brown',
    price: 39.99,
    rating: 4.8,
    students: 4500,
    thumbnail: 'https://picsum.photos/seed/photography/800/450',
    category: 'Creative',
    level: 'Beginner'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Jessica Wong',
    role: 'Frontend Developer',
    content: 'The React course completely changed my career path. The instructors are top-notch and the community is so supportive.',
    avatar: 'https://i.pravatar.cc/150?u=jessica'
  },
  {
    id: 't2',
    name: 'Robert Davis',
    role: 'Product Designer',
    content: 'Finally a design course that focuses on real-world application rather than just theory. Best investment I made this year.',
    avatar: 'https://i.pravatar.cc/150?u=robert'
  },
  {
    id: 't3',
    name: 'Emily Carter',
    role: 'Data Analyst',
    content: 'Clear, concise, and thorough. The Python data science track is excellent for anyone looking to enter the field.',
    avatar: 'https://i.pravatar.cc/150?u=emily'
  }
];
