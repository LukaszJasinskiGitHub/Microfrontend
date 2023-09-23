export function createRowData(
  id,
  date,
  price,
  temperature,
  wind,
  sun,
  setCharge,
  chargeLevel
) {
  const newId = Number(id);
  const newSetCharge = Number(setCharge);
  const newChargeLevel = Number(chargeLevel);
  return {
    id: newId,
    date,
    price,
    temperature,
    wind,
    sun,
    setCharge: newSetCharge,
    chargeLevel: newChargeLevel,
  };
}
