/**
 * Типы для интеграции disable-devtool
 * Адаптировано под архитектуру Gold Repo
 */

/**
 * Типы детекторов для обнаружения открытия DevTools
 */
export enum DetectorType {
  Unknown = -1,
  /** Проверка по регулярному выражению */
  RegToString = 0,
  /** Обнаружение на основе DOM id */
  DefineId = 1,
  /** Обнаружение на основе размера окна */
  Size = 2,
  /** Проверка по Date.toString */
  DateToString = 3,
  /** Проверка по Function.toString */
  FuncToString = 4,
  /** Обнаружение по breakpoint (только для iOS Chrome на реальном устройстве) */
  Debugger = 5,
  /** Обнаружение на основе производительности (log big data) */
  Performance = 6,
  /** Обнаружение сторонних инструментов отладки (eruda, vconsole) */
  DebugLib = 7,
}

/**
 * Конфигурация для disable-devtool
 */
export interface DisableDevtoolConfig {
  /**
   * MD5 значение для обхода блокировки
   * Используется вместе с tkName для создания секретного ключа доступа
   * @example
   * ```ts
   * md5: DisableDevtool.md5('my-secret-key')
   * ```
   */
  md5?: string;

  /**
   * URL для редиректа при открытии DevTools
   * По умолчанию: 'localhost'
   */
  url?: string;

  /**
   * URL для редиректа при таймауте закрытия страницы
   * По умолчанию: 'https://theajack.github.io/disable-devtool/404.html?h=...'
   */
  timeOutUrl?: string;

  /**
   * Имя URL параметра для обхода блокировки
   * По умолчанию: 'ddtk'
   * @example
   * Если tkName = 'ddtk' и md5 установлен, то доступ: ?ddtk=your-secret-key
   */
  tkName?: string;

  /**
   * Callback при открытии DevTools
   * @param type - Тип детектора, который обнаружил открытие
   * @param next - Функция для закрытия текущего окна
   */
  ondevtoolopen?: (type: DetectorType, next: () => void) => void;

  /**
   * Callback при закрытии DevTools
   */
  ondevtoolclose?: () => void;

  /**
   * Callback при открытии DevTools (альтернативное имя)
   */
  onDevtoolOpen?: (type: DetectorType, next: () => void) => void;

  /**
   * Callback при закрытии DevTools (альтернативное имя)
   */
  onDevtoolClose?: () => void;

  /**
   * Интервал проверки в миллисекундах
   * По умолчанию: 200
   */
  interval?: number;

  /**
   * Отключить контекстное меню (правый клик)
   * По умолчанию: true
   */
  disableMenu?: boolean;

  /**
   * Время ожидания перед отменой мониторинга на мобильных устройствах (мс)
   */
  stopIntervalTime?: number;

  /**
   * Остановить мониторинг после первого срабатывания
   * По умолчанию: false
   */
  clearIntervalWhenDevOpenTrigger?: boolean;

  /**
   * Массив активных детекторов или 'all' для всех
   * По умолчанию: 'all'
   */
  detectors?: DetectorType[] | 'all';

  /**
   * Очищать консоль при каждой проверке
   * По умолчанию: false
   */
  clearLog?: boolean;

  /**
   * Отключить выделение текста
   * По умолчанию: false
   */
  disableSelect?: boolean;

  /**
   * Отключить выделение текста в input полях
   * По умолчанию: false
   */
  disableInputSelect?: boolean;

  /**
   * Отключить копирование
   * По умолчанию: false
   */
  disableCopy?: boolean;

  /**
   * Отключить вырезание
   * По умолчанию: false
   */
  disableCut?: boolean;

  /**
   * Отключить вставку
   * По умолчанию: false
   */
  disablePaste?: boolean;

  /**
   * Игнорировать блокировку в определенных случаях
   * - Массив строк/регулярных выражений для проверки URL
   * - Функция, возвращающая boolean
   * @example
   * ```ts
   * ignore: ['/admin', /\/dev\//]
   * ignore: () => process.env.NODE_ENV === 'development'
   * ```
   */
  ignore?: (string | RegExp)[] | null | (() => boolean);

  /**
   * Отключить DevTools во всех родительских окнах при использовании в iframe
   * По умолчанию: true
   */
  disableIframeParents?: boolean;

  /**
   * Защита от SEO ботов
   * По умолчанию: true
   */
  seo?: boolean;

  /**
   * HTML для перезаписи страницы при обнаружении открытия DevTools
   */
  rewriteHTML?: string;
}

/**
 * Результат инициализации disable-devtool
 */
export interface DisableDevtoolResult {
  /** Успешно ли запущена блокировка */
  success: boolean;
  /** Причина, если не удалось запустить */
  reason: string;
}

/**
 * Интерфейс объекта DisableDevtool
 */
export interface IDisableDevtool {
  /**
   * Инициализация блокировки DevTools
   */
  (config?: Partial<DisableDevtoolConfig>): DisableDevtoolResult;

  /** Запущена ли блокировка */
  isRunning: boolean;

  /** Приостановлена ли блокировка */
  isSuspend: boolean;

  /** MD5 функция для создания секретного ключа */
  md5: (value: string) => string;

  /** Версия библиотеки */
  version: string;

  /** Enum с типами детекторов */
  DetectorType: typeof DetectorType;

  /** Проверка, открыты ли DevTools в данный момент */
  isDevToolOpened: () => boolean;
}
