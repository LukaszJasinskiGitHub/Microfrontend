export function createRowData(
  id,
  date,
  price,
  temperature,
  load,
  generationPV,
  generationW,
  setChargeB,
  chargeLevelB,
  setChargeW,
  chargeLevelW
) {
  const newId = Number(id);
  const newSetChargeB = Number(setChargeB);
  const newChargeLevelB = Number(chargeLevelB);
  const newSetChargeW = Number(setChargeW);
  const newChargeLevelW = Number(chargeLevelW);
  return {
    id: newId,
    date,
    price,
    temperature,
    load,
    generationPV,
    generationW,
    setChargeB: newSetChargeB,
    chargeLevelB: newChargeLevelB,
    setChargeW: newSetChargeW,
    chargeLevelW: newChargeLevelW,
  };
}
