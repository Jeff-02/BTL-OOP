import React, { useState } from 'react';
import './ReceptionPage.css'; // Import file CSS riêng

// --- DỮ LIỆU GIẢ (Mock Data) ---
const mockBookings = [
  { id: 'B001', customerName: 'Nguyễn Văn A', time: '10:00', phone: '0901234567' },
  { id: 'B002', customerName: 'Trần Thị B', time: '10:30', phone: '0908889999' },
];

const mockServices = [
  { id: 'S001', name: 'Chăm sóc da mặt cơ bản', price: 500000 },
  { id: 'S002', name: 'Massage body đá nóng', price: 700000 },
  { id: 'S003', name: 'Nhuộm tóc cao cấp', price: 1200000 },
];

const mockStaff = [
  { id: 'E001', name: 'KTV Trần Thị C' },
  { id: 'E002', name: 'KTV Lê Văn D' },
];

export default function ReceptionPage() {
  const [step, setStep] = useState(1); // 1: Tìm kiếm, 2: Chọn DV, 3: Phân công
  const [searchTerm, setSearchTerm] = useState('');
  const [customer, setCustomer] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [assignments, setAssignments] = useState({});

  // --- LOGIC HÀM ---
  const handleSelectCustomer = (cus) => {
    setCustomer(cus);
    setStep(2);
  };

  const handleAddService = (service) => {
    const uniqueId = `${service.id}-${Date.now()}`;
    setSelectedServices([...selectedServices, { ...service, uniqueId }]);
  };

  const handleRemoveService = (uniqueId) => {
    setSelectedServices(selectedServices.filter(s => s.uniqueId !== uniqueId));
  };

  const handleAssignStaff = (serviceUniqueId, staffId) => {
    setAssignments({ ...assignments, [serviceUniqueId]: staffId });
  };

  const handleConfirm = () => {
    alert(`Đã tạo hóa đơn cho khách: ${customer.customerName || customer.name}`);
    // Reset form...
    window.location.reload();
  };

  // --- RENDER GIAO DIỆN ---
  return (
    <div className="page-container">
      <header className="app-header">
        <h1>Hệ thống Quản lý Spa - Lễ tân</h1>
      </header>

      <main className="main-content">
        {/* BƯỚC 1: TÌM KIẾM */}
        {step === 1 && (
          <div className="step-container">
            <h2>1. Tiếp nhận Khách hàng</h2>
            <div className="search-box">
              <input 
                type="text" 
                placeholder="Nhập tên hoặc SĐT..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-primary">Tìm kiếm</button>
            </div>
            
            <div className="booking-list">
                <h3>Lịch hẹn hôm nay</h3>
                {mockBookings.map(b => (
                    <div key={b.id} className="booking-item">
                        <div>
                            <strong>{b.customerName}</strong> - {b.time}
                            <br/><span>SĐT: {b.phone}</span>
                        </div>
                        <button className="btn btn-success" onClick={() => handleSelectCustomer(b)}>
                            Tiếp nhận
                        </button>
                    </div>
                ))}
            </div>
            
            <div className="divider">HOẶC</div>
            <button className="btn btn-secondary full-width" onClick={() => handleSelectCustomer({name: 'Khách vãng lai'})}>
                Khách vãng lai (Không đặt trước)
            </button>
          </div>
        )}

        {/* BƯỚC 2: CHỌN DỊCH VỤ */}
        {step === 2 && (
          <div className="step-container wide">
            <div className="header-row">
                <h2>2. Chọn Dịch vụ: <span className="highlight">{customer?.customerName || customer?.name}</span></h2>
                <button className="btn-text" onClick={() => setStep(1)}>Quay lại</button>
            </div>

            <div className="service-grid">
                {/* Cột trái: Danh sách DV */}
                <div className="card">
                    <h3>Danh mục Dịch vụ</h3>
                    <ul className="list-group">
                        {mockServices.map(s => (
                            <li key={s.id} className="list-item">
                                <span>{s.name} - {s.price.toLocaleString()}đ</span>
                                <button className="btn btn-small btn-primary" onClick={() => handleAddService(s)}>+</button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Cột phải: Đã chọn */}
                <div className="card bg-light">
                    <h3>Dịch vụ đã chọn</h3>
                    {selectedServices.length === 0 ? <p className="empty-text">Chưa có dịch vụ nào</p> : (
                        <ul className="list-group">
                            {selectedServices.map(s => (
                                <li key={s.uniqueId} className="list-item">
                                    <span>{s.name}</span>
                                    <button className="btn btn-small btn-danger" onClick={() => handleRemoveService(s.uniqueId)}>Xóa</button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="summary">
                        <strong>Tổng tiền: {selectedServices.reduce((sum, s) => sum + s.price, 0).toLocaleString()}đ</strong>
                    </div>
                    <button 
                        className="btn btn-success full-width" 
                        onClick={() => setStep(3)}
                        disabled={selectedServices.length === 0}
                    >
                        Tiếp tục phân công
                    </button>
                </div>
            </div>
          </div>
        )}

        {/* BƯỚC 3: PHÂN CÔNG NHÂN VIÊN */}
        {step === 3 && (
            <div className="step-container">
                <div className="header-row">
                    <h2>3. Phân công Nhân viên</h2>
                    <button className="btn-text" onClick={() => setStep(2)}>Quay lại</button>
                </div>

                <div className="assignment-list">
                    {selectedServices.map(service => (
                        <div key={service.uniqueId} className="assignment-item">
                            <label>{service.name}</label>
                            <select 
                                onChange={(e) => handleAssignStaff(service.uniqueId, e.target.value)}
                                value={assignments[service.uniqueId] || ""}
                            >
                                <option value="">-- Chọn nhân viên --</option>
                                {mockStaff.map(st => (
                                    <option key={st.id} value={st.id}>{st.name}</option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>

                <button className="btn btn-primary full-width mt-20" onClick={handleConfirm}>
                    Xác nhận & In hóa đơn
                </button>
            </div>
        )}
      </main>
    </div>
  );
}