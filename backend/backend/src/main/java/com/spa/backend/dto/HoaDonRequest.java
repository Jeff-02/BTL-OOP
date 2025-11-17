package com.spa.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class HoaDonRequest {
    private String tenKhachHang;
    private String sdtKhachHang;
    private List<ChiTietRequest> dichVuList;
}