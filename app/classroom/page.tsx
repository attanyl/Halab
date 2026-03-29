import Link from "next/link";
import { LearnerShell } from "@/components/layout/learner-shell";
import { ClassroomSession } from "@/components/classroom/classroom-session";
import { getApprovedLessons, getLessonBySlug } from "@/lib/services/lessons-service";

interface ClassroomPageProps {
  searchParams: Promise<{ lesson?: string }>;
}

export default async function ClassroomPage({ searchParams }: ClassroomPageProps) {
  const { lesson: lessonSlug } = await searchParams;

  let lesson;
  if (lessonSlug) {
    lesson = await getLessonBySlug(lessonSlug);
  } else {
    const approved = await getApprovedLessons();
    lesson = approved[0] ?? null;
  }

  if (!lesson || !lesson.phrases || lesson.phrases.length === 0) {
    return (
      <LearnerShell
        currentPath="/classroom"
        title="Classroom"
        subtitle="Focused lesson play with audio, phrase prompts, and repeatable practice loops."
        action={{ href: "/classroom", label: "Continue lesson" }}
      >
        <div className="heritage-panel mx-auto max-w-md p-10 text-center">
          <p className="text-lg font-bold text-[#66534d]">
            {lesson
              ? "This lesson has no phrases yet."
              : "No approved lessons available. Check back soon!"}
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-full bg-[#9b3f25] px-8 py-3 text-sm font-black text-white"
          >
            Back to dashboard
          </Link>
        </div>
      </LearnerShell>
    );
  }

  return (
    <LearnerShell
      currentPath="/classroom"
      title="Classroom"
      subtitle={`Lesson: ${lesson.title}`}
      action={{ href: "/classroom", label: "Continue lesson" }}
    >
      <ClassroomSession lesson={lesson} phrases={lesson.phrases} />
    </LearnerShell>
  );
}
