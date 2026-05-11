// ============================
// 設定値（環境に合わせて変更）
// ============================
const WAREHOUSE_EMAIL  = "YOUR_WAREHOUSE_EMAIL@example.com"; // ← 変更
const FORM_SHEET       = "Form_Responses";
const TRIGGER_PHASE    = "送付依頼";

const SHEET_MAP = {
  "個別依頼":   "個別依頼",
  "個人会員":   "個人会員",
  "サービスA":  "サービスA", // ← 変更
};

// Form_Responsesシートの列番号
const FORM_COL = {
  OKYAKUSAMA:   2,
  ZIP:          3,
  ADDRESS:      4,
  TEL:          5,
  DATE:         6,
  BIKO:         7,
  PHASE:        8,
  IRAISHUBETSU: 9,
  IRAISHA:      10,
  MEMBER_ID:    11,
  SET:          12,
};

// 転記先シートの列番号（3シート共通）
const COL = {
  OKYAKUSAMA: 2,
  ZIP:        3,
  ADDRESS:    4,
  TEL:        5,
  DATE:       6,
  SET:        7,
  BIKO:       8,
  IRAISHA:    9,
  MEMBER:     10,
  PHASE:      11,
};

// ============================
// ①フォーム送信時に転記 ＋ メール通知
// ============================
function onFormSubmit(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const formSheet = ss.getSheetByName(FORM_SHEET);
  const lastRow = formSheet.getLastRow();
  const data = formSheet.getRange(lastRow, 1, 1, 12).getValues()[0];

  const shubetsu = data[FORM_COL.IRAISHUBETSU - 1];
  const targetSheetName = SHEET_MAP[shubetsu];

  if (!targetSheetName) {
    console.log("対象シートが見つかりません：" + shubetsu);
    return;
  }

  const targetSheet = ss.getSheetByName(targetSheetName);
  const zip = "'" + data[FORM_COL.ZIP - 1];
  const tel = "'" + data[FORM_COL.TEL - 1];

  const newRow = [
    "",
    data[FORM_COL.OKYAKUSAMA - 1],
    zip,
    data[FORM_COL.ADDRESS - 1],
    tel,
    data[FORM_COL.DATE - 1],
    data[FORM_COL.SET - 1],
    data[FORM_COL.BIKO - 1],
    data[FORM_COL.IRAISHA - 1],
    data[FORM_COL.MEMBER_ID - 1],
    TRIGGER_PHASE,
  ];

  targetSheet.appendRow(newRow);
  sendWarehouseEmail(targetSheetName, data);
}

// ============================
// ②メール送信（共通関数）
// ============================
function sendWarehouseEmail(sheetName, data) {
  const okyakusama = data[FORM_COL.OKYAKUSAMA - 1];
  const zip        = data[FORM_COL.ZIP - 1];
  const address    = data[FORM_COL.ADDRESS - 1];
  const tel        = data[FORM_COL.TEL - 1];
  const sets       = data[FORM_COL.SET - 1];
  const iraisha    = data[FORM_COL.IRAISHA - 1];
  const memberId   = data[FORM_COL.MEMBER_ID - 1];
  const biko       = data[FORM_COL.BIKO - 1];

  let sendContent;
  if (sheetName === "個人会員") {
    sendContent = "・ノート 1冊（キャンペーン・クーポン・期間限定なし）";
  } else if (sheetName === "サービスA") { // ← 変更
    sendContent = `・ノート 3冊 × ${sets}セット　合計：${sets * 3}冊`;
  } else {
    sendContent = `・ノート / クラフト / マスクケース 各1個 × ${sets}セット`;
  }

  const sheetLabel = sheetName === "個人会員" ? "個人会員（ノート1冊）"
                   : sheetName === "サービスA" ? "サービスA（ノート3冊）" // ← 変更
                   : "個別依頼（ノート・クラフト・マスクケース）";

  const subject = `【サンプル送付依頼／${sheetLabel}】${okyakusama}`;
  const body = `
サンプルの送付依頼が届きました。
下記の内容をご確認のうえ、発送のご対応をよろしくお願いいたします。

■ 依頼種別：${sheetLabel}

━━━━━━━━━━━━━━━━━
【送付先】
■ お客様名　：${okyakusama}
■ 〒　　　　：${zip}
■ 住所　　　：${address}
■ 電話番号　：${tel}

【送付内容】
${sendContent}

【依頼者（弊社担当）】
■ 依頼者　　：${iraisha}
■ メンバーID：${memberId}

【備考】
■ ${biko}
━━━━━━━━━━━━━━━━━

※本メールはフォーム送信により自動送信されています。
  `.trim();

  GmailApp.sendEmail(WAREHOUSE_EMAIL, subject, body);
}

// ============================
// トリガー登録（初回1回だけ実行）
// ============================
function setTrigger() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  ScriptApp.newTrigger("onFormSubmit")
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();
}
