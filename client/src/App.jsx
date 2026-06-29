import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { shortenUrl, getAllUrls, deleteUrl, getShortUrl } from './utils/api';

export default function App() {
  const [inputUrl, setInputUrl] = useState('');
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => { loadUrls(); }, []);

  const loadUrls = async () => {
    try {
      const res = await getAllUrls();
      setUrls(res.data);
    } catch {
      toast.error('Failed to load URLs');
    } finally {
      setFetching(false);
    }
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    setLoading(true);
    try {
      const res = await shortenUrl(inputUrl.trim());
      setUrls((prev) => {
        const exists = prev.find((u) => u._id === res.data._id);
        if (exists) return prev;
        return [res.data, ...prev];
      });
      setInputUrl('');
      toast.success('URL shortened!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (shortCode) => {
    navigator.clipboard.writeText(getShortUrl(shortCode));
    toast.success('Copied!');
  };

  const handleDelete = async (id) => {
    try {
      await deleteUrl(id);
      setUrls((prev) => prev.filter((u) => u._id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const truncate = (str, n) => str.length > n ? str.slice(0, n) + '...' : str;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' } }} />

      <header className="border-b border-gray-800 px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-sm">S</div>
        <span className="font-bold text-lg tracking-tight">Snap<span className="text-violet-400">URL</span></span>
        <span className="ml-auto text-xs text-gray-600">{urls.length} links shortened</span>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12 flex flex-col gap-10">
        <div className="text-center flex flex-col gap-3">
          <h1 className="text-4xl font-bold">Shorten. Share. <span className="text-violet-400">Track.</span></h1>
          <p className="text-gray-500 text-sm">Paste a long URL and get a clean short link with click analytics.</p>
        </div>

        <form onSubmit={handleShorten} className="flex gap-3 bg-gray-900 border border-gray-700 rounded-2xl p-2">
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="Paste your long URL here... https://"
            className="flex-1 bg-transparent outline-none text-sm px-3 text-gray-200 placeholder-gray-600"
          />
          <button
            type="submit"
            disabled={loading || !inputUrl.trim()}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ background: inputUrl.trim() ? 'linear-gradient(135deg, #7C3AED, #6D28D9)' : '#374151', color: inputUrl.trim() ? '#fff' : '#9CA3AF' }}
          >
            {loading ? 'Shortening...' : 'Shorten →'}
          </button>
        </form>

        <div className="flex flex-col gap-3">
          {fetching ? (
            <div className="flex justify-center py-10">
              <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : urls.length === 0 ? (
            <div className="text-center py-16 text-gray-600 text-sm">No links yet. Paste a URL above to get started.</div>
          ) : (
            urls.map((url) => (
              <div key={url._id} className="bg-gray-900 border border-gray-800 rounded-2xl px-5 py-4 flex items-center gap-4 hover:border-gray-700 transition">
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <a href={getShortUrl(url.shortCode)} target="_blank" rel="noreferrer" className="text-violet-400 font-semibold text-sm hover:underline">
                    snapurl/{url.shortCode}
                  </a>
                  <p className="text-gray-500 text-xs truncate">{truncate(url.originalUrl, 60)}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <span className="text-violet-400 font-bold">{url.clicks}</span>
                    <span>clicks</span>
                  </div>
                  <span className="text-xs text-gray-600">{formatDate(url.createdAt)}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => handleCopy(url.shortCode)} className="px-3 py-1.5 rounded-lg text-xs bg-gray-800 hover:bg-gray-700 transition text-gray-300">Copy</button>
                  <button onClick={() => handleDelete(url._id)} className="px-3 py-1.5 rounded-lg text-xs bg-gray-800 hover:bg-red-900 hover:text-red-400 transition text-gray-500">Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}