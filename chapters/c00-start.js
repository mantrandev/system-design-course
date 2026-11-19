CH({
  id: 'c00', mod: 1, crumb: 'Bắt đầu', title: 'Bắt đầu từ đây',
  subtitle: 'Khoá học 15 bài, mỗi bài là một sơ đồ chạy từng bước. Đây là cách học hiệu quả nhất.',
  tags: [['Tiếng Việt', 'blue']],
  html: `
<h2>Học thế nào cho nhanh</h2>
<div class="tiles">
  <div class="tile" data-level="good"><span class="k">bài học</span><span class="v">15</span><span class="u">175 bước, mỗi bài 9–14 bước</span></div>
  <div class="tile"><span class="k">thời lượng</span><span class="v">~4 giờ</span><span class="u">nếu đi hết một lượt</span></div>
  <div class="tile"><span class="k">phạm vi</span><span class="v">16 chương</span><span class="u">theo sách của Alex Xu</span></div>
</div>
<div class="callout callout--insight"><span class="callout__icon" data-icon="insight"></span><div><div class="callout__title">Ý tưởng chính</div><p>Phỏng vấn system design không chấm đáp án đúng. Nó chấm cách bạn đi từ yêu cầu mơ hồ tới một thiết kế có lý do, và cách bạn nói về đánh đổi (trade-off).</p></div></div>
<ol class="steps">
  <li><b>Xem sơ đồ chạy trước khi đọc chữ.</b> Mỗi bước thêm một thành phần; packet chạy trên dây cho thấy chi phí nằm ở đâu.</li>
  <li><b>Đọc khung bên phải.</b> Tiêu đề nói bước này thay đổi gì, ô màu nói điều cần nhớ.</li>
  <li><b>Tự nói lại bằng lời của mình.</b> Trước khi bấm “Tiếp”, thử giải thích vì sao thành phần mới cần có mặt.</li>
  <li><b>Ôn bằng trang “Ôn tập”.</b> Con số cần nhớ và đánh đổi của cả khoá nằm gọn ở một trang.</li>
</ol>

<h2>Bản đồ khoá học</h2>
<table class="compare">
  <thead><tr><th>Phần</th><th>Bài</th><th>Bạn sẽ làm được</th></tr></thead>
  <tbody>
    <tr><td>01. Nền tảng</td><td>Chương 1–3</td><td>Mở rộng một hệ thống từ 1 máy lên hàng triệu người dùng, ước lượng nhanh, đi đúng quy trình phỏng vấn</td></tr>
    <tr><td>02. Khối xây dựng</td><td>Chương 4–7</td><td>Rate limiter, consistent hashing, key-value store, sinh ID duy nhất</td></tr>
    <tr><td>03. Thiết kế dịch vụ</td><td>Chương 8–11</td><td>Rút gọn URL, web crawler, hệ thống thông báo, news feed</td></tr>
    <tr><td>04. Hệ thống lớn</td><td>Chương 12–15</td><td>Chat, gợi ý tìm kiếm, YouTube, Google Drive</td></tr>
    <tr><td>05. Ôn tập</td><td>Chương 16 + tổng hợp</td><td>Đọc tiếp ở đâu, bảng con số và đánh đổi</td></tr>
  </tbody>
</table>

<h2>Phím tắt</h2>
<table class="plain">
  <thead><tr><th>Phím</th><th>Tác dụng</th></tr></thead>
  <tbody>
    <tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>Lùi / tiếp một bước. Hết bước cuối thì sang bài sau.</td></tr>
    <tr><td><kbd>R</kbd></td><td>Phát lại luồng packet của bước hiện tại.</td></tr>
    <tr><td><kbd>Space</kbd></td><td>Dừng / chạy tiếp packet.</td></tr>
    <tr><td><kbd>⌘K</kbd> hoặc <kbd>/</kbd></td><td>Tìm bài, tìm từng bước trong mọi bài.</td></tr>
  </tbody>
</table>

<h2>Ký hiệu trên sơ đồ</h2>
<table class="plain">
  <thead><tr><th>Ký hiệu</th><th>Nghĩa</th></tr></thead>
  <tbody>
    <tr><td><i class="lg"></i> cam</td><td>Request đi tới</td></tr>
    <tr><td><i class="lg lg--res"></i> xanh lá</td><td>Response quay về</td></tr>
    <tr><td><i class="lg lg--slow"></i> vàng</td><td>Request chậm hoặc bị giữ lại</td></tr>
    <tr><td><i class="lg lg--msg"></i> ô vuông</td><td>Message trong hàng đợi, bản ghi dữ liệu</td></tr>
    <tr><td><i class="lg lg--fail">×</i> đỏ</td><td>Request bị từ chối hoặc lỗi</td></tr>
    <tr><td>Khối xanh dương / tím / vàng / xanh lá / cam</td><td>Máy chủ xử lý / lưu trữ / tra cứu và cache / định tuyến / hàng đợi</td></tr>
  </tbody>
</table>
<div class="callout callout--tip"><span class="callout__icon" data-icon="tip"></span><div><div class="callout__title">Mẹo</div><p>Các con số trên chip (người dùng, độ trễ, QPS) là số minh hoạ để thấy xu hướng, không phải số đo của một hệ thống thật.</p></div></div>
`
})
