/**
 * Centralized Course Catalog for EduLearn
 * Ready to be replaced or hydrated by a backend GET /api/courses endpoint.
 */
window.EDULEARN_COURSES = {
  webdev: {
    id: 'webdev',
    title: 'Web Development',
    category: 'Web',
    level: 'Beginner',
    duration: '3h 20m',
    instructor: 'Tanishq Agrawal',
    summary: 'HTML, CSS, JavaScript, and real-world responsive projects.',
    image: 'https://jessup.edu/wp-content/uploads/2024/01/Is-Web-Development-Oversaturated.jpg',
    lessons: [
      { title: 'HTML5 Semantic Structure', video: 'https://www.youtube.com/embed/pQN-pnXPaVg', duration: '6:30' },
      { title: 'Modern CSS & Flexbox/Grid', video: 'https://www.youtube.com/embed/1Rs2ND1ryYc', duration: '7:40' },
      { title: 'JavaScript Fundamentals', video: 'https://www.youtube.com/embed/W6NZfCO5SIk', duration: '8:10' },
      { title: 'DOM Manipulation & Events', video: 'https://www.youtube.com/embed/0ik6X4DJKCc', duration: '9:00' }
    ]
  },
  python: {
    id: 'python',
    title: 'Python Programming',
    category: 'Programming',
    level: 'Beginner',
    duration: '4h 10m',
    instructor: 'Tanishq Agrawal',
    summary: 'Master Python from basics to automation and real projects.',
    image: 'https://pythonlife.in/images/pythonlogo.png',
    lessons: [
      { title: 'Introduction to Python', video: 'https://www.youtube.com/embed/kqtD5dpn9C8', duration: '5:20' },
      { title: 'Data Types & Variables', video: 'https://www.youtube.com/embed/_uQrJ0TkZlc', duration: '8:12' },
      { title: 'Loops and Functions', video: 'https://www.youtube.com/embed/apACNr7DC_s', duration: '7:30' },
      { title: 'Modules and Packages', video: 'https://www.youtube.com/embed/1Lfv5tUGsn8', duration: '6:15' },
      { title: 'Project: CLI Calculator', video: 'https://www.youtube.com/embed/3Kq1MIfTWCE', duration: '9:50' }
    ]
  },
  datasci: {
    id: 'datasci',
    title: 'Data Science',
    category: 'AI & Data',
    level: 'Intermediate',
    duration: '3h 45m',
    instructor: 'Tanishq Agrawal',
    summary: 'Analytics, data cleaning, Pandas, and ML visualization.',
    image: 'https://pg-p.ctme.caltech.edu/wp-content/uploads/sites/4/2024/09/Is-Data-Science-Hard.jpg',
    lessons: [
      { title: 'Intro to Data Science', video: 'https://www.youtube.com/embed/ua-CiDNNj30', duration: '5:45' },
      { title: 'Data Cleaning Essentials', video: 'https://www.youtube.com/embed/5jYcB2pZg_I', duration: '6:20' },
      { title: 'Pandas & DataFrames', video: 'https://www.youtube.com/embed/vmEHCJofslg', duration: '7:55' },
      { title: 'Machine Learning Intro', video: 'https://www.youtube.com/embed/GwIo3gDZCVQ', duration: '8:00' }
    ]
  },
  uiux: {
    id: 'uiux',
    title: 'UI/UX Design',
    category: 'Design',
    level: 'Beginner',
    duration: '2h 30m',
    instructor: 'Tanishq Agrawal',
    summary: 'Design systems, wireframing, and user-centered prototyping.',
    image: 'https://img.freepik.com/free-vector/gradient-ui-ux-elements-background_23-2149056159.jpg',
    lessons: [
      { title: 'Design Principles & Color', video: 'https://www.youtube.com/embed/DGIXT7ce3vQ', duration: '4:50' },
      { title: 'Wireframing Flows', video: 'https://www.youtube.com/embed/1p1VgGJxSXY', duration: '5:30' },
      { title: 'Interactive Prototyping', video: 'https://www.youtube.com/embed/QC6_QUN0-Yg', duration: '6:00' }
    ]
  },
  react: {
    id: 'react',
    title: 'React.js Development',
    category: 'Web',
    level: 'Intermediate',
    duration: '3h 15m',
    instructor: 'Tanishq Agrawal',
    summary: 'Build fast, component-driven modern web applications.',
    image: 'https://indiaappdeveloper.com/wp-content/uploads/2023/12/reactjs.png',
    lessons: [
      { title: 'React Components & JSX', video: 'https://www.youtube.com/embed/w7ejDZ8SWv8', duration: '5:10' },
      { title: 'State and Props', video: 'https://www.youtube.com/embed/35lXWvCuM8o', duration: '6:30' },
      { title: 'React Hooks Deep Dive', video: 'https://www.youtube.com/embed/f687hBjwFcM', duration: '7:15' }
    ]
  },
  ml: {
    id: 'ml',
    title: 'Machine Learning',
    category: 'AI & Data',
    level: 'Advanced',
    duration: '4h 00m',
    instructor: 'Tanishq Agrawal',
    summary: 'Understand supervised & unsupervised AI with hands-on models.',
    image: 'https://www.repsol.com/content/dam/repsol-corporate/es/energia-e-innovacion/robot-machine-learning.jpg.transform/rp-rendition-sm/image.jpg',
    lessons: [
      { title: 'ML Pipeline Overview', video: 'https://www.youtube.com/embed/GwIo3gDZCVQ', duration: '5:20' },
      { title: 'Regression Models', video: 'https://www.youtube.com/embed/kHwlB_j7Hkc', duration: '6:40' },
      { title: 'Classification Algorithms', video: 'https://www.youtube.com/embed/OGxgnH8y2NM', duration: '7:00' }
    ]
  },
  java: {
    id: 'java',
    title: 'Java Backend',
    category: 'Programming',
    level: 'Intermediate',
    duration: '3h 50m',
    instructor: 'Tanishq Agrawal',
    summary: 'REST APIs, Spring Boot, and database-driven backend systems.',
    image: 'https://www.simplilearn.com/ice9/free_resources_article_thumb/java_backenddeveloperskills.jpg',
    lessons: [
      { title: 'Java Core Refresher', video: 'https://www.youtube.com/embed/grEKMHGYyns', duration: '6:10' },
      { title: 'OOP Design Patterns', video: 'https://www.youtube.com/embed/8cm1x4bC610', duration: '7:45' },
      { title: 'Spring Boot REST APIs', video: 'https://www.youtube.com/embed/35EQXmHKZYs', duration: '8:25' }
    ]
  },
  cyber: {
    id: 'cyber',
    title: 'Cybersecurity',
    category: 'Cloud & Security',
    level: 'Intermediate',
    duration: '3h 10m',
    instructor: 'Tanishq Agrawal',
    summary: 'Network security, ethical hacking fundamentals & defense.',
    image: 'https://www.bitlyft.com/hubfs/Cybersecurity-solutions.jpeg',
    lessons: [
      { title: 'Intro to Cybersecurity', video: 'https://www.youtube.com/embed/inWWhr5tnEA', duration: '5:35' },
      { title: 'Network Security Basics', video: 'https://www.youtube.com/embed/XJz0pTf-6QE', duration: '6:15' },
      { title: 'Ethical Hacking Lab', video: 'https://www.youtube.com/embed/3Kq1MIfTWCE', duration: '7:50' }
    ]
  },
  android: {
    id: 'android',
    title: 'Android Development',
    category: 'Mobile',
    level: 'Beginner',
    duration: '3h 05m',
    instructor: 'Tanishq Agrawal',
    summary: 'Build modern Android apps using Kotlin and Jetpack.',
    image: 'https://miro.medium.com/v2/resize:fit:750/1*aUT1pcBqSFsq-cNvKK3UHg.jpeg',
    lessons: [
      { title: 'Intro to Android Studio', video: 'https://www.youtube.com/embed/fis26HvvDII', duration: '5:25' },
      { title: 'Kotlin Fundamentals', video: 'https://www.youtube.com/embed/3P9b3mP2U84', duration: '6:20' },
      { title: 'Building Responsive UI', video: 'https://www.youtube.com/embed/H_oGi8uuDpA', duration: '7:10' }
    ]
  },
  cloud: {
    id: 'cloud',
    title: 'Cloud Computing',
    category: 'Cloud & Security',
    level: 'Beginner',
    duration: '2h 55m',
    instructor: 'Tanishq Agrawal',
    summary: 'AWS, Azure, and GCP architecture & deployment essentials.',
    image: 'https://bernardmarr.com/img/The%205%20Biggest%20Cloud%20Computing%20Trends%20In%202021.jpg',
    lessons: [
      { title: 'Cloud Architecture Basics', video: 'https://www.youtube.com/embed/JIbIYCM48to', duration: '5:40' },
      { title: 'AWS Core Services', video: 'https://www.youtube.com/embed/ulprqHHWlng', duration: '6:30' },
      { title: 'Deploying Scalable Apps', video: 'https://www.youtube.com/embed/xT13U4TRR1g', duration: '8:00' }
    ]
  }
};

// Merge Admin-published custom courses from localStorage
try {
  const custom = JSON.parse(localStorage.getItem('edulearnCustomCourses') || '{}');
  Object.assign(window.EDULEARN_COURSES, custom);
} catch (_) {
  // Ignore malformed localStorage data
}
