const WORDS = {
  step: 'Bước', of: '/', next: 'Tiếp', back: 'Lùi', nextView: 'Bài sau', finish: 'Hoàn thành khoá học',
  changed: 'Thay đổi', inLesson: 'Trong bài này', replay: 'Phát lại', pause: 'Dừng', play: 'Chạy',
  expand: 'Phóng to', collapse: 'Đóng', hintStep: 'bước', hintReplay: 'phát lại', hintPause: 'dừng',
  done: 'Xong bài! Đã lưu tiến độ', steps: 'bước', pages: 'bài', none: 'Không tìm thấy'
}
const SCENES = {}
const MODULES = [
  { title: '01. Nền tảng', folder: 'sand' },
  { title: '02. Khối xây dựng', folder: 'violet' },
  { title: '03. Thiết kế dịch vụ', folder: 'green' },
  { title: '04. Hệ thống lớn', folder: 'blue' },
  { title: '05. Ôn tập', folder: 'orange' }
]
const COURSE = []
const EXERCISES = {}
const CH = c => { COURSE.push(c) }
