# OpenViệt CAD | Bản đồ mã nguồn

Kho OpenVietCAD dùng mã của [Open CAD Studio](https://github.com/HakanSeven12/OpenCADStudio). Tên gói và chương trình trong [Cargo.toml](../Cargo.toml) là `OpenCADStudio`. Khi tra lệnh chạy, lỗi biên dịch và tài liệu gốc, hãy tìm theo tên này.

## Từ một bản vẽ đến mã xử lý

| Thao tác | Điểm bắt đầu |
| --- | --- |
| Mở chương trình | [Điểm khởi động](../src/main.rs), [thư viện dùng chung](../src/lib.rs), [trạng thái ứng dụng](../src/app) và [giao diện](../src/ui). |
| Chọn lệnh, bắt điểm và chỉnh hình | [Lệnh](../src/command.rs), [bắt điểm](../src/snap.rs), [đối tượng](../src/entities), [hình học](../crates/ocs_geom) và [ràng buộc](../crates/ocs_constraints). |
| Dựng khối và hiển thị | [Lõi khối 3D](../crates/ocs_solid), [cảnh](../src/scene), [bộ xử lý đồ họa](../src/gpu_backend.rs) và [chia lưới](tessellation.md). |
| Đọc, ghi và phục hồi bản vẽ | [Vào ra dữ liệu](../src/io/mod.rs), [lưu](../crates/ocs_save), [kiểm tra khi lưu](../src/io/save_audit.rs), [bản dự phòng](../src/io/backup.rs) và [phục hồi](../src/io/recovery.rs). |
| In hoặc xuất tệp | [Bố trí in](../src/io/plot.rs), [PDF](../src/io/pdf_export.rs), [GeoPDF](../src/io/geopdf_export.rs) và [STEP](../crates/step-export). |
| Tự động hóa và mở rộng | [MCP](../src/mcp.rs), [hướng dẫn tự động hóa](automation/README.md), [giao diện plugin](../crates/ocs_plugin_api) và [kiến trúc plugin](plugin-architecture.md). |

## Desktop và trình duyệt

Hai bản dùng chung mã Rust. Desktop có thể đọc và ghi theo đường dẫn trên máy. Trình duyệt dùng WebAssembly, bộ chọn tệp và [Web Worker](../crates/ocs_web_worker). Plugin thư viện native chỉ chạy trên desktop. Xem [bảng khác biệt](native-vs-web.md) trước khi đối chiếu một lỗi giữa hai bản.

## OpenViệt mở bản CAD web thế nào?

1. Framework mô tả CAD là ứng dụng tùy chọn trong [App Manager](https://github.com/nguyentrieu210/OpenViet-Framework/blob/main/docs/service-apps.md). [Dockerfile.cad](https://github.com/nguyentrieu210/OpenViet-Framework/blob/main/deploy/service-apps/Dockerfile.cad) dùng Trunk để dựng [web-app.html](../web-app.html), đặt tiêu đề OpenViet CAD và kèm tệp giấy phép.
2. Khi một ứng dụng nhúng trình biên tập với `?embed=1`, [cầu nối trình duyệt](../src/io/host_bridge.rs) trao đổi thông điệp với cửa sổ cha. Ví dụ, trình biên tập gửi `ocs:save` và chờ `ocs:saved` ứng với cùng `saveId`. Khi kiểm tra lỗi lưu, cần theo dấu cả hai phía.
3. [Mở tệp qua liên kết](../src/io/web_link.rs) là một đường đi riêng. Muốn xác nhận thay đổi đã được ghi vào hệ thống đích, hãy mở lại đúng bản vẽ từ nơi lưu. Việc hiển thị bản vẽ không chứng minh đã đồng bộ dữ liệu với GIS.

Các liên kết phát hành, huy hiệu và biểu đồ mang tên HakanSeven12 trong [README](../README.md) thuộc dự án gốc. Xem [giấy phép](../LICENSE) và [thành phần bên thứ ba](../THIRD_PARTY.md) của kho này khi đóng gói lại.
