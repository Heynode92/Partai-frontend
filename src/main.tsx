import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Aspirations, Contact, Documents, Events, Membership, News, NewsDetail, NotFound, People, PersonDetail, Profile, ProgramDetail, Programs, Regions, Structure, Transparency, Vision } from './pages/Pages';
import './style.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Profile />} />
          <Route path="visi-misi" element={<Vision />} />
          <Route path="program" element={<Programs />} />
          <Route path="program/:slug" element={<ProgramDetail />} />
          <Route path="berita" element={<News />} />
          <Route path="berita/:slug" element={<NewsDetail />} />
          <Route path="struktur" element={<Structure />} />
          <Route path="tokoh" element={<People />} />
          <Route path="tokoh/:slug" element={<PersonDetail />} />
          <Route path="agenda" element={<Events />} />
          <Route path="wilayah" element={<Regions />} />
          <Route path="transparansi" element={<Transparency />} />
          <Route path="dokumen" element={<Documents />} />
          <Route path="keanggotaan" element={<Membership />} />
          <Route path="aspirasi" element={<Aspirations />} />
          <Route path="kontak" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
