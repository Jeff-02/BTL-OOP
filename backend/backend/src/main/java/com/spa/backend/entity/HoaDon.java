package com.spa.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
public class HoaDon {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String tenKhachHang;
    private String sdtKhachHang;
    private LocalDateTime ngayTao;
    private Double tongTien;
    private String trangThai; // "CHUA_THANH_TOAN"

    @OneToMany(mappedBy = "hoaDon", cascade = CascadeType.ALL)
    private List<ChiTietHoaDon> chiTietList;
}