import type { Lang } from "@/lib/languages";

/** UI labels that are not part of the MDX content. */
export type UiStrings = {
  /** App nav: the app's support page. */
  home: string;
  /** App nav: the app's privacy policy (also the privacy page title, after the app name). */
  privacy: string;
  /** App nav: the Tally report form (also the report page title, after the app name). */
  report: string;
  /** App Store button, worded like Apple's localized badge. */
  download: string;
  /** Report page: fallback link to the form on tally.so, for when the embed is blocked. */
  openForm: string;
  /** Between the app name and the page label in titles, as in the support titles ("MicMate: Support"). */
  sep: string;
};

export const strings: Record<Lang, UiStrings> = {
  en: { home: "Home", privacy: "Privacy Policy", report: "Report a problem", download: "Download on the App Store", openForm: "Open the form", sep: ": " },
  vi: { home: "Trang chủ", privacy: "Chính sách quyền riêng tư", report: "Báo lỗi", download: "Tải về trên App Store", openForm: "Mở biểu mẫu", sep: ": " },
  es: { home: "Inicio", privacy: "Política de privacidad", report: "Informar de un problema", download: "Descargar en el App Store", openForm: "Abrir el formulario", sep: ": " },
  "pt-BR": { home: "Início", privacy: "Política de Privacidade", report: "Relatar um problema", download: "Baixar na App Store", openForm: "Abrir o formulário", sep: ": " },
  ja: { home: "ホーム", privacy: "プライバシーポリシー", report: "問題を報告", download: "App Storeからダウンロード", openForm: "フォームを開く", sep: ": " },
  de: { home: "Startseite", privacy: "Datenschutzerklärung", report: "Problem melden", download: "Laden im App Store", openForm: "Formular öffnen", sep: ": " },
  fr: { home: "Accueil", privacy: "Politique de confidentialité", report: "Signaler un problème", download: "Télécharger dans l’App Store", openForm: "Ouvrir le formulaire", sep: " : " },
  "zh-Hans": { home: "首页", privacy: "隐私政策", report: "报告问题", download: "在 App Store 下载", openForm: "打开表单", sep: "：" },
  "zh-Hant": { home: "首頁", privacy: "隱私權政策", report: "回報問題", download: "在 App Store 下載", openForm: "開啟表單", sep: "：" },
  ko: { home: "홈", privacy: "개인정보 처리방침", report: "문제 신고", download: "App Store에서 다운로드", openForm: "양식 열기", sep: ": " },
  id: { home: "Beranda", privacy: "Kebijakan Privasi", report: "Laporkan masalah", download: "Unduh di App Store", openForm: "Buka formulir", sep: ": " },
  ru: { home: "Главная", privacy: "Политика конфиденциальности", report: "Сообщить о проблеме", download: "Загрузите в App Store", openForm: "Открыть форму", sep: ": " },
  tr: { home: "Ana sayfa", privacy: "Gizlilik Politikası", report: "Sorun bildir", download: "App Store’dan indirin", openForm: "Formu aç", sep: ": " },
  it: { home: "Home", privacy: "Informativa sulla privacy", report: "Segnala un problema", download: "Scarica su App Store", openForm: "Apri il modulo", sep: ": " },
  th: { home: "หน้าหลัก", privacy: "นโยบายความเป็นส่วนตัว", report: "รายงานปัญหา", download: "ดาวน์โหลดบน App Store", openForm: "เปิดแบบฟอร์ม", sep: ": " },
};
