import type { ProductDocs } from '../types';

export const sunbeamDocs: ProductDocs = {
  productId: 'sunbeam',
  groups: [
    {
      label: 'Getting Started',
      pages: [
        {
          slug: 'quick-start',
          title: 'Quick Start',
          lead: 'Upload a photo or scan of a multiple-choice answer sheet along with an answer key CSV, and get back the graded score and detected answers as JSON.',
          blocks: [
            { type: 'h2', id: 'how-it-works', text: 'How it works' },
            {
              type: 'p',
              text: 'Sunbeam is an **Optical Mark Recognition (OMR)** REST API built with Java 25, Spring Boot, OpenCV (via JavaCV), and Tesseract OCR. It handles both flat scanner images and tilted smartphone photos with uneven lighting or shadows.',
            },
            { type: 'h2', id: 'prerequisites', text: '1. Before you start' },
            {
              type: 'table',
              headers: ['Requirement', 'Version'],
              rows: [
                ['JDK', '25+'],
                ['Tesseract OCR', '5.x (installed natively on your OS)'],
              ],
            },
            {
              type: 'p',
              text: 'Install Tesseract and copy the Vietnamese + English language files into `tessdata/`:',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Ubuntu / Debian setup',
              code: `sudo apt install tesseract-ocr tesseract-ocr-vie
mkdir -p tessdata
cp /usr/share/tesseract-ocr/5/tessdata/vie.traineddata tessdata/
cp /usr/share/tesseract-ocr/5/tessdata/eng.traineddata tessdata/`,
            },
            { type: 'h2', id: 'run', text: '2. Start the server' },
            {
              type: 'code',
              lang: 'bash',
              title: 'Run locally on http://localhost:8080',
              code: './mvnw spring-boot:run',
            },
            { type: 'h2', id: 'verify', text: '3. Verify with the built-in test sheets' },
            {
              type: 'p',
              text: 'The repo includes 5 real sample answer sheets in `data/` (flat scan, tilted phone photo, low light, and double-marked bubble cases).',
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Run the test suite',
              code: './mvnw test',
            },
            {
              type: 'callout',
              tone: 'note',
              title: 'Inspecting detection results visually',
              text: 'After running `./mvnw test`, open `data/debug/` to view grid overlay images where each detected filled bubble is highlighted in green.',
            },
          ],
        },
      ],
    },
    {
      label: 'Reference',
      pages: [
        {
          slug: 'api-reference',
          title: 'API & Pipeline',
          lead: 'Send a sheet image and answer key CSV to `POST /api/v1/grade` and read the structured grading result.',
          blocks: [
            { type: 'h2', id: 'endpoint', text: 'POST /api/v1/grade' },
            {
              type: 'p',
              text: 'Send a `multipart/form-data` request with two fields:',
            },
            {
              type: 'table',
              headers: ['Field', 'Format', 'Description'],
              rows: [
                ['image', 'JPEG / PNG', 'Photo or scan of the student answer sheet'],
                ['answers', 'CSV', 'Answer key with `questionNumber,correctAnswer` headers'],
              ],
            },
            {
              type: 'code',
              lang: 'text',
              title: 'Sample answers.csv',
              code: `questionNumber,correctAnswer
1,B
2,B
3,C
4,D`,
            },
            {
              type: 'code',
              lang: 'bash',
              title: 'Grade a sample image with curl',
              code: `curl -s -X POST http://localhost:8080/api/v1/grade \\
  -F "image=@data/test_1.jpeg" \\
  -F "answers=@/tmp/answers.csv" | python3 -m json.tool`,
            },
            {
              type: 'code',
              lang: 'json',
              title: 'Sample JSON response',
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
            { type: 'h2', id: 'pipeline', text: 'Grading Pipeline (5 steps)' },
            {
              type: 'ol',
              items: [
                '**Align (`alignImage`)**: finds the sheet contours and warps perspective onto a clean `1000×1400` canvas.',
                '**Normalize lighting**: applies Gaussian adaptive thresholding so shadows do not confuse bubble detection.',
                '**Read bubbles (`extractAnswers`)**: checks `meanIntensity` per cell to separate filled bubbles from blank ones.',
                '**Read student info (`TesseractOCR`)**: runs OCR on the handwriting region to extract name and class.',
                '**Score (`GradingService`)**: compares detected choices against your CSV key and returns the JSON summary.',
              ],
            },
            { type: 'h2', id: 'stack', text: 'Tech Stack' },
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
