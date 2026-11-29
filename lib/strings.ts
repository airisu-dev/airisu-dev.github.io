import type { Lang } from "@/lib/languages";

/** UI labels that are not part of the MDX content. */
export type UiStrings = {
  /** App nav: the app's support page. */
  home: string;
  /** App nav: the app's privacy policy (matches the privacy page titles). */
  privacy: string;
  /** App nav: the Tally report form (matches the "how to report a problem" headings). */
  report: string;
  /** App Store button, worded like Apple's localized badge. */
  download: string;
};

export const strings: Record<Lang, UiStrings> = {
  en: { home: "Home", privacy: "Privacy Policy", report: "Report a problem", download: "Download on the App Store" },
  vi: { home: "Trang chủ", privacy: "Chính sách quyền riêng tư", report: "Báo lỗi", download: "Tải về trên App Store" },
  es: { home: "Inicio", privacy: "Política de privacidad", report: "Informar de un problema", download: "Descargar en el App Store" },
  "pt-BR": { home: "Início", privacy: "Política de Privacidade", report: "Relatar um problema", download: "Baixar na App Store" },
  ja: { home: "ホーム", privacy: "プライバシーポリシー", report: "問題を報告", download: "App Storeからダウンロード" },
  de: { home: "Startseite", privacy: "Datenschutzerklärung", report: "Problem melden", download: "Laden im App Store" },
  fr: { home: "Accueil", privacy: "Politique de confidentialité", report: "Signaler un problème", download: "Télécharger dans l’App Store" },
  "zh-Hans": { home: "首页", privacy: "隐私政策", report: "报告问题", download: "在 App Store 下载" },
  "zh-Hant": { home: "首頁", privacy: "隱私權政策", report: "回報問題", download: "在 App Store 下載" },
  ko: { home: "홈", privacy: "개인정보 처리방침", report: "문제 신고", download: "App Store에서 다운로드" },
  id: { home: "Beranda", privacy: "Kebijakan Privasi", report: "Laporkan masalah", download: "Unduh di App Store" },
  ru: { home: "Главная", privacy: "Политика конфиденциальности", report: "Сообщить о проблеме", download: "Загрузите в App Store" },
  tr: { home: "Ana sayfa", privacy: "Gizlilik Politikası", report: "Sorun bildir", download: "App Store’dan indirin" },
  it: { home: "Home", privacy: "Informativa sulla privacy", report: "Segnala un problema", download: "Scarica su App Store" },
  th: { home: "หน้าหลัก", privacy: "นโยบายความเป็นส่วนตัว", report: "รายงานปัญหา", download: "ดาวน์โหลดบน App Store" },
};
