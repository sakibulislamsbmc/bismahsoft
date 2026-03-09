/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bisma-admin" element={<Admin />} />
      </Routes>
      <Toaster position="bottom-right" />
    </Router>
  );
}

