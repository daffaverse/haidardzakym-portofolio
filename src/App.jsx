import ComingSoon from './components/ComingSoon';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <ComingSoon />
      </main>
      <Footer />
    </div>
  );
}

export default App;
