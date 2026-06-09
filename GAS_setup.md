# Google Apps Script 연동 가이드

현재 폼 기능이 완성되었으며, 실제로 데이터를 받고 이미지를 구글 드라이브에 저장하려면 아래 단계에 따라 Google Apps Script를 설정해야 합니다.

## 1. Google Sheets 준비
1. 새 Google Sheets를 만듭니다. (예: "JAKA 상담 신청 목록")
2. 첫 번째 행(A1~J1)에 다음 헤더를 차례대로 입력합니다:
   `타임스탬프`, `회사명`, `담당자명`, `연락처`, `이메일`, `자동화하고 싶은 작업`, `업종`, `설치 예정 시기`, `작업물 무게`, `첨부파일 링크`
3. 상단 메뉴에서 **[확장 프로그램] > [Apps Script]**를 클릭합니다.

## 2. Apps Script 코드 작성
새 창이 열리면 기존 코드를 모두 지우고, 아래 코드를 복사하여 붙여넣습니다.

```javascript
const FOLDER_NAME = "JAKA 구매 도입상담신청 이미지폴더";

function doPost(e) {
  // CORS Preflight 처리 (필요시)
  if (typeof e === 'undefined') {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: "No data"}))
      .setMimeType(ContentService.MimeType.JSON);
  }

  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const timestamp = new Date();
    
    let fileLinks = [];

    // 파일이 첨부되어 넘어온 경우
    if (data.files && data.files.length > 0) {
      // 지정된 이름의 폴더를 찾거나 없으면 생성
      let folders = DriveApp.getFoldersByName(FOLDER_NAME);
      let targetFolder;
      if (folders.hasNext()) {
        targetFolder = folders.next();
      } else {
        targetFolder = DriveApp.createFolder(FOLDER_NAME);
      }

      // 각 파일을 폴더에 생성
      data.files.forEach(function(fileInfo) {
        let blob = Utilities.newBlob(
          Utilities.base64Decode(fileInfo.base64), 
          fileInfo.mimeType, 
          fileInfo.filename
        );
        let newFile = targetFolder.createFile(blob);
        // 생성된 파일의 공유 링크 수집
        fileLinks.push(newFile.getUrl());
      });
    }

    const fileLinksString = fileLinks.join(", ");

    // 시트에 데이터 행 추가 (순서는 시트 헤더 순서와 동일해야 함)
    // 타임스탬프, 회사명, 담당자명, 연락처, 이메일, 자동화하고 싶은 작업, 업종, 설치 예정 시기, 작업물 무게, 첨부파일 링크
    sheet.appendRow([
      timestamp,
      data.company || "",
      data.manager || "",
      data.phone || "",
      data.email || "",
      data.task_desc || "",
      data.industry || "",
      data.install_time || "",
      data.payload_weight || "",
      fileLinksString
    ]);

    // 성공 결과 반환
    return ContentService.createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // 에러 발생 시 결과 반환
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// OPTIONS 메서드 지원 (CORS 이슈 방지)
function doOptions(e) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400"
  };
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders(headers);
}
```

## 3. 웹 앱으로 배포하기
1. 우측 상단의 **[배포] > [새 배포]**를 클릭합니다.
2. 톱니바퀴 아이콘을 누르고 **[웹 앱]**을 선택합니다.
3. 설정:
   - **설명**: JAKA 폼 연동 (임의 작성)
   - **다음 사용자로 실행**: 나 (본인 계정)
   - **액세스할 수 있는 사용자**: **모든 사용자** (반드시 '모든 사용자'로 해야 로그인 없이 제출 가능합니다)
4. **[배포]** 버튼을 누릅니다. (권한 검토 창이 뜨면 구글 계정을 선택하고 '고급 > 안전하지 않음으로 이동'을 클릭하여 권한을 허용합니다)
5. 배포가 완료되면 **웹 앱 URL**이 생성됩니다. 이 URL을 복사합니다.

## 4. 로컬 코드에 URL 반영하기
방금 복사한 URL을 가지고 로컬의 `app.js` 파일을 열어 다음 부분을 수정합니다.

`app.js`의 약 48번째 줄 부근:
```javascript
    // [TODO] 아래 URL을 배포된 Google Apps Script Web App URL로 변경하세요.
    const GAS_WEB_APP_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```
여기서 `'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'` 부분을 복사한 URL로 교체하고 저장하시면 모든 연동이 완료됩니다!
