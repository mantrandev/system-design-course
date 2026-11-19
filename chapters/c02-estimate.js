CH({
  id: 'c02', mod: 1, num: '2', title: 'Ước lượng nhanh trên mặt sau phong bì',
  subtitle: 'Vài giả định, vài con số thuộc lòng, và một quy trình tính nhẩm có thứ tự.',
  minutes: 14, level: 'Cơ bản',
  legend: [['req', 'request'], ['res', 'response'], ['ping', 'đọc RAM'], ['slow', 'đĩa / mạng xa'], ['write', 'ghi ảnh'], ['msg', 'dữ liệu đã nén']],
  goals: [
    ['Đổi đơn vị bằng luỹ thừa của 2', 2],
    ['Thuộc các mốc độ trễ quan trọng', 3],
    ['Hiểu availability, SLA và số 9', 5],
    ['Tính DAU, QPS và QPS đỉnh', 7],
    ['Ước lượng lưu trữ, cache, số máy', 9],
    ['Làm tròn, ghi giả định, ghi đơn vị', 10]
  ],
  scene: {
    chips: [
      { id: 'dau', label: 'DAU' },
      { id: 'qps', label: 'QPS đỉnh' },
      { id: 'store', label: 'Lưu trữ 5 năm' },
      { id: 'srv', label: 'Máy chủ' }
    ],
    nodes: {
      users: { kind: 'device', at: [-6.5, 12.5], size: [4.6, 3.8, 0.9], label: 'người dùng' },
      lb: { kind: 'box', at: [-1.5, 7.5], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      web1: { kind: 'box', at: [-3.5, -2.5], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web', lines: 2 },
      web2: { kind: 'box', at: [2.5, 3.5], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web', lines: 2 },
      web3: { kind: 'box', at: [8.5, 9.5], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web', lines: 2, noteAt: 'right' },
      cache: { kind: 'box', at: [-2, -12], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Cache', sub: 'RAM' },
      disk: { kind: 'cyl', at: [10, -4], r: 1.5, h: 2.4, tone: 'purple', label: 'kho ảnh' },
      dc2: { kind: 'box', at: [-13.5, -0.5], size: [3, 3, 1.4], tone: 'slab', title: 'DC xa' }
    },
    links: {
      a: { from: 'users', to: 'web1' },
      u: { from: 'users', to: 'lb' },
      l1: { from: 'lb', to: 'web1' },
      l2: { from: 'lb', to: 'web2' },
      l3: { from: 'lb', to: 'web3' },
      c: { from: 'web1', to: 'cache' },
      d: { from: 'web1', to: 'disk' },
      d2: { from: 'web2', to: 'disk' },
      x: { from: 'web1', to: 'dc2', style: 'dashed' }
    },
    steps: [
      {
        short: 'Vì sao', title: 'Tính nhẩm để chọn đúng thiết kế', chapter: ['Bắt đầu', 'sand'],
        body: '<p><span class="term">Back-of-the-envelope estimation</span> (ước lượng trên mặt sau phong bì) là tính nhẩm từ vài giả định và vài con số hiệu năng nên thuộc lòng. Mục đích: biết thiết kế nào chịu nổi yêu cầu trước khi vẽ chi tiết.</p><p>Không cần số chính xác, chỉ cần đúng <b>bậc độ lớn</b>: 10 máy hay 1 000 máy, 1 TB hay 1 PB. Nền tảng gồm ba thứ: luỹ thừa của 2, bảng độ trễ, và các con số availability.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Sai 20% thì không sao. Sai một bậc độ lớn là chọn sai kiến trúc.' },
        show: ['users', 'web1', 'cache', 'disk'], focus: ['web1'],
        flows: [{ on: 'a' }, { on: 'd' }, { on: 'd', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }],
        chips: { dau: ['—'], qps: ['—'], store: ['—'], srv: ['—'] }
      },
      {
        short: 'Đơn vị', title: 'Luỹ thừa của 2: đơn vị dữ liệu', chapter: ['Nền tảng', 'blue'],
        body: '<p>1 byte = 8 bit, một ký tự ASCII chiếm 1 byte. Mỗi bậc đơn vị lớn gấp 2<sup>10</sup> = 1 024 lần, coi như 1 000:</p><table class="compare"><thead><tr><th>Luỹ thừa</th><th>Xấp xỉ</th><th>Đơn vị</th></tr></thead><tbody><tr><td>2<sup>10</sup></td><td>nghìn</td><td>KB</td></tr><tr><td>2<sup>20</sup></td><td>triệu</td><td>MB</td></tr><tr><td>2<sup>30</sup></td><td>tỷ</td><td>GB</td></tr><tr><td>2<sup>40</sup></td><td>nghìn tỷ</td><td>TB</td></tr><tr><td>2<sup>50</sup></td><td>triệu tỷ</td><td>PB</td></tr></tbody></table>',
        callout: { kind: 'tip', title: 'Mẹo nhân', text: '1 triệu bản ghi × 1 KB = 1 GB. Cộng số mũ thay vì nhân từng chữ số.' },
        focus: ['disk'], notes: { disk: ['1 PB ≈ 10^15 byte', 'info'] },
        flows: [{ on: 'a' }, { on: 'd', kind: 'write' }, { on: 'a', kind: 'res', back: true }]
      },
      {
        short: 'Độ trễ', title: 'Những mốc độ trễ nên thuộc', chapter: ['Nền tảng', 'blue'],
        body: '<p>1 ms = 1 000 µs = 1 000 000 ns. Các mốc dưới đây do Jeff Dean (Google) công bố năm 2010. Máy giờ nhanh hơn, nhưng tỉ lệ giữa các mốc vẫn đúng.</p><table class="compare"><thead><tr><th>Thao tác</th><th>Thời gian</th></tr></thead><tbody><tr><td>Đọc RAM</td><td>100 ns</td></tr><tr><td>Nén 1 KB bằng thuật toán nhanh</td><td>3 µs</td></tr><tr><td>Đọc tuần tự 1 MB từ RAM</td><td>250 µs</td></tr><tr><td>Đi-về trong cùng data center</td><td>0.5 ms</td></tr><tr><td>Seek đĩa cứng</td><td>10 ms</td></tr><tr><td>Đọc tuần tự 1 MB từ đĩa</td><td>20 ms</td></tr><tr><td>Gói tin đi-về liên lục địa</td><td>150 ms</td></tr></tbody></table>',
        show: ['dc2'], focus: ['cache', 'disk', 'dc2'],
        notes: { disk: ['seek · 10 ms', 'bad'], cache: ['RAM · 100 ns', 'ok'], dc2: ['đi-về · 150 ms', 'bad'] },
        flows: [{ on: 'c', kind: 'ping', ms: 520 }, { on: 'c', kind: 'res', back: true, ms: 520 }, { on: 'd', kind: 'slow', ms: 1600 }, { on: 'd', kind: 'res', back: true, ms: 1600 }, { on: 'x', kind: 'slow', ms: 2400 }, { on: 'x', kind: 'res', back: true, ms: 2400 }]
      },
      {
        short: 'Rút ra', title: 'Đọc bảng độ trễ thành quyết định', chapter: ['Nền tảng', 'blue'],
        body: '<p><b>RAM nhanh, đĩa chậm.</b> Đọc RAM nhanh hơn một lần seek đĩa khoảng 100 000 lần. Dữ liệu nóng nên nằm trong cache; tránh đọc ngẫu nhiên trên đĩa.</p><p><b>Nén rẻ, mạng đắt.</b> Nén vài KB chỉ tốn vài µs, nên nén trước khi gửi qua internet. <b>Đi xa thì chậm:</b> một vòng liên lục địa mất 150 ms, gấp 300 lần một vòng trong cùng data center.</p>',
        focus: ['cache', 'dc2'],
        notes: { disk: ['tránh seek', 'warn'], dc2: ['nén rồi mới gửi', 'ok'] },
        flows: [{ on: 'c', kind: 'ping', ms: 520 }, { on: 'c', kind: 'res', back: true, ms: 520 }, { on: 'x', kind: 'msg', ms: 1800 }, { on: 'x', kind: 'res', back: true, ms: 1800 }]
      },
      {
        short: 'Số 9', title: 'Availability và SLA: đếm số 9', chapter: ['Nền tảng', 'blue'],
        body: '<p><span class="term">Availability</span> (độ sẵn sàng) là phần trăm thời gian hệ thống phục vụ được. <span class="term">SLA</span> (cam kết mức dịch vụ) ghi con số đó thành hợp đồng với khách hàng; các cloud lớn thường cam kết từ 99.9% trở lên.</p><table class="compare"><thead><tr><th>Availability</th><th>Thời gian chết mỗi năm</th></tr></thead><tbody><tr><td>99%</td><td>3.65 ngày</td></tr><tr><td>99.9%</td><td>8.8 giờ</td></tr><tr><td>99.99%</td><td>53 phút</td></tr><tr><td>99.999%</td><td>5.3 phút</td></tr></tbody></table>',
        callout: { kind: 'insight', title: 'Nối tiếp thì nhân', text: 'Web 99.9% gọi DB 99.9%: cả chuỗi chỉ còn khoảng 99.8%. Thêm số 9 cần dự phòng song song.' },
        focus: ['web1'],
        notes: { disk: null, dc2: null, cache: null, web1: ['99.9% · chết 8.8 h/năm', 'warn'] },
        flows: [{ on: 'a' }, { on: 'd' }, { on: 'd', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }]
      },
      {
        short: 'Giả định', title: 'Bài tập: ứng dụng chia sẻ ảnh', chapter: ['Ví dụ', 'violet'],
        body: '<p>Đặt giả định và viết ra (số chỉ để luyện tập):</p><ul><li>250 triệu người dùng mỗi tháng, 40% vào mỗi ngày.</li><li>Mỗi người đăng 1 ảnh và xem 50 ảnh mỗi ngày.</li><li>Ảnh trung bình 500 KB sau khi nén, giữ 5 năm.</li></ul><p>Dòng đầu tiên luôn là <span class="term">DAU</span> (số người dùng hoạt động mỗi ngày): 250M × 40% = <b>100M</b>.</p>',
        hide: ['dc2'], focus: ['users'],
        notes: { web1: null, users: ['100M DAU', 'info'] },
        flows: [[{ on: 'a' }, { on: 'a', ms: 900 }], { on: 'd', kind: 'write' }, { on: 'a', kind: 'res', back: true }],
        chips: { dau: ['100M'] }
      },
      {
        short: 'QPS', title: 'QPS trung bình và giờ cao điểm', chapter: ['Ví dụ', 'violet'],
        body: '<p><span class="term">QPS</span> (query per second) là số request mỗi giây. Một ngày có 86 400 giây; làm tròn thành 10<sup>5</sup> cho dễ chia.</p><p>Ghi: 100M ảnh ÷ 10<sup>5</sup> ≈ <b>1K QPS</b>. Đọc gấp 50 lần: ≈ <b>50K QPS</b>. Giờ cao điểm lấy gấp đôi trung bình: ~2K ghi và <b>~100K đọc</b>. Đọc áp đảo ghi, nên cache sẽ là trọng tâm.</p>',
        focus: ['web1'],
        notes: { users: null, web1: ['ghi 1K/s · đọc 50K/s', 'info'] },
        flows: [[{ on: 'a' }, { on: 'c', kind: 'ping' }], [{ on: 'a' }, { on: 'c', kind: 'res', back: true }], [{ on: 'a' }, { on: 'd', kind: 'write' }], { on: 'a', kind: 'res', back: true }],
        chips: { qps: ['~100K đọc', 'warn'] }
      },
      {
        short: 'Lưu trữ', title: 'Dung lượng cho 5 năm', chapter: ['Ví dụ', 'violet'],
        body: '<p>Mỗi ngày: 100M ảnh × 500 KB = 5 × 10<sup>13</sup> byte = <b>50 TB</b>. Metadata (id, chủ ảnh, thời gian) cỡ 1 KB mỗi ảnh, chỉ 100 GB/ngày, bỏ qua được.</p><p>5 năm: 50 TB × 365 × 5 ≈ 50 TB × 1 800 = <b>~90 PB</b>. Giữ 3 bản sao thì thành ~270 PB. Con số này buộc ta dùng object storage thay vì nhét ảnh vào database.</p>',
        focus: ['disk'],
        notes: { web1: null, disk: ['+50 TB mỗi ngày', 'warn'] },
        flows: [{ on: 'a' }, { on: 'd', kind: 'write' }, { on: 'd', kind: 'res', back: true }, { on: 'a', kind: 'res', back: true }],
        chips: { store: ['~90 PB', 'bad'] }
      },
      {
        short: 'Cache, máy', title: 'Cache và số web server', chapter: ['Ví dụ', 'violet'],
        body: '<p>Quy tắc 80/20: khoảng 20% ảnh nhận phần lớn lượt xem. Giữ 20% ảnh mới mỗi ngày trong RAM: 0.2 × 50 TB = 10 TB, tức ~40 máy cache 256 GB.</p><p>Giả sử một web server chịu ~5K QPS. Đỉnh 100K QPS cần 20 máy; cộng phần dư cho máy hỏng và tăng trưởng: <b>~30 máy</b>, đặt sau load balancer.</p>',
        show: ['lb', 'web2', 'web3'], focus: ['cache', 'web1', 'web2', 'web3'],
        linkStyle: { a: 'hidden' },
        notes: { disk: null, cache: ['10 TB · ~40 máy', 'warn'], web3: ['× ~30 máy', 'info'] },
        flows: [{ on: 'u' }, [{ on: 'l1' }, { on: 'l2' }, { on: 'l3' }], [{ on: 'c', kind: 'ping' }, { on: 'd2' }], [{ on: 'c', kind: 'res', back: true }, { on: 'd2', kind: 'res', back: true }], { on: 'u', kind: 'res', back: true }],
        chips: { srv: ['~30 web', 'good'] }
      },
      {
        short: 'Mẹo', title: 'Tính sao cho gọn trong buổi phỏng vấn', chapter: ['Ví dụ', 'violet'],
        body: '<p>Người phỏng vấn chấm <b>cách bạn tính</b>, không chấm đáp số. Làm tròn mạnh tay: 86 400 thành 10<sup>5</sup>, 365 × 5 thành 1 800. Viết giả định lên bảng để quay lại khi cần.</p><p>Luôn ghi đơn vị: chữ "5" là 5 KB hay 5 MB? Luyện trước các phép hay gặp: QPS, QPS đỉnh, lưu trữ, cache, số máy.</p>',
        callout: { kind: 'tip', title: 'Nghĩ thành tiếng', text: 'Nói to từng dòng. Giả định nào sai, người phỏng vấn sửa ngay và bạn chỉ cần tính lại một dòng.' },
        focus: [], notes: { cache: null, web3: null },
        flows: [{ on: 'u' }, [{ on: 'l1' }, { on: 'l2' }], [{ on: 'c', kind: 'ping' }, { on: 'd2', kind: 'write' }], [{ on: 'l1', kind: 'res', back: true }, { on: 'l2', kind: 'res', back: true }], { on: 'u', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'Bộ đồ nghề ước lượng', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>2<sup>10</sup> ≈ 10<sup>3</sup>: KB, MB, GB, TB, PB cách nhau 1 000 lần.</li><li>RAM 100 ns, trong data center 0.5 ms, seek đĩa 10 ms, liên lục địa 150 ms.</li><li>Tránh seek đĩa; nén trước khi gửi xa.</li><li>Thêm một số 9 là giảm thời gian chết 10 lần; 99.99% ≈ 53 phút/năm.</li><li>Thứ tự: giả định → DAU → QPS → QPS đỉnh → lưu trữ → cache → số máy.</li><li>Làm tròn, ghi giả định, ghi đơn vị.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Khung 4 bước để đi hết một buổi phỏng vấn system design.' },
        focus: [],
        flows: [{ on: 'u' }, { on: 'l1' }, { on: 'c', kind: 'ping' }, { on: 'c', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'u', kind: 'res', back: true }]
      }
    ]
  }
})
