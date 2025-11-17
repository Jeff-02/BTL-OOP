package com.spa.backend.controller;

import com.spa.backend.dto.HoaDonRequest;
import com.spa.backend.entity.*;
import com.spa.backend.service.SpaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Cho phép React gọi vào mà không bị chặn
public class SpaController {

    @Autowired private SpaService service;

    // 1. Lấy danh sách dịch vụ để hiển thị lên menu
    @GetMapping("/services")
    public List<DichVu> getAllServices() {
        return service.layTatCaDichVu();
    }

    // 2. Tìm nhân viên rảnh cho 1 dịch vụ cụ thể
    @GetMapping("/staff-available/{serviceId}")
    public List<NhanVien> getAvailableStaff(@PathVariable Long serviceId) {
        return service.timNhanVienPhuHop(serviceId);
    }

    // 3. Tạo hóa đơn (Tiếp nhận khách hàng)
    @PostMapping("/create-invoice")
    public HoaDon createInvoice(@RequestBody HoaDonRequest request) {
        return service.taoHoaDon(request);
    }
}