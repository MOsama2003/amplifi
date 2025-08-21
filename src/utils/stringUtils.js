export const accessValue = (object, path) => {
  if (typeof object !== "object" || typeof path !== "string") {
    throw new Error("Invalid input");
  }
  const properties = path.split(".");
  let value = object;
  for (let i = 0; i < properties.length; i++) {
    const property = properties[i];
    value = value?.[property];

    if (value === undefined) {
      return undefined;
    }
  }
  return value;
};

export const addQuotesIfNeeded = (str) => {
  const stringWithoutQuotes = str.replace(/"/g, "");
  if (!stringWithoutQuotes.startsWith('"') && !stringWithoutQuotes.endsWith('"')) {
    return `"${stringWithoutQuotes}"`;
  }
  return stringWithoutQuotes;
}

export const makeFullName = (user) => {
  let name = "";
  if (user?.firstName) {
    name = user?.firstName;
  }
  if (user?.lastName) {
    name = `${name} ${user?.lastName}`;
  }
  return name
}

export const trimString = (value, length = 50, condition) => {
  return value.length < length
    ? value
    : condition
      ? value.slice(0, length) + " . . ."
      : value
}

export const pluralize = (string, condition) => {
  if (condition) {
    if (string.endsWith("s")) {
      return string;
    }
    if (string.endsWith("y")) {
      return string.slice(0, -1) + "ies";
    }
    return string + "s";
  }
  else return string
}