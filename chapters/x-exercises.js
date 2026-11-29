Object.assign(EXERCISES, {
  c01: [
    ['Vì sao phải đưa session ra khỏi web server trước khi bật autoscaling?', '<p>Để web tier thành <b>stateless</b>: request nào cũng tới được máy nào.</p><p>Nếu web server nhớ session thì cần sticky session, mọi request của một người phải về đúng máy đó. Thêm, bớt máy hay máy chết đều khó. Đưa session sang kho chung như <code>Redis</code> thì gỡ được ràng buộc này.</p>'],
    ['Ứng dụng đọc nhiều hơn ghi rất nhiều. Bạn đặt bao nhiêu master và replica, và master chết thì sao?', '<p>Một master nhận mọi lệnh ghi, nhiều replica phục vụ đọc. Số replica thường nhiều hơn vì đọc áp đảo.</p><p>Master chết: đẩy một replica lên làm master mới. Đánh đổi là dữ liệu trên replica có thể hơi cũ.</p>'],
    ['Bạn dùng <code>user_id % 3</code> để chia 3 shard. Một tài khoản người nổi tiếng nhận quá nhiều request. Chuyện gì xảy ra và còn vấn đề gì phải tính?', '<p>Shard chứa tài khoản đó thành <b>key nóng</b> và quá tải, trong khi shard khác rảnh.</p><ul><li>Chia lại khi một shard đầy (giải bằng consistent hashing).</li><li>Join giữa các shard khó, thường phải phi chuẩn hoá.</li></ul>']
  ],
  c02: [
    ['Vì sao bảng độ trễ khuyên giữ dữ liệu nóng trong cache?', '<p>Vì đọc RAM (100 ns) nhanh hơn một lần seek đĩa (10 ms) khoảng 100 000 lần.</p><p>Dữ liệu nóng nằm trong RAM thì tránh được đọc ngẫu nhiên trên đĩa.</p>'],
    ['App ảnh có 100M DAU, mỗi người đăng 1 ảnh và xem 50 ảnh mỗi ngày. Tính QPS ghi, QPS đọc và QPS đỉnh.', '<p>Ghi ≈ 1K QPS, đọc ≈ 50K QPS; đỉnh ~2K ghi và ~100K đọc.</p><p>100M ÷ 10<sup>5</sup> giây ≈ 1K. Đọc gấp 50 lần. Giờ cao điểm lấy gấp đôi trung bình. Đọc áp đảo nên cache là trọng tâm.</p>'],
    ['Web 99.9% gọi DB 99.9% nối tiếp. Cả chuỗi còn bao nhiêu, và muốn thêm số 9 thì làm gì?', '<p>Còn khoảng 99.8%, vì nối tiếp thì availability nhân với nhau.</p><p>Muốn thêm số 9 phải có dự phòng song song. Mỗi số 9 thêm vào giảm thời gian chết 10 lần, ví dụ 99.99% ≈ 53 phút/năm.</p>']
  ],
  c03: [
    ['Vì sao lao vào giải ngay khi nghe đề là cờ đỏ?', '<p>Vì đề mơ hồ là cố ý, chưa hiểu yêu cầu thì rất dễ thiết kế sai hệ thống.</p><p>Bước 1 là hỏi để chốt tính năng, quy mô, tăng trưởng và công nghệ sẵn có. Không có câu trả lời thì ghi giả định lên bảng.</p>'],
    ['Trong buổi 45 phút, mỗi bước của khung 4 bước nên chiếm bao lâu?', '<ul><li>Bước 1, hiểu đề, chốt phạm vi: 3–10 phút.</li><li>Bước 2, phác thảo, xin đồng thuận: 10–15 phút.</li><li>Bước 3, đi sâu: 10–25 phút.</li><li>Bước 4, tổng kết: 3–5 phút.</li></ul>'],
    ['Bạn dành 15 phút giảng thuật toán xếp hạng nội bộ của một công ty. Sai ở đâu và nên làm gì?', '<p>Sai vì tốn thời gian mà không chứng minh bạn thiết kế được hệ thống lớn.</p><p>Chọn phần rủi ro nhất, nói vì sao chọn, nêu đánh đổi (ví dụ đẩy feed lúc ghi hay gom lúc đọc), rồi hỏi người phỏng vấn có muốn đi tiếp hướng đó không.</p>']
  ],
  c04: [
    ['Vì sao không đặt rate limiter ở client?', '<p>Vì client không tin được: request dễ bị giả mạo và ta không kiểm soát code client.</p><p>Đặt phía server, thường là middleware trước API hoặc trong API gateway.</p>'],
    ['Luật 100 request/phút với fixed window counter. Client bắn 100 request lúc 0:59 và 100 lúc 1:00. Bao nhiêu request lọt qua, và thuật toán nào sửa được?', '<p>Cả 200 request lọt qua trong 2 giây, vì mỗi cửa sổ đều hợp lệ.</p><p><b>Sliding window log</b> chính xác tuyệt đối nhưng tốn bộ nhớ. <b>Sliding window counter</b> xấp xỉ, rẻ hơn, chỉ 0.003% quyết định sai theo đo của Cloudflare.</p>'],
    ['Bạn chạy 2 limiter, mỗi cái tự đếm trong RAM riêng. Điều gì hỏng và sửa thế nào?', '<p>Không limiter nào thấy đủ số request: client lúc vào limiter 1, lúc vào limiter 2, nên vượt luật.</p><p>Cho mọi limiter dùng chung một <code>Redis</code>. Chống race condition bằng Lua script chạy nguyên khối hoặc sorted set, thay vì lock.</p>']
  ],
  c05: [
    ['Vì sao <code>hash(key) % N</code> gây bão cache miss khi một server chết?', '<p>Vì đổi N làm số dư của gần hết key đổi theo.</p><p>Với 4 server và 8 key, S1 chết thì 6 trên 8 key nhảy sang server khác, không chỉ 2 key của S1. Cache trượt hàng loạt và request dội xuống database.</p>'],
    ['Dùng 100 vnode hay 200 vnode mỗi server? Nêu đánh đổi.', '<p>200 vnode cho tải đều hơn: độ lệch chuẩn khoảng 5% giá trị trung bình, so với khoảng 10% ở 100 vnode.</p><p>Đổi lại phải lưu thông tin của nhiều vnode hơn. Chọn theo nhu cầu cân bằng và bộ nhớ.</p>'],
    ['Thêm S4 vào vòng băm giữa S3 và S0. Key nào phải dời?', '<p>Chỉ các key trong đoạn từ S3 tới S4 chuyển sang S4.</p><p>Tìm bằng cách đi ngược chiều kim đồng hồ từ S4 tới server gần nhất. Phần còn lại của vòng đứng yên; trung bình chỉ khoảng k/n key phải dời.</p>']
  ],
  c06: [
    ['Vì sao thực tế chỉ có hệ CP hoặc AP, không có CA?', '<p>Vì mạng chắc chắn sẽ có lúc đứt, nên Partition tolerance là bắt buộc.</p><p>Khi đứt, phải chọn: CP chặn ghi và trả lỗi (ngân hàng), hoặc AP vẫn phục vụ nhưng có thể trả bản cũ (giỏ hàng, mạng xã hội).</p>'],
    ['Với N = 3, chọn W và R thế nào để nhất quán mạnh? Muốn đọc nhanh thì chỉnh ra sao?', '<p>Cấu hình hay gặp là W = R = 2, vì W + R &gt; N nên nhóm đọc và nhóm ghi luôn chung ít nhất một node có bản mới nhất.</p><p>Đọc nhanh: R = 1, W = N. Ghi nhanh: W = 1, R = N.</p>'],
    ['Bản sao s2 chết tạm thời trong lúc có lệnh ghi. Hệ thống xử lý thế nào để vẫn ghi được?', '<p>Dùng <b>sloppy quorum</b> và <b>hinted handoff</b>.</p><p>Lấy W node còn sống đầu tiên trên vòng; s3 nhận ghi thay kèm ghi chú "của s2". Khi s2 sống lại, s3 trả dữ liệu cho nó. Nếu s2 chết hẳn thì dùng Merkle tree để đồng bộ phần khác.</p>']
  ],
  c07: [
    ['Vì sao UUID không đạt yêu cầu của bài?', '<p>Vì UUID dài 128 bit (cần 64), không tăng theo thời gian, và có cả chữ cái.</p><p>Ưu điểm của nó là mỗi web server tự sinh, không cần phối hợp.</p>'],
    ['Snowflake chia 64 bit thế nào? 41 bit thời gian dùng được bao lâu, và một máy sinh được bao nhiêu ID mỗi ms?', '<p>1 bit dấu + 41 bit thời gian + 5 bit data center + 5 bit máy + 12 bit sequence.</p><p>2^41 − 1 ms ≈ 69 năm. Sequence 12 bit cho 2^12 = 4096 ID mỗi ms, khoảng 4 triệu ID mỗi giây một máy, dư xa mức 10000.</p>'],
    ['Đồng hồ một máy Snowflake bị lùi lại vài giây. Chuyện gì xảy ra và giảm rủi ro bằng gì?', '<p>ID có thể sai thứ tự hoặc trùng, vì thiết kế giả định mọi máy cùng giờ.</p><p>Dùng <code>NTP</code> để kéo đồng hồ các máy về gần nhau.</p>']
  ],
  c08: [
    ['Bạn cần đếm lượt bấm vào link ngắn. Chọn <code>301</code> hay <code>302</code>, vì sao?', '<p>Chọn <code>302</code>.</p><p>Với 302, lần bấm nào cũng ghé server của ta trước nên đếm được lượt bấm và nguồn bấm. 301 để trình duyệt nhớ kết quả và đi thẳng tới trang gốc: giảm tải nhưng mất analytics.</p>'],
    ['Cần 365 tỷ bản ghi trong 10 năm. Alias dài mấy ký tự là đủ?', '<p>7 ký tự.</p><p>Mỗi vị trí có 62 lựa chọn. 62^6 ≈ 56.8 tỷ, chưa đủ; 62^7 ≈ 3500 tỷ, dư cho 365 tỷ.</p>'],
    ['Bạn chọn base 62 từ ID tăng dần. Đối thủ đoán được link kế tiếp. Vì sao, và cách băm có gặp vấn đề này không?', '<p>Vì ID kế tiếp đoán được, nên alias kế tiếp cũng đoán được: rủi ro bảo mật.</p><p>Cách băm (CRC32, MD5, SHA-1 rồi lấy 7 ký tự) không lộ thứ tự, nhưng dễ trùng và phải kiểm tra trùng với DB; Bloom filter giúp bớt lần hỏi DB.</p>']
  ],
  c09: [
    ['Vì sao BFS thuần bằng một hàng đợi FIFO là bất lịch sự?', '<p>Vì link trong một trang phần lớn trỏ về cùng host, nên crawler dồn request vào một site, trông như tấn công DoS.</p><p>Sửa bằng back queue: mỗi hàng chỉ chứa URL của một host, mỗi worker gắn một hàng và nghỉ giữa hai lần tải.</p>'],
    ['1 tỷ trang mỗi tháng, trang trung bình 500 KB, giữ 5 năm. Tính QPS và dung lượng.', '<p>Khoảng 400 trang/s, đỉnh 800; 30 PB cho 5 năm.</p><p>1 tỷ ÷ 30 ngày ÷ 86400 ≈ 400. Mỗi tháng 500 TB; 500 TB × 12 × 5 = 30 PB, nên kho lưu phải phân tán từ đầu.</p>'],
    ['Crawler gặp một site sinh URL vô hạn như <code>/foo/bar/foo/bar/…</code>. Hỏng gì và chặn thế nào?', '<p>Đó là <b>spider trap</b>: crawler lặp mãi trong một site, phí tài nguyên.</p><p>Giới hạn độ dài URL giúp một phần. Site có số trang bất thường thì người kiểm tra tay rồi chặn hoặc thêm luật lọc.</p>']
  ],
  c10: [
    ['Vì sao tách mỗi kênh (push, SMS, email) một queue riêng?', '<p>Để lỗi không lan.</p><p>Twilio sập thì queue SMS dồn lại, còn push và email vẫn chạy bình thường.</p>'],
    ['Có hứa được gửi exactly once không? Nếu không thì giảm trùng bằng gì?', '<p>Không hứa được: worker có thể gửi xong nhưng chết trước khi xác nhận, sự kiện bị gửi lại.</p><p>Giảm trùng bằng dedupe theo <code>event_id</code>: thấy ID rồi thì bỏ, chưa thì gửi.</p>'],
    ['Số sự kiện đang chờ trong queue cứ tăng liên tục. Nghĩa là gì và làm gì?', '<p>Worker xử lý không kịp; thông báo sắp bị trễ.</p><p>Thêm worker trước khi trễ thành vấn đề. Đây là chỉ số quan trọng nhất cần theo dõi.</p>']
  ],
  c11: [
    ['Vì sao feed cache chỉ giữ <code>post_id</code> mà không giữ cả object bài?', '<p>Để RAM không phình quá nhanh.</p><p>Lúc đọc, newsfeed service hydrate: lấy object người dùng và bài viết từ user cache, post cache. Ảnh, video thì client tải thẳng từ CDN.</p>'],
    ['So sánh fanout on write và fanout on read.', '<p>On write (push): đọc rất nhanh, bài hiện tức thì, nhưng người có hàng triệu follower gây hotkey và tốn công cho người ít đăng nhập.</p><p>On read (pull): không phí công, không hotkey, nhưng mở feed chậm.</p>'],
    ['Một người nổi tiếng có hàng triệu follower đăng bài trong hệ thống chỉ dùng push. Chuyện gì xảy ra và bạn đổi gì?', '<p>Một bài sinh hàng triệu lần ghi vào feed cache, hệ thống nghẽn.</p><p>Dùng mô hình lai: đa số đi theo push, riêng người nổi tiếng không fanout; follower pull bài của họ khi mở feed rồi trộn vào.</p>']
  ],
  c12: [
    ['Vì sao chọn WebSocket thay vì long polling cho chat?', '<p>Vì WebSocket là kết nối hai chiều, tồn tại lâu, server đẩy tin xuống bất cứ lúc nào.</p><p>Long polling dở: người gửi, người nhận có thể ở hai server khác nhau; server không biết client rớt mạng; người ít chat vẫn kết nối lại liên tục.</p>'],
    ['1 triệu kết nối đồng thời, mỗi kết nối ~10 KB. Một chat server có đủ không, và có nên chỉ dùng một máy?', '<p>Đủ về RAM: tổng ~10 GB, một máy chứa nổi.</p><p>Nhưng không nên, vì một máy là điểm hỏng duy nhất. Dùng nhiều chat server, service discovery chọn máy cho client.</p>'],
    ['Nhóm chat tăng từ 100 lên 100000 người. Hai cơ chế nào gãy?', '<ul><li>Sync queue: chép tin vào hộp thư của từng người quá đắt.</li><li>Presence: mỗi lần đổi trạng thái sinh 100000 sự kiện; chỉ lấy trạng thái khi mở nhóm hoặc người dùng tự làm mới.</li></ul>']
  ],
  c13: [
    ['Vì sao không cập nhật trie mỗi lần có người tìm?', '<p>Vì việc đó kéo chậm query service, trong khi top gợi ý ít khi đổi.</p><p>Thay vào đó ghi analytics log, aggregator gom theo tuần, worker định kỳ dựng trie mới.</p>'],
    ['10 triệu DAU, mỗi người tìm 10 lần, mỗi lần 20 ký tự. Tính QPS.', '<p>Khoảng 23000 QPS, giờ cao điểm gấp đôi.</p><p>Mỗi phím gõ là một request: 10 triệu × 10 × 20 ÷ 86400 ≈ 23000.</p>'],
    ['Bạn chia trie theo chữ cái đầu đều nhau. Shard chứa chữ s quá tải. Vì sao và sửa thế nào?', '<p>Vì từ bắt đầu bằng s nhiều hơn hẳn x: dữ liệu lệch.</p><p>Dùng shard map manager chia theo phân bố lịch sử, ví dụ riêng s một shard, còn t–z gộp chung một shard.</p>']
  ],
  c14: [
    ['Vì sao không tự xây blob storage hay CDN?', '<p>Vì quá đắt và quá khó; kể cả Netflix cũng thuê cloud.</p><p>Phỏng vấn chấm việc chọn đúng công cụ, không chấm việc tự chế lại.</p>'],
    ['5 triệu người dùng, mỗi người xem 5 video 300 MB, CDN $0,02/GB. Mỗi ngày tốn bao nhiêu tiền CDN?', '<p>Khoảng $150000 mỗi ngày: 5 triệu × 5 × 0.3 GB × $0,02.</p><p>Đây là khoản lớn nhất của hệ thống, nên phải cắt bằng cách dựa trên độ phổ biến.</p>'],
    ['Tiền CDN quá cao. Bạn đổi gì, biết lượt xem có đuôi dài?', '<ul><li>Chỉ video hot nằm trên CDN; còn lại phát từ server lưu trữ của mình.</li><li>Video ít xem giữ ít bản encode; video ngắn encode khi có người xem.</li><li>Video chỉ hot ở một vùng thì không phân phối toàn cầu.</li></ul>']
  ],
  c15: [
    ['Vì sao báo thay đổi bằng long polling mà không dùng WebSocket?', '<p>Vì luồng chỉ một chiều (server → client) và thông báo thưa, không dồn dập.</p><p>Máy offline thì thay đổi chờ trong offline queue, online lại thì kéo về.</p>'],
    ['50 triệu tài khoản, mỗi người 10 GB; 10 triệu người dùng/ngày, mỗi người upload 2 file. Tính dung lượng cấp ra và QPS.', '<p>500 PB cấp ra; khoảng 240 QPS, đỉnh khoảng 480.</p><p>10 triệu × 2 ÷ 86400 ≈ 240. Áp lực nằm ở dung lượng và độ bền, không ở số request.</p>'],
    ['Người dùng sửa vài byte trong một file 10 GB. Nếu không có block server thì sao, và block server giải quyết thế nào?', '<p>Phải gửi lại cả file: tốn băng thông, đồng bộ chậm.</p><p>Block server cắt file thành block tối đa khoảng 4 MB, mỗi block có hash. Delta sync chỉ gửi block đã đổi, đã nén và mã hoá.</p>']
  ]
})
