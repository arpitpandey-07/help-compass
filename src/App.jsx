import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import WhoCanHelpPage from './pages/WhoCanHelpPage';
import TopicDetailPage from './pages/TopicDetailPage';
import WhatHappensNextPage from './pages/WhatHappensNextPage';
import MyRequestPage from './pages/MyRequestPage';
import PlainWordsPage from './pages/PlainWordsPage';

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/who-can-help" element={<WhoCanHelpPage />} />
          <Route path="/who-can-help/:topicId" element={<TopicDetailPage />} />
          <Route path="/what-happens-next" element={<WhatHappensNextPage />} />
          <Route path="/my-request" element={<MyRequestPage />} />
          <Route path="/plain-words" element={<PlainWordsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
