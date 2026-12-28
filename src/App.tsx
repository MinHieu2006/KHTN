import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LESSONS } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { ExercisesPage } from './pages/ExercisesPage';
import { HomePage } from './pages/HomePage';
import { LabsPage } from './pages/LabsPage';
import { LessonsPage } from './pages/LessonsPage';
import { PeriodicTablePage } from './pages/PeriodicTablePage';
import type { AppRoute, GradeLevel, LabId } from './types/chemistry';

function parseHash(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  const first = parts[0];

  if (first === 'lessons') {
    const second = parts[1];
    if (second && ['6', '7', '8', '9'].includes(second)) {
      return { page: 'lessons', grade: Number(second) as GradeLevel, lessonId: parts[2] };
    }
    if (second) {
      return { page: 'lessons', lessonId: second };
    }
    return { page: 'lessons' };
  }

  if (first === 'labs') {
    return { page: 'labs', labId: parts[1] as LabId | undefined };
  }

  if (first === 'exercises') {
    const g = parts[1];
    if (g && ['6', '7', '8', '9'].includes(g)) {
      return { page: 'exercises', grade: Number(g) as GradeLevel };
    }
    return { page: 'exercises' };
  }

  if (first === 'periodic-table') {
    return { page: 'periodic-table' };
  }

  return { page: 'home' };
}

function toHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'lessons':
      if (route.grade && route.lessonId) return `#/lessons/${route.grade}/${route.lessonId}`;
      if (route.lessonId) return `#/lessons/${route.lessonId}`;
      if (route.grade) return `#/lessons/${route.grade}`;
      return '#/lessons';
    case 'labs':
      return route.labId ? `#/labs/${route.labId}` : '#/labs';
    case 'exercises':
      return route.grade ? `#/exercises/${route.grade}` : '#/exercises';
    case 'periodic-table':
      return '#/periodic-table';
  }
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash());
  const { progress, toggleLessonComplete, markLabVisited, recordQuizScore } = useProgress();

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    const nextHash = toHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="app-shell">
      <Navbar
        route={route}
        onNavigate={navigate}
        completedCount={progress.completedLessons.length}
        totalLessons={LESSONS.length}
      />

      <main className="app-main">
        {route.page === 'home' && <HomePage progress={progress} onNavigate={navigate} />}

        {route.page === 'lessons' && (
          <LessonsPage
            key={`${route.grade ?? 'all'}-${route.lessonId ?? 'list'}`}
            initialGrade={route.grade}
            lessonId={route.lessonId}
            progress={progress}
            onToggleComplete={toggleLessonComplete}
            onNavigate={navigate}
          />
        )}

        {route.page === 'labs' && (
          <LabsPage
            activeLabId={route.labId}
            onSelectLab={(labId) => navigate({ page: 'labs', labId })}
            onMarkLabVisited={markLabVisited}
            onNavigate={navigate}
          />
        )}

        {route.page === 'exercises' && (
          <ExercisesPage
            key={route.grade ?? 'all'}
            initialGrade={route.grade}
            progress={progress}
            onRecordScore={recordQuizScore}
          />
        )}

        {route.page === 'periodic-table' && <PeriodicTablePage />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
