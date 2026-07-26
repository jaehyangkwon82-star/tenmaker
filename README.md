# 🔮 10 만들기 연산 왕국 (Make 10 Math Kingdom)

**10 만들기(보수 연산)**를 3가지 재미있는 미니게임, 10문제 보스전 타임어택, 그리고 전 세계 유저와 겨루는 명예의 전당 랭킹으로 배우는 웹 게임 애플리케이션입니다.

---

## 🚀 주요 기능

- 🫧 **짝궁 버블 팡팡**: 화면에 배치된 보수 짝 버블(합이 10)을 선택해 터뜨리는 미니게임
- 🃏 **카드 기억 짝맞추기**: 카드를 뒤집어 합이 10이 되는 짝을 맞추는 메모리 게임
- 🧩 **10 프레임 블록 드롭**: 숫자 블록을 조합하여 10칸 프레임을 완벽히 채우는 퍼즐 게임
- 👾 **10문제 보스전 타임어택**: 100 Gold로 입장하여 10문제를 가장 빠른 소요 시간(초)에 푸는 보스 스피드런
- 🏆 **명예의 전당 (Top 10)**: 골드 부자, 미니게임 클리어 수, 보스 타임어택 최단시간 실시간 랭킹
- 🔥 **Firebase 연동**: 구글 로그인 / 게스트 로그인 & Cloud Firestore 실시간 전 세계 랭킹 저장

---

## 🛠️ 개발 및 배포 환경 (Tech Stack)

- **Frontend**: HTML5, CSS3 (Neon Glassmorphism), Modular Vanilla JS (ES6+)
- **Audio Engine**: Web Audio API (합성 효과음)
- **Backend & Database**: Firebase Authentication, Cloud Firestore
- **Hosting / Deployment**: Vercel

---

## 📋 1. Firebase 콘솔 설정 가이드

1. [Firebase Console](https://console.firebase.google.com/)에 접속하여 새 프로젝트를 생성합니다.
2. **Authentication (인증)** 설정:
   - `Authentication` > `Get Started`
   - `Google` 로그인 및 `익명(Anonymous)` 로그인을 활성화합니다.
3. **Cloud Firestore (데이터베이스)** 설정:
   - `Firestore Database` > `데이터베이스 만들기`
   - **보안 규칙(Rules)**을 아래와 같이 설정합니다:
     ```javascript
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /leaderboards/{document} {
           allow read, write: if true;
         }
       }
     }
     ```
4. **웹 앱 등록 및 API Key 확인**:
   - 프로젝트 설정 > `내 앱` > `웹 앱 추가`에서 웹 앱을 생성하고 `firebaseConfig` 데이터를 확인합니다.

---

## 🐙 2. Git & GitHub 업로드 가이드

터미널(PowerShell 또는 Command Prompt)을 열고 프로젝트 폴더에서 아래 명령어를 순서대로 실행합니다:

```bash
# 1. Git 저장소 초기화
git init

# 2. 모든 파일 스테이징
git add .

# 3. 커밋 생성
git commit -m "Feat: 10 만들기 연산 왕국 최초 커밋 (Firebase & Vercel 준비)"

# 4. 브랜치명을 main으로 설정
git branch -M main

# 5. GitHub 레포지토리 연결 (GitHub에서 생성한 레포지토리 주소로 변경하세요)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/make-10-kingdom.git

# 6. GitHub로 푸시
git push -u origin main
```

---

## ⚡ 3. Vercel 배포 가이드

1. [Vercel Dashboard](https://vercel.com/dashboard)에 접속하여 로그인합니다.
2. `Add New...` > `Project` 버튼을 클릭합니다.
3. 방금 푸시한 **GitHub 저장소(`make-10-kingdom`)**를 선택하고 `Import`를 누릅니다.
4. **Environment Variables (환경 변수)** 설정 (선택 사항):
   - Firebase 키를 Vercel 환경변수로 등록하거나, 웹 앱 실행 후 상단 **프로필 클릭 > Firebase API 키 직입력 설정**을 이용하실 수 있습니다.
5. `Deploy` 버튼을 클릭하면 약 10초 내에 배포 URL(예: `https://make-10-kingdom.vercel.app`)이 생성됩니다!🎉

---

## 📁 프로젝트 구조

```
├── index.html          # 메인 HTML 구조 & Firebase SDK
├── style.css           # 글래스모피즘 네온 테마 & 반응형 스타일
├── app.js              # 게임 엔진, 3종 미니게임, 보스전, 명예의 전당
├── firebase-config.js  # Firebase Auth & Firestore 연동 모듈
├── vercel.json         # Vercel 배포 설정 파일
├── .gitignore          # Git 제외 파일 목록
├── .env.example        # 환경 변수 안내 예시
└── README.md           # 설명 및 가이드 문서
```
