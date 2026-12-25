import type { ProductDocs } from '../../types';

export const sunbeamDocsVi: ProductDocs = {
  productId: 'sunbeam',
  groups: [
    {
      label: 'Bắt đầu',
      pages: [
        {
          slug: 'quick-start',
          title: 'Bắt đầu nhanh',
          lead: 'Tải lên ảnh chụp hoặc bản quét phiếu trắc nghiệm kèm file CSV đáp án để nhận về điểm số và đáp án đã nhận diện dưới dạng JSON.',
          blocks: [
            { type: 'h2', id: 'how-it-works', text: 'Cách hoạt động' },
            {
              type: 'p',
              text: 'Sunbeam là **OMR Vision API** viết bằng Java 25, Spring Boot, OpenCV (JavaCV) và Tesseract OCR. Hệ thống xử lý tốt cả bản scan phẳng lẫn ảnh chụp điện thoại bị nghiêng hoặc có bóng đổ.',
            },
            { type: 'h2', id: 'prerequisites', text: '1. Chuẩn bị môi trường' },
            {
              type: 'table',
              headers: ['Yêu cầu', 'Phiên bản'],
              rows: [
                ['JDK', '25+'],
                ['Tesseract OCR', '5.x (cài trên hệ điều hành)'],
              ],
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Cài Tesseract & copy dữ liệu ngôn ngữ (Ubuntu/Debian)',
              code: `sudo apt install tesseract-ocr tesseract-ocr-vie
mkdir -p tessdata
cp /usr/share/tesseract-ocr/5/tessdata/vie.traineddata tessdata/
cp /usr/share/tesseract-ocr/5/tessdata/eng.traineddata tessdata/`,
            },
            { type: 'h2', id: 'run', text: '2. Khởi chạy server' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Chạy tại http://localhost:8080',
              code: './mvnw spring-boot:run',
            },
            { type: 'h2', id: 'verify', text: '3. Kiểm tra bằng bộ ảnh mẫu' },
            {
              type: 'p',
              text: 'Repo có sẵn 5 phiếu trắc nghiệm thật trong `data/` (ảnh scan phẳng, ảnh chụp nghiêng, thiếu sáng và tô đúp).',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Chạy test suite',
              code: './mvnw test',
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Xem ảnh debug trực quan',
              text: 'Sau khi chạy `./mvnw test`, mở `data/debug/` để xem lưới nhận diện — các ô tô đã phát hiện được tô nổi màu xanh lá.',
            },
          ],
        },
      ],
    },
    {
      label: 'Tham chiếu',
      pages: [
        {
          slug: 'api-reference',
          title: 'API & Pipeline',
          lead: 'Gửi ảnh phiếu và file CSV đáp án tới `POST /api/v1/grade` để nhận kết quả chấm.',
          blocks: [
            { type: 'h2', id: 'endpoint', text: 'POST /api/v1/grade' },
            {
              type: 'p',
              text: 'Gửi request `multipart/form-data` với 2 trường:',
            },
            {
              type: 'table',
              headers: ['Trường', 'Định dạng', 'Mô tả'],
              rows: [
                ['image', 'JPEG / PNG', 'Ảnh chụp hoặc bản scan phiếu trả lời'],
                ['answers', 'CSV', 'Bảng đáp án có cột `questionNumber,correctAnswer`'],
              ],
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Ví dụ answers.csv',
              code: `questionNumber,correctAnswer
1,B
2,B
3,C
4,D`,
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Gọi API bằng curl',
              code: `curl -s -X POST http://localhost:8080/api/v1/grade \\
  -F "image=@data/test_1.jpeg" \\
  -F "answers=@/tmp/answers.csv" | python3 -m json.tool`,
            },
            {
              type: 'code',
              lang: 'json',
              title: 'Ví dụ JSON trả về',
              code: `{
  "studentName": "BA",
  "className": "",
  "score": 10.0,
  "correctCount": 40,
  "totalQuestions": 40,
  "incorrectQuestions": [],
  "studentAnswers": {
    "1": "B",
    "2": "B",
    "3": "C"
  }
}`,
            },
            { type: 'h2', id: 'pipeline', text: 'Quy trình chấm bài (5 bước)' },
            {
              type: 'ol',
              items: [
                '**Căn thẳng ảnh (`alignImage`)**: tìm đường viền phiếu và warp perspective về khung `1000×1400`.',
                '**Cân bằng ánh sáng**: dùng Gaussian adaptive thresholding để giảm ảnh hưởng bóng đổ.',
                '**Đọc ô tô (`extractAnswers`)**: đo `meanIntensity` từng ô để phân biệt ô tô và ô trống.',
                '**Đọc thông tin học sinh (`TesseractOCR`)**: chạy OCR ở vùng viết tay để lấy tên và lớp.',
                '**Chấm điểm (`GradingService`)**: đối chiếu với file CSV đáp án và trả JSON.',
              ],
            },
            { type: 'h2', id: 'stack', text: 'Công nghệ sử dụng' },
            {
              type: 'ul',
              items: [
                'Java 25 / Spring Boot 4.0.x',
                'JavaCV 1.5.10 (OpenCV bindings)',
                'Tess4j 5.11.0 (Tesseract OCR)',
                'OpenCSV 5.9 & Lombok',
              ],
            },
          ],
        },
      ],
    },
  ],
};
