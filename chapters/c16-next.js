CH({
  id: 'c16', mod: 5, num: '16', title: 'Học tiếp ở đâu',
  subtitle: 'Khoá học dừng ở đây, việc học thì chưa. Đọc kiến trúc của hệ thống thật là đường tắt nhanh nhất.',
  tags: [['Đọc thêm', 'blue']],
  html: `
<h2>Lối tắt: học từ hệ thống thật</h2>
<p>Thiết kế tốt cần nhiều năm tích luỹ. Cách rút ngắn là đọc xem các công ty lớn đã giải bài toán của họ thế nào. Gặp công nghệ nào, hỏi ngay một câu: <b>nó sinh ra để giải vấn đề gì?</b> Rồi nối nó với một khối xây dựng đã học trong khoá.</p>
<div class="tiles">
  <div class="tile" data-level="good"><span class="k">mỗi tuần</span><span class="v">1 case</span><span class="u">đọc một kiến trúc thật</span></div>
  <div class="tile"><span class="k">mỗi case</span><span class="v">1 sơ đồ</span><span class="u">tự vẽ lại từ trí nhớ</span></div>
  <div class="tile" data-level="warn"><span class="k">trước phỏng vấn</span><span class="v">1 blog</span><span class="u">của chính công ty đó</span></div>
</div>
<div class="callout callout--insight"><span class="callout__icon" data-icon="insight"></span><div><div class="callout__title">Nguyên lý lặp lại, công cụ thay đổi</div><p>Tên công cụ đổi theo năm. Các nguyên lý thì lặp lại ở mọi hệ thống: tách tầng, sao chép, chia nhỏ dữ liệu, xử lý bất đồng bộ, cache. Học nguyên lý trước, công cụ sau.</p></div></div>

<h2>Hệ thống thật, xếp theo chủ đề</h2>
<p>Các bài viết và bài báo dưới đây đều tìm được bằng tên. Cột cuối là chương trong khoá nên ôn lại trước khi đọc.</p>
<table class="compare">
  <thead><tr><th>Chủ đề</th><th>Nên đọc về</th><th>Ôn chương</th></tr></thead>
  <tbody>
    <tr><td>Feed và timeline</td><td>Facebook Timeline (phi chuẩn hoá dữ liệu), Facebook Multifeed, timeline của Twitter, kiến trúc Instagram và Pinterest</td><td>1, 11</td></tr>
    <tr><td>Lưu trữ phân tán</td><td>Google File System, Bigtable, Amazon Dynamo, Facebook TAO cho đồ thị xã hội, Haystack cho kho ảnh</td><td>5, 6</td></tr>
    <tr><td>Cache cỡ lớn</td><td>Cách Facebook mở rộng Memcache</td><td>1, 11</td></tr>
    <tr><td>Nhắn tin thời gian thực</td><td>Facebook Chat viết bằng Erlang, kiến trúc WhatsApp</td><td>12</td></tr>
    <tr><td>Video, gợi ý, thử nghiệm</td><td>Toàn cảnh stack của Netflix, hệ gợi ý Netflix, nền tảng A/B test của Netflix, YouTube và Flickr thời đầu</td><td>14</td></tr>
    <tr><td>Đồng bộ file và tài liệu</td><td>Dropbox mở rộng thế nào, Differential Synchronization (nền của Google Docs)</td><td>15</td></tr>
    <tr><td>ID và thời gian thực</td><td>Twitter Snowflake, nền tảng điều phối thời gian thực của Uber</td><td>7</td></tr>
    <tr><td>Lịch sử mở rộng</td><td>Tổng quan kiến trúc Google, Amazon; chặng đường mở rộng của LinkedIn và Twitter</td><td>1</td></tr>
  </tbody>
</table>

<h2>Blog kỹ thuật của các công ty</h2>
<p>Sắp phỏng vấn ở đâu thì đọc blog kỹ thuật của nơi đó. Bạn sẽ biết họ dùng gì, từng vấp ở đâu, và nói chuyện cùng ngôn ngữ với người phỏng vấn. Đọc đều đặn cũng là cách giữ kiến thức luôn mới.</p>
<table class="plain">
  <thead><tr><th>Nhóm</th><th>Ví dụ</th></tr></thead>
  <tbody>
    <tr><td>Nền tảng rất lớn</td><td>Google, Amazon, Meta (Facebook, Instagram), Netflix, LinkedIn, Twitter, Uber</td></tr>
    <tr><td>Sản phẩm phổ biến</td><td>Airbnb, Dropbox, Slack, Shopify, Stripe, Spotify, Pinterest, Reddit, Zoom</td></tr>
    <tr><td>Hạ tầng và công cụ</td><td>GitHub, Docker, Atlassian, Cloudera</td></tr>
    <tr><td>Trang tổng hợp</td><td>High Scalability, System Design Primer trên GitHub</td></tr>
  </tbody>
</table>

<h2>Đọc một case study thế nào</h2>
<ol class="steps">
  <li><b>Tìm ràng buộc.</b> Quy mô bao nhiêu, đọc nhiều hay ghi nhiều, cần nhất quán tới đâu.</li>
  <li><b>Gọi tên khối xây dựng.</b> Cache, queue, sharding, consistent hashing… đã gặp ở bài nào trong khoá.</li>
  <li><b>Ghi lại đánh đổi.</b> Họ chấp nhận mất gì để được gì, và vì sao điều đó hợp với họ.</li>
  <li><b>Tự vẽ lại sơ đồ.</b> Vẽ từ trí nhớ, rồi so với bài gốc xem thiếu gì.</li>
  <li><b>Nói lại trong 2 phút.</b> Giải thích như đang ở buổi phỏng vấn.</li>
</ol>
<div class="callout callout--tip"><span class="callout__icon" data-icon="tip"></span><div><div class="callout__title">Mẹo</div><p>Đọc bài cũ vẫn có ích. Bài viết từ thời một công ty còn nhỏ cho thấy rõ điểm nghẽn nào xuất hiện trước, đúng như trình tự ở chương 1.</p></div></div>

<h2>Mang theo gì</h2>
<ul class="takeaways">
  <li>Luyện đều quan trọng hơn đọc nhiều.</li>
  <li>Với mỗi công nghệ: nó giải vấn đề gì, và cái giá là gì.</li>
  <li>Không có thiết kế hoàn hảo, chỉ có thiết kế hợp với ràng buộc.</li>
  <li>Xem lại trang Ôn tập trước mỗi buổi phỏng vấn.</li>
</ul>
<div class="callout callout--next"><span class="callout__icon" data-icon="next"></span><div><div class="callout__title">Trang tiếp theo</div><p>Bảng ôn tập: con số cần nhớ và lựa chọn chính của từng chương, gọn trên một trang.</p></div></div>
`
})
