import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReceptionPage from './pages/ReceptionPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          {/* Đường dẫn mặc định vào trang tiếp nhận */}
          <Route path="/" element={<ReceptionPage />} />
          
          {/* Sau này thêm các trang khác ở đây */}
          {/* <Route path="/admin" element={<AdminPage />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;