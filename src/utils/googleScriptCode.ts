export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * [우리반 전자 독서기록장] Google Apps Script (Code.gs)
 * 
 * [설치 및 배포 방법]
 * 1. 구글 드라이브에서 새 '구글 스프레드시트'를 만듭니다.
 * 2. 상단 메뉴 [확장 프로그램] -> [Apps Script] 클릭합니다.
 * 3. 기존 코드를 전체 삭제하고, 아래 코드를 그대로 복사하여 붙여넣습니다.
 * 4. 우측 상단 [배포] -> [새 배포] 클릭
 * 5. 유형 선택(톱니바퀴) -> [웹 앱] 선택
 * 6. 설명: "독서기록장 API", 다음 사용자 권한으로 실행: "나(Me)", 액세스 권한 보유자: "모든 사용자(Anyone)" 설정
 * 7. [배포] 버튼 클릭 후 생성된 '웹 앱 URL'을 독서기록장 애플리케이션의 '구글시트 연동설정'에 입력하세요!
 */

// 초기 시트 헤더 세팅 및 헤더 가져오기
function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getActiveSheet();
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "ID",
      "학년",
      "반",
      "이름",
      "도서명",
      "지은이",
      "출판사",
      "독서일자",
      "줄거리",
      "소감 및 느낀점",
      "장르",
      "별점",
      "작성일시",
      "상태"
    ]);
    
    // 헤더 행 스타일링
    var headerRange = sheet.getRange(1, 1, 1, 14);
    headerRange.setBackground("#4F46E5");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// GET 요청 처리: 전체 독서기록 데이터를 JSON으로 반환
function doGet(e) {
  try {
    var sheet = getOrCreateSheet();
    var data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return createJsonResponse({ status: "success", count: 0, logs: [] });
    }
    
    var headers = data[0];
    var logs = [];
    
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      if (!row[0]) continue; // ID 없으면 패스
      
      var log = {
        id: String(row[0]),
        grade: Number(row[1]) || 1,
        classNum: Number(row[2]) || 1,
        studentName: String(row[3] || ""),
        bookTitle: String(row[4] || ""),
        author: String(row[5] || ""),
        publisher: String(row[6] || ""),
        readDate: formatDate(row[7]),
        plotSummary: String(row[8] || ""),
        impression: String(row[9] || ""),
        category: String(row[10] || "기타"),
        rating: Number(row[11]) || 5,
        createdAt: formatDate(row[12]),
        status: String(row[13] || "approved")
      };
      logs.push(log);
    }
    
    return createJsonResponse({
      status: "success",
      count: logs.length,
      logs: logs
    });
  } catch (err) {
    return createJsonResponse({
      status: "error",
      message: err.toString()
    });
  }
}

// POST 요청 처리: 신규 독서기록 추가
function doPost(e) {
  try {
    var sheet = getOrCreateSheet();
    var payload;
    
    if (e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    } else {
      payload = e.parameter;
    }
    
    var newRow = [
      payload.id || ("log_" + new Date().getTime()),
      payload.grade || 1,
      payload.classNum || 1,
      payload.studentName || "",
      payload.bookTitle || "",
      payload.author || "",
      payload.publisher || "",
      payload.readDate || new Date().toISOString().split("T")[0],
      payload.plotSummary || "",
      payload.impression || "",
      payload.category || "기타",
      payload.rating || 5,
      payload.createdAt || new Date().toISOString(),
      payload.status || "approved"
    ];
    
    sheet.appendRow(newRow);
    
    return createJsonResponse({
      status: "success",
      message: "독서기록이 성공적으로 구글 시트에 저장되었습니다.",
      record: payload
    });
  } catch (err) {
    return createJsonResponse({
      status: "error",
      message: err.toString()
    });
  }
}

// 응답 헬퍼 (JSON 형식 및 CORS 대응)
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// 날짜 포맷 변환 헬퍼
function formatDate(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return val.toISOString().split("T")[0];
  }
  return String(val);
}
`;
