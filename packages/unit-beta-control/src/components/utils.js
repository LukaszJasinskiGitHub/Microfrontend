export function createRowData(
  id,
  date,
  price,
  temperature,
  load,
  generation,
  setCharge
  // chargeLevel
) {
  const newId = Number(id);
  const newSetCharge = Number(setCharge);
  // const newChargeLevel = Number(chargeLevel);
  return {
    id: newId,
    date,
    price,
    temperature,
    load,
    generation,
    setCharge: newSetCharge,
    // chargeLevel: newChargeLevel,
  };
}
