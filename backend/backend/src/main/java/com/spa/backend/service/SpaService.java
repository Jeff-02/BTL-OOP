package com.spa.backend.service;

import com.spa.backend.dto.*;
import com.spa.backend.entity.*;
import com.spa.backend.repository.*;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class SpaService {
    @Autowired private DichVuRepository dichVuRepo;
    @Autowired private NhanVienRepository nhanVienRepo;
    @Autowired private HoaDonRepository hoaDonRepo;

    public List<DichVu> layTatCaDichVu() {
        return dichVuRepo.findAll();
    }

    public List<NhanVien> timNhanVienPhuHop(Long dichVuId) {
        return nhanVienRepo.timNhanVienRanh(dichVuId);
    }

    @Transactional // Đảm bảo nếu lỗi thì rollback toàn bộ
    public HoaDon taoHoaDon(HoaDonRequest request) {
        HoaDon hoaDon = new HoaDon();
        hoaDon.setTenKhachHang(request.getTenKhachHang());
        hoaDon.setSdtKhachHang(request.getSdtKhachHang());
        hoaDon.setNgayTao(LocalDateTime.now());
        hoaDon.setTrangThai("CHUA_THANH_TOAN");

        List<ChiTietHoaDon> chiTietList = new ArrayList<>();
        double tongTien = 0;

        for (ChiTietRequest item : request.getDichVuList()) {
            DichVu dv = dichVuRepo.findById(item.getDichVuId()).orElseThrow();
            NhanVien nv = nhanVienRepo.findById(item.getNhanVienId()).orElseThrow();

            // Logic: Cập nhật trạng thái nhân viên thành BẬN
            nv.setTrangThai("DANG_BAN");
            nhanVienRepo.save(nv);

            ChiTietHoaDon ct = new ChiTietHoaDon();
            ct.setDichVu(dv);
            ct.setNhanVien(nv);
            ct.setDonGiaLucBan(dv.getDonGia());
            ct.setHoaDon(hoaDon);

            chiTietList.add(ct);
            tongTien += dv.getDonGia();
        }

        hoaDon.setChiTietList(chiTietList);
        hoaDon.setTongTien(tongTien);

        return hoaDonRepo.save(hoaDon);
    }
}