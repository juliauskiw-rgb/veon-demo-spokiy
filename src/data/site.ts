// Client facts used on the page. Source: veon/client.json (ids in comments). Nothing here is invented.
export const contacts = {
  phoneHref: "tel:+380679097717", // company.contacts.phones[0], C-128
  phoneText: "+38 (067) 909 77 17",
  phoneLines: ["+38 (067)", "909 77 17"],
  viber: "viber://chat?number=%2B380679097717", // company.contacts.messengers[0]
  whatsapp: "https://wa.me/+380679097717", // company.contacts.messengers[1]
  emailHref: "mailto:info@spokiy.com", // company.contacts.emails[0], C-128
  email: "info@spokiy.com",
  address: "м. Київ, вул. Кропивницького, 18", // C-128
  hours: "Цілодобово, без вихідних", // S-F002, C-128
} as const;

export const NOTE = "Розділ у розробці";

export const nav = [
  { href: "#first-steps", label: "Що робити" },
  { href: "#prices", label: "Ціни" },
  { href: "#services", label: "Послуги" },
  { href: "#trust", label: "Про нас" },
  { href: "#contacts", label: "Контакти" },
] as const;

// C-122, C-123 (похорон), C-124 (кремація); C-125 note
export const packages = {
  funeral: {
    label: "Похорон",
    minimal: ["оформлення документів", "хрест", "вінок", "труна", "покривало", "церковний набір", "транспорт"],
    standard: ["послуги носильників", "організатор"],
  },
  cremation: {
    label: "Кремація",
    minimal: ["зал прощання", "урна", "документи", "труна", "вінок", "покривало", "церковний набір", "транспорт"],
    standard: ["носильники", "організатор"],
  },
} as const;

// C-129, company.geography
export const districts = {
  right: ["Голосіївський", "Святошинський", "Солом'янський", "Оболонський", "Подільський", "Печерський", "Шевченківський"],
  left: ["Дарницький", "Дніпровський", "Деснянський"],
  region: ["Боярка", "Вишгород", "Бориспіль", "Бровари", "Обухів", "Ірпінь", "Буча"],
} as const;
