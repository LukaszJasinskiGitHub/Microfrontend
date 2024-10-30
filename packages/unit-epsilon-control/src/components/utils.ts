import { ParsedDataInterface } from "../App";

export function createRowData(
  id: string | number,
  date: string,
  price: string,
  temperature: string,
  load: string,
  generationPV1: string,
  generationPV2: string,
  generationPV3: string,
  setChargeB1: string | number,
  setChargeB2: string | number,
  chargeLevelB1: string | number,
  chargeLevelB2: string | number
): ParsedDataInterface {
  return {
    id: Number(id),
    date,
    price,
    temperature,
    load,
    generationPV1,
    generationPV2,
    generationPV3,
    setChargeB1: Number(setChargeB1),
    setChargeB2: Number(setChargeB2),
    chargeLevelB1: Number(chargeLevelB1),
    chargeLevelB2: Number(chargeLevelB2),
  };
}
