Dưới đây là một số pattern phổ biến để lưu trữ và truy cập hình ảnh nặng, truy cập nhiều (high-traffic, large images):

1. Object Storage (Cloud Storage Pattern)

- Lưu trữ hình ảnh trên các dịch vụ như Amazon S3, Google Cloud Storage, Azure Blob Storage.
- Truy cập qua URL public hoặc signed URL.
- Ưu điểm: Khả năng mở rộng lớn, chi phí hợp lý, tích hợp CDN dễ dàng.

2. Content Delivery Network (CDN) Pattern

- Kết hợp lưu trữ hình ảnh với CDN (Cloudflare, Akamai, AWS CloudFront...).
- Hình ảnh được cache tại các edge location gần người dùng, giảm tải server gốc, tăng tốc độ truy cập.

3. Image Proxy/Resizer Service Pattern

- Sử dụng dịch vụ trung gian (như imgproxy, Thumbor, Cloudinary) để resize, nén, chuyển đổi định dạng hình ảnh theo yêu cầu.
- Lưu trữ bản gốc, sinh bản nhỏ/lớn động theo nhu cầu, giảm dung lượng truyền tải.

4. Database Reference Pattern

- Lưu metadata (đường dẫn, thông tin ảnh) trong database, còn file ảnh lưu ở object storage hoặc file server.
- Truy vấn database để lấy thông tin, sau đó truy cập file ảnh qua storage.

5. Sharding/Partitioning Pattern

- Nếu lưu trữ trên file server vật lý, chia nhỏ (shard) theo user, theo ngày, theo hash... để tránh quá tải một thư mục hoặc ổ đĩa.

6. Caching Layer Pattern

- Sử dụng cache (Redis, Memcached, hoặc cache của CDN) cho các ảnh truy cập nhiều, giảm truy vấn tới storage/database.

7. Presigned URL/Tokenized Access Pattern

- Sinh URL truy cập tạm thời (presigned URL) để bảo vệ ảnh riêng tư, kiểm soát truy cập.

Tóm lại:  
Phổ biến nhất hiện nay là kết hợp Object Storage + CDN + Image Proxy/Resizer + Database Reference.  
Ví dụ: Lưu ảnh gốc trên S3, metadata trong database, truy cập qua CloudFront CDN, resize động bằng Lambda hoặc dịch vụ chuyên dụng.

Bind : an object can borrow a method from another object.
Call: you can write a method that can be used on different objects.()
Apply: you can write a method that can be used on different objects.(Array parameter)
