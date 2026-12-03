window.i18n = (function () {
  'use strict';

  const DEFAULT_LANGUAGE = 'en';
  const STORAGE_KEY = 'lookupWcagLanguage';

  const languages = {
    en: {
      nativeName: 'English',
      strings: {
        pageTitle: 'Look up WCAG SCs (WCAG Success Criteria)',
        title: 'Look up WCAG Success Criteria',
        language: 'Language',
        footerName: 'Language options',
        apply: 'Apply',
        searchPlaceholder: 'Type to search/filter (e.g., "images", "keyboard", "1.1.1")...',
        filtersHint: 'Filters for WCAG level and version are above this input',
        filtersLabel: 'Filter by level/version',
        levelLegend: 'Level:',
        versionLegend: 'Version:',
        all: 'All',
        listLabel: 'WCAG Success Criteria',
        noResults: 'No WCAG SC found that matches this filtering',
        selected: 'Selected:',
        levelBadge: '(Level {level})',
        'category.Perceivable': 'Perceivable',
        'category.Operable': 'Operable',
        'category.Understandable': 'Understandable',
        'category.Robust': 'Robust',
        scTitle: 'WCAG 2.2 Success Criterion {num} {name}',
        scLabel: 'SC {num} {name}',
        understandingLabel: 'Understanding {sc}',
        normativeLegend: 'Normative docs:',
        understandingLegend: 'Understanding docs:',
        copyMarkdown: 'Copy Markdown',
        copyHtml: 'Copy HTML',
        goToPage: 'Go to page',
        copyNormativeMarkdownLong: 'Copy Normative doc as Markdown Link',
        copyNormativeHtmlLong: 'Copy Normative doc as HTML Link',
        goToNormativeLong: 'Go to Normative doc',
        copyUnderstandingMarkdownLong: 'Copy Understanding doc as Markdown Link',
        copyUnderstandingHtmlLong: 'Copy Understanding doc as HTML Link',
        goToUnderstandingLong: 'Go to Understanding doc',
        close: 'Close (Escape)',
        startAgain: 'Start again',
        copied: 'Copied to clipboard!',
        copyFailed: 'Could not copy to clipboard',
        copyFailedDetail: 'Details pasted to console'
      }
    },
    de: {
      /* All done using Google Translate - Needs a real native German speaker to verify/change */
      nativeName: 'Deutsch',
      strings: {
        pageTitle: 'Suchen Sie nach WCAG SCs (WCAG-Erfolgskriterien)',
        title: 'Suchen Sie nach WCAG-Erfolgskriterien',
        language: 'Sprache',
        footerName: 'Sprachoptionen',
        apply: 'Bewerben',
        searchPlaceholder: 'Typ zum Suchen/Filtern (z. B. „Bilder", „Tastatur", „1.1.1")...',
        filtersHint: 'Filter für WCAG-Ebene und -Version liegen über dieser Eingabe',
        filtersLabel: 'Filtern nach Level/Version',
        levelLegend: 'Niveau:',
        versionLegend: 'Version:',
        all: 'Alle',
        listLabel: 'WCAG-Erfolgskriterien',
        noResults: 'Kein WCAG SC gefunden, der dieser Filterung entspricht',
        selected: 'Ausgewählt:',
        levelBadge: '(Ebene {level})','Kategorie.Wahrnehmbar': 'Wahrnehmbar','Kategorie.Bedienbar': 'Bedienbar','Kategorie.Verständlich': 'Verständlich','Kategorie.Robust': 'Robust',
        scTitle: 'WCAG 2.2 Erfolgskriterium {num} {name}',
        scLabel: 'SC {Anzahl} {Name}',
        understandingLabel: '{sc} verstehen',
        normativeLegend: 'Normative Dokumente:',
        understandingLegend: 'Dokumente verstehen:',
        copyMarkdown: 'Markdown kopieren',
        copyHtml: 'HTML kopieren',
        goToPage: 'Zur Seite gehen',
        copyNormativeMarkdownLong: 'Normatives Dokument als Markdown-Link kopieren',
        copyNormativeHtmlLong: 'Normatives Dokument als HTML-Link kopieren',
        goToNormativeLong: 'Gehen Sie zum normativen Dokument',
        copyUnderstandingMarkdownLong: 'Dokument „Understanding“ als Markdown-Link kopieren',
        copyUnderstandingHtmlLong: 'Dokument „Understanding“ als HTML-Link kopieren',
        goToUnderstandingLong: 'Gehen Sie zum Dokument „Verstehen“',
        close: 'Schließen (Flucht)',
        startAgain: 'Wieder starten',
        copied: 'In die Zwischenablage kopiert!',
        copyFailed: 'Konnte nicht in die Zwischenablage kopieren',
        copyFailedDetail: 'Details in die Konsole eingefügt'
      }
    },
    ja: {
      nativeName: '日本語',
      strings: {
        pageTitle: 'WCAG 達成基準の検索',
        title: 'WCAG 達成基準を検索する',
        language: '言語',
        footerName: '言語オプション',
        apply: '適用',
        searchPlaceholder: 'キーワード (例: "画像", "キーボード", "1.1.1")...',
        filtersHint: 'この入力フィールドの上で、WCAG のレベルとバージョンでの絞り込み条件を設定できます。',
        filtersLabel: 'レベル・バージョンで絞り込み',
        levelLegend: 'レベル:',
        versionLegend: 'バージョン:',
        all: 'すべて',
        listLabel: 'WCAG 達成基準',
        noResults: '条件に一致する WCAG の達成基準は見つかりませんでした。',
        selected: '選択中:',
        levelBadge: '(レベル {level})',
        'category.Perceivable': '知覚可能',
        'category.Operable': '操作可能',
        'category.Understandable': '理解可能',
        'category.Robust': '堅牢 (robust)',
        scTitle: 'WCAG 2.2 達成基準 {num} {name}',
        scLabel: '達成基準 {num} {name}',
        understandingLabel: '{sc}を理解する',
        normativeLegend: '規定 (WCAG 本文):',
        understandingLegend: 'WCAG 2.2 解説書：',
        copyMarkdown: 'Markdown をコピー',
        copyHtml: 'HTML をコピー',
        goToPage: 'ページを開く',
        copyNormativeMarkdownLong: 'WCAG 2.2 へのリンクを Markdown 形式でコピー',
        copyNormativeHtmlLong: 'WCAG 2.2 へのリンクを HTML 形式でコピー',
        goToNormativeLong: 'WCAG 2.2 を開く',
        copyUnderstandingMarkdownLong: 'WCAG 2.2 解説書へのリンクを Markdown 形式でコピー',
        copyUnderstandingHtmlLong: 'WCAG 2.2 解説書へのリンクを HTML 形式でコピー',
        goToUnderstandingLong: 'WCAG 2.2 解説書を開く',
        close: '閉じる (Escape)',
        startAgain: 'やり直す',
        copied: 'クリップボードにコピーしました',
        copyFailed: 'クリップボードにコピーできませんでした',
        copyFailedDetail: '内容をコンソールに出力しました'
      }
    }
  };

  // --- Browser extension API (Firefox: `browser`, Chrome: `chrome`) ---------------
  function extensionApi() {
    try {
      if (typeof browser !== 'undefined' && browser.runtime) return browser;
      if (typeof chrome !== 'undefined' && chrome.runtime) return chrome;
    } catch (e) { /* ignore */ }
    return null;
  }

  function supported() {
    return Object.keys(languages);
  }

  function isValidPreference(value) {
    return supported().indexOf(value) !== -1;
  }

  // --- Persisting the manual choice ----------------------------------------------
  function storageArea() {
    const api = extensionApi();
    return api && api.storage && api.storage.local ? api.storage.local : null;
  }

  async function getPreference() {
    try {
      const area = storageArea();
      let value;
      if (area) {
        const result = await area.get(STORAGE_KEY);
        value = result && result[STORAGE_KEY];
      } else {
        value = window.localStorage.getItem(STORAGE_KEY);
      }
      return isValidPreference(value) ? value : DEFAULT_LANGUAGE;
    } catch (e) {
      return DEFAULT_LANGUAGE;
    }
  }

  async function setPreference(preference) {
    if (!isValidPreference(preference)) return false;
    try {
      const area = storageArea();
      if (area) {
        await area.set({ [STORAGE_KEY]: preference });
      } else {
        window.localStorage.setItem(STORAGE_KEY, preference);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  // --- Translation lookup --------------------------------------------------------
  function t(lang, key, params) {
    const entry = languages[lang] || languages[DEFAULT_LANGUAGE];
    let text = entry.strings[key];
    if (text === undefined) text = languages[DEFAULT_LANGUAGE].strings[key];
    if (text === undefined) return key;
    if (params) {
      text = text.replace(/\{(\w+)\}/g, function (match, name) {
        return params[name] !== undefined ? params[name] : match;
      });
    }
    return text;
  }

  return {
    languages: languages,
    defaultLanguage: DEFAULT_LANGUAGE,
    supported: supported,
    getPreference: getPreference,
    setPreference: setPreference,
    t: t
  };
})();
