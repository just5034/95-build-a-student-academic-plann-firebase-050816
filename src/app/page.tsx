import Header from '@/components/header';
import StudentPlanner from '@/components/student-planner';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <StudentPlanner />
      </main>
    </div>
  );
}
