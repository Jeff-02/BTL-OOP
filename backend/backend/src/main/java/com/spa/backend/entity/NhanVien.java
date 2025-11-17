package com.spa.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Entity
@Data
public class NhanVien {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String ten;
    private String trangThai; // "SAN_SANG" hoặc "DANG_BAN"

    // Kỹ năng: Một nhân viên làm được nhiều dịch vụ
    @ManyToMany
    @JoinTable(
        name = "nhan_vien_ky_nang",
        joinColumns = @JoinColumn(name = "nhan_vien_id"),
        inverseJoinColumns = @JoinColumn(name = "dich_vu_id")
    )
    private List<DichVu> kyNang;
}