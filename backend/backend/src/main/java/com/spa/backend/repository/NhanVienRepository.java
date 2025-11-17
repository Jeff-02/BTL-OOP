package com.spa.backend.repository;

import com.spa.backend.entity.NhanVien;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NhanVienRepository extends JpaRepository<NhanVien, Long> {
    // Query tìm nhân viên có kỹ năng X và đang SẴN SÀNG
    @Query("SELECT nv FROM NhanVien nv JOIN nv.kyNang kn WHERE kn.id = :dichVuId AND nv.trangThai = 'SAN_SANG'")
    List<NhanVien> timNhanVienRanh(Long dichVuId);
}