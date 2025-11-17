package com.spa.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ChiTietHoaDon {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "dich_vu_id")
    private DichVu dichVu;

    @ManyToOne
    @JoinColumn(name = "nhan_vien_id")
    private NhanVien nhanVien;

    private Double donGiaLucBan;

    @ManyToOne
    @JoinColumn(name = "hoa_don_id")
    @JsonIgnore // Tránh lỗi lặp vô tận khi chuyển sang JSON
    private HoaDon hoaDon;
}