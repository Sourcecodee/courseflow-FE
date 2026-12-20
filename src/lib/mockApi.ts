import * as data from '@/data/mockData';
import type { Course } from '@/types';

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  async getCourses(): Promise<Course[]> {
    await delay();
    return [...data.courses];
  },
  async getCourse(id: string): Promise<Course | undefined> {
    await delay(350);
    return data.courses.find((c) => c.id === id);
  },
  async getEnrollments() {
    await delay();
    return data.enrollments;
  },
  async getAssignments() {
    await delay();
    return data.assignments;
  },
  async getQuizzes() {
    await delay();
    return data.quizzes;
  },
  async getCertificates() {
    await delay();
    return data.certificates;
  },
  async getUsers() {
    await delay();
    return data.allUsers;
  },
  async getInstructors() {
    await delay();
    return data.instructors;
  },
  async getActivityLogs() {
    await delay();
    return data.activityLogs;
  },
  async saveCourse(course: Course): Promise<Course> {
    await delay(600);
    return course;
  },
  async submitAssignment(_id: string): Promise<void> {
    await delay(500);
  },
};
