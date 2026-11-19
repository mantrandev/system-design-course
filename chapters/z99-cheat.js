CH({
  id: 'cheat', mod: 5, area: 'ref', crumb: 'Tổng hợp', title: 'Bảng ôn tập',
  subtitle: 'Con số cần thuộc và lựa chọn chính của 15 chương, kèm cái giá của từng lựa chọn. Đọc lại trước mỗi buổi phỏng vấn.',
  tags: [['15 chương', 'violet'], ['Ôn nhanh', 'blue']],
  html: `
<h2>Con số cần thuộc</h2>
<div class="tiles">
  <div class="tile" data-level="good"><span class="k">1 ngày</span><span class="v">≈ 10<sup>5</sup> s</span><span class="u">chính xác là 86400 giây</span></div>
  <div class="tile"><span class="k">QPS đỉnh</span><span class="v">≈ 2 × QPS</span><span class="u">khi đề không cho số</span></div>
  <div class="tile"><span class="k">1 triệu / ngày</span><span class="v">≈ 12 QPS</span><span class="u">1 tỷ / ngày ≈ 12000 QPS</span></div>
  <div class="tile" data-level="warn"><span class="k">RAM so với đĩa</span><span class="v">~10<sup>5</sup>×</span><span class="u">100 ns so với 10 ms seek</span></div>
</div>
<div class="callout callout--insight"><span class="callout__icon" data-icon="insight"></span><div><div class="callout__title">Hai công thức dùng mãi</div><p><b>QPS</b> = DAU × số thao tác mỗi người mỗi ngày ÷ 86400. <b>Lưu trữ</b> = số bản ghi mỗi ngày × kích thước × số ngày giữ. Ví dụ: 20 triệu DAU × 5 bài đăng = 10<sup>8</sup> ÷ 10<sup>5</sup> ≈ 1000 QPS, đỉnh khoảng 2000.</p></div></div>

<h3>Đơn vị dữ liệu</h3>
<table class="plain">
  <thead><tr><th>Luỹ thừa 2</th><th>Xấp xỉ</th><th>Đơn vị</th></tr></thead>
  <tbody>
    <tr><td>2<sup>10</sup></td><td>1 nghìn</td><td>KB</td></tr>
    <tr><td>2<sup>20</sup></td><td>1 triệu</td><td>MB</td></tr>
    <tr><td>2<sup>30</sup></td><td>1 tỷ</td><td>GB</td></tr>
    <tr><td>2<sup>40</sup></td><td>1 nghìn tỷ</td><td>TB</td></tr>
    <tr><td>2<sup>50</sup></td><td>1 triệu tỷ</td><td>PB</td></tr>
  </tbody>
</table>

<h3>Độ trễ theo cỡ</h3>
<table class="plain">
  <thead><tr><th>Thao tác</th><th>Cỡ thời gian</th></tr></thead>
  <tbody>
    <tr><td>Đọc L1 cache</td><td>~1 ns</td></tr>
    <tr><td>Đọc RAM</td><td>~100 ns</td></tr>
    <tr><td>Nén 1 KB bằng thuật toán nhanh</td><td>~10 µs</td></tr>
    <tr><td>Gửi 2 KB qua mạng 1 Gbps</td><td>~20 µs</td></tr>
    <tr><td>Đọc tuần tự 1 MB từ RAM</td><td>~250 µs</td></tr>
    <tr><td>Một vòng mạng trong cùng data center</td><td>~0.5 ms</td></tr>
    <tr><td>Một lần seek ổ đĩa quay</td><td>~10 ms</td></tr>
    <tr><td>Đọc tuần tự 1 MB từ ổ đĩa quay</td><td>~20 ms</td></tr>
    <tr><td>Một vòng mạng liên lục địa</td><td>~150 ms</td></tr>
  </tbody>
</table>
<ul class="takeaways">
  <li>RAM nhanh, đĩa chậm: tránh seek, đọc tuần tự.</li>
  <li>Nén rất rẻ: nén trước khi gửi qua mạng.</li>
  <li>Đi giữa các vùng địa lý luôn tốn hàng chục tới hàng trăm ms.</li>
</ul>

<h3>Số 9 và thời gian ngừng</h3>
<table class="compare">
  <thead><tr><th>Độ sẵn sàng</th><th>Ngừng tối đa mỗi năm</th><th>Ngừng tối đa mỗi ngày</th></tr></thead>
  <tbody>
    <tr><td>99% (2 số 9)</td><td>3.65 ngày</td><td>14.4 phút</td></tr>
    <tr><td>99.9% (3 số 9)</td><td>8.77 giờ</td><td>1.44 phút</td></tr>
    <tr><td>99.99% (4 số 9)</td><td>52.6 phút</td><td>8.6 giây</td></tr>
    <tr><td>99.999% (5 số 9)</td><td>5.26 phút</td><td>0.86 giây</td></tr>
    <tr><td>99.9999% (6 số 9)</td><td>31.5 giây</td><td>0.09 giây</td></tr>
  </tbody>
</table>
<div class="callout callout--tip"><span class="callout__icon" data-icon="tip"></span><div><div class="callout__title">SLA</div><p>SLA là cam kết uptime với khách hàng. Các nhà cung cấp cloud lớn thường cam kết từ 99.9% trở lên. Mỗi số 9 thêm vào giảm thời gian ngừng khoảng 10 lần.</p></div></div>

<h2>Chương 1 · Từ 1 máy tới hàng triệu người dùng</h2>
<table class="compare">
  <thead><tr><th>Kỹ thuật</th><th>Giải quyết</th><th>Cái giá</th></tr></thead>
  <tbody>
    <tr><td>Load balancer + nhiều web server</td><td>Web tier có điểm hỏng duy nhất</td><td>Thêm một tầng cũng cần dự phòng</td></tr>
    <tr><td>Master ghi, replica đọc</td><td>Đọc nhiều, DB chết</td><td>Replica có thể trễ; ghi vẫn dồn vào master</td></tr>
    <tr><td>Cache</td><td>Đọc lặp lại cùng dữ liệu</td><td>Dữ liệu cũ, mất khi khởi động lại, cần hết hạn và đuổi</td></tr>
    <tr><td>CDN</td><td>File tĩnh ở xa người dùng</td><td>Tính tiền theo lưu lượng, cần cách làm mới file</td></tr>
    <tr><td>Stateless web tier</td><td>Tự động co giãn</td><td>Session phải ra kho dùng chung</td></tr>
    <tr><td>Nhiều data center</td><td>Sập cả nơi, độ trễ địa lý</td><td>Đồng bộ dữ liệu giữa các nơi</td></tr>
    <tr><td>Message queue</td><td>Việc nặng, các phần phụ thuộc nhau</td><td>Thêm hạ tầng, kết quả đến sau</td></tr>
    <tr><td>Sharding</td><td>Một DB chạm trần</td><td>Chia lại dữ liệu, key nóng, join chéo shard</td></tr>
  </tbody>
</table>

<h2>Chương 2 · Ước lượng nhanh</h2>
<ul class="takeaways">
  <li>Chấm cách làm, không chấm đáp số. Làm tròn mạnh tay: 99987 ÷ 9.1 thành 100000 ÷ 10.</li>
  <li>Viết giả định ra giấy để quay lại dùng.</li>
  <li>Luôn ghi đơn vị: “5” là 5 KB hay 5 MB?</li>
  <li>Hay gặp: QPS, QPS đỉnh, dung lượng lưu trữ, bộ nhớ cache, số máy chủ.</li>
</ul>

<h2>Chương 3 · Khung 4 bước cho buổi phỏng vấn</h2>
<ol class="steps">
  <li><b>Hiểu đề, chốt phạm vi</b> · 3–10 phút. Hỏi tính năng, số người dùng, tốc độ tăng, công nghệ có sẵn.</li>
  <li><b>Thiết kế tổng thể, xin đồng thuận</b> · 10–15 phút. Vẽ khối chính, ước lượng nhanh, đi qua vài use case.</li>
  <li><b>Đào sâu</b> · 10–25 phút. Chọn phần quan trọng nhất hoặc phần người phỏng vấn quan tâm.</li>
  <li><b>Tổng kết</b> · 3–5 phút. Điểm nghẽn, lỗi, vận hành, bước scale tiếp theo.</li>
</ol>
<table class="plain">
  <thead><tr><th>Nên</th><th>Tránh</th></tr></thead>
  <tbody>
    <tr><td>Hỏi lại cho rõ, không tự đoán</td><td>Lao vào giải khi chưa chốt yêu cầu</td></tr>
    <tr><td>Nói ra điều mình đang nghĩ</td><td>Im lặng suy nghĩ một mình</td></tr>
    <tr><td>Đưa vài phương án và so sánh</td><td>Đi quá sâu một khối ngay từ đầu</td></tr>
    <tr><td>Coi người phỏng vấn là đồng đội</td><td>Nói thiết kế của mình hoàn hảo</td></tr>
  </tbody>
</table>

<h2>Chương 4 · Rate limiter</h2>
<table class="compare">
  <thead><tr><th>Thuật toán</th><th>Mạnh</th><th>Yếu</th></tr></thead>
  <tbody>
    <tr><td>Token bucket</td><td>Đơn giản, ít bộ nhớ, cho phép dồn ngắn</td><td>Khó chỉnh hai tham số: sức chứa và tốc độ nạp</td></tr>
    <tr><td>Leaking bucket</td><td>Đầu ra đều, ít bộ nhớ</td><td>Dồn dập làm request mới bị bỏ</td></tr>
    <tr><td>Fixed window</td><td>Dễ hiểu, rất nhẹ</td><td>Dồn ở mép hai cửa sổ có thể gấp đôi giới hạn</td></tr>
    <tr><td>Sliding window log</td><td>Chính xác tuyệt đối</td><td>Tốn bộ nhớ, giữ cả timestamp của request bị chặn</td></tr>
    <tr><td>Sliding window counter</td><td>Mượt, ít bộ nhớ</td><td>Chỉ xấp xỉ, giả định request rải đều</td></tr>
  </tbody>
</table>
<div class="callout callout--tip"><span class="callout__icon" data-icon="tip"></span><div><div class="callout__title">Triển khai</div><p>Đặt ở middleware hoặc API gateway. Đếm trong Redis (tăng và hết hạn). Bị chặn trả <code>429</code> kèm header còn bao nhiêu lượt và bao lâu thử lại. Nhiều máy chạy song song: tránh race condition bằng Lua script hoặc sorted set, dùng chung một kho đếm.</p></div></div>

<h2>Chương 5 · Consistent hashing</h2>
<table class="plain">
  <thead><tr><th>Ý</th><th>Nội dung</th></tr></thead>
  <tbody>
    <tr><td>Vấn đề</td><td><code>hash % n</code>: thêm hay bớt một máy là gần như mọi key đổi chỗ</td></tr>
    <tr><td>Cách làm</td><td>Đặt máy và key lên cùng một vòng hash; key đi theo chiều kim đồng hồ tới máy đầu tiên</td></tr>
    <tr><td>Lợi</td><td>Thêm hay bớt máy chỉ dời khoảng k/n key</td></tr>
    <tr><td>Virtual node</td><td>Mỗi máy nhiều điểm trên vòng nên tải đều hơn; đổi lại tốn thêm chỗ lưu bảng ánh xạ</td></tr>
    <tr><td>Dùng ở</td><td>Dynamo, Cassandra, Discord, Akamai, Maglev</td></tr>
  </tbody>
</table>

<h2>Chương 6 · Key-value store phân tán</h2>
<div class="callout callout--insight"><span class="callout__icon" data-icon="insight"></span><div><div class="callout__title">CAP</div><p>Mạng bị chia cắt là chuyện chắc chắn xảy ra, nên thực tế phải chọn giữa nhất quán (CP, ví dụ ngân hàng) và sẵn sàng (AP, chấp nhận nhất quán dần).</p></div></div>
<table class="compare">
  <thead><tr><th>Nhóm vấn đề</th><th>Kỹ thuật</th></tr></thead>
  <tbody>
    <tr><td>Chia dữ liệu, máy khác cấu hình</td><td>Consistent hashing + virtual node</td></tr>
    <tr><td>Không mất dữ liệu</td><td>Sao N bản lên N máy kế tiếp trên vòng, đặt ở nhiều data center</td></tr>
    <tr><td>Chỉnh mức nhất quán</td><td>Quorum: W + R &gt; N thì đọc luôn thấy bản mới (hay dùng N = 3, W = R = 2)</td></tr>
    <tr><td>Hai bản ghi xung đột</td><td>Vector clock phát hiện, client tự gộp</td></tr>
    <tr><td>Phát hiện máy chết</td><td>Gossip: các máy trao đổi heartbeat với nhau</td></tr>
    <tr><td>Máy chết tạm thời</td><td>Sloppy quorum + hinted handoff: máy khác giữ hộ rồi trả lại</td></tr>
    <tr><td>Bản sao lệch lâu dài</td><td>Merkle tree: so hash từ gốc xuống, chỉ đồng bộ phần khác</td></tr>
    <tr><td>Đường ghi / đọc</td><td>Ghi: commit log → bộ nhớ → SSTable. Đọc: bộ nhớ → bloom filter → SSTable</td></tr>
  </tbody>
</table>

<h2>Chương 7 · Sinh ID duy nhất</h2>
<table class="compare">
  <thead><tr><th>Cách</th><th>Mạnh</th><th>Yếu</th></tr></thead>
  <tbody>
    <tr><td>Nhiều master, tăng theo bước k</td><td>Dùng DB có sẵn</td><td>Khó thêm máy, ID không tăng theo thời gian</td></tr>
    <tr><td>UUID</td><td>Không cần phối hợp</td><td>128 bit, không phải số, không sắp theo thời gian</td></tr>
    <tr><td>Ticket server</td><td>ID số, dễ làm</td><td>Điểm hỏng duy nhất</td></tr>
    <tr><td class="yes">Snowflake 64 bit</td><td>Sắp theo thời gian, phân tán</td><td>Phụ thuộc đồng hồ các máy (NTP)</td></tr>
  </tbody>
</table>
<div class="tiles">
  <div class="tile"><span class="k">dấu</span><span class="v">1 bit</span><span class="u">luôn 0</span></div>
  <div class="tile" data-level="good"><span class="k">timestamp</span><span class="v">41 bit</span><span class="u">ms, dùng được ~69 năm</span></div>
  <div class="tile"><span class="k">DC + máy</span><span class="v">5 + 5 bit</span><span class="u">32 × 32 máy</span></div>
  <div class="tile"><span class="k">sequence</span><span class="v">12 bit</span><span class="u">4096 ID / ms / máy</span></div>
</div>

<h2>Chương 8 · Rút gọn URL</h2>
<div class="tiles">
  <div class="tile" data-level="good"><span class="k">7 ký tự base 62</span><span class="v">≈ 3.5 nghìn tỷ</span><span class="u">62<sup>7</sup> mã khác nhau</span></div>
</div>
<table class="compare">
  <thead><tr><th>Lựa chọn</th><th>Được</th><th>Mất</th></tr></thead>
  <tbody>
    <tr><td>Redirect 301 (vĩnh viễn)</td><td>Trình duyệt nhớ, server đỡ tải</td><td>Không đếm được lượt click</td></tr>
    <tr><td>Redirect 302 (tạm thời)</td><td>Mọi click đi qua server, phân tích được</td><td>Tải server cao hơn</td></tr>
    <tr><td>Hash rồi cắt ngắn</td><td>Độ dài cố định, không cần bộ sinh ID</td><td>Va chạm, phải kiểm tra (bloom filter giúp)</td></tr>
    <tr><td>Base 62 từ ID duy nhất</td><td>Không va chạm</td><td>Cần bộ sinh ID; mã tiếp theo đoán được</td></tr>
  </tbody>
</table>

<h2>Chương 9 · Web crawler</h2>
<ul class="takeaways">
  <li>Duyệt theo chiều rộng (BFS), nhưng qua <b>URL frontier</b> thay vì một hàng đợi FIFO đơn.</li>
  <li><b>Lịch sự</b>: mỗi host một hàng đợi, một worker, có khoảng nghỉ giữa hai lần tải.</li>
  <li><b>Ưu tiên</b> theo độ quan trọng (PageRank, traffic); <b>tươi mới</b>: tải lại trang hay đổi thường hơn.</li>
  <li>Khử trùng: nội dung so bằng hash, URL đã thấy dùng bloom filter hoặc bảng hash.</li>
  <li>Tôn trọng robots.txt (có cache), tránh spider trap bằng giới hạn độ dài URL, cache DNS, đặt crawler gần host, timeout ngắn.</li>
</ul>
<div class="callout callout--tip"><span class="callout__icon" data-icon="tip"></span><div><div class="callout__title">Ước lượng mẫu</div><p>1 tỷ trang mỗi tháng ≈ 400 trang mỗi giây, đỉnh khoảng 800.</p></div></div>

<h2>Chương 10 · Hệ thống thông báo</h2>
<table class="plain">
  <thead><tr><th>Kênh</th><th>Đi qua</th></tr></thead>
  <tbody>
    <tr><td>Push iOS</td><td>APNs</td></tr>
    <tr><td>Push Android</td><td>FCM</td></tr>
    <tr><td>SMS</td><td>Nhà cung cấp SMS (Twilio, Nexmo…)</td></tr>
    <tr><td>Email</td><td>Dịch vụ email (SendGrid, Mailchimp…)</td></tr>
  </tbody>
</table>
<ul class="takeaways">
  <li>Mỗi kênh một queue và nhóm worker riêng: một nhà cung cấp lỗi không kéo kênh khác theo.</li>
  <li>Lưu log thông báo và retry khi lỗi; gửi ít nhất một lần, khử trùng bằng event ID.</li>
  <li>Template, tôn trọng cài đặt tắt thông báo, giới hạn tần suất, xác thực bằng appKey / appSecret, theo dõi từng chặng.</li>
</ul>

<h2>Chương 11 · News feed</h2>
<table class="compare">
  <thead><tr><th>Mô hình</th><th>Được</th><th>Mất</th></tr></thead>
  <tbody>
    <tr><td>Fanout on write (push)</td><td>Feed dựng sẵn, đọc rất nhanh</td><td>Người nhiều follower làm ghi bùng nổ; tốn công cho người ít đăng nhập</td></tr>
    <tr><td>Fanout on read (pull)</td><td>Không phí cho người không vào; không có vấn đề người nổi tiếng</td><td>Đọc chậm vì dựng feed lúc mở</td></tr>
    <tr><td class="yes">Kết hợp</td><td>Push cho đa số, pull cho người nổi tiếng</td><td>Hai đường code cần duy trì</td></tr>
  </tbody>
</table>
<p>Cache feed chỉ giữ cặp ID (bài, tác giả), rồi ghép nội dung từ các cache khác: nội dung bài, quan hệ, hành động (like, reply), bộ đếm.</p>

<h2>Chương 12 · Chat</h2>
<table class="plain">
  <thead><tr><th>Nhu cầu</th><th>Lựa chọn</th></tr></thead>
  <tbody>
    <tr><td>Gửi và nhận tức thì</td><td>WebSocket: một kết nối hai chiều, giữ lâu (hơn polling và long polling)</td></tr>
    <tr><td>Đăng nhập, hồ sơ, nhóm</td><td>HTTP qua API stateless</td></tr>
    <tr><td>Lịch sử tin nhắn</td><td>Key-value store: co giãn ngang, đọc nhanh, hợp dữ liệu khổng lồ ít đọc lại</td></tr>
    <tr><td>Thứ tự tin nhắn</td><td>Message ID tăng dần: Snowflake hoặc bộ đếm riêng theo từng kênh</td></tr>
    <tr><td>Nhóm nhỏ</td><td>Mỗi thành viên một hàng đợi đồng bộ, tin được chép vào từng hàng đợi</td></tr>
    <tr><td>Online / offline</td><td>Heartbeat định kỳ; quá x giây im lặng thì coi là offline; báo bạn bè qua pub/sub</td></tr>
    <tr><td>Chọn chat server</td><td>Service discovery (ví dụ Zookeeper)</td></tr>
  </tbody>
</table>
<div class="callout callout--warn"><span class="callout__icon" data-icon="warn"></span><div><div class="callout__title">Đánh đổi</div><p>Chat server giữ kết nối nên là stateful. Một máy chết thì rất nhiều client phải nối lại sang máy khác.</p></div></div>

<h2>Chương 13 · Gợi ý tìm kiếm</h2>
<ul class="takeaways">
  <li><b>Trie</b>, giới hạn độ dài prefix, và <b>cache sẵn top k</b> ở mỗi node: tra cứu gần O(1). Đổi lại tốn bộ nhớ.</li>
  <li><b>Thu thập dữ liệu</b> tách khỏi truy vấn: log → gộp → worker dựng trie theo lịch (ví dụ hằng tuần) → trie DB → trie cache.</li>
  <li><b>Truy vấn</b>: AJAX, cache ở trình duyệt, chỉ log một phần request.</li>
  <li>Lớp lọc bỏ gợi ý độc hại. Shard theo ký tự đầu, kèm bảng ánh xạ shard để chống lệch tải.</li>
  <li>Muốn bắt từ khoá nóng theo thời gian thực: cần xử lý luồng (stream processing).</li>
</ul>

<h2>Chương 14 · YouTube</h2>
<div class="tiles">
  <div class="tile" data-level="warn"><span class="k">lưu mới mỗi ngày</span><span class="v">~150 TB</span><span class="u">5 triệu DAU, 10% đăng 300 MB</span></div>
  <div class="tile" data-level="bad"><span class="k">tiền CDN mỗi ngày</span><span class="v">~$150K</span><span class="u">5 lượt xem × 0.3 GB × $0,02/GB</span></div>
</div>
<table class="compare">
  <thead><tr><th>Lựa chọn</th><th>Vì sao</th><th>Cái giá</th></tr></thead>
  <tbody>
    <tr><td>Thuê blob storage và CDN</td><td>Tự xây quá khó và đắt</td><td>Tiền băng thông CDN rất lớn</td></tr>
    <tr><td>Transcode theo DAG</td><td>Mỗi video một pipeline, chạy song song</td><td>Cần scheduler và resource manager</td></tr>
    <tr><td>Client cắt video theo GOP</td><td>Upload song song, đứt mạng thì gửi tiếp</td><td>Client cũ không làm được, server phải cắt hộ</td></tr>
    <tr><td>Pre-signed URL</td><td>Chỉ ghi đúng chỗ, upload thẳng vào kho</td><td>Phải ký và quản lý hạn dùng</td></tr>
    <tr><td>Chỉ video hot lên CDN</td><td>Lượt xem có đuôi dài</td><td>Video ít xem phát từ server của mình</td></tr>
  </tbody>
</table>

<h2>Chương 15 · Google Drive</h2>
<div class="tiles">
  <div class="tile" data-level="warn"><span class="k">dung lượng cấp</span><span class="v">500 PB</span><span class="u">50 triệu tài khoản × 10 GB</span></div>
  <div class="tile"><span class="k">QPS upload</span><span class="v">~240</span><span class="u">đỉnh khoảng 480</span></div>
</div>
<table class="compare">
  <thead><tr><th>Lựa chọn</th><th>Vì sao</th><th>Cái giá</th></tr></thead>
  <tbody>
    <tr><td>Block ~4 MB + delta sync</td><td>Chỉ gửi phần đã đổi</td><td>Thêm block server, metadata cho từng block</td></tr>
    <tr><td>Nén và mã hoá ở block server</td><td>Logic nằm một chỗ, client không can thiệp được</td><td>File đi thêm một chặng</td></tr>
    <tr><td>SQL cho metadata</td><td>ACID, nhất quán mạnh</td><td>Phải tự shard khi lớn</td></tr>
    <tr><td>Long polling</td><td>Thông báo một chiều, thưa</td><td>Server chết thì rất nhiều kết nối phải nối lại</td></tr>
    <tr><td>Bản tới trước thắng</td><td>Luật đơn giản</td><td>Người tới sau tự gộp hai bản</td></tr>
    <tr><td>Khử trùng, giới hạn phiên bản, cold storage</td><td>Lịch sử không làm phình dung lượng</td><td>Mở file cũ chậm hơn</td></tr>
  </tbody>
</table>

<h2>Câu hỏi luôn nên tự hỏi</h2>
<ul class="takeaways">
  <li>Điểm hỏng duy nhất nằm ở đâu?</li>
  <li>Đọc nhiều hay ghi nhiều? Cần nhất quán mạnh hay chấp nhận nhất quán dần?</li>
  <li>Cái gì cache được, cái gì đẩy vào queue được?</li>
  <li>Tăng tải 10 lần thì cái gì gãy trước?</li>
</ul>
`
})
