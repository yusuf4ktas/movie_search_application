import SearchBanner from "./components/SearchBanner";
import MediaTabs from './components/MediaTabs';

export default async function Home() {
  return (
      <main className="min-h-screen bg-gray-900">
        <SearchBanner />
        <MediaTabs />
      </main>
      
  );
}
