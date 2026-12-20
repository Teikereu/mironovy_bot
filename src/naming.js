const MALE_EXCEPTIONS = new Set([
  "никита", "илья", "кузьма", "фома", "лука", "савва", "данила", "данил",
  "микита", "ерёма", "ерема", "ждан", "саша", "миша", "ваня", "петя", "витя",
  "коля", "дима", "лёша", "леша", "алёша", "алеша", "андрюша", "серёжа",
  "сережа", "гена", "вова", "володя", "юра", "толя", "сёма", "сема", "тима",
  "рома", "боря", "вася", "валера", "гера", "даня", "саня", "слава", "гриша",
  "гоша", "лёва", "лева", "миша", "паша", "паша", "ваня", "никитос",
  "nikita", "ilya", "kuzma", "foma", "luka", "savva", "danila", "sasha",
  "misha", "vanya", "petya", "kolya", "dima", "lesha", "alyosha", "andryusha",
  "seryozha", "vova", "volodya", "yura", "tolya", "roma", "vasya", "danya",
  "sanya", "slava", "grisha", "gosha", "lyova", "gena", "pasha"
]);

const FEMALE_EXCEPTIONS = new Set([
  "любовь", "юдифь", "рахиль", "нинель", "love", "lyubov"
]);

function capitalize(value) {
  return String(value || "")
    .toLowerCase()
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join("-");
}

function parseName(raw) {
  const cleaned = String(raw || "")
    .replace(/\|/g, " ")
    .replace(/[^\p{L}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) {
    return null;
  }

  const tokens = cleaned.split(" ").filter(Boolean);
  const firstNameRaw = tokens[0];
  const firstName = capitalize(firstNameRaw);
  const key = firstName.toLowerCase();
  const lower = key;

  let female = false;

  if (FEMALE_EXCEPTIONS.has(lower)) {
    female = true;
  } else if (MALE_EXCEPTIONS.has(lower)) {
    female = false;
  } else if (/[аяa]$/.test(lower)) {
    female = true;
  }

  return {
    firstName,
    surname: tokens.length > 1 ? tokens.slice(1).map(capitalize).join(" ") : "",
    female
  };
}

function buildFamilyNick(application) {
  const answers = (application && application.answers) || {};
  const parsed = parseName(answers.nickname);

  if (!parsed) {
    return null;
  }

  const surname = parsed.female ? "Миронова" : "Миронов";
  const staticId = String(answers.staticId || "").replace(/\D/g, "").trim();
  const nick = staticId ? `${parsed.firstName} ${surname} | ${staticId}` : `${parsed.firstName} ${surname}`;

  return {
    nick,
    firstName: parsed.firstName,
    familySurname: surname,
    female: parsed.female,
    staticId,
    hasStaticId: Boolean(staticId)
  };
}

module.exports = { buildFamilyNick, parseName };
