export function createRowData(
  id,
  date,
  price,
  temperature,
  load,
  generationPV1,
  generationPV2,
  generationPV3,
  setChargeB1,
  setChargeB2,
  chargeLevelB1,
  chargeLevelB2
) {
  const newId = Number(id);
  const newSetChargeB1 = Number(setChargeB1);
  const newChargeLevelB1 = Number(chargeLevelB1);
  const newSetChargeB2 = Number(setChargeB2);
  const newChargeLevelB2 = Number(chargeLevelB2);
  return {
    id: newId,
    date,
    price,
    temperature,
    load,
    generationPV1,
    generationPV2,
    generationPV3,
    setChargeB1: newSetChargeB1,
    chargeLevelB1: newChargeLevelB1,
    setChargeB2: newSetChargeB2,
    chargeLevelB2: newChargeLevelB2,
  };
}
