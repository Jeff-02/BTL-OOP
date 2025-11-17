package com.spa.backend.entity;

import jakarta.persistence.*;
import lombok.Data; // Lombok giúp tự tạo Getter/Setter

@Entity
@Data 
public class DichVu {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String ten;
    private Double donGia;
    private Integer thoiGianThucHien; // phút
}