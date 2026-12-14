const isValidDate = (value) => {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    value.startsWith("0000-")
  ) {
    return false;
  }

  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const isValidMonth = (value) =>
  typeof value === "string" &&
  /^\d{4}-(0[1-9]|1[0-2])$/.test(value) &&
  !value.startsWith("0000-");

const isValidId = (value) =>
  typeof value === "string" && /^[1-9]\d*$/.test(value) && Number(value) <= 2147483647;

module.exports = { isValidDate, isValidMonth, isValidId };
