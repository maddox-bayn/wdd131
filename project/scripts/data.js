"use strict";

// Each object supplies the same fields used by the filter and card renderer.
const resources = [
  {
    id: "mdn", title: "MDN Learn Web Development", category: "Web Development", level: "Beginner",
    description: "Build a first web page, then practise semantic HTML, accessible forms, and responsive layouts.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  },
  {
    id: "odin", title: "The Odin Project", category: "Web Development", level: "Beginner",
    description: "Follow Foundations and put each lesson to work by building small portfolio projects.",
    url: "https://www.theodinproject.com/paths/foundations/courses/foundations"
  },
  {
    id: "cs50p", title: "CS50’s Introduction to Programming with Python", category: "Backend/Python", level: "Beginner",
    description: "Practise functions, loops, and problem solving through Python lectures and exercises.",
    url: "https://cs50.harvard.edu/python/"
  },
  {
    id: "python", title: "The Python Tutorial", category: "Backend/Python", level: "Intermediate",
    description: "Explore modules, exceptions, and classes. Try each example in your own Python interpreter.",
    url: "https://docs.python.org/3/tutorial/"
  },
  {
    id: "git", title: "Pro Git", category: "Career & Git", level: "All levels",
    description: "Use the free online book to practise commits, compare branches, and review your project history.",
    url: "https://git-scm.com/book/en/v2"
  },
  {
    id: "skills", title: "GitHub Skills", category: "Career & Git", level: "Beginner",
    description: "Practise branching, pull requests, and collaboration through guided repository exercises.",
    url: "https://skills.github.com/"
  },
  {
    id: "codepen", title: "CodePen", category: "Developer Tools", level: "All levels",
    description: "Experiment with HTML, CSS, and JavaScript in the free browser editor and preview your changes.",
    url: "https://codepen.io/pen/"
  },
  {
    id: "gdg", title: "GDG Makurdi", category: "Local Communities", level: "All levels",
    description: "Visit the Makurdi chapter page to explore developer activities and connect with learners in Benue State.",
    url: "https://gdg.community.dev/gdg-makurdi/"
  }
];

// Weekdays follow JavaScript’s convention: Sunday is 0.
const sessions = [
  { id: "layout", weekday: 6, hour: 10, title: "Responsive layout lab", place: "Otukpo study circle",
    description: "Bring a simple page and turn its fixed layout into a mobile-friendly grid." },
  { id: "python-jam", weekday: 3, hour: 18, title: "Python problem-solving jam", place: "Virtual study room",
    description: "Pair up to solve a loop exercise, then compare how each solution handles an empty list." },
  { id: "git-clinic", weekday: 4, hour: 17, title: "First pull request clinic", place: "Virtual study room",
    description: "Create a branch, make one small change, and write a clear pull request description." }
];
