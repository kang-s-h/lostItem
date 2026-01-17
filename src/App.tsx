import { BrowserRouter, Route, Routes } from 'react-router-dom';
import LoginPage from './page/login';
import SignUpPage from './page/signUp';
import Home from './page/home';
import SearchResults from './page/SearchResults';
import Layout from './components/Layout';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
