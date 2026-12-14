export const business = {
  name: "Авто Спа ДакаР",
  mark: "ДакаР",
  city: "Махачкала",
  street: "ул. Хаджи Булача, 35а",
  address: "Махачкала, ул. Хаджи Булача, 35а",
  phoneDisplay: "+7 (989) 860-72-11",
  phoneTel: "tel:+79898607211",
  whatsapp: "https://wa.me/79898607211",
  instagram: "https://instagram.com/autospa_dakar",
  instagramHandle: "@autospa_dakar",
  /**
   * TODO: уточнить у клиента.
   * В справочниках «ежедневно 9:00–23:00», на Яндекс Картах указано «круглосуточно».
   */
  hours: "ежедневно 9:00–23:00",
  yandexUrl: "https://yandex.ru/maps/org/dakar/53651104746/",
  yandexScore: "4,7",
  yandexCount: "184 оценки",
  gisUrl: "https://2gis.ru/makhachkala/firm/70000001022260405",
  gisScore: "4,2",
  gisCount: "41 оценка",
} as const;

export const heroBookingText = "Здравствуйте, хочу записаться на мойку";

export const chapters = [
  { id: "box", index: "01", label: "Бокс" },
  { id: "interior", index: "02", label: "Химчистка" },
  { id: "calc", index: "03", label: "Калькулятор" },
  { id: "lounge", index: "04", label: "Кофейня" },
  { id: "contacts", index: "05", label: "Контакты" },
] as const;
